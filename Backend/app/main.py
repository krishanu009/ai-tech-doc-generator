from fastapi import FastAPI

from app.api import routes
from app.core.config import settings
from app.api.routes.projects import router as projects_router
from app.services.llm_service import llm_service


app = FastAPI(
    title=settings.APP_NAME,
    version="1.0.0"
)

app.include_router(
    projects_router,
    prefix="/projects",
    tags=["projects"]
)




@app.get("/")
def root():
    return {
        "app": settings.APP_NAME,
        "environment": settings.ENVIRONMENT
    }


@app.get("/health")
def health():
    return {"status": "healthy"}

@app.get("/test-llm")
def test_llm():

    result = llm_service.generate(
        "Say hello in one sentence."
    )

    return {
        "response": result
    }