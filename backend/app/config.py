from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    app_name: str = "SAFEConnect API"
    database_url: str = "sqlite:///./safeconnect.db"
    secret_key: str = "change-this-before-deployment"
    access_token_minutes: int = 60
    mqtt_host: str = "localhost"
    mqtt_port: int = 1883
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

settings = Settings()
