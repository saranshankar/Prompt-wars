import asyncio
import json
import random
from simulators.event_bus import event_bus

async def run_ticketing_simulator():
    while True:
        data = {
            "total_scanned": random.randint(5000, 50000),
            "scan_rate_per_min": random.randint(10, 100),
            "latest_entry_gate": f"gate_{random.randint(1,4)}"
        }
        message = json.dumps({"type": "ticketing_update", "data": data})
        await event_bus.broadcast(message)
        await asyncio.sleep(8)
