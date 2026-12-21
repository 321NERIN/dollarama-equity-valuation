"""Check provenance, accounting scope and coverage of historical observations."""

from __future__ import annotations

import argparse
import csv
import json
from datetime import date
from decimal import Decimal, InvalidOperation
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]
CUTOFF = date(2026, 12, 21)
EXPECTED_UNITS = {
    "revenue": "CAD_thousands", "net_income": "CAD_thousands",
    "cash_flow_operations": "CAD_thousands", "capital_expenditures": "CAD_thousands",
    "capital_expenditures_original": "CAD_thousands", "canada_store_count": "stores",
    "canada_comparable_sales_growth": "percent", "gross_margin": "percent",
}
CORE_METRICS = set(EXPECTED_UNITS) - {"capital_expenditures_original"}
ALLOWED_HOSTS = {"www.dollarama.com", "www-prd.dollarama.com", "www.bankofcanada.ca", "www.ato.gov.au"}


def load_data(root: Path = ROOT) -> tuple[list[dict], list[dict]]:
    sources = json.loads((root / "data/source_register.json").read_text())
    with (root / "data/processed/historical_key_metrics.csv").open(newline="") as file:
        return sources, list(csv.DictReader(file))


def validate(sources: list[dict], observations: list[dict]) -> tuple[list[str], list[str]]:
    errors, warnings, registry = [], [], {}
    for source in sources:
        sid = source.get("source_id", "")
        if not sid or sid in registry:
            errors.append(f"Missing or duplicate source ID: {sid!r}")
        registry[sid] = source
        parsed = urlparse(source.get("url", ""))
        if parsed.scheme != "https" or parsed.hostname not in ALLOWED_HOSTS:
            errors.append(f"{sid}: source must use a registered official HTTPS host")
        for field in ("published_date", "period_end", "accessed_date"):
            if source.get(field):
                try:
                    if date.fromisoformat(source[field]) > CUTOFF:
                        errors.append(f"{sid}: {field} exceeds cutoff")
                except ValueError:
                    errors.append(f"{sid}: invalid {field}")
        for field in ("title", "issuer", "document_type", "verification", "accessed_date"):
            if not source.get(field):
                errors.append(f"{sid}: missing {field}")

    coverage, periods, keys = {}, {}, set()
    for i, row in enumerate(observations, 2):
        label = f"CSV line {i}"
        try:
            year, weeks = int(row["fiscal_year"]), int(row["weeks"])
            end, value = date.fromisoformat(row["period_end"]), Decimal(row["value"])
            if not value.is_finite():
                raise ValueError("non-finite value")
            if end > CUTOFF or year != end.year:
                errors.append(f"{label}: invalid historical period")
            if weeks not in (52, 53):
                errors.append(f"{label}: invalid fiscal weeks")
        except (ValueError, InvalidOperation, KeyError) as exc:
            errors.append(f"{label}: invalid numeric/date input ({exc})")
            continue
        metric = row.get("metric", "")
        key = (year, metric)
        if key in keys:
            errors.append(f"{label}: duplicate observation {key}")
        keys.add(key)
        coverage.setdefault(year, set()).add(metric)
        period = (row["period_end"], row["weeks"])
        if year in periods and periods[year] != period:
            errors.append(f"{label}: inconsistent fiscal period")
        periods[year] = period
        if metric not in EXPECTED_UNITS or row.get("unit") != EXPECTED_UNITS.get(metric):
            errors.append(f"{label}: unknown metric or inconsistent unit")
        if row.get("scope") != ("Canada" if metric.startswith("canada_") else "Consolidated"):
            errors.append(f"{label}: inconsistent business scope")
        if row.get("currency") != ("CAD" if row.get("unit") == "CAD_thousands" else ""):
            errors.append(f"{label}: inconsistent currency")
        if row.get("classification") != "historical" or row.get("reported_or_derived") != "reported":
            errors.append(f"{label}: unsupported classification")
        source = registry.get(row.get("source_id"))
        if source is None:
            errors.append(f"{label}: unknown source ID")
        else:
            if row.get("source_url") != source["url"]:
                errors.append(f"{label}: URL differs from source register")
            if source.get("period_end") and end > date.fromisoformat(source["period_end"]):
                errors.append(f"{label}: observation ends after source reporting period")
            try:
                if int(row["printed_page"]) < 1 or not 1 <= int(row["pdf_page"]) <= source["pdf_pages"]:
                    errors.append(f"{label}: page outside source")
            except (ValueError, KeyError):
                errors.append(f"{label}: missing/invalid page reference")
        for support in filter(None, row.get("supporting_source_ids", "").split(";")):
            if support not in registry:
                errors.append(f"{label}: unknown supporting source {support}")
        if not row.get("source_section") or not row.get("status"):
            errors.append(f"{label}: missing source section or review status")
        if "pending" in row.get("status", ""):
            warnings.append(f"FY{year} {metric}: {row['notes']}")
        if row.get("status") != "reported_verified" and not row.get("notes"):
            errors.append(f"{label}: qualified observation needs explanation")
        if metric == "canada_store_count" and (value <= 0 or value != value.to_integral_value()):
            errors.append(f"{label}: store count must be a positive integer")
        if metric == "gross_margin" and not 0 <= value <= 100:
            errors.append(f"{label}: invalid gross margin percentage")
    if set(coverage) != set(range(2022, 2027)):
        errors.append("Expected exactly FY2022–FY2026")
    for year, metrics in coverage.items():
        if CORE_METRICS - metrics:
            errors.append(f"FY{year}: missing {sorted(CORE_METRICS - metrics)}")
    return errors, warnings


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--valuation-ready", action="store_true", help="Fail on pending selected-metric source issues; this is not a full valuation gate")
    args = parser.parse_args()
    sources, rows = load_data()
    errors, warnings = validate(sources, rows)
    for item in errors:
        print(f"ERROR: {item}")
    for item in warnings:
        print(f"OPEN ISSUE: {item}")
    print(f"Checked {len(rows)} observations and {len(sources)} registered sources.")
    if errors or (args.valuation_ready and warnings):
        print("FAILED: provenance errors or requested readiness gate not satisfied.")
        return 1
    print("PASSED: provenance and selected-metric coverage. See separate statement, operating and workbook check reports for model validation.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
