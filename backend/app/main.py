from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import init_db
from .routers import projects, analysis, settings


@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    yield


app = FastAPI(
    title="DevMind AI API",
    description="AI-powered developer toolkit",
    version="2.0.0",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT"],
    allow_headers=["*"]
)

app.include_router(projects.router)
app.include_router(analysis.router)
app.include_router(settings.router)


@app.get("/")
async def root():
    return {
        "name": "DevMind AI",
        "version": "2.0.0",
        "status": "online"
    }


@app.get("/health")
async def health():
    return {"status": "healthy"}
