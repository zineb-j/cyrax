
from fastapi import APIRouter

from app.api.v1.endpoints import auth
from app.core.config import settings


router = APIRouter()

# Authentication endpoints
router.include_router(
    auth.router,
    prefix="/auth",
    tags=["Authentication"],
)


@router.get("/version", tags=["General"])
async def get_version():
    return {"version": settings.APP_VERSION}
