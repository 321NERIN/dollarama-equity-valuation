"""Build a sourced historical table from checked CSV; no forecast calculations."""
from __future__ import annotations

from decimal import Decimal
from validate_data import ROOT, load_data, validate


def main() -> None:
    sources, rows = load_data()
    errors, warnings = validate(sources, rows)
    if errors:
        raise ValueError('; '.join(errors))
    registry = {s['source_id']: s for s in sources}
    metrics = ['revenue', 'net_income', 'cash_flow_operations', 'capital_expenditures',
               'canada_store_count', 'canada_comparable_sales_growth', 'gross_margin']
    indexed = {(int(r['fiscal_year']), r['metric']): r for r in rows}
    lines = ['# Selected annual history', '',
             'Generated from `data/processed/historical_key_metrics.csv`. Amounts are CAD thousands; '
             'stores are Canadian period-end counts; percentages retain issuer rounding.', '',
             '| FY | Weeks | Sales | Net earnings | CFO | Capex | Canada stores | Canada comparable sales | Gross margin |',
             '| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |']
    for year in range(2022, 2027):
        cells = [str(year), indexed[year, 'revenue']['weeks']]
        for metric in metrics:
            row = indexed[year, metric]
            value = Decimal(row['value'])
            formatted = f'{value:,.1f}%' if row['unit'] == 'percent' else f'{value:,.0f}'
            if 'pending' in row['status']:
                formatted += '*'
            cells.append(formatted)
        lines.append('| ' + ' | '.join(cells) + ' |')
    lines += ['', '*FY2025 capex is unresolved: original disclosure and later comparative differ. '
              'FY2022 CFO uses a reclassified comparative. See [the quality log](../docs/data_quality.md).', '',
              'FY2026 consolidated totals include a partial year of Australia. Canadian store and '
              'comparable-sales metrics have a different scope. No organic consolidated growth is inferred.', '',
              '## Observation-level sources', '', '| FY | Metric | Document location | Status |',
              '| --- | --- | --- | --- |']
    for row in rows:
        source = registry[row['source_id']]
        location = f"[{row['source_id']}]({source['url']}#page={row['pdf_page']})"
        location += f"; printed p. {row['printed_page']}, PDF p. {row['pdf_page']}"
        lines.append(f"| {row['fiscal_year']} | {row['metric']} | {location} | {row['status']} |")
    lines += ['', f'Open flagged observations: {len(warnings)}. Full statement reconciliation is pending.', '']
    output = ROOT / 'reports/historical_overview.md'
    output.write_text('\n'.join(lines))
    print(f'Created {output.relative_to(ROOT)}')


if __name__ == '__main__':
    main()
