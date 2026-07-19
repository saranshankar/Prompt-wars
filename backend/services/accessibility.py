from fastapi import APIRouter

router = APIRouter()

@router.post("/voice_assist")
async def voice_assist(audio_transcript: str):
    return {"action": "handled_voice_command", "intent": "find_restroom"}

@router.get("/captions")
async def toggle_captions(enabled: bool):
    return {"status": "success", "captions_enabled": enabled}
