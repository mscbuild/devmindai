import io
import re
import uuid
import zipfile
from pathlib import Path

import httpx
from fastapi import APIRouter, HTTPException, UploadFile, File

from ..config import settings
from ..database import get_db
from ..schemas import GitHubImport

router = APIRouter(prefix="/api/projects", tags=["Projects"])

ROOT = Path(settings.data_dir).resolve() / "projects"
ROOT.mkdir(parents=True, exist_ok=True)


def save_project(name: str, path: Path, source: str):
    project_id = str(uuid.uuid4())

    with get_db() as db:
        db.execute(
            """INSERT INTO projects(id,name,path,source)
               VALUES(?,?,?,?)""",
            (project_id, name, str(path), source)
        )

    return {
        "id": project_id,
        "name": name,
        "source": source
    }


def extract_zip(data: bytes, destination: Path):
    max_total = settings.max_upload_mb * 1024 * 1024
    total = 0

    with zipfile.ZipFile(io.BytesIO(data)) as archive:
        members = archive.infolist()

        if len(members) > settings.max_files * 5:
            raise ValueError("Too many archive entries")

        for member in members:
            if member.is_dir():
                continue

            path = Path(member.filename)

            if path.is_absolute() or ".." in path.parts:
                raise ValueError("Unsafe ZIP path")

            if member.file_size > 100_000:
                continue

            total += member.file_size

            if total > max_total:
                raise ValueError("Archive is too large")

            target = (destination / path).resolve()

            if not target.is_relative_to(destination.resolve()):
                raise ValueError("Invalid archive path")

            target.parent.mkdir(parents=True, exist_ok=True)

            with archive.open(member) as source:
                target.write_bytes(source.read())


@router.post("/github")
async def import_github(data: GitHubImport):
    match = re.fullmatch(
        r"https://github\.com/([A-Za-z0-9_.-]+)/"
        r"([A-Za-z0-9_.-]+)/?",
        data.url.strip()
    )

    if not match:
        raise HTTPException(
            400,
            "Use a public GitHub repository URL"
        )

    owner, repo = match.groups()
    repo = repo.removesuffix(".git")

    url = (
        f"https://codeload.github.com/"
        f"{owner}/{repo}/zip/refs/heads/HEAD"
    )

    try:
        async with httpx.AsyncClient(
            timeout=60,
            follow_redirects=False
        ) as client:
            response = await client.get(url)

        if response.status_code != 200:
            raise HTTPException(
                400,
                "Could not download repository. Check URL and access."
            )

        if len(response.content) > settings.max_upload_mb * 1024 * 1024:
            raise HTTPException(413, "Repository too large")

    except httpx.HTTPError:
        raise HTTPException(502, "GitHub download failed")

    project_id = str(uuid.uuid4())
    destination = ROOT / project_id
    destination.mkdir(parents=True)

    try:
        extract_zip(response.content, destination)

        entries = list(destination.iterdir())

        if len(entries) == 1 and entries[0].is_dir():
            project_root = entries[0]
        else:
            project_root = destination

        return save_project(
            f"{owner}/{repo}",
            project_root,
            "github"
        )

    except (ValueError, zipfile.BadZipFile):
        import shutil
        shutil.rmtree(destination, ignore_errors=True)
        raise HTTPException(400, "Invalid repository archive")


@router.post("/upload")
async def upload_project(file: UploadFile = File(...)):
    if not file.filename or not file.filename.lower().endswith(".zip"):
        raise HTTPException(400, "Upload a ZIP archive")

    data = await file.read(
        settings.max_upload_mb * 1024 * 1024 + 1
    )

    if len(data) > settings.max_upload_mb * 1024 * 1024:
        raise HTTPException(413, "File too large")

    project_id = str(uuid.uuid4())
    destination = ROOT / project_id
    destination.mkdir(parents=True)

    try:
        extract_zip(data, destination)

        return save_project(
            Path(file.filename).stem,
            destination,
            "upload"
        )

    except (ValueError, zipfile.BadZipFile):
        import shutil
        shutil.rmtree(destination, ignore_errors=True)
        raise HTTPException(400, "Invalid ZIP archive")


@router.get("")
async def list_projects():
    with get_db() as db:
        rows = db.execute(
            "SELECT * FROM projects ORDER BY created_at DESC"
        ).fetchall()

    return [dict(row) for row in rows]
