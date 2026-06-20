from app.services.llm_service import llm_service


class SectionGeneratorService:

    def generate(
        self,
        section_name,
        project_data
    ):

        prompt = f"""
Generate only the {section_name}
section of a technical design document.

Project Information:

{project_data}
"""

        return llm_service.generate(
            prompt
        )


section_generator_service = (
    SectionGeneratorService()
)