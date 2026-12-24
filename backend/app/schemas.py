from pydantic import BaseModel, Field
from typing import Literal


class GitHubImport(BaseModel):
    url: str = Field(max_length=300)


class AnalysisRequest(BaseModel):
    project_id: str
    task: Literal[
        "analyze",
        "docs",
        "tests",
        "architecture"
    ]


class ExplainRequest(BaseModel):
    project_id: str
    error: str = Field(min_length=1, max_length=20000)


class AISettings(BaseModel):
    provider: Literal["ollama", "openai-compatible"]
    base_url: str = Field(max_length=500)
    model: str = Field(min_length=1, max_length=150)
    api_key: str = Field(default="local", max_length=500)
