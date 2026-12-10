"""PowerGuard IoT — MQTT Topic & Telemetry Payload Parser Tests"""
import json
import pytest

def parse_mqtt_topic(topic: str, prefix: str = "home/energy") -> dict:
    if not topic.startswith(prefix + "/"):
        raise ValueError(f"Topic '{topic}' does not match prefix '{prefix}'")
    remainder = topic[len(prefix) + 1:].split("/")
    if len(remainder) != 2 or not remainder[0] or not remainder[1]:
        raise ValueError(f"Expected <device_id>/<channel> in topic '{topic}'")
    return {"device_id": remainder[0], "channel": remainder[1]}

def decode_mqtt_telemetry(raw_bytes: bytes) -> dict:
    data = json.loads(raw_bytes.decode("utf-8"))
    required = {"voltage_rms", "current_rms", "power_watts"}
    missing = required - set(data.keys())
    if missing:
        raise ValueError(f"Missing telemetry fields: {sorted(missing)}")
    return data

def test_parse_mqtt_topic():
    parsed = parse_mqtt_topic("home/energy/ESP32_01/phase_a")
    assert parsed == {"device_id": "ESP32_01", "channel": "phase_a"}
    with pytest.raises(ValueError):
        parse_mqtt_topic("other/topic/ESP32_01/phase_a")

def test_decode_mqtt_telemetry():
    payload = json.dumps({"voltage_rms": 230.5, "current_rms": 8.4, "power_watts": 1936.2}).encode("utf-8")
    decoded = decode_mqtt_telemetry(payload)
    assert decoded["voltage_rms"] == 230.5
    with pytest.raises(ValueError, match="Missing telemetry fields"):
        decode_mqtt_telemetry(b'{"voltage_rms": 230.0}')