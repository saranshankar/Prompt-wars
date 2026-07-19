from fastapi import APIRouter
import random

router = APIRouter()

@router.get("/metrics")
async def get_sustainability_metrics():
    """
    AI Models & Techniques:
    - Time-Series Forecasting Stub: Generates current and forecasted energy usage.
    """
    return {
        "energy_kwh": random.randint(500, 1500),
        "water_liters": random.randint(1000, 5000),
        "waste_kg": random.randint(100, 500),
        "source": "simulated_timeseries"
    }
