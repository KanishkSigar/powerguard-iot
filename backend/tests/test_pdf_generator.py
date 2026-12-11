"""PowerGuard IoT — Monthly PDF Report Table & Summary Formatting Tests"""
import pytest

def build_monthly_report_table(data: dict) -> list:
    rows = [["Date", "Avg Power (W)", "Energy (kWh)", "Cost (INR)"]]
    for day in data.get("daily_breakdown", []):
        rows.append([
            str(day.get("date", "")),
            str(day.get("avg_power_watts", 0)),
            str(day.get("total_kwh", 0)),
            str(day.get("cost_inr", 0)),
        ])
    return rows

def format_report_filename(month_str: str, channel: str) -> str:
    safe_channel = channel.strip().lower().replace(" ", "_")
    return f"powerguard_report_{month_str}_{safe_channel}.pdf"

def test_monthly_report_table_rows():
    sample = {
        "total_kwh": 245.5,
        "daily_breakdown": [
            {"date": "2026-12-01", "avg_power_watts": 410.0, "total_kwh": 9.84, "cost_inr": 63.96},
            {"date": "2026-12-02", "avg_power_watts": 390.0, "total_kwh": 9.36, "cost_inr": 60.84},
        ],
    }
    table = build_monthly_report_table(sample)
    assert len(table) == 3
    assert table[0] == ["Date", "Avg Power (W)", "Energy (kWh)", "Cost (INR)"]
    assert table[1][0] == "2026-12-01"
    assert table[2][2] == "9.36"

def test_report_filename_formatting():
    assert format_report_filename("2026-12", "Main Phase") == "powerguard_report_2026-12_main_phase.pdf"