import asyncio
from simulators.crowd_simulator import run_crowd_simulator
from simulators.transport_simulator import run_transport_simulator
from simulators.weather_simulator import run_weather_simulator
from simulators.ticketing_simulator import run_ticketing_simulator
from simulators.social_simulator import run_social_simulator
from simulators.ops_simulator import run_ops_simulator

def start_all_simulators():
    asyncio.create_task(run_crowd_simulator())
    asyncio.create_task(run_transport_simulator())
    asyncio.create_task(run_weather_simulator())
    asyncio.create_task(run_ticketing_simulator())
    asyncio.create_task(run_social_simulator())
    asyncio.create_task(run_ops_simulator())
