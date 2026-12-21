"""Validate the historical ledger and rebuild its structured model input.

By default, read the committed financial_statements.csv. For a source refresh,
provide both --is-bs and --cash-flow to merge newly checked extraction files.
The script preserves each reported observation and never fills missing rows.
"""

from __future__ import annotations

import argparse
import csv
import json
from collections import defaultdict
from datetime import date
from decimal import Decimal, InvalidOperation
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
AS_OF = "2026-12-21"
YEARS = tuple(range(2022, 2027))
FIELDS = [
    "fiscal_year", "period_end", "statement", "metric", "label", "value",
    "unit", "currency", "source_id", "source_url", "printed_page",
    "pdf_page", "source_section", "status", "notes",
]

# Every CF face line is classified explicitly. Supplemental disclosures and
# reported subtotals are excluded from section summations to avoid double counts.
CF_OPERATING = {
    "net_income", "depreciation_amortization_total", "share_based_compensation",
    "net_financing_costs", "deferred_income_taxes", "equity_derivative_gain_adjustment",
    "equity_accounted_earnings_adjustment", "interest_received", "other_operating_adjustments",
}
CF_INVESTING = {
    "business_acquisition_net_cash", "equity_investment_additions",
    "equity_investment_distributions", "ppe_additions", "intangible_additions",
    "rou_initial_direct_costs", "ppe_disposal_proceeds",
}
CF_FINANCING = {
    "debt_proceeds", "debt_repayments", "short_term_borrowings_change",
    "debt_interest_paid", "debt_issue_costs", "bond_forward_proceeds",
    "lease_payments", "share_issuance", "dividends_paid", "share_repurchases",
    "treasury_share_repurchases", "psu_settlement", "debt_proceeds_1871_notes",
    "debt_proceeds_2443_notes", "debt_proceeds_5084_notes", "debt_proceeds_5165_notes",
    "debt_repayment_series3_floating", "debt_repayment_2337_notes",
    "debt_repayment_2203_notes",
}
CF_CONTROLS = {
    "cash_before_working_capital", "working_capital_change", "cash_flow_operations",
    "cash_flow_investing", "cash_flow_financing", "cash_change", "cash_beginning",
    "cash_ending", "lease_interest_paid_supplemental",
}


def number(value: Decimal) -> int | float:
    return int(value) if value == value.to_integral_value() else float(value)


def read_csv(path: Path) -> list[dict[str, str]]:
    with path.open(newline="", encoding="utf-8-sig") as file:
        reader = csv.DictReader(file)
        if set(reader.fieldnames or []) != set(FIELDS):
            raise ValueError(f"{path.name}: unexpected ledger columns")
        return list(reader)


def validate_records(rows: list[dict[str, str]], sources: list[dict]) -> list[str]:
    errors = []
    registry = {source["source_id"]: source for source in sources}
    seen = set()
    periods: dict[int, str] = {}
    for row_number, row in enumerate(rows, 2):
        prefix = f"Ledger line {row_number}"
        try:
            year = int(row["fiscal_year"])
            end = date.fromisoformat(row["period_end"])
            value = Decimal(row["value"])
            printed_page, pdf_page = int(row["printed_page"]), int(row["pdf_page"])
            if not value.is_finite():
                raise ValueError("non-finite numerical observation")
        except (ValueError, InvalidOperation, KeyError) as exc:
            errors.append(f"{prefix}: invalid value, period or page ({exc})")
            continue
        key = (year, row["statement"], row["metric"])
        if key in seen:
            errors.append(f"{prefix}: duplicate key {key}")
        seen.add(key)
        if year not in YEARS or end.year != year or end > date.fromisoformat(AS_OF):
            errors.append(f"{prefix}: outside the defined historical period")
        if year in periods and periods[year] != row["period_end"]:
            errors.append(f"{prefix}: inconsistent fiscal closing date")
        periods[year] = row["period_end"]
        if row["statement"] not in {"IS", "BS", "CF", "EQ", "CF_NOTE"}:
            errors.append(f"{prefix}: unsupported statement identifier")
        expected_currency = {
            "CAD_thousands": "CAD", "CAD_per_share": "CAD",
            "shares_thousands": "", "shares": "",
        }.get(row["unit"])
        if expected_currency is None or row["currency"] != expected_currency:
            errors.append(f"{prefix}: invalid unit/currency combination")
        if not all(row[field] for field in ("metric", "label", "source_section", "status")):
            errors.append(f"{prefix}: missing metric, label, source section or review status")
        if row["statement"] == "CF" and row["metric"] not in (
            CF_OPERATING | CF_INVESTING | CF_FINANCING | CF_CONTROLS
        ):
            errors.append(f"{prefix}: unclassified cash-flow face line {row['metric']}")
        source = registry.get(row["source_id"])
        if source is None:
            errors.append(f"{prefix}: source ID is not registered")
            continue
        if row["source_url"] != source["url"]:
            errors.append(f"{prefix}: URL differs from registered source")
        if not source.get("pdf_pages") or not 1 <= pdf_page <= source["pdf_pages"] or printed_page < 1:
            errors.append(f"{prefix}: invalid document page reference")
        if source.get("published_date") and source["published_date"] > AS_OF:
            errors.append(f"{prefix}: source was published after the cutoff")
        if source.get("period_end") and row["period_end"] > source["period_end"]:
            errors.append(f"{prefix}: observation period ends after source reporting period")
    if set(periods) != set(YEARS):
        errors.append("Expected observations for each of FY2022–FY2026")
    return errors


