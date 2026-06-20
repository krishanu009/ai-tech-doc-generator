from typing import TypedDict

class TDDState(TypedDict):
    project_data: dict
    missing_fields: list[str]
    next_question:str | None
    is_complete: bool
    generated_document: str | None
    request_type: str | None
    current_section_data: dict

    
