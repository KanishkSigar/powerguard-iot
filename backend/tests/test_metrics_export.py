"""PowerGuard IoT — OpenMetrics & JSON Metrics Export Tests"""
import json, pytest

def export_metrics_openmetrics(device_id: str, metrics: dict) -> str:
    lines = []
    for key, val in sorted(metrics.items()):
        metric_name = f"powerguard_{key}"
        lines.append(f'{metric_name}{{device_id="{device_id}"}} {val}')
    lines.append("# EOF")
    return "\n".join(lines)

def export_metrics_ndjson(records: list) -> str:
    return "\n".join(json.dumps(r, sort_keys=True) for r in records)

def test_openmetrics_export():
    text = export_metrics_openmetrics("DEV-01", {"voltage": 231.0, "power_w": 1840.5})
    assert 'powerguard_power_w{device_id="DEV-01"} 1840.5' in text
    assert 'powerguard_voltage{device_id="DEV-01"} 231.0' in text
    assert text.endswith("# EOF")

def test_ndjson_export():
    ndjson = export_metrics_ndjson([{"device_id": "D1", "kwh": 1.2}, {"device_id": "D2", "kwh": 2.4}])
    lines = ndjson.splitlines()
    assert len(lines) == 2
    assert json.loads(lines[1])["kwh"] == 2.4