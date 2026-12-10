"""PowerGuard IoT — Auth Middleware & Bearer Token Parsing Tests"""
import pytest

def extract_bearer_token(auth_header: str) -> str:
    if not auth_header or not isinstance(auth_header, str):
        raise ValueError("Missing Authorization header")
    parts = auth_header.strip().split()
    if len(parts) != 2 or parts[0].lower() != "bearer":
        raise ValueError("Invalid Authorization scheme; expected Bearer <token>")
    if not parts[1]:
        raise ValueError("Empty bearer token")
    return parts[1]

def is_public_route(path: str) -> bool:
    public_prefixes = ("/health", "/docs", "/redoc", "/openapi.json", "/v1/auth/login")
    return any(path == p or path.startswith(p + "/") for p in public_prefixes)

def test_extract_valid_bearer_token():
    token = extract_bearer_token("Bearer pg_live_token_abc123")
    assert token == "pg_live_token_abc123"
    assert extract_bearer_token("bearer   xyz987") == "xyz987"

def test_extract_invalid_bearer_header():
    with pytest.raises(ValueError, match="Missing Authorization"):
        extract_bearer_token("")
    with pytest.raises(ValueError, match="Invalid Authorization scheme"):
        extract_bearer_token("Basic dXNlcjpwYXNz")

def test_public_route_bypass():
    assert is_public_route("/health") is True
    assert is_public_route("/v1/auth/login") is True
    assert is_public_route("/v1/devices") is False