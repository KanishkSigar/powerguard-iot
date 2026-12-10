"""PowerGuard IoT — InfluxDB Flux Query Builder Tests"""
import pytest

def build_flux_energy_query(bucket: str, device_id: str, range_start: str = "-24h", window_every: str = "15m") -> str:
    if not bucket or not device_id:
        raise ValueError("Bucket and device_id are required")
    return (
        f'from(bucket: "{bucket}")\n'
        f'  |> range(start: {range_start})\n'
        f'  |> filter(fn: (r) => r["_measurement"] == "energy_readings" and r["device_id"] == "{device_id}")\n'
        f'  |> aggregateWindow(every: {window_every}, fn: mean, createEmpty: false)'
    )

def test_flux_query_generation():
    q = build_flux_energy_query("energy_data", "ESP32-001", range_start="-7d", window_every="1h")
    assert 'from(bucket: "energy_data")' in q
    assert 'range(start: -7d)' in q
    assert 'r["device_id"] == "ESP32-001"' in q
    assert 'every: 1h' in q

def test_flux_query_validation():
    with pytest.raises(ValueError):
        build_flux_energy_query("", "ESP32-001")