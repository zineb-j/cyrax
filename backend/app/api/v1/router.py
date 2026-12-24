from fastapi import APIRouter

from app.core.config import settings


router = APIRouter()


@router.get("/version", tags=["General"])
async def get_version():
    return {"version": settings.APP_VERSION}