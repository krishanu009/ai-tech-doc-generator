from app.services.llm_service import llm_service
from app.templates.tdd_data import SECTION_DATA

def generate_section_node(state):
    
    project_data = state["project_data"]
    current_section_data = state["current_section_data"]
    # section_config_data = SECTION_DATA[current_section_data["name"]]

    prompt = f"""
You are a senior solution architect.

Create a technical design document section for the following details.

Project Summary:
{project_data.get("project_summary")}

Source System:
{project_data.get("source_system")}




Generate the section: {current_section_data.get("name")}

- Give me row text donot add any additonal headers
- Use standard Markdown formatting: Use **bold** for emphasis, backticks (`) for inline code, and asterisks (*) or hyphens (-) for bulleted lists. For nested lists, indent with spaces.

please follow the rule for generating the section data:{current_section_data.get("config_data")}

   
"""
    document = llm_service.generate(prompt)

    return {
        "generated_document":document
    }