def statement_checks(years: dict[str, dict[str, dict[str, Decimal]]]) -> list[dict]:
    checks = []

    def add(year: int, name: str, residual: Decimal, definition: str) -> None:
        checks.append({
            "fiscal_year": year, "check": name, "residual_CAD_thousands": number(residual),
            "passed": residual == 0, "definition": definition,
        })

    # Missing optional face lines are excluded only from a displayed subtotal.
    # They remain absent in the raw data and structured observation dictionaries.
    def component_sum(data: dict[str, Decimal], keys: set[str] | tuple[str, ...]) -> Decimal:
        return sum((data[key] for key in keys if key in data), Decimal(0))

    for year in YEARS:
        statement = years[str(year)]
        income, balance, cash = statement["IS"], statement["BS"], statement["CF"]
        add(year, "gross_profit", income["revenue"] - income["cost_of_sales"] - income["gross_profit"],
            "Sales less cost of sales equals reported gross profit")
        add(year, "operating_income", income["gross_profit"] - income["sga"]
            - income["depreciation_amortization_is"] - income["equity_accounted_earnings_raw"]
            - income["operating_income"],
            "Gross profit less SG&A, standalone D&A and raw expense-style equity earnings entry")
        add(year, "earnings_before_tax", income["operating_income"] - income["net_financing_costs"]
            - component_sum(income, {"equity_derivative_gain_raw"}) - income["earnings_before_tax"],
            "Operating income less financing costs and raw derivative entry equals pretax earnings")
        add(year, "net_income", income["earnings_before_tax"] - income["income_taxes"] - income["net_income"],
            "Pretax earnings less tax equals net earnings")
        oci_keys = {key for key in income if key.startswith("oci_")}
        add(year, "other_comprehensive_income", component_sum(income, oci_keys) - income["other_comprehensive_income"],
            "Reported individual OCI components equal reported total OCI")
        add(year, "total_comprehensive_income", income["net_income"] + income["other_comprehensive_income"]
            - income["total_comprehensive_income"], "Net earnings plus OCI equals total comprehensive income")

        add(year, "current_assets", component_sum(balance, (
            "cash", "accounts_receivable", "income_taxes_receivable", "distributions_receivable",
            "prepaid_expenses", "inventories", "current_derivative_assets",
        )) - balance["total_current_assets"], "Reported current-asset components equal the face subtotal")
        add(year, "total_assets", balance["total_current_assets"] + component_sum(balance, (
            "right_of_use_assets", "ppe", "intangible_assets", "noncurrent_derivative_assets",
            "goodwill", "equity_accounted_investments", "equity_derivative_asset", "deferred_tax_assets",
        )) - balance["total_assets"], "Current assets plus noncurrent-asset components equal total assets")
        add(year, "current_liabilities", component_sum(balance, (
            "accounts_payable_accruals", "short_term_borrowings", "dividend_payable",
            "current_derivative_liabilities", "income_taxes_payable", "current_debt", "current_lease_liabilities",
        )) - balance["total_current_liabilities"], "Current-liability components equal the face subtotal")
        add(year, "total_liabilities", balance["total_current_liabilities"] + component_sum(balance, (
            "noncurrent_provisions_other", "noncurrent_debt", "noncurrent_lease_liabilities", "deferred_tax_liabilities",
        )) - balance["total_liabilities"], "Current liabilities plus noncurrent components equal total liabilities")
        add(year, "total_equity", component_sum(balance, (
            "share_capital", "treasury_shares", "contributed_surplus", "retained_earnings", "aoci",
        )) - balance["total_equity"], "Equity components equal reported total equity")
        add(year, "balance_sheet", balance["total_assets"] - balance["total_liabilities"] - balance["total_equity"],
            "Total assets equal total liabilities plus total equity")
        add(year, "liabilities_equity_face_total", balance["total_liabilities"] + balance["total_equity"]
            - balance["total_liabilities_equity"], "Reported liabilities and equity equal reported face total")

        add(year, "cash_before_working_capital", component_sum(cash, CF_OPERATING)
            - cash["cash_before_working_capital"], "Net earnings plus operating adjustments equal reported subtotal")
        add(year, "cash_flow_operations", cash["cash_before_working_capital"] + cash["working_capital_change"]
            - cash["cash_flow_operations"], "Operating subtotal plus working-capital cash change equals CFO")
        add(year, "cash_flow_investing", component_sum(cash, CF_INVESTING) - cash["cash_flow_investing"],
            "Signed investing cash-flow components equal reported CFI")
        add(year, "cash_flow_financing", component_sum(cash, CF_FINANCING) - cash["cash_flow_financing"],
            "Signed financing components equal CFF; supplemental lease interest is excluded")
        add(year, "cash_change", cash["cash_flow_operations"] + cash["cash_flow_investing"]
            + cash["cash_flow_financing"] - cash["cash_change"], "CFO plus CFI plus CFF equals reported change in cash")
        add(year, "cash_rollforward", cash["cash_beginning"] + cash["cash_change"] - cash["cash_ending"],
            "Beginning cash plus change equals ending cash")
        add(year, "cross_statement_net_income", income["net_income"] - cash["net_income"],
            "Income-statement net earnings equal the cash-flow starting net earnings")
        add(year, "cross_statement_cash", balance["cash"] - cash["cash_ending"],
            "Balance-sheet cash equals cash-flow ending cash")
        if "CF_NOTE" in statement:
            note = statement["CF_NOTE"]
            add(year, "working_capital_note_components", component_sum(note, (
                "wc_accounts_receivable", "wc_prepaid_expenses", "wc_inventories",
                "wc_accounts_payable_accrued", "wc_income_taxes_payable",
            )) - note["wc_total"], "Working-capital note components equal the reported note total")
            add(year, "working_capital_note_to_face", note["wc_total"] - cash["working_capital_change"],
                "Working-capital note total equals the face cash-flow change")
        if year > YEARS[0]:
            add(year, "cross_year_cash", cash["cash_beginning"] - years[str(year - 1)]["CF"]["cash_ending"],
                "Cash-flow opening cash equals the previous fiscal year's closing cash")
    return checks


