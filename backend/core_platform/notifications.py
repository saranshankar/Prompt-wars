from fastapi import APIRouter
from pydantic import BaseModel
import asyncio
from simulators.event_bus import event_bus
import json

router = APIRouter()

class NotificationRequest(BaseModel):
    message: str
    type: str # email, sms, push

@router.post("/")
async def send_notification(request: NotificationRequest):
    # Mocked email/SMS/push, surfaced as toast feed via websocket
    mock_data = {
        "type": "notification",
        "data": {
            "message": request.message,
            "channel": request.type
        }
    }
    asyncio.create_task(event_bus.broadcast(json.dumps(mock_data)))
    return {"status": "sent"}
