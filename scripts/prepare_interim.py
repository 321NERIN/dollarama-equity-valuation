"""Validate and structure the reported 39-week FY2027 interim statements."""

from __future__ import annotations

import json
from datetime import date
from decimal import Decimal, InvalidOperation

from prepare_financials import (
    AS_OF, ROOT, CF_CONTROLS, CF_FINANCING, CF_INVESTING, CF_OPERATING,
    number, read_csv,
)

PERIOD_END = "2026-11-01"
WEEKS = 39
FISCAL_YEAR = 2027
STATEMENTS = ("IS", "BS", "CF", "EQ", "CF_NOTE")
INTERIM_FINANCING = CF_FINANCING | {"treasury_dividends_received"}


def validate_records(rows: list[dict], sources: list[dict]) -> list[str]:
    registry = {source["source_id"]: source for source in sources}
    seen, errors = set(), []
    for row_number, row in enumerate(rows, 2):
        prefix = f"Interim ledger line {row_number}"
        try:
            value = Decimal(row["value"])
            year = int(row["fiscal_year"])
            end = date.fromisoformat(row["period_end"])
            printed_page, pdf_page = int(row["printed_page"]), int(row["pdf_page"])
            if not value.is_finite():
                raise ValueError("non-finite observation")
        except (ValueError, InvalidOperation, KeyError) as exc:
            errors.append(f"{prefix}: invalid number, period or page ({exc})")
            continue
        if year != FISCAL_YEAR or end.isoformat() != PERIOD_END:
            errors.append(f"{prefix}: not the defined FY2027 39-week reporting period")
        if row["statement"] not in STATEMENTS:
            errors.append(f"{prefix}: unsupported statement identifier")
        key = (row["statement"], row["metric"])
        if key in seen:
            errors.append(f"{prefix}: duplicate statement/metric {key}")
        seen.add(key)
        expected_currency = {
            "CAD_thousands": "CAD", "CAD_per_share": "CAD",
            "shares_thousands": "", "shares": "",
        }.get(row["unit"])
        if expected_currency is None or row["currency"] != expected_currency:
            errors.append(f"{prefix}: invalid unit/currency combination")
        if not all(row[field] for field in ("metric", "label", "source_section", "status")):
            errors.append(f"{prefix}: missing metric, label, source location or review status")
        if row["statement"] == "CF" and row["metric"] not in (
            CF_OPERATING | CF_INVESTING | INTERIM_FINANCING | CF_CONTROLS
        ):
            errors.append(f"{prefix}: unclassified cash-flow line {row['metric']}")
        source = registry.get(row["source_id"])
        if source is None:
            errors.append(f"{prefix}: unregistered source ID")
            continue
        if row["source_url"] != source["url"]:
            errors.append(f"{prefix}: URL differs from registered source")
        if source.get("period_end") != PERIOD_END:
            errors.append(f"{prefix}: source does not cover the defined interim period")
        if not source.get("pdf_pages") or not 1 <= pdf_page <= source["pdf_pages"] or printed_page < 1:
            errors.append(f"{prefix}: invalid source page reference")
        if not source.get("published_date") or source["published_date"] > AS_OF:
            errors.append(f"{prefix}: missing publication date or publication after cutoff")
    if {row["statement"] for row in rows} != set(STATEMENTS):
        errors.append("Expected IS, BS, CF, EQ and CF_NOTE interim observations")
    return errors


