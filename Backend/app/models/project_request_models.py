from pydantic import BaseModel

class ProjectRequest(BaseModel):
    project_name: str | None = None
    source_system: str | None = None
    target_system: str | None = None
    authentication: str | None = None
    retry_strategy: str | None = None
