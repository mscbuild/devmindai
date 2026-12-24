from fastapi import APIRouter, HTTPException
from ..schemas import AISettings
from ..config import settings
from ..ai import AIClient

router = APIRouter(prefix="/api/settings", tags=["Settings"])


@router.get("")
async def get_settings():
    return {
        "provider": settings.ai_provider,
        "base_url": settings.ai_base_url,
        "model": settings.ai_model
    }


@router.put("")
async def update_settings(data: AISettings):
    settings.ai_provider = data.provider
    settings.ai_base_url = data.base_url.rstrip("/")
    settings.ai_model = data.model
    settings.ai_api_key = data.api_key

    return {"message": "AI settings updated"}


@router.post("/test")
async def test_settings():
    try:
        response = await AIClient().generate(
            "Reply with: DevMind AI connection successful."
        )
        return {"success": True, "response": response}
    except Exception as error:
        raise HTTPException(502, str(error))
