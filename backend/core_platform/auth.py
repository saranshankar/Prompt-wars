from fastapi import APIRouter

router = APIRouter()

@router.post("/login")
async def login():
    # Simple RBAC stub (fan/staff/admin)
    return {"access_token": "stub_token", "role": "fan"}

@router.get("/me")
async def get_current_user():
    return {"id": 1, "username": "demo_user", "role": "fan"}
