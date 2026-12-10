"""PowerGuard IoT — CORS Policy Validation Tests"""
import pytest

def is_origin_allowed(origin: str, allowed_origins: list) -> bool:
    if not origin:
        return False
    if "*" in allowed_origins:
        return True
    return origin.rstrip("/") in [o.rstrip("/") for o in allowed_origins]

def build_cors_headers(origin: str, allowed_origins: list) -> dict:
    if not is_origin_allowed(origin, allowed_origins):
        return {}
    return {
        "Access-Control-Allow-Origin": "*" if "*" in allowed_origins else origin,
        "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
        "Access-Control-Allow-Credentials": "true",
    }

def test_cors_explicit_origin_match():
    allowed = ["http://localhost:3000", "https://powerguard.local"]
    assert is_origin_allowed("http://localhost:3000", allowed) is True
    assert is_origin_allowed("https://powerguard.local/", allowed) is True
    assert is_origin_allowed("https://evil.example.com", allowed) is False

def test_cors_wildcard_and_headers():
    headers = build_cors_headers("http://192.168.1.10:8080", ["*"])
    assert headers["Access-Control-Allow-Origin"] == "*"
    assert "GET" in headers["Access-Control-Allow-Methods"]
    assert build_cors_headers("https://blocked.com", ["https://app.local"]) == {}