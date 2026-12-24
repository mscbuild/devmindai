
from pathlib import Path

IGNORED = {
    ".git", ".venv", "venv", "__pycache__",
    "node_modules", "dist", "build",
    ".next", "coverage", ".idea"
}

MAX_FILE_SIZE = 100_000

SUPPORTED = {
    ".py", ".js", ".jsx", ".ts", ".tsx",
    ".go", ".rs", ".java", ".cpp", ".c",
    ".h", ".css", ".html", ".json", ".yaml",
    ".yml", ".toml", ".md", ".sql", ".sh"
}


def scan_project(root: str) -> list[dict]:
    base = Path(root).resolve()

    if not base.is_dir():
        raise ValueError(f"Not a directory: {root}")

    files = []

    for path in base.rglob("*"):
        if not path.is_file():
            continue

        relative = path.relative_to(base)

        if any(part in IGNORED for part in relative.parts):
            continue

        if path.suffix.lower() not in SUPPORTED:
            continue

        try:
            if path.stat().st_size > MAX_FILE_SIZE:
                continue

            content = path.read_text(
                encoding="utf-8",
                errors="replace"
            )

            files.append({
                "path": relative.as_posix(),
                "content": content
            })

        except (OSError, PermissionError):
            continue

    return files
