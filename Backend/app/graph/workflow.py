from langgraph.graph import StateGraph, END

from app.graph.state import TDDState
from app.graph.nodes.question_node import question_node
from app.graph.nodes.generate_tdd_node import generate_tdd_node
from app.graph.nodes.initital_node import initial_node
from app.graph.nodes.generate_section_node import generate_section_node

def should_generate(state):
     
     if state["is_complete"]:
          return "generate"
     return END

def should_generate_section(state):
     if state["request_type"] == "generate_section":
          return "generate_section"
     return END



def build_graph():
     builder = StateGraph(TDDState)

     # builder.add_node("question",
     #                  question_node
     # )

     # builder.add_node("generate",generate_tdd_node)
     # builder.set_entry_point(
     #    "question"
     # )

     # builder.add_conditional_edges("question", should_generate)

     # builder.add_edge(
     #    "generate",END
     # )

     builder.add_node("initial", initial_node)
     builder.add_node("generate_section", generate_section_node)
     
     builder.set_entry_point("initial")

     builder.add_conditional_edges("initial", should_generate_section)

     builder.add_edge("generate_section", END)




     return builder.compile()



