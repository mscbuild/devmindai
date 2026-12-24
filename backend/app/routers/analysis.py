import uuid

from fastapi import APIRouter, HTTPException

from ..database import get_db
from ..schemas import AnalysisRequest, ExplainRequest
from ..analyzer import analyze_project, explain_error

router = APIRouter(prefix="/api", tags=["AI Analysis"])


def get_project(project_id: str):
    with get_db() as db:
        row = db.execute(
            "SELECT * FROM projects WHERE id=?",
            (project_id,)
        ).fetchone()

    if not row:
        raise HTTPException(404, "Project not found")

    return dict(row)


@router.post("/analysis")
async def create_analysis(request: AnalysisRequest):
    project = get_project(request.project_id)

    try:
        result = await analyze_project(
            project["path"],
            request.task
        )
    except Exception as error:
        raise HTTPException(502, str(error))

    report_id = str(uuid.uuid4())

    with get_db() as db:
        db.execute(
            """INSERT INTO reports(id,project_id,task,content)
               VALUES(?,?,?,?)""",
            (
                report_id,
                request.project_id,
                request.task,
                result
            )
        )

    return {
        "id": report_id,
        "task": request.task,
        "content": result
    }


@router.post("/explain")
async def explain(request: ExplainRequest):
    project = get_project(request.project_id)

    try:
        result = await explain_error(
            project["path"],
            request.error
        )
        return {"content": result}
    except Exception as error:
        raise HTTPException(502, str(error))


@router.get("/reports/{project_id}")
async def get_reports(project_id: str):
    get_project(project_id)

    with get_db() as db:
        rows = db.execute(
            """SELECT * FROM reports
               WHERE project_id=?
               ORDER BY created_at DESC""",
            (project_id,)
        ).fetchall()

    return [dict(row) for row in rows]
