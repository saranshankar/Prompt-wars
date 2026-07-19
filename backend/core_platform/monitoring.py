from fastapi import APIRouter
import logging

router = APIRouter()
logger = logging.getLogger("fanflow")

@router.get("/health")
async def health_check():
    return {"status": "ok", "service": "platform"}

@router.get("/metrics")
async def get_metrics():
    return {"active_users": 150, "system_load": "low"}
