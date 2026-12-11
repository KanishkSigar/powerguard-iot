"""PowerGuard IoT — Anomaly Detection Model Validation Tests"""
import pytest
from pydantic import ValidationError
from app.models.AnomalyRecord import AnomalyRecord

def test_anomaly_record_creation_and_defaults():
    record = AnomalyRecord(
        record_id="ANOM-2026-01",
        device_id="DEV-ESP32-001",
        anomaly_score=0.89,
        features_snapshot={"voltage_rms": 248.5, "current_rms": 19.2},
    )
    assert record.record_id == "ANOM-2026-01"
    assert record.channel_id == "main"
    assert record.algorithm == "IsolationForest"
    assert record.is_false_positive is False
    assert record.features_snapshot["voltage_rms"] == 248.5

def test_anomaly_score_bounds_validation():
    with pytest.raises(ValidationError):
        AnomalyRecord(record_id="ANOM-BAD-1", device_id="DEV-1", anomaly_score=1.25)
    with pytest.raises(ValidationError):
        AnomalyRecord(record_id="ANOM-BAD-2", device_id="DEV-1", anomaly_score=-0.1)