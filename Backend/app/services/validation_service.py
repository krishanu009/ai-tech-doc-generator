class ValidationService:

    def get_missing_fields(
        self,
        project_data,
        required_fields
    ):

        missing = []

        for field in required_fields:

            value = project_data.get(field)

            if not value:
                missing.append(field)

        return missing


validation_service = ValidationService()