"""PowerGuard IoT — Schema Migration Ordering & Idempotency Tests"""
import re, pytest

def parse_migration_version(filename: str) -> int:
    match = re.match(r"^(\d{4})_.*\.py$", filename)
    if not match:
        raise ValueError(f"Invalid migration filename: {filename}")
    return int(match.group(1))

def get_pending_migrations(available_files: list, applied_versions: set) -> list:
    sorted_files = sorted(available_files, key=parse_migration_version)
    return [f for f in sorted_files if parse_migration_version(f) not in applied_versions]

def test_pending_migrations_order():
    files = ["0003_add_alerts.py", "0001_init_devices.py", "0002_add_tariffs.py"]
    pending = get_pending_migrations(files, applied_versions={1})
    assert pending == ["0002_add_tariffs.py", "0003_add_alerts.py"]

def test_invalid_migration_filename():
    with pytest.raises(ValueError, match="Invalid migration filename"):
        parse_migration_version("bad_migration.py")