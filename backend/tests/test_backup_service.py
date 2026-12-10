"""PowerGuard IoT — Backup Service Manifest & Naming Tests"""
from datetime import datetime, timezone
import hashlib, json, pytest

def create_backup_manifest(bucket: str, record_count: int, raw_bytes: bytes) -> dict:
    ts = datetime.now(timezone.utc).strftime("%Y%m%d_%H%M%S")
    checksum = hashlib.sha256(raw_bytes).hexdigest()
    return {
        "archive_name": f"powerguard_{bucket}_{ts}.tar.gz",
        "bucket": bucket,
        "record_count": record_count,
        "size_bytes": len(raw_bytes),
        "sha256": checksum,
    }

def test_backup_manifest_creation():
    payload = b"device_id=ESP32_01,voltage=230.1\n" * 10
    manifest = create_backup_manifest("energy_data", 10, payload)
    assert manifest["archive_name"].startswith("powerguard_energy_data_")
    assert manifest["archive_name"].endswith(".tar.gz")
    assert manifest["record_count"] == 10
    assert manifest["size_bytes"] == len(payload)
    assert len(manifest["sha256"]) == 64

def test_backup_manifest_json_serializable():
    manifest = create_backup_manifest("energy_data", 1, b"sample")
    serialized = json.dumps(manifest)
    assert "sha256" in json.loads(serialized)