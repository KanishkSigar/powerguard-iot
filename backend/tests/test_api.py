"""PowerGuard IoT — Core API Router & OpenAPI Schema Tests"""
import pytest
from fastapi import FastAPI
from fastapi.testclient import TestClient
from app.api.v1 import v1_router

app = FastAPI(title="PowerGuard IoT API", version="1.0.0")
app.include_router(v1_router)
client = TestClient(app)

def test_openapi_schema_generation():
    res = client.get("/openapi.json")
    assert res.status_code == 200
    schema = res.json()
    assert schema["info"]["title"] == "PowerGuard IoT API"
    assert "/v1/devices/" in schema["paths"]
    assert "/v1/readings/latest" in schema["paths"]

def test_v1_router_mounts_expected_routes():
    paths = {route.path for route in app.routes}
    for expected in ("/v1/devices/", "/v1/alerts/", "/v1/health/", "/v1/status/"):
        assert expected in paths