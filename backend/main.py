import asyncio
from fastapi import FastAPI, WebSocket, WebSocketDisconnect, Depends
from fastapi.middleware.cors import CORSMiddleware
from simulators.event_bus import event_bus

# Import routers from services
from services.genai_assistant import router as genai_router
from services.navigation import router as navigation_router
from services.crowd import router as crowd_router
from services.accessibility import router as accessibility_router
from services.transport import router as transport_router
from services.sustainability import router as sustainability_router
from services.operational_intelligence import router as op_intel_router
from services.decision_support import router as decision_router
from services.emergency_response import router as emergency_router

# Import platform features
from core_platform.auth import router as auth_router
from core_platform.users import router as users_router
from core_platform.notifications import router as notifications_router
from core_platform.workflow_engine import router as workflow_router
from core_platform.monitoring import router as monitoring_router

from simulators.manager import start_all_simulators

app = FastAPI(title="GenAI Smart Stadium API Gateway", description="FIFA World Cup 2026 Prototype")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to GenAI Smart Stadium API Gateway"}

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await event_bus.connect(websocket)
    try:
        while True:
            data = await websocket.receive_text()
            # Handle incoming ws messages if needed
    except WebSocketDisconnect:
        event_bus.disconnect(websocket)

# Include routers
app.include_router(genai_router, prefix="/api/chat", tags=["GenAI Assistant"])
app.include_router(navigation_router, prefix="/api/navigation", tags=["Navigation"])
app.include_router(crowd_router, prefix="/api/crowd", tags=["Crowd Management"])
app.include_router(accessibility_router, prefix="/api/accessibility", tags=["Accessibility"])
app.include_router(transport_router, prefix="/api/transport", tags=["Transport"])
app.include_router(sustainability_router, prefix="/api/sustainability", tags=["Sustainability"])
app.include_router(op_intel_router, prefix="/api/ops", tags=["Operational Intelligence"])
app.include_router(decision_router, prefix="/api/decision", tags=["Decision Support"])
app.include_router(emergency_router, prefix="/api/emergency", tags=["Emergency Response"])

app.include_router(auth_router, prefix="/api/auth", tags=["Auth"])
app.include_router(users_router, prefix="/api/users", tags=["Users"])
app.include_router(notifications_router, prefix="/api/notifications", tags=["Notifications"])
app.include_router(workflow_router, prefix="/api/workflow", tags=["Workflow Engine"])
app.include_router(monitoring_router, prefix="/api/monitoring", tags=["Monitoring"])

@app.on_event("startup")
async def startup_event():
    asyncio.create_task(event_bus.subscribe_and_forward())
    start_all_simulators()
