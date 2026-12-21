# Project demo

The root `index.html` is a static, English-language presentation of the Dollarama financial-modeling project. It follows the FORWARD portfolio's navy, pale-blue and copper visual style. It requires no package installation, remote fonts or chart libraries.

## Review path

1. Read the scope and FY2026 reported snapshot.
2. Explore revenue, earnings, operating cash flow and cash capex. Toggle estimates, select a year, then open its source or model calculation. The expandable table supports precise numerical review.
3. Switch between the starting FY2028 model and its verified +1 percentage-point Canadian comparable-sales test. These are recorded results from `reports/model_checks.json`, not a browser implementation of the entire workbook.
4. Inspect the forecast drivers, accounting judgments and reconciliation reports.
5. Search the 16-document official source register, or download the Excel model.

The page describes the completed three-statement checkpoint. DCF, market inputs, comparable-company valuation and the investment recommendation remain pending. No price, target or rating is supplied.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page content and accessible controls |
| `demo/styles.css` | Desktop and narrow-screen layouts |
| `demo/app.js` | Chart exploration, evidence dialogs, verified-case selection and source search |
| `demo/data.json` | Sourced presentation dataset with document/page and workbook/cell provenance |
| `demo/data.js` | The same dataset packaged for direct local file opening |
| `scripts/build_demo_data.py` | Offline data export from the checked CSV/JSON records and saved XLSX caches |
| `scripts/test_demo.cjs` | Numerical and package checks using Node's standard library |
| `reports/demo_checks.json` | Automated numerical and package checks |
| `reports/demo_browser_checks.json` | Separately recorded Chrome desktop and 375-pixel visual/interaction checks |

## Refresh and verify

After rebuilding or editing the workbook, regenerate the presentation data. The exporter validates forecast values against the saved workbook's cached cells and rejects stale data.

```bash
python3 scripts/build_demo_data.py
node scripts/test_demo.cjs
```

Open `index.html` directly from a complete repository download. The packaged data script avoids local-file fetch restrictions. For a hosted copy, publish the repository's `main` branch from `/ (root)` with GitHub Pages. `.nojekyll` retains the static files unchanged. Source and workbook links point to the project repository or official publishers.

The chart supports Enter, Space, Home, End and left/right arrow keys. The modal closes with Escape and restores focus. On narrow screens the chart scrolls horizontally; the data table remains an alternative. The verified example uses native radio controls. Source search includes an empty state and restores the full register when cleared.

## Interpretation

- Chart observations use CAD thousands internally; displayed amounts convert to CAD millions or billions.
- Reported growth percentages and decimal forecast rates use different input scales, as documented in the data guide.
- FY2027E combines actual YTD and a final-quarter estimate. FY2028E–FY2032E are full-year analyst estimates. Canadian FY2027 guidance drivers are full-year inputs even though the forecast begins at Q4.
- FY2025 and FY2030 have 53 weeks. Australia enters consolidation partway through FY2026. Canadian store counts and comparable sales are explicitly Canada only.
- Operating cash flow is not FCFF. Closing cash reflects the stated refinancing, dividend and no-additional-buyback policy.
- Native Excel opening, workbook formula tests and webpage checks have separate scopes. Their evidence is linked rather than combined into an audit opinion.
