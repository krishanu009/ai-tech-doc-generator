from fastapi import APIRouter

from app.models.project_request_models import ProjectRequest
from app.models.generate_section_request import GenerateSectionRequest
from app.services.project_service import project_service

router = APIRouter()


@router.post("/")
def create_project(request: ProjectRequest):

    return project_service.create_project(
        request.model_dump()
    )

@router.post("/generate_section")
def generate_section(request:GenerateSectionRequest):
    return project_service.generate_section(
        request.model_dump()
    )

@router.get("/get_all_section")
def get_available_sections():
    return project_service.get_all_sections()
