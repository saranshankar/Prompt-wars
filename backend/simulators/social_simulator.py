import asyncio
import json
import random
from simulators.event_bus import event_bus

async def run_social_simulator():
    trends = ["#WorldCup2026", "#GoTeam", "#StadiumFood", "#TrafficJam"]
    while True:
        data = {
            "trending_topic": random.choice(trends),
            "sentiment_score": round(random.uniform(0.1, 1.0), 2),
            "posts_per_minute": random.randint(100, 5000)
        }
        message = json.dumps({"type": "social_update", "data": data})
        await event_bus.broadcast(message)
        await asyncio.sleep(15)