def build(rows: list[dict[str, str]], sources: list[dict]) -> tuple[dict[str, Any], dict[str, Any]]:
    errors = validate_records(rows, sources)
    if errors:
        raise ValueError("\n".join(errors))
    rows = sorted(rows, key=lambda row: (int(row["fiscal_year"]), ("IS", "BS", "CF", "EQ", "CF_NOTE").index(row["statement"])))
    years: dict[str, dict[str, dict[str, Decimal]]] = defaultdict(lambda: defaultdict(dict))
    observations = []
    for row in rows:
        value = Decimal(row["value"])
        years[row["fiscal_year"]][row["statement"]][row["metric"]] = value
        typed = dict(row)
        typed.update(fiscal_year=int(row["fiscal_year"]), value=number(value),
                     printed_page=int(row["printed_page"]), pdf_page=int(row["pdf_page"]))
        observations.append(typed)
    checks = statement_checks(years)
    failed = [check for check in checks if not check["passed"]]
    if failed:
        raise ValueError("Statement reconciliation failed: " + json.dumps(failed))
    structured = {
        "as_of": AS_OF, "observations": observations,
        "years": {year: {statement: {metric: number(value) for metric, value in metrics.items()}
                         for statement, metrics in statements.items()} for year, statements in years.items()},
    }
    report = {
        "as_of": AS_OF, "observation_count": len(rows),
        "source_count": len({row["source_id"] for row in rows}),
        "passed": True, "provenance_errors": errors, "checks": checks,
        "notes": [
            "Exact checks use unrounded reported CAD-thousand observations.",
            "Absent optional face lines are not inserted into the observation ledger.",
            "Expense-style negative equity earnings entries retain their reported signs.",
            "Supplemental lease interest is included in reported lease payments and is not deducted again.",
            "Historical reconciliation does not establish forecast or valuation readiness.",
        ],
    }
    return structured, report


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--is-bs", type=Path, help="Checked IS/BS/EQ source extraction CSV")
    parser.add_argument("--cash-flow", type=Path, help="Checked cash-flow source extraction CSV")
    parser.add_argument("--cash-flow-notes", type=Path, help="Optional checked cash-flow-note CSV on refresh")
    args = parser.parse_args()
    if bool(args.is_bs) != bool(args.cash_flow):
        parser.error("Supply both --is-bs and --cash-flow for a source refresh")
    if args.cash_flow_notes and not args.is_bs:
        parser.error("--cash-flow-notes is available only with a source refresh")
    ledger = ROOT / "data/processed/financial_statements.csv"
    rows = read_csv(args.is_bs) + read_csv(args.cash_flow) if args.is_bs else read_csv(ledger)
    if args.cash_flow_notes:
        rows.extend(read_csv(args.cash_flow_notes))
    sources = json.loads((ROOT / "data/source_register.json").read_text())
    structured, report = build(rows, sources)
    if args.is_bs:
        ledger.parent.mkdir(parents=True, exist_ok=True)
        with ledger.open("w", newline="", encoding="utf-8") as file:
            writer = csv.DictWriter(file, fieldnames=FIELDS)
            writer.writeheader()
            writer.writerows(rows)
    (ROOT / "data/processed/financial_statements.json").write_text(json.dumps(structured, indent=2) + "\n")
    (ROOT / "reports/historical_statement_checks.json").write_text(json.dumps(report, indent=2) + "\n")
    print(f"Validated {len(rows)} observations; {len(report['checks'])} statement checks passed.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
