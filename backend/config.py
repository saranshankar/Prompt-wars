from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    anthropic_api_key: str = ""
    database_url: str = "postgresql+asyncpg://fanflow:fanflow_password@localhost:5432/fanflow_db"
    redis_url: str = "redis://localhost:6379"
    
    class Config:
        env_file = "../.env"

settings = Settings()
