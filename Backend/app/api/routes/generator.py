from fastapi import APIRouter

from app.models.generate_section_request import (
    GenerateSectionRequest
)

from app.services.template_service import (
    template_service
)

from app.services.validation_service import (
    validation_service
)

from app.services.section_generator_service import (
    section_generator_service
)

router = APIRouter()

@router.post("/generate-section")
def generate_section(
    request: GenerateSectionRequest
):

    section_data = template_service.get_rules(
        request.current_section
    )

    required_fields = section_data.get(
        "required_fields",
        []
    )

    missing_fields = (
        validation_service.get_missing_fields(
            request.project_data,
            required_fields
        )
    )

    if missing_fields:

        return {
            "status": "needs_input",
            "missing_fields": missing_fields
        }

    content = (
        section_generator_service.generate(
            request.current_section,
            request.project_data
        )
    )

    return {
        "status": "success",
        "section": request.current_section,
        "content": content
    }