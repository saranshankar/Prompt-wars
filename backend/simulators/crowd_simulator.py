import asyncio
import json
import random
from simulators.event_bus import event_bus

async def run_crowd_simulator():
    zones = ["gate_1", "gate_2", "concourse_a", "sector_4"]
    while True:
        data = {z: random.randint(10, 95) for z in zones}
        message = json.dumps({"type": "crowd_update", "data": data})
        await event_bus.broadcast(message)
        await asyncio.sleep(5)
