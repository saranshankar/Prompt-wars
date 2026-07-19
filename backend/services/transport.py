from fastapi import APIRouter
import random

router = APIRouter()

@router.get("/eta")
async def get_transport_eta(mode: str):
    """
    AI Models & Techniques:
    - Time-Series Forecasting Stub: Predicts arrival times based on mocked traffic data.
    """
    base_eta = 10 if mode == "metro" else 25
    traffic_delay = random.randint(0, 15)
    
    return {
        "mode": mode,
        "eta_mins": base_eta + traffic_delay,
        "source": "simulated_timeseries"
    }
