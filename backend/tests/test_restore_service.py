"""PowerGuard IoT — Snapshot Restore Validation Tests"""
import hashlib, pytest

def verify_snapshot_integrity(manifest: dict, payload: bytes) -> bool:
    if manifest.get("size_bytes") != len(payload):
        return False
    actual_hash = hashlib.sha256(payload).hexdigest()
    return actual_hash == manifest.get("sha256")

def is_schema_version_restorable(snapshot_version: str, min_supported: str = "1.0.0") -> bool:
    snap_tuple = tuple(map(int, snapshot_version.split(".")))
    min_tuple = tuple(map(int, min_supported.split(".")))
    return snap_tuple >= min_tuple

def test_snapshot_integrity_valid_and_corrupted():
    payload = b"telemetry_snapshot_payload_v1"
    manifest = {"size_bytes": len(payload), "sha256": hashlib.sha256(payload).hexdigest()}
    assert verify_snapshot_integrity(manifest, payload) is True
    assert verify_snapshot_integrity(manifest, b"tampered") is False

def test_restore_schema_compatibility():
    assert is_schema_version_restorable("1.2.0", "1.0.0") is True
    assert is_schema_version_restorable("0.9.5", "1.0.0") is False