def reconciliation_checks(statements: dict, annual: dict) -> list[dict]:
    checks = []
    income, balance, cash, equity, note = (statements[name] for name in STATEMENTS)
    opening = annual["years"]["2026"]
    opening_bs = {key: Decimal(str(value)) for key, value in opening["BS"].items()}
    opening_eq = {key: Decimal(str(value)) for key, value in opening["EQ"].items()}

    def add(name: str, residual: Decimal, definition: str, unit: str = "CAD_thousands") -> None:
        checks.append({"check": name, "residual": number(residual), "unit": unit,
                       "passed": residual == 0, "definition": definition})

    # Omitted optional source lines are excluded only from component sums.
    # No absent observation is inserted into the committed dataset or JSON.
    def component_sum(data: dict, keys) -> Decimal:
        return sum((data[key] for key in keys if key in data), Decimal(0))

    add("gross_profit", income["revenue"] - income["cost_of_sales"] - income["gross_profit"],
        "Sales less cost of sales equals reported gross profit")
    add("operating_income", income["gross_profit"] - income["sga"]
        - income["depreciation_amortization_is"] - income["equity_accounted_earnings_raw"]
        - income["operating_income"], "Reported expense-style components reconcile to operating income")
    add("earnings_before_tax", income["operating_income"] - income["net_financing_costs"]
        - income["equity_derivative_gain_raw"] - income["earnings_before_tax"],
        "Operating income less financing costs and raw derivative entry equals pretax earnings")
    add("net_income", income["earnings_before_tax"] - income["income_taxes"] - income["net_income"],
        "Pretax earnings less income taxes equals net earnings")
    add("other_comprehensive_income", component_sum(income, {key for key in income if key.startswith("oci_")})
        - income["other_comprehensive_income"], "Individual OCI components equal reported OCI")
    add("total_comprehensive_income", income["net_income"] + income["other_comprehensive_income"]
        - income["total_comprehensive_income"], "Net earnings plus OCI equals total comprehensive income")

    add("current_assets", component_sum(balance, (
        "cash", "accounts_receivable", "income_taxes_receivable", "prepaid_expenses",
        "inventories", "current_derivative_assets",
    )) - balance["total_current_assets"], "Current-asset face components equal reported subtotal")
    add("total_assets", balance["total_current_assets"] + component_sum(balance, (
        "right_of_use_assets", "ppe", "intangible_assets", "goodwill", "equity_accounted_investments",
        "equity_derivative_asset", "deferred_tax_assets", "other_noncurrent_assets",
    )) - balance["total_assets"], "Current and noncurrent asset components equal reported total assets")
    add("current_liabilities", component_sum(balance, (
        "accounts_payable_accruals", "dividend_payable", "current_derivative_liabilities",
        "income_taxes_payable", "current_debt", "current_lease_liabilities",
    )) - balance["total_current_liabilities"], "Current-liability components equal reported subtotal")
    add("total_liabilities", balance["total_current_liabilities"] + component_sum(balance, (
        "noncurrent_provisions_other", "noncurrent_debt", "noncurrent_lease_liabilities",
        "deferred_tax_liabilities",
    )) - balance["total_liabilities"], "Current and noncurrent liability components equal reported total")
    add("total_equity", component_sum(balance, (
        "share_capital", "treasury_shares", "contributed_surplus", "retained_earnings", "aoci",
    )) - balance["total_equity"], "Equity components equal reported total equity")
    add("balance_sheet", balance["total_assets"] - balance["total_liabilities"] - balance["total_equity"],
        "Total assets equal total liabilities plus equity")
    add("face_liabilities_equity", balance["total_liabilities"] + balance["total_equity"]
        - balance["total_liabilities_equity"], "Liabilities and equity equal the reported face total")

    add("cash_before_working_capital", component_sum(cash, CF_OPERATING) - cash["cash_before_working_capital"],
        "Net income plus noncash/financing adjustments equals the operating subtotal")
    add("cash_flow_operations", cash["cash_before_working_capital"] + cash["working_capital_change"]
        - cash["cash_flow_operations"], "Operating subtotal plus working-capital cash change equals CFO")
    add("cash_flow_investing", component_sum(cash, CF_INVESTING) - cash["cash_flow_investing"],
        "Signed investing cash flows equal reported CFI")
    add("cash_flow_financing", component_sum(cash, INTERIM_FINANCING) - cash["cash_flow_financing"],
        "Financing cash flows include treasury dividends received and exclude supplemental lease interest")
    add("cash_change", cash["cash_flow_operations"] + cash["cash_flow_investing"]
        + cash["cash_flow_financing"] - cash["cash_change"], "CFO plus CFI plus CFF equals reported cash change")
    add("cash_rollforward", cash["cash_beginning"] + cash["cash_change"] - cash["cash_ending"],
        "Opening cash plus reported change equals closing cash")
    add("cross_statement_net_income", income["net_income"] - cash["net_income"],
        "Income-statement net earnings equal the cash-flow starting net earnings")
    add("cross_statement_cash", balance["cash"] - cash["cash_ending"],
        "Interim balance-sheet cash equals cash-flow closing cash")
    add("cash_opening_to_annual", cash["cash_beginning"] - opening_bs["cash"],
        "Interim opening cash equals audited FY2026 closing cash")
    add("working_capital_note_components", component_sum(note, (
        "wc_accounts_receivable", "wc_prepaid_expenses", "wc_inventories",
        "wc_accounts_payable_accrued", "wc_income_taxes_payable",
    )) - note["wc_total"], "Working-capital note components equal reported note total")
    add("working_capital_note_to_face", note["wc_total"] - cash["working_capital_change"],
        "Working-capital note total equals cash-flow face amount")

    add("common_share_rollforward", equity["common_shares_opening"] + equity["common_shares_repurchase"]
        + equity["common_shares_issued"] - equity["common_shares_outstanding"],
        "Opening shares less repurchases plus issuances equals closing common shares", "shares")
    add("common_share_opening_to_annual", equity["common_shares_opening"] - opening_eq["common_shares_outstanding"],
        "Interim opening common shares equal audited FY2026 closing shares", "shares")
    add("share_capital_rollforward", opening_bs["share_capital"] + equity["repurchase_share_capital"]
        + equity["shares_issued_equity"] + equity["option_reclassification_share_capital"] - balance["share_capital"],
        "Opening share capital plus reported changes equals closing share capital")
    add("treasury_shares_rollforward", opening_bs["treasury_shares"] + equity["treasury_dividends_received"]
        - balance["treasury_shares"], "Opening treasury shares plus treasury dividends equals closing balance")
    add("contributed_surplus_rollforward", opening_bs["contributed_surplus"] + equity["sbc_net_tax"]
        + equity["option_reclassification_contributed_surplus"] + equity["psu_settlement_contributed_surplus"]
        - balance["contributed_surplus"], "Opening contributed surplus plus reported changes equals closing balance")
    add("retained_earnings_rollforward", opening_bs["retained_earnings"] + equity["equity_net_income"]
        + equity["dividends_declared"] + equity["repurchase_retained_earnings"]
        + equity["psu_settlement_retained_earnings"] - balance["retained_earnings"],
        "Opening retained earnings plus earnings, dividends, repurchases and PSU changes equals closing balance")
    add("aoci_rollforward", opening_bs["aoci"] + equity["equity_oci"]
        + equity["hedge_transfer_to_inventory"] - balance["aoci"],
        "Opening AOCI plus OCI and hedge transfer equals closing AOCI")
    add("total_equity_rollforward", opening_bs["total_equity"] + component_sum(equity, (
        "equity_net_income", "equity_oci", "hedge_transfer_to_inventory", "dividends_declared",
        "repurchase_total_equity", "treasury_dividends_received", "sbc_net_tax", "shares_issued_equity",
        "psu_settlement_total_equity",
    )) - balance["total_equity"], "Opening equity plus reported net equity changes equals closing total equity")
    add("dividend_payable_rollforward", opening_bs["dividend_payable"] - equity["dividends_declared"]
        + cash["dividends_paid"] - balance["dividend_payable"],
        "Opening dividend payable plus declared dividends less paid dividends equals closing payable")
    add("equity_net_income_to_is", equity["equity_net_income"] - income["net_income"],
        "Statement-of-equity net income equals income-statement net income")
    add("equity_oci_to_is", equity["equity_oci"] - income["other_comprehensive_income"],
        "Statement-of-equity OCI equals income-statement OCI")
    add("treasury_dividends_to_cash_flow", equity["treasury_dividends_received"] - cash["treasury_dividends_received"],
        "Treasury dividends received agree between equity and cash-flow statements")
    return checks


