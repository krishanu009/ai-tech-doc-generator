REQUIRED_FIELDS = [
    "project_name",
    "source_system",
    "target_system",
    "authentication",
    "retry_strategy"
]

QUESTION_MAP = {
    "project_name": "What is the project name?",
    "source_system": "What is the source system?",
    "target_system": "What is the target system?",
    "authentication": "What authentication method is used?",
    "retry_strategy": "What retry strategy should be used?"
}


class QuestionService:

    def get_missing_fields(self, data: dict):

        missing = []

        for field in REQUIRED_FIELDS:
            value = data.get(field)

            if value is None or value == "":
                missing.append(field)

        return missing
    
    
    def get_next_question(slef, missing_fields):
        if not missing_fields:
            return None
        return QUESTION_MAP[missing_fields[0]]


question_service = QuestionService()