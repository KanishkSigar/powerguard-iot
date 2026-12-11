"""PowerGuard IoT — Dependency Healthcheck Aggregator Tests"""
import pytest

def evaluate_system_health(components: dict) -> dict:
    unhealthy = [name for name, ok in components.items() if not ok]
    status = "healthy" if not unhealthy else ("degraded" if len(unhealthy) < len(components) else "unhealthy")
    return {"status": status, "healthy": len(unhealthy) == 0, "failing_components": unhealthy}

def test_healthcheck_all_healthy():
    res = evaluate_system_health({"influxdb": True, "mqtt": True, "ml_pipeline": True})
    assert res["status"] == "healthy"
    assert res["healthy"] is True
    assert res["failing_components"] == []

def test_healthcheck_degraded_and_unhealthy():
    degraded = evaluate_system_health({"influxdb": True, "mqtt": False, "ml_pipeline": True})
    assert degraded["status"] == "degraded"
    assert degraded["failing_components"] == ["mqtt"]

    down = evaluate_system_health({"influxdb": False, "mqtt": False})
    assert down["status"] == "unhealthy"
    assert down["healthy"] is False