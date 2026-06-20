from app.services.question_service import question_service


def question_node(state):

    missing_fields = question_service.get_missing_fields(
        state["project_data"]
    )

    next_question = question_service.get_next_question(
        missing_fields
    )

    return {
        "missing_fields": missing_fields,
        "next_question": next_question,
        "is_complete": len(missing_fields) == 0
    }