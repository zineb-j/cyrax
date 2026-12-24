from fastapi import APIRouter

router = APIRouter()


@router.get("/version", tags=["General"])
async def get_version():
    return {"version": "0.1.0"}