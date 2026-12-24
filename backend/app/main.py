from fastapi import FastAPI

from app.api.v1.router import router as api_v1_router
from app.core.config import settings


app = FastAPI(
    title=settings.APP_NAME,
    description="Cybersecurity Research & Analytics eXperience",
    version=settings.APP_VERSION,
)


@app.get("/", tags=["General"])
async def root():
    return {
        "name": "CYRAX",
        "tagline": "Understand. Analyze. Detect.",
        "status": "running",
    }


@app.get("/health", tags=["Health"])
async def health_check():
    return {"status": "healthy"}


app.include_router(
    api_v1_router,
    prefix=settings.API_V1_PREFIX,
)