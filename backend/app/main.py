from fastapi import FastAPI

app = FastAPI(
    title="CYRAX API",
    description="Cybersecurity Research & Analytics eXperience",
    version="0.1.0",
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


@app.get("/api/v1/version", tags=["General"])
async def get_version():
    return {"version": "0.1.0"}