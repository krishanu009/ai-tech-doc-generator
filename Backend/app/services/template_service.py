from app.templates.tdd_data import SECTION_DATA


class TemplateService:

    def get_section_date(self, section_name):

        return SECTION_DATA.get(
            section_name,
            {}
        )


template_service = TemplateService()