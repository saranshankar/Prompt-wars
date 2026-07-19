from fastapi import APIRouter
from simulators.event_bus import event_bus
import asyncio
import json

router = APIRouter()

@router.post("/trigger")
async def trigger_workflow(event_name: str, payload: dict):
    # Rule automations: if high-severity incident, trigger alert
    if event_name == "incident_reported" and payload.get("severity") == "High":
        alert_msg = {
            "type": "notification",
            "data": {
                "message": f"EMERGENCY ALERT: {payload.get('type', 'Unknown')} at {payload.get('location', 'Unknown')}",
                "channel": "push"
            }
        }
        asyncio.create_task(event_bus.broadcast(json.dumps(alert_msg)))
        return {"action": "emergency_alert_triggered"}
        
    if event_name == "high_density" and payload.get("density", 0) > 85:
        return {"action": "density_alert_triggered"}
        
    return {"action": "ignored"}

