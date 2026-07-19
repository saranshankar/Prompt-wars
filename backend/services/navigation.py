from fastapi import APIRouter

router = APIRouter()

@router.get("/route")
async def get_route(start: str, destination: str):
    # Indoor maps/pathfinding stub
    return {
        "path": [start, "Concourse A", destination],
        "estimated_time_mins": 5
    }
