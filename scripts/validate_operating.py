"""Validate operating-source inputs and reconcile their reported accounting scope."""

from __future__ import annotations

import json
from datetime import date
from decimal import Decimal, InvalidOperation

from prepare_financials import AS_OF, ROOT, number

SCOPES = {"Canada", "Australia", "Consolidated"}
UNITS = {"CAD_thousands": "CAD", "stores": "", "percent": ""}


def read_json(relative: str) -> dict | list:
    return json.loads((ROOT / relative).read_text())


def validate_sources(rows: list[dict], registry: dict, classification: str) -> list[str]:
    errors, seen = [], set()
    for index, row in enumerate(rows, 1):
        label = f"{classification} observation {index}"
        key = (row.get("fiscal_year"), row.get("period_end"), row.get("scope"), row.get("metric"))
        if key in seen:
            errors.append(f"{label}: duplicate fiscal period/scope/metric")
        seen.add(key)
        try:
            end = date.fromisoformat(row["period_end"])
            if end > date.fromisoformat(AS_OF):
                errors.append(f"{label}: historical period exceeds cutoff")
            value = None if row.get("value") is None else Decimal(str(row["value"]))
            if value is not None and not value.is_finite():
                raise ValueError("non-finite value")
            if value is None and not (row.get("notes") and any(
                marker in row.get("status", "") for marker in ("missing", "unavailable", "not_disclosed")
            )):
                errors.append(f"{label}: null value needs a documented missing-data status")
            if row["scope"] not in SCOPES or row["classification"] != classification:
                errors.append(f"{label}: invalid scope or classification")
            if row["unit"] not in UNITS or row.get("currency") != UNITS.get(row["unit"]):
                errors.append(f"{label}: invalid unit/currency combination")
            if value is not None and row["unit"] == "stores" and (
                value < 0 or value != value.to_integral_value()
            ):
                errors.append(f"{label}: store count must be a nonnegative integer")
            if value is not None and row["unit"] == "percent" and not -100 <= value <= 100:
                errors.append(f"{label}: percentage outside plausible percentage units")
            if row["reported_or_derived"] not in {"reported", "derived"}:
                errors.append(f"{label}: missing reported/derived designation")
            if row["reported_or_derived"] == "derived" and not row.get("formula"):
                errors.append(f"{label}: derived value needs its explicit formula")
            if row.get("formula") and row["reported_or_derived"] != "derived":
                errors.append(f"{label}: calculated formula must be explicitly labeled derived")
            if "derived" in row["metric"] and row["reported_or_derived"] != "derived":
                errors.append(f"{label}: derived metric is mislabeled as reported")
            if row.get("raw_value") is not None and not row.get("transformation"):
                errors.append(f"{label}: normalized raw observation needs its transformation")
            if row.get("transformation", "").startswith("Negate") and value != -Decimal(str(row["raw_value"])):
                errors.append(f"{label}: signed-source normalization does not match raw value")
            if classification == "historical_interim" and (
                row.get("period_start") != "2026-02-02" or int(row.get("weeks", 0)) != 39
            ):
                errors.append(f"{label}: interim input is not the defined 39-week period")
        except (KeyError, ValueError, InvalidOperation, TypeError) as exc:
            errors.append(f"{label}: invalid observation metadata ({exc})")
            continue
        errors.extend(validate_source_location(row, registry, label))
        if not row.get("source_url"):
            errors.append(f"{label}: missing source URL")
        source = registry.get(row.get("source_id"))
        if source and source.get("period_end") and row["period_end"] > source["period_end"]:
            errors.append(f"{label}: historical observation ends after source reporting period")
        supporting = row.get("supporting_source_ids", [])
        if isinstance(supporting, str):
            supporting = [item for item in supporting.split(";") if item]
        for source_id in supporting:
            if source_id not in registry:
                errors.append(f"{label}: unregistered supporting source {source_id}")
    return errors


