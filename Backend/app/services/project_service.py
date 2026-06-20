from app.services.question_service import question_service
from app.graph.workflow import build_graph


class ProjectService:

    def __init__(self):
        self.graph = build_graph()

    def create_project(self, data):
       result = self.graph.invoke({
                "project_data": data,
                "missing_fields": [],
                "next_question": None,
                "is_complete": False
            })

       return result
    

    def generate_section(self,data):
        result = self.graph.invoke({
                "project_data": data["project_data"],
                "missing_fields": [],
                "next_question": None,
                "is_complete": False,
                "request_type":"generate_section",
                "current_section_data":{"name":data["section_name"]}
            })
        return result
project_service = ProjectService()