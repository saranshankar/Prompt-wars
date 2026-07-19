from fastapi import APIRouter
import random

router = APIRouter()

@router.get("/density")
async def get_density(zone: str):
    """
    AI Models & Techniques:
    - Computer Vision Stub: Fakes crowd density and queue detection output 
      as if a camera analyzed the area.
    """
    # Mock CV output
    mock_cv_density = random.randint(10, 95) 
    queue_length = max(0, mock_cv_density - 50) * 2 # Mock queue if dense
    
    return {
        "zone": zone,
        "density_percent": mock_cv_density,
        "queue_length_people": queue_length,
        "source": "simulated_cv"
    }

@router.get("/forecast")
async def get_forecast(zone: str):
    """
    AI Models & Techniques:
    - Time-Series Forecasting Stub: Uses a random-walk to predict future density.
    """
    current = random.randint(10, 80)
    forecast = [current + random.randint(-5, 10) for _ in range(5)] # Next 5 time intervals
    
    return {
        "zone": zone,
        "forecast_next_15m": forecast,
        "source": "simulated_timeseries"
    }
