from pydantic import BaseModel


class GenerateSectionRequest(BaseModel):
    section_name: str
    project_data: dict