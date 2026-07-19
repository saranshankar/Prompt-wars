import redis.asyncio as redis
from fastapi import WebSocket
import os
import asyncio

class ConnectionManager:
    def __init__(self):
        self.active_connections: list[WebSocket] = []
        redis_url = os.getenv("REDIS_URL", "redis://localhost:6379")
        self.redis = redis.from_url(redis_url)

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_connections.append(websocket)

    def disconnect(self, websocket: WebSocket):
        if websocket in self.active_connections:
            self.active_connections.remove(websocket)

    async def broadcast(self, message: str):
        # Publish to redis channel
        await self.redis.publish("stadium_events", message)

    async def subscribe_and_forward(self):
        pubsub = self.redis.pubsub()
        await pubsub.subscribe("stadium_events")
        async for message in pubsub.listen():
            if message["type"] == "message":
                data = message["data"].decode("utf-8")
                # Forward to all connected websockets
                dead_connections = []
                for connection in self.active_connections:
                    try:
                        await connection.send_text(data)
                    except Exception:
                        dead_connections.append(connection)
                for c in dead_connections:
                    self.disconnect(c)

event_bus = ConnectionManager()

