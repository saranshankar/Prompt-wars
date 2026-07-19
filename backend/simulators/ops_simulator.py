import asyncio
import json
import random
from simulators.event_bus import event_bus

async def run_ops_simulator():
    while True:
        data = {
            "active_staff": random.randint(200, 300),
            "open_incidents": random.randint(0, 10),
            "latest_incident_type": random.choice(["None", "Medical", "Spill", "Security"])
        }
        message = json.dumps({"type": "ops_update", "data": data})
        await event_bus.broadcast(message)
        await asyncio.sleep(12)
