import asyncio
import json
import random
from simulators.event_bus import event_bus

async def run_transport_simulator():
    routes = ["metro_red_line", "bus_shuttle_1", "highway_a"]
    while True:
        data = {r: {"status": random.choice(["On Time", "Delayed", "Congested"]), "eta_mins": random.randint(5, 30)} for r in routes}
        message = json.dumps({"type": "transport_update", "data": data})
        await event_bus.broadcast(message)
        await asyncio.sleep(10)
