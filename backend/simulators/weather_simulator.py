import asyncio
import json
import random
from simulators.event_bus import event_bus

async def run_weather_simulator():
    while True:
        data = {
            "temperature_c": round(random.uniform(20.0, 35.0), 1),
            "condition": random.choice(["Sunny", "Cloudy", "Rainy", "Clear"]),
            "aqi": random.randint(20, 100)
        }
        message = json.dumps({"type": "weather_update", "data": data})
        await event_bus.broadcast(message)
        await asyncio.sleep(20)
