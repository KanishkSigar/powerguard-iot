"""PowerGuard IoT — Application Factory & Middleware Bootstrap Tests"""
import pytest
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.gzip import GZipMiddleware
from fastapi.testclient import TestClient
from app.config import settings
from app.api.v1 import v1_router

def create_test_app() -> FastAPI:
    application = FastAPI(title="PowerGuard IoT API", version="1.0.0")
    application.add_middleware(
        CORSMiddleware,
        allow_origins=settings.CORS_ORIGINS,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )
    application.add_middleware(GZipMiddleware, minimum_size=1000)
    application.include_router(v1_router)
    return application

def test_app_bootstrap_and_cors_headers():
    test_app = create_test_app()
    client = TestClient(test_app)
    res = client.get("/v1/status/ping", headers={"Origin": "http://localhost:3000"})
    assert res.status_code == 200
    assert res.json() == {"ping": "pong"}
    assert "access-control-allow-origin" in res.headers