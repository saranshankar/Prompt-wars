from fastapi import APIRouter

router = APIRouter()

@router.get("/")
async def list_users():
    return [{"id": 1, "username": "demo_user", "role": "fan"}]

@router.post("/")
async def create_user():
    return {"id": 2, "username": "new_user", "role": "staff"}
