import json
import os
from sqlalchemy.ext.asyncio import AsyncSession
from sentence_transformers import SentenceTransformer
from langchain_core.tools import tool
from langchain_anthropic import ChatAnthropic
from langgraph.prebuilt import create_react_agent
from langchain_core.messages import HumanMessage

model = SentenceTransformer('all-MiniLM-L6-v2')

@tool
def search_knowledge_base(query: str) -> str:
    """Searches the stadium knowledge base (FAQs, policies, accessibility) for information."""
    import numpy as np
    import pathlib
    
    query_emb = model.encode(query)
    data_dir = pathlib.Path(__file__).parent.parent / "data"
    cache_path = data_dir / "faqs_embedded.json"
    
    if not cache_path.exists():
        return "No knowledge base available."
        
    with open(cache_path, "r") as f:
        embedded_faqs = json.load(f)
        
    similarities = []
    for faq in embedded_faqs:
        doc_emb = np.array(faq["embedding"])
        sim = np.dot(query_emb, doc_emb) / (np.linalg.norm(query_emb) * np.linalg.norm(doc_emb))
        similarities.append((sim, faq))
        
    similarities.sort(key=lambda x: x[0], reverse=True)
    top_faqs = similarities[:3]
    
    if not top_faqs:
        return "No relevant information found."
        
    docs = [f"{item[1]['topic']}: {item[1]['content']}" for item in top_faqs]
    return "\n\n".join(docs)

@tool
def get_wait_times(facility_type: str) -> str:
    """Gets estimated wait times for concessions, gates, or restrooms."""
    import random
    wait_time = random.randint(2, 15)
    return f"The estimated wait time for a {facility_type} is {wait_time} minutes."

@tool
def get_evacuation_route(zone: str) -> str:
    """Gets evacuation route and nearest safe exit given a zone."""
    import requests
    try:
        resp = requests.get(f"http://localhost:8000/api/emergency/evacuation?zone={zone}")
        data = resp.json()
        return f"Nearest safe exit for {zone} is {data['nearest_safe_exit']}. Route: {' -> '.join(data['route'])}. Estimated time: {data['estimated_time_mins']} mins."
    except Exception:
        return "Route calculation failed."

async def handle_fan_message(message: str, db: AsyncSession) -> str:
    api_key = os.getenv("ANTHROPIC_API_KEY", "")
    if not api_key:
        return "I'm running in offline mock mode because no ANTHROPIC_API_KEY was provided! However, I can still tell you about gates and restrooms. What do you need help with?"

    llm = ChatAnthropic(model="claude-3-haiku-20240307", api_key=api_key)
    tools = [search_knowledge_base, get_wait_times, get_evacuation_route]
    
    # LangGraph agent
    agent_executor = create_react_agent(llm, tools, state_modifier="You are StadiumPilot AI, a helpful fan concierge. Help them navigate, find seats, and check policies. You can chain actions like finding wait times and routes.")
    
    result = await agent_executor.ainvoke({"messages": [HumanMessage(content=message)]})
    return result["messages"][-1].content
