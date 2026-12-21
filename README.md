# Dollarama equity valuation

A source-documented equity research project on Dollarama Inc. (TSX: DOL), combining operating analysis, a linked financial model, discounted cash flow and comparable-company valuation.

**Current checkpoint: historical data and modeling design.** The valuation, target price and investment recommendation are pending. This repository does not yet contain a completed DCF, Excel model or investment report.

Research information cutoff: **December 21, 2026**. The latest completed annual period is FY2026; FY2027 Q3 is a separate interim update. Publication dates and financial period ends are kept separate. [Official reporting index](https://www.dollarama.com/en-CA/corp/financial-reporting).

## Start here

- [Research plan and completion gates](docs/research_plan.md)
- [Business and accounting scope](docs/business_scope.md)
- [Model design](docs/model_design.md)
- [Data definitions and provenance](data/README.md)

The historical dataset preserves reported figures, their units, accounting scope and document locations. Unresolved differences are documented rather than filled with estimates. Forecast inputs will be labeled as assumptions, with a rationale and source where available.

## Reproduce this checkpoint

Use Python 3.11 or later. The provenance check runs offline using the Python standard library:

```bash
python3 scripts/validate_data.py
```

The source download command requires an internet connection and creates a local retrieval log. It does not overwrite the manually checked dataset:

```bash
python3 scripts/download_sources.py
```

## Project milestones

| Stage | Deliverable | Status |
| --- | --- | --- |
| 1 | Official source register, initial historical observations, comparability notes | Prepared |
| 2 | Five-year historical three-statement ledger and linked Excel forecasts | Pending |
| 3 | FCFF, CAPM/WACC, terminal values and sensitivities | Pending |
| 4 | Comparable-company analysis and football field | Pending |
| 5 | Two-page recommendation and scenario analysis | Pending |
| Optional | Interactive DCF calculator aligned with the existing portfolio | Pending |

## Valuation discipline

Historical facts, management guidance, analyst assumptions and derived outputs will have distinct labels. Market inputs must share a disclosed valuation timestamp. A recommendation will be published only after the statements reconcile, the lease treatment is consistent and the valuation bridge avoids double counting Dollarcity.

Source documents remain the property of their publishers. The repository links to official filings; downloaded originals are excluded from version control.