def build(rows: list[dict], sources: list[dict], annual: dict) -> tuple[dict, dict]:
    errors = validate_records(rows, sources)
    if errors:
        raise ValueError("\n".join(errors))
    statements: dict[str, dict[str, Decimal]] = {name: {} for name in STATEMENTS}
    observations = []
    for row in rows:
        value = Decimal(row["value"])
        statements[row["statement"]][row["metric"]] = value
        typed = dict(row)
        typed.update(fiscal_year=int(row["fiscal_year"]), value=number(value),
                     printed_page=int(row["printed_page"]), pdf_page=int(row["pdf_page"]))
        observations.append(typed)
    checks = reconciliation_checks(statements, annual)
    failures = [check for check in checks if not check["passed"]]
    if failures:
        raise ValueError("Interim reconciliation failed: " + json.dumps(failures))
    structured = {
        "as_of": AS_OF, "period_end": PERIOD_END, "weeks": WEEKS,
        "observations": observations,
        "statements": {statement: {metric: number(value) for metric, value in values.items()}
                       for statement, values in statements.items()},
    }
    report = {
        "as_of": AS_OF, "period_end": PERIOD_END, "weeks": WEEKS,
        "observation_count": len(rows), "passed": True, "provenance_errors": errors,
        "checks": checks,
        "notes": [
            "Interim statements are unaudited and cover 39 weeks for flow measures.",
            "Balance-sheet values are reported quarter-end stocks, not 39-week sums.",
            "Opening-balance checks use the committed audited FY2026 ledger.",
            "Supplemental lease interest is already included in lease cash payments.",
            "No missing observation is replaced by an invented zero.",
        ],
    }
    return structured, report


def main() -> int:
    rows = read_csv(ROOT / "data/processed/interim_financials.csv")
    sources = json.loads((ROOT / "data/source_register.json").read_text())
    annual = json.loads((ROOT / "data/processed/financial_statements.json").read_text())
    structured, report = build(rows, sources, annual)
    (ROOT / "data/processed/interim_financials.json").write_text(json.dumps(structured, indent=2) + "\n")
    (ROOT / "reports/interim_statement_checks.json").write_text(json.dumps(report, indent=2) + "\n")
    print(f"Validated {len(rows)} interim observations; {len(report['checks'])} exact checks passed.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
