from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "DevMind AI"
    data_dir: str = "./data"

    ai_provider: str = "ollama"
    ai_base_url: str = "http://localhost:11434/v1"
    ai_model: str = "qwen2.5-coder:7b"
    ai_api_key: str = "local"

    max_upload_mb: int = 50
    max_files: int = 500
    max_context_chars: int = 60000

    model_config = SettingsConfigDict(
        env_file=".env",
        extra="ignore"
    )


settings = Settings()
