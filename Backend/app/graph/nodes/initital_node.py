from app.services.template_service import template_service

def initial_node(state):
    
    if(state["request_type"] == "generate_section"):
        state["current_section_data"]["config_data"] = template_service.get_section_date( state["current_section_data"]["name"])
    return state
