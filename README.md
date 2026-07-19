# GenAI Smart Stadium & Tournament Operations Platform

This is a prototype for a GenAI-powered Smart Stadium operations platform, designed for events like the FIFA World Cup 2026. It features real-time fan navigation, crowd management, accessibility support, transportation guidance, sustainability tracking, and operational intelligence.

## Architecture

```mermaid
graph TD
    subgraph Data Sources
        Simulators[Simulators: Crowd, Transport, Ticketing, Weather, Social, Ops]
    end

    subgraph Backend Microservices
        EventBus[Event Bus / Redis PubSub]
        GenAI[GenAI Assistant NLP via LangGraph]
        Nav[Navigation]
        Crowd[Crowd AI - CV Stub]
        OpIntel[Op Intelligence - LLM via LangGraph]
        Decision[Decision Support - RL Stub]
        Emergency[Emergency Response]
    end

    subgraph Frontend Views
        Dash[Dashboard Mission Control]
        Organizers[Organizers View]
        FanApp[Fan Mobile App]
        Staff[Staff App]
        Kiosk[Public Kiosk]
    end

    Simulators -->|Real-time Data| EventBus
    EventBus -->|Broadcast| Dash
    EventBus -->|Broadcast| Organizers
    GenAI <-->|Chat / API| FanApp
    OpIntel <-->|LLM Summaries| Organizers
```

## Running the Prototype

### 1. Setup Backend & Services (Docker)
The backend, PostgreSQL database, and Redis cache run in Docker.
1. `cd backend`
2. Copy `.env.example` to `.env` and set `ANTHROPIC_API_KEY`.
3. Go back to project root and run `docker-compose up -d --build`. This starts the API, Postgres, and Redis.
4. The API is available at `http://localhost:8000`. Simulators automatically start.

### 2. Setup Frontend
1. `cd frontend`
2. Install dependencies: `npm install`
3. Start the dev server: `npm run dev`

### 3. Demo Data
Simulators run automatically in the background on API startup, feeding mock data for crowd density, traffic, social sentiment, and operations directly to the web dashboard via WebSockets.
