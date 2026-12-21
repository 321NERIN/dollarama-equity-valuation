# Dollarama equity valuation

A source-documented equity research project on Dollarama Inc. (TSX: DOL), combining operating analysis, a linked financial model, discounted cash flow and comparable-company valuation.

**Current checkpoint: linked three-statement financial model.** Five audited annual periods and the latest reported interim period feed an editable forecast. DCF, target price and the investment recommendation are the next stage.

[Open the Excel model](model/Dollarama_Three_Statement_Model.xlsx) · [Model guide](docs/model_guide.md) · [Forecast checks](reports/model_checks.json)

**Project showcase:** [Open the live demo](https://321nerin.github.io/dollarama-equity-valuation/) · [Demo source](index.html) · [How to explore it](docs/demo_guide.md). The English presentation includes interactive financial charts, observation-level evidence, a verified workbook example, driver explanations and searchable official sources. You can also download the repository and open `index.html` directly; all page assets and data are included.

Research information cutoff: **December 21, 2026**. The latest completed annual period is FY2026; FY2027 Q3 is a separate interim update. Publication dates and financial period ends are kept separate. [Official reporting index](https://www.dollarama.com/en-CA/corp/financial-reporting).

## Start here

- [Research plan and completion gates](docs/research_plan.md)
- [Business and accounting scope](docs/business_scope.md)
- [Model design](docs/model_design.md)
- [Forecast construction and limitations](docs/model_guide.md)
- [Data definitions and provenance](data/README.md)

The historical dataset preserves reported figures, their units, accounting scope and document locations. Unresolved differences are documented rather than filled with estimates. Forecast inputs will be labeled as assumptions, with a rationale and source where available.

## Reproduce this checkpoint

Use Python 3.11 or later. The provenance check runs offline using the Python standard library:

```bash
python3 scripts/validate_data.py
python3 scripts/prepare_financials.py
python3 scripts/prepare_interim.py
python3 scripts/validate_operating.py
python3 scripts/build_historical_report.py
```

The source download command requires an internet connection and creates a local retrieval log. It does not overwrite the manually checked dataset:

```bash
python3 scripts/download_sources.py
```

## Project milestones

| Stage | Deliverable | Status |
| --- | --- | --- |
| 1 | Official source register, initial historical observations, comparability notes | Complete |
| 2 | Five-year historical ledger, latest interim actuals and linked Excel forecast | Complete |
| 3 | FCFF, CAPM/WACC, terminal values and sensitivities | Pending |
| 4 | Comparable-company analysis and football field | Pending |
| 5 | Two-page recommendation and scenario analysis | Pending |
| Optional | Interactive DCF calculator aligned with the existing portfolio | Pending |
| Showcase | Interactive financial-model presentation, sourced charts and a verified workbook example | Complete |

## Valuation discipline

Historical facts, management guidance, analyst assumptions and derived outputs will have distinct labels. Market inputs must share a disclosed valuation timestamp. A recommendation will be published only after the statements reconcile, the lease treatment is consistent and the valuation bridge avoids double counting Dollarcity.

Source documents remain the property of their publishers. The repository links to official filings; downloaded originals are excluded from version control.

The workbook contains FY2022–FY2026 reported statements, 39 weeks of FY2027 actuals, the remaining FY2027 quarter and five full forecast years through FY2032. It retains IFRS lease accounting. Store productivity uses an explicit opening-timing assumption, matures prior openings and adjusts for the 53-week FY2030 calendar.

Historical preparation runs with standard Python. The optional `.mjs` workbook builder requires the Artifact Tool Node runtime. The delivered workbook is editable in Excel without that authoring runtime. Formula changes, missing-input behavior and reconciliations are tested on a reopened copy. Native Excel verification, when performed, is recorded separately in the check report.

With `@oai/artifact-tool` available to Node, rebuild the workbook and its formula checks with:

```bash
node scripts/build_workbook.mjs
```

Refresh and verify the static demo after changing the model:

```bash
python3 scripts/build_demo_data.py
node scripts/test_demo.cjs
```
