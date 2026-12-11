"""PowerGuard IoT — Health & Cluster Vitality Endpoint Tests"""
import pytest
from fastapi import FastAPI
from fastapi.testclient import TestClient
from app.api.v1 import v1_router

app = FastAPI()
app.include_router(v1_router)
client = TestClient(app)

def test_health_endpoint():
    res = client.get("/v1/health/")
    assert res.status_code == 200
    body = res.json()
    assert body["status"] == "ok"
    assert body["database"] == "connected"
    assert body["mqtt_broker"] == "connected"

def test_device_vitality_endpoint():
    res = client.get("/v1/health/device/DEV-ESP32-001")
    assert res.status_code == 200
    body = res.json()
    assert body["device_id"] == "DEV-ESP32-001"
    assert body["vitality"] == "healthy"
    assert body["free_heap_bytes"] > 0