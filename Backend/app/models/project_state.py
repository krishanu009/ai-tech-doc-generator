from pydantic import BaseModel
from typing import Optional


class ProjectRequest(BaseModel):
    project_name: Optional[str] = None
    source_system: Optional[str] = None
    target_system: Optional[str] = None
    authentication: Optional[str] = None
    retry_strategy: Optional[str] = None