def validate_source_location(row: dict, registry: dict, label: str) -> list[str]:
    errors = []
    source = registry.get(row.get("source_id"))
    if source is None:
        return [f"{label}: unregistered source"]
    if row.get("source_url", row.get("url")) not in (None, source["url"]):
        errors.append(f"{label}: URL differs from registered source")
    if "source_url" in row and not row["source_url"]:
        errors.append(f"{label}: missing source URL")
    try:
        if not source.get("published_date"):
            errors.append(f"{label}: numerical source needs a publication date")
        elif date.fromisoformat(source["published_date"]) > date.fromisoformat(AS_OF):
            errors.append(f"{label}: source publication exceeds information cutoff")
        if not 1 <= int(row["pdf_page"]) <= int(source["pdf_pages"]) or int(row["printed_page"]) < 1:
            errors.append(f"{label}: page outside registered source")
        for page in row.get("supporting_pages", []):
            if not 1 <= int(page) <= int(source["pdf_pages"]):
                errors.append(f"{label}: supporting page outside registered source")
    except (KeyError, ValueError, TypeError) as exc:
        errors.append(f"{label}: invalid source date or page metadata ({exc})")
    return errors


def build_report(operating: dict, interim_operating: dict, sources: list[dict], annual: dict, interim: dict) -> dict:
    registry = {source["source_id"]: source for source in sources}
    annual_rows, interim_rows = operating["observations"], interim_operating["observations"]
    errors = validate_sources(annual_rows, registry, "historical")
    errors += validate_sources(interim_rows, registry, "historical_interim")
    for name, payload in (("annual", operating), ("interim", interim_operating)):
        if payload.get("reviewed_as_of", AS_OF) > AS_OF:
            errors.append(f"{name}: review date exceeds cutoff")
    for source_id, url in operating.get("source_urls", {}).items():
        if source_id not in registry or registry[source_id]["url"] != url:
            errors.append(f"Source URL map differs from registry for {source_id}")
    guidance = operating.get("guidance", [])
    guidance_keys = set()
    for row in guidance:
        label = f"Guidance {row.get('scope')} {row.get('metric')}"
        key = (row.get("fiscal_year"), row.get("scope"), row.get("metric"))
        if key in guidance_keys:
            errors.append(f"{label}: duplicate guidance")
        guidance_keys.add(key)
        errors.extend(validate_source_location(row, registry, label))
        if not row.get("source_url"):
            errors.append(f"{label}: missing source URL")
        source = registry.get(row.get("source_id"), {})
        try:
            as_of = date.fromisoformat(row["as_of_date"])
            end = date.fromisoformat(row["period_end"])
            if as_of > date.fromisoformat(AS_OF) or end < as_of:
                errors.append(f"{label}: invalid guidance timing")
            if source.get("published_date") and source["published_date"] > row["as_of_date"]:
                errors.append(f"{label}: guidance date predates source publication")
            if row["classification"] != "management_guidance" or row["scope"] not in SCOPES:
                errors.append(f"{label}: invalid classification or scope")
            if "lower" in row or "upper" in row:
                lower, upper = Decimal(str(row["lower"])), Decimal(str(row["upper"]))
                if not lower.is_finite() or not upper.is_finite() or lower > upper:
                    errors.append(f"{label}: invalid lower/upper bounds")
                if row["unit"] not in UNITS:
                    errors.append(f"{label}: invalid guidance units")
                if row["unit"] == "percent" and not -100 <= lower <= upper <= 100:
                    errors.append(f"{label}: guidance percentage bounds use inconsistent units")
                if row["unit"] == "stores" and (
                    lower < 0 or lower != lower.to_integral_value() or upper != upper.to_integral_value()
                ):
                    errors.append(f"{label}: store-count guidance must use nonnegative integers")
            elif not row.get("value_text"):
                errors.append(f"{label}: missing numerical bounds or qualitative outlook")
        except (KeyError, ValueError, InvalidOperation, TypeError) as exc:
            errors.append(f"{label}: malformed guidance ({exc})")
    if errors:
        return {"as_of": AS_OF, "passed": False, "provenance_errors": errors, "checks": []}

    checks = []
    indexed = {(int(r["fiscal_year"]), r["scope"], r["metric"]): r["value"]
               for r in annual_rows + interim_rows}

    def get(year: int, metric: str, scope: str = "Consolidated") -> Decimal:
        value = indexed[(year, scope, metric)]
        if value is None:
            raise ValueError(f"Missing input: FY{year} {scope} {metric}")
        return Decimal(str(value))

    def face(year: int, statement: str, metric: str) -> Decimal:
        values = annual["years"][str(year)] if year <= 2026 else interim["statements"]
        return Decimal(str(values[statement][metric]))

    def add(year: int, name: str, residual: Decimal, definition: str, unit: str = "CAD_thousands") -> None:
        checks.append({"fiscal_year": year, "check": name, "residual": number(residual),
                       "unit": unit, "passed": residual == 0, "definition": definition})

    mappings = {
        "revenue": "revenue", "cost_of_sales": "cost_of_sales", "gross_profit": "gross_profit",
        "sga": "sga", "standalone_da": "depreciation_amortization_is",
        "equity_accounted_income_raw": "equity_accounted_earnings_raw",
        "operating_income": "operating_income", "derivative_gain_raw": "equity_derivative_gain_raw",
        "net_financing_costs": "net_financing_costs", "income_tax_expense": "income_taxes", "net_income": "net_income",
    }
    for year in (2026, 2027):
        for metric, reported_metric in mappings.items():
            add(year, f"segments_to_consolidated_{metric}", get(year, metric, "Canada")
                + get(year, metric, "Australia") - face(year, "IS", reported_metric),
                "Canadian plus Australian segment observations equal the corresponding consolidated statement amount")
        add(year, "segment_cash_capex", get(year, "capital_expenditures", "Canada")
            + get(year, "capital_expenditures", "Australia") + face(year, "CF", "ppe_additions")
            + face(year, "CF", "intangible_additions"), "Segment capex equals cash PP&E and intangible additions")
        add(year, "segment_cogs_da", get(year, "cost_of_sales_da", "Canada")
            + get(year, "cost_of_sales_da", "Australia") + face(year, "IS", "depreciation_amortization_is")
            - face(year, "CF", "depreciation_amortization_total"), "Segment cost-of-sales D&A plus standalone D&A equals total D&A")
        add(year, "segment_reported_ebitda", get(year, "ebitda_reported", "Canada")
            + get(year, "ebitda_reported", "Australia") - face(year, "IS", "operating_income")
            - face(year, "CF", "depreciation_amortization_total") + face(year, "IS", "equity_derivative_gain_raw"),
            "Reported EBITDA reconciles to EBIT plus all D&A and the unrealized equity-derivative gain")
        for scope in ("Canada", "Australia"):
            add(year, f"{scope}_gross_profit", get(year, "revenue", scope) - get(year, "cost_of_sales", scope)
                - get(year, "gross_profit", scope), "Segment sales less cost of sales equals gross profit")
            add(year, f"{scope}_operating_income", get(year, "gross_profit", scope) - get(year, "sga", scope)
                - get(year, "standalone_da", scope) - get(year, "equity_accounted_income_raw", scope)
                - get(year, "operating_income", scope), "Expense-style segment components reconcile to operating income")
            add(year, f"{scope}_net_income", get(year, "operating_income", scope) - get(year, "derivative_gain_raw", scope)
                - get(year, "net_financing_costs", scope) - get(year, "income_tax_expense", scope)
                - get(year, "net_income", scope), "Segment operating income, financing, derivative and tax entries reconcile to net income")

    for year in range(2022, 2027):
        decomposition = get(year, "rou_depreciation_expense") + get(year, "ppe_depreciation_expense")
        decomposition += get(year, "intangible_amortization_expense")
        add(year, "da_components_to_derived", decomposition - get(year, "total_da_derived"),
            "ROU depreciation, PP&E depreciation and intangible amortization equal the explicitly derived total")
        add(year, "da_components_to_cash_flow", decomposition - face(year, "CF", "depreciation_amortization_total"),
            "Asset-note D&A components equal the cash-flow D&A addback")
    add(2027, "da_decomposition", get(2027, "rou_depreciation_expense")
        + get(2027, "ppe_depreciation_expense_derived") + get(2027, "intangible_amortization_expense")
        - get(2027, "total_da"), "YTD ROU, derived PP&E and intangible D&A sum to reported total D&A")
    add(2027, "da_total_to_cash_flow", get(2027, "total_da") - face(2027, "CF", "depreciation_amortization_total"),
        "YTD operating D&A input equals the cash-flow reported addback")
    add(2027, "standalone_da_components", get(2027, "standalone_ppe_rou_depreciation")
        + get(2027, "intangible_amortization_expense") - get(2027, "standalone_da"),
        "Standalone depreciation plus standalone amortization equals the income-statement D&A line")
    add(2027, "da_cost_of_sales_and_standalone", get(2027, "cost_of_sales_da")
        + get(2027, "standalone_da") - get(2027, "total_da"), "Cost-of-sales and standalone D&A equal total D&A")

    for year in range(2022, 2028):
        components = ("lease_liabilities_opening", "lease_additions", "lease_interest",
                      "lease_other_adjustments", "lease_cash_payments")
        total = sum((get(year, metric) for metric in components), Decimal(0))
        # Acquisition/FX rows are absent from the earlier source rollforwards.
        # Include only the additional components actually present in the ledger.
        for optional in ("lease_liabilities_acquired", "lease_fx"):
            if (year, "Consolidated", optional) in indexed:
                total += get(year, optional)
        add(year, "lease_liability_rollforward", total - get(year, "lease_liabilities_closing"),
            "Opening lease liability plus reported additions, interest and adjustments less cash payments equals closing liability")
        add(year, "lease_liability_to_balance_sheet", get(year, "lease_liabilities_closing")
            - face(year, "BS", "current_lease_liabilities") - face(year, "BS", "noncurrent_lease_liabilities"),
            "Lease-note closing liability equals current and noncurrent balance-sheet liabilities")
        add(year, "lease_cash_to_cash_flow", get(year, "lease_cash_payments") - face(year, "CF", "lease_payments"),
            "Lease-note signed cash payment equals the cash-flow face amount")
        supplemental = face(year, "CF", "lease_interest_paid_supplemental")
        add(year, "lease_interest_to_supplemental", get(year, "lease_interest")
            - (supplemental if year <= 2026 else -supplemental),
            "Lease interest agrees with the supplemental cash-flow disclosure after its documented sign convention")
    for year in (2026, 2027):
        total = sum((get(year, metric) for metric in (
            "rou_assets_opening", "rou_additions", "rou_initial_direct_costs", "rou_other_adjustments", "rou_fx",
        )), Decimal(0)) - get(year, "rou_depreciation_expense")
        if (year, "Consolidated", "rou_assets_acquired") in indexed:
            total += get(year, "rou_assets_acquired")
        add(year, "rou_asset_rollforward", total - get(year, "rou_assets_closing"),
            "Reported ROU asset additions and adjustments less depreciation reconcile opening to closing assets")
        add(year, "rou_asset_to_balance_sheet", get(year, "rou_assets_closing") - face(year, "BS", "right_of_use_assets"),
            "Lease-note closing ROU assets equal the balance-sheet asset")
        financing = sum((get(year, metric) for metric in (
            "long_term_debt_interest_expense", "lease_interest_expense", "short_term_interest_expense",
            "banking_fees_other_interest", "interest_revenue",
        )), Decimal(0))
        add(year, "financing_cost_components", financing - get(year, "net_financing_costs"),
            "Reported financing-cost components including negative interest revenue equal net financing costs")
        add(year, "financing_costs_to_is", get(year, "net_financing_costs") - face(year, "IS", "net_financing_costs"),
            "Operating-note financing costs equal the income-statement total")
        add(year, "debt_book_to_bs", get(year, "total_debt_book") - face(year, "BS", "current_debt")
            - face(year, "BS", "noncurrent_debt"), "Book borrowings exclude lease liabilities and equal the balance-sheet debt components")

    bridge = operating["capex_bridge"]
    for label in ("original_source", "latest_source"):
        errors.extend(validate_source_location(bridge[label], registry, f"Capex bridge {label}"))
    if bridge.get("classification") != "analyst_arithmetic_reconciliation":
        errors.append("Capex bridge must be identified as an analyst calculation")
    bridge_rows = {row["metric"]: row for row in bridge["rows"]}
    for vintage in ("original", "latest"):
        add(2025, f"capex_bridge_{vintage}_components", Decimal(str(bridge_rows["ppe_cash_additions"][vintage]))
            + Decimal(str(bridge_rows["intangible_cash_additions"][vintage]))
            - Decimal(str(bridge_rows["capital_expenditures_derived"][vintage])),
            "PP&E and intangible cash additions sum to cash capex for each disclosed vintage")
    delta = lambda metric: Decimal(str(bridge_rows[metric]["latest"])) - Decimal(str(bridge_rows[metric]["original"]))
    add(2025, "capex_bridge_investing_financing_offset", delta("cash_flow_investing") + delta("cash_flow_financing"),
        "Investing and financing presentation differences offset without creating cash")
    add(2025, "capex_bridge_cash_unchanged", delta("cash_change"), "Cash change is unchanged between disclosure vintages")
    add(2025, "capex_bridge_latest_to_cf", Decimal(str(bridge_rows["capital_expenditures_derived"]["latest"]))
        + face(2025, "CF", "ppe_additions") + face(2025, "CF", "intangible_additions"),
        "Latest comparative capex equals the annual ledger's cash additions")
    bs_bridge = operating["interim_comparative_bs_bridge"]
    if bs_bridge.get("classification") != "analyst_arithmetic_reconciliation":
        errors.append("Comparative BS bridge must be identified as an analyst calculation")
    for label in ("original_source", "latest_source"):
        errors.extend(validate_source_location(bs_bridge[label], registry, f"BS bridge {label}"))
    for row in bs_bridge["rows"]:
        if row["original"] is not None:
            add(2026, f"comparative_bs_bridge_{row['metric']}", Decimal(str(row["latest"]))
                - Decimal(str(row["original"])) - Decimal(str(row["change"])),
                "Observed latest minus original presentation equals the explicitly calculated change")

    return {
        "as_of": AS_OF, "annual_observation_count": len(annual_rows),
        "interim_observation_count": len(interim_rows), "guidance_count": len(guidance),
        "registered_source_count": len(registry), "passed": not errors and all(check["passed"] for check in checks),
        "provenance_errors": errors, "checks": checks,
        "coverage_notes": [
            "Five annual lease-liability rolls and the 39-week interim lease-liability roll are checked.",
            "Five annual D&A decompositions and the 39-week decomposition are checked.",
            "ROU asset rolls are checked for FY2026 and the 39-week interim period only. Earlier asset-roll components are not supplied.",
            "Future guidance period ends are permitted only with an as-of/publication date at or before the information cutoff.",
            "Original nulls in comparative bridges remain unavailable. They are not interpreted as reported zeros.",
            "The capex classification explanation is an analyst inference. The arithmetic bridge does not establish an issuer narrative confirmation.",
        ],
    }


def main() -> int:
    report = build_report(
        read_json("data/processed/operating_inputs.json"), read_json("data/processed/interim_operating_inputs.json"),
        read_json("data/source_register.json"), read_json("data/processed/financial_statements.json"),
        read_json("data/processed/interim_financials.json"),
    )
    (ROOT / "reports/operating_input_checks.json").write_text(json.dumps(report, indent=2) + "\n")
    failures = report["provenance_errors"] + [check for check in report["checks"] if not check["passed"]]
    for failure in failures:
        print("FAILED:", failure)
    print(f"Checked {report.get('annual_observation_count', 0)} annual and "
          f"{report.get('interim_observation_count', 0)} interim inputs; "
          f"{len(report['checks'])} accounting checks; passed={report['passed']}.")
    return int(not report["passed"])


if __name__ == "__main__":
    raise SystemExit(main())
