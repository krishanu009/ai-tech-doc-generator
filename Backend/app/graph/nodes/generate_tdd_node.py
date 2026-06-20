from app.services.llm_service import llm_service


def generate_tdd_node(state):
    project_data = state["project_data"]

    prompt = f"""
You are a senior solution architect.

Create a technical design document.

Project Name:
{project_data.get("project_name")}

Source System:
{project_data.get("source_system")}

Target System:
{project_data.get("target_system")}

Authentication:
{project_data.get("authentication")}

Retry Strategy:
{project_data.get("retry_strategy")}

Generate sections:
1. Overview
2. Architecture
3. Data Flow
4. Error Handling
5. Assumptions
6. Risks
"""
    document = llm_service.generate(prompt)

    return {
        "generated_document":document
    }