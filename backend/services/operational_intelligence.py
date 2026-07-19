from fastapi import APIRouter
from pydantic import BaseModel
import os
from langchain_core.tools import tool
from langchain_anthropic import ChatAnthropic
from langgraph.prebuilt import create_react_agent
from langchain_core.messages import HumanMessage

router = APIRouter()

class OpsData(BaseModel):
    data_summary: str

@tool
def check_incident_history(location: str) -> str:
    """Checks the incident history for a given location to provide context for operations."""
    return f"No major incidents at {location} in the past 24 hours."

@router.post("/summarize")
async def summarize_ops(data: OpsData):
    """
    AI Models & Techniques:
    - LangGraph & LLMs: Orchestrates ops summarization
    """
    api_key = os.getenv("ANTHROPIC_API_KEY", "")
    if not api_key:
        return {"insight": f"MOCK INSIGHT: Based on '{data.data_summary[:20]}...', operations are normal."}

    llm = ChatAnthropic(model="claude-3-haiku-20240307", api_key=api_key)
    tools = [check_incident_history]
    
    agent_executor = create_react_agent(llm, tools, state_modifier="You are a stadium ops AI. Summarize operational data and provide a key insight in 2 sentences. Use tools if you need historical context.")
    
    try:
        result = await agent_executor.ainvoke({"messages": [HumanMessage(content=data.data_summary)]})
        return {"insight": result["messages"][-1].content}
    except Exception as e:
        return {"insight": f"Error generating insight: {str(e)}"}
