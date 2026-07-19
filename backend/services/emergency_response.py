from fastapi import APIRouter
from pydantic import BaseModel
import os
import anthropic
import httpx

router = APIRouter()

class IncidentReport(BaseModel):
    type: str
    location: str
    description: str
    severity: str

@router.post("/report")
async def report_incident(report: IncidentReport):
    # Incident reporting endpoint
    
    # Trigger workflow engine (internal API call stub)
    async with httpx.AsyncClient() as client:
        try:
            await client.post("http://localhost:8000/api/workflow/trigger", json={
                "event_name": "incident_reported",
                "payload": report.dict()
            })
        except:
            pass # Ignore if workflow engine not fully up
            
    # AI-powered alert generation
    api_key = os.getenv("ANTHROPIC_API_KEY", "")
    alert_message = f"Critical {report.type} at {report.location}."
    suggested_steps = ["Dispatch team", "Secure area"]
    
    if api_key:
        anthropic_client = anthropic.AsyncAnthropic(api_key=api_key)
        prompt = f"Convert this raw incident report into a concise alert message and 2 short response steps. Report: {report.description}"
        try:
            resp = await anthropic_client.messages.create(
                model="claude-3-haiku-20240307",
                max_tokens=150,
                messages=[{"role": "user", "content": prompt}]
            )
            # Simple parsing (assuming LLM returns text we just dump it)
            alert_message = resp.content[0].text
        except:
            pass

    return {
        "status": "incident_logged",
        "ai_alert": alert_message,
        "suggested_steps": suggested_steps
    }

@router.get("/evacuation")
async def get_evacuation_route(zone: str):
    # Evacuation guidance stub
    return {
        "current_zone": zone,
        "nearest_safe_exit": "Gate 4",
        "route": [zone, "Concourse B", "Gate 4"],
        "estimated_time_mins": 3
    }
