from fastapi import APIRouter
import random

router = APIRouter()

@router.get("/recommendation")
async def get_recommendation(scenario: str):
    """
    AI Models & Techniques:
    - Reinforcement Learning Stub: Mocks dynamic-routing and resource-allocation 
      decisions (e.g. dispatching security or opening new lanes).
    """
    actions = [
        "Open Overflow Lane B",
        "Dispatch Medical Team to Sector 4",
        "Redirect traffic from North to South Gate",
        "Deploy additional concession staff to Level 2"
    ]
    
    # Mock RL picking an optimal action based on current state (scenario)
    chosen_action = random.choice(actions)
    
    return {
        "scenario": scenario,
        "recommended_action": chosen_action,
        "confidence_score": round(random.uniform(0.7, 0.99), 2),
        "source": "simulated_rl_agent"
    }
