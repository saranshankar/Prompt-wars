import pytest
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_health_check():
    response = client.get("/api/monitoring/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok", "service": "platform"}

def test_crowd_density():
    response = client.get("/api/crowd/density?zone=gate_1")
    assert response.status_code == 200
    data = response.json()
    assert "density_percent" in data
    assert data["zone"] == "gate_1"

def test_chat_mock():
    # Tests the chat endpoint mock response if no API key is provided
    response = client.post("/api/chat", json={"message": "Where is my seat?"})
    assert response.status_code == 200
    assert "response" in response.json()

def test_emergency_evacuation():
    response = client.get("/api/emergency/evacuation?zone=gate_1")
    assert response.status_code == 200
    data = response.json()
    assert "nearest_safe_exit" in data
    assert data["current_zone"] == "gate_1"

