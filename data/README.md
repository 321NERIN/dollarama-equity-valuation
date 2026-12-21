# Data definitions and provenance

`source_register.json` identifies official documents reviewed. `processed/historical_key_metrics.csv` holds seven selected annual metrics for FY2022–FY2026 plus the originally published FY2025 capex. It is not a complete three-statement ledger.

| Field | Meaning |
| --- | --- |
| `fiscal_year`, `period_end`, `weeks` | Issuer fiscal year, closing date and reported weeks |
| `metric`, `value`, `unit` | Metric identifier, reported value and unit |
| `currency`, `scope` | Currency for monetary values; consolidated or Canadian scope |
| `classification`, `reported_or_derived` | Historical versus forecast; reported versus calculated |
| `source_id`, `source_url` | Registered source and direct official URL |
| `printed_page`, `pdf_page` | One-based printed and PDF page numbers |
| `source_section` | Table, note or heading |
| `supporting_source_ids` | Additional registered sources explaining classification or revisions |
| `status`, `notes` | Review status, qualifications and unresolved issues |

| Metric | Unit | Definition |
| --- | --- | --- |
| `revenue` | CAD thousands | Consolidated sales |
| `net_income` | CAD thousands | Consolidated net earnings, including equity-accounted earnings |
| `cash_flow_operations` | CAD thousands | Net cash from operations, using documented presentation |
| `capital_expenditures` | CAD thousands | Issuer capex; unresolved FY2025 comparative is flagged |
| `capital_expenditures_original` | CAD thousands | Originally published FY2025 capex |
| `canada_store_count` | Stores | Canadian stores at period end |
| `canada_comparable_sales_growth` | Percent | Issuer Canadian comparable-sales growth |
| `gross_margin` | Percent | Consolidated gross margin, rounded as disclosed |

`4.6` in a percent field means `4.6%`; divide by 100 when a model requires a rate. Divide CAD thousands by 1,000 for CAD millions. Canada-only store counts cannot by themselves explain consolidated revenue after Australia enters consolidation.

Read [the quality log](../docs/data_quality.md) before using the observations. The offline check covers sources, dates, units, page bounds and selected-metric coverage. It does not attest that statements balance. `--valuation-ready` fails while issues remain.

```bash
python3 scripts/validate_data.py
python3 scripts/build_historical_report.py
```

Market prices, WACC, beta, terminal growth, peer multiples and target prices remain unset. Missing values are not zero. Local archival timestamps and digests are created only after a successful download.
