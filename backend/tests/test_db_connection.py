"""PowerGuard IoT — Database Connection URI & Retry Backoff Tests"""
from urllib.parse import urlparse
import pytest

def validate_influx_url(url: str) -> dict:
    parsed = urlparse(url)
    if parsed.scheme not in ("http", "https") or not parsed.netloc:
        raise ValueError(f"Invalid InfluxDB URL: {url}")
    return {"scheme": parsed.scheme, "host": parsed.hostname, "port": parsed.port or (443 if parsed.scheme == "https" else 80)}

def compute_retry_backoff(attempt: int, base_seconds: float = 0.5, max_seconds: float = 30.0) -> float:
    if attempt < 0:
        raise ValueError("Attempt must be non-negative")
    return min(max_seconds, base_seconds * (2 ** attempt))

def test_validate_influx_url():
    res = validate_influx_url("http://localhost:8086")
    assert res == {"scheme": "http", "host": "localhost", "port": 8086}
    with pytest.raises(ValueError):
        validate_influx_url("ftp://bad-host")

def test_retry_backoff_exponential():
    assert compute_retry_backoff(0) == 0.5
    assert compute_retry_backoff(1) == 1.0
    assert compute_retry_backoff(3) == 4.0
    assert compute_retry_backoff(10) == 30.0