"""Export checked project facts and saved workbook outputs for the static demo.

Uses only the Python standard library. No prices, target prices or valuation inputs
are fetched or synthesized. Forecasts retain their analyst-estimate classification.
"""
from __future__ import annotations

import csv
import hashlib
import json
import math
import io
from pathlib import Path, PurePosixPath
import xml.etree.ElementTree as ET
import zipfile

ROOT = Path(__file__).resolve().parents[1]
REPOSITORY = 'https://github.com/321NERIN/dollarama-equity-valuation'
WORKBOOK = 'model/Dollarama_Three_Statement_Model.xlsx'
NS = {'m': 'http://schemas.openxmlformats.org/spreadsheetml/2006/main',
      'r': 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'}


def read_json(path: str):
    return json.loads((ROOT / path).read_text())


def project_ref(path: str) -> dict:
    return {'path': path, 'url': f'{REPOSITORY}/blob/main/{path}'}


def read_workbook_cache(content: bytes) -> dict[str, dict[str, dict]]:
    """Read saved OOXML values and formulas; do not recalculate or change XLSX."""
    with zipfile.ZipFile(io.BytesIO(content)) as archive:
        strings = []
        if 'xl/sharedStrings.xml' in archive.namelist():
            for item in ET.fromstring(archive.read('xl/sharedStrings.xml')).findall('m:si', NS):
                strings.append(''.join(n.text or '' for n in item.iter(f"{{{NS['m']}}}t")))
        relationships = {
            rel.get('Id'): rel.get('Target')
            for rel in ET.fromstring(archive.read('xl/_rels/workbook.xml.rels'))
        }
        sheets = {}
        workbook = ET.fromstring(archive.read('xl/workbook.xml'))
        for sheet in workbook.find('m:sheets', NS):
            target = relationships[sheet.get(f"{{{NS['r']}}}id")]
            entry = target.lstrip('/') if target.startswith('/') else str(PurePosixPath('xl') / target)
            cells = {}
            for cell in ET.fromstring(archive.read(entry)).findall('m:sheetData/m:row/m:c', NS):
                node = cell.find('m:v', NS)
                value = node.text if node is not None else None
                kind = cell.get('t')
                if kind == 's' and value is not None:
                    value = strings[int(value)]
                elif kind == 'inlineStr':
                    value = ''.join(n.text or '' for n in cell.iter(f"{{{NS['m']}}}t"))
                elif kind == 'b' and value is not None:
                    value = value == '1'
                elif value is not None and kind not in ('str', 'e'):
                    number = float(value)
                    value = int(number) if number.is_integer() else number
                formula = cell.find('m:f', NS)
                cells[cell.get('r')] = {
                    'value': value,
                    'formula': '=' + formula.text if formula is not None and formula.text else None,
                    'type': kind,
                }
            sheets[sheet.get('name')] = cells
        return sheets


def numeric_cell(sheets: dict, sheet: str, address: str) -> dict:
    record = sheets[sheet].get(address)
    value = record.get('value') if record else None
    if isinstance(value, bool) or not isinstance(value, (int, float)) or not math.isfinite(value):
        raise ValueError(f'Missing or invalid saved workbook value: {sheet}!{address}')
    return record


def main() -> None:
    sources = read_json('data/source_register.json')
    registry = {item['source_id']: item for item in sources}
    if len(registry) != len(sources):
        raise ValueError('Source register contains duplicate identifiers')
    operations = read_json('data/processed/operating_inputs.json')
    interim_operations = read_json('data/processed/interim_operating_inputs.json')
    assumption_data = read_json('data/processed/forecast_assumptions.json')
    forecast_summary = read_json('reports/forecast_summary.json')
    report_files = {
        'historical': 'reports/historical_statement_checks.json',
        'interim': 'reports/interim_statement_checks.json',
        'operating': 'reports/operating_input_checks.json',
        'model': 'reports/model_checks.json',
    }
    reports = {key: read_json(path) for key, path in report_files.items()}
    for key, report in reports.items():
        if not report.get('all_passed', report.get('passed', False)):
            raise ValueError(f'Checked report is not passing: {report_files[key]}')
    workbook_path = ROOT / WORKBOOK
    workbook_bytes = workbook_path.read_bytes()
    workbook_sha256 = hashlib.sha256(workbook_bytes).hexdigest()
    workbook = read_workbook_cache(workbook_bytes)

    def source_ref(row: dict) -> dict:
        sid = row['source_id']
        if sid not in registry:
            raise ValueError(f'Unknown source identifier: {sid}')
        source = registry[sid]
        url = row.get('source_url', source['url'])
        if url != source['url']:
            raise ValueError(f'Source URL differs from register for {sid}')
        ref = {'source_id': sid, 'title': source['title'], 'url': url,
               'printed_page': int(row['printed_page']), 'pdf_page': int(row['pdf_page']),
               'section': row.get('source_section', ''),
               'classification': row.get('classification', 'historical'),
               'status': row.get('status', 'reported'), 'notes': row.get('notes', '')}
        if row.get('supporting_source_ids'):
            ref['supporting_source_ids'] = row['supporting_source_ids']
        return ref

    with (ROOT / 'data/processed/historical_key_metrics.csv').open(newline='') as handle:
        annual_rows = list(csv.DictReader(handle))
    history_metric_map = {
        'revenue': 'revenue', 'net_income': 'net_income',
        'cash_flow_operations': 'cash_flow_operations',
        'capital_expenditures': 'cash_capex', 'canada_store_count': 'canada_store_count',
        'canada_comparable_sales_growth': 'canada_comparable_sales_growth',
        'gross_margin': 'gross_margin',
    }
    annual_history = []
    for year in range(2022, 2027):
        selected = [row for row in annual_rows if int(row['fiscal_year']) == year
                    and row['metric'] in history_metric_map]
        if len(selected) != len(history_metric_map):
            raise ValueError(f'Incomplete or duplicate annual history for FY{year}')
        item = {'fiscal_year': year, 'label': f'FY{year}A',
                'period_end': selected[0]['period_end'], 'weeks': int(selected[0]['weeks']),
                'classification': 'reported_annual', 'provenance': {}}
        for row in selected:
            metric = history_metric_map[row['metric']]
            number = float(row['value'])
            item[metric] = int(number) if number.is_integer() else number
            item['provenance'][metric] = source_ref(row)
        annual_history.append(item)

    # Saved summary outputs and segment values are tied to this exact workbook file.
    summary_metric_rows = {'revenue': 10, 'net_income': 13, 'cash_flow_operations': 16,
                           'cash_capex': 17, 'lease_cash_payments': 18, 'cash': 21}
    forecast = []
    for record in forecast_summary['forecast']:
        year = record['fiscal_year']
        summary_col = chr(ord('H') + year - 2027)
        item = dict(record)
        item['source_classification'] = item.pop('classification')
        item['classification'] = 'analyst_forecast'
        item['label'] = f'FY{year}E'
        item['period_basis'] = ('39 reported weeks plus an estimated final quarter' if year == 2027
                                else 'Full-year analyst forecast')
        item['provenance'] = {
            'summary': project_ref('reports/forecast_summary.json'),
            'workbook': project_ref(WORKBOOK), 'workbook_sha256': workbook_sha256,
            'assumptions': project_ref('data/processed/forecast_assumptions.json'),
            'cells': {},
        }
        for metric, row in summary_metric_rows.items():
            address = f'{summary_col}{row}'
            saved = numeric_cell(workbook, 'Summary', address)
            if not math.isclose(float(saved['value']), float(record[metric]), rel_tol=1e-12, abs_tol=1e-6):
                raise ValueError(f'Forecast summary does not match saved workbook: FY{year} {metric}')
            item['provenance']['cells'][metric] = {'sheet': 'Summary', 'cell': address,
                                                   'formula': saved['formula']}
        forecast.append(item)

    segment_metrics = ('revenue', 'cost_of_sales', 'gross_profit', 'sga', 'standalone_da',
                       'operating_income', 'equity_accounted_income_raw', 'capital_expenditures',
                       'store_count')

    def actual_segments(observations: list[dict], year: int, label: str) -> list[dict]:
        result = []
        for scope in ('Canada', 'Australia'):
            relevant = [r for r in observations if r['fiscal_year'] == year and r['scope'] == scope
                        and r['metric'] in segment_metrics]
            metrics = {r['metric']: r for r in relevant}
            missing = set(segment_metrics) - set(metrics)
            if missing:
                raise ValueError(f'Missing segment inputs: {year} {scope} {sorted(missing)}')
            item = {'fiscal_year': year, 'label': label, 'scope': scope,
                    'period_end': relevant[0]['period_end'],
                    'classification': 'reported_annual' if year == 2026 else 'reported_interim',
                    'notes': ('Australia includes only the post-acquisition period; Canada includes '
                              'Dollarcity equity earnings.' if year == 2026 else
                              '39-week actual flows; store count is a period-end balance. Canada '
                              'includes Dollarcity equity earnings.'), 'provenance': {}}
            for metric in segment_metrics:
                row = metrics[metric]
                item[metric] = row['value']
                item['provenance'][metric] = source_ref(row)
            result.append(item)
        return result

    segment_annual = actual_segments(operations['observations'], 2026, 'FY2026A')
    segment_interim = actual_segments(interim_operations['observations'], 2027, 'Q3 FY2027 YTD')
    segment_forecast = []
    segment_cell_rows = {
        'Canada': {'revenue': 19, 'gross_profit': 21, 'sga': 23, 'standalone_da': 24,
                   'operating_income': 25, 'capital_expenditures': 26, 'store_count': 13},
        'Australia': {'revenue': 35, 'gross_profit': 37, 'sga': 39, 'standalone_da': 40,
                      'operating_income': 41, 'capital_expenditures': 42, 'store_count': 30},
    }
    for year in range(2027, 2033):
        col = chr(ord('F') + year - 2027)
        if workbook['Operating Model'].get(f'{col}7', {}).get('value') != f'FY{year}E':
            raise ValueError(f'Unexpected operating-model period header for {col}')
        for scope, metric_rows in segment_cell_rows.items():
            item = {'fiscal_year': year, 'label': f'FY{year}E', 'scope': scope,
                    'classification': 'analyst_forecast',
                    'notes': 'Retail operating income excludes Dollarcity equity earnings.',
                    'provenance': {}}
            for metric, row in metric_rows.items():
                address = f'{col}{row}'
                saved = numeric_cell(workbook, 'Operating Model', address)
                item[metric] = saved['value']
                item['provenance'][metric] = {
                    **project_ref(WORKBOOK), 'workbook_sha256': workbook_sha256,
                    'sheet': 'Operating Model', 'cell': address, 'formula': saved['formula'],
                    'classification': 'analyst_forecast',
                }
            item['cost_of_sales'] = item['revenue'] - item['gross_profit']
            item['provenance']['cost_of_sales'] = {
                **project_ref(WORKBOOK), 'workbook_sha256': workbook_sha256,
                'sheet': 'Operating Model', 'input_cells': [f"{col}{metric_rows['revenue']}",
                                                           f"{col}{metric_rows['gross_profit']}"],
                'formula': 'segment revenue minus segment gross profit',
                'classification': 'derived_from_cached_forecast',
            }
            segment_forecast.append(item)
        total = sum(r['revenue'] for r in segment_forecast if r['fiscal_year'] == year)
        control = next(r['revenue'] for r in forecast if r['fiscal_year'] == year)
        if not math.isclose(total, control, rel_tol=1e-12, abs_tol=1e-6):
            raise ValueError(f'Segment forecast sales do not reconcile for FY{year}')

    assumptions = {'periods': assumption_data['periods'], 'drivers': [],
                   'fixed_policy_assumptions': assumption_data['fixed_policy_assumptions'],
                   'provenance': project_ref('data/processed/forecast_assumptions.json'),
                   'percent_storage': 'Decimal fractions: 0.0445 means 4.45%.'}
    for driver in assumption_data['drivers']:
        item = dict(driver)
        item['classification'] = 'analyst_assumption'
        item['workbook_row'] = item.pop('row')
        item['first_period_basis'] = ('FY2027 full-year input; remaining-quarter amount is derived '
                                      'after deducting actual YTD results' if driver.get('guidance') else
                                      'Read the driver rationale: Q4-only inputs and annual rates use '
                                      'different timing conventions.')
        if driver.get('guidance'):
            matched = next(g for g in operations['guidance'] if g['scope'] == 'Canada'
                           and g['metric'] == driver['guidance'])
            item['guidance_source'] = source_ref(matched)
        else:
            item['guidance_source'] = None
        if driver['id'] == 'can_tax':
            tax = next(r for r in operations['observations'] if r['metric'] == 'statutory_tax_rate')
            item['reference_source'] = source_ref(tax)
        elif driver['id'] == 'aus_tax':
            item['reference_source'] = {'source_id': 'ATO_COMPANY_TAX',
                                        'url': registry['ATO_COMPANY_TAX']['url'],
                                        'section': 'Company tax rate table',
                                        'notes': 'Holding the published standard rate constant is an analyst assumption.'}
        item['display_periods'] = list(assumption_data['periods'])
        if driver.get('guidance'):
            item['display_periods'][0] = 'FY2027 full year'
        assumptions['drivers'].append(item)

    scenario_test = next(test for test in reports['model']['input_tests']
                         if test.get('input') == 'Assumptions!G17'
                         and test.get('change') == 'Increase comparable sales by 1 percentage point')
    sss_driver = next(driver for driver in assumption_data['drivers'] if driver['id'] == 'canada_sss')
    base_sss = sss_driver['values'][1]
    verified_scenario = {
        **{key: scenario_test[key] for key in ('baselineSales', 'changedSales', 'baselineCash',
                                               'changedCash', 'actualsUnchanged', 'passed',
                                               'input', 'change')},
        'fiscal_year': 2028, 'baseSss': base_sss, 'testSss': round(base_sss + 0.01, 12),
        'classification': 'saved_verified_model_input_test',
        'sourcePath': report_files['model'],
        'sourceURL': project_ref(report_files['model'])['url'],
        'baseSssSource': {
            **project_ref('data/processed/forecast_assumptions.json'),
            'driver_id': 'canada_sss', 'value_index': 1,
            'period': assumption_data['periods'][1],
        },
        'note': 'Two saved model results for one tested FY2028 input change; '
                'this export does not run arbitrary browser-side model scenarios.',
    }
    if not verified_scenario['passed'] or not verified_scenario['actualsUnchanged']:
        raise ValueError('Saved comparable-sales scenario test did not pass')
    if not math.isclose(verified_scenario['baselineSales'], forecast[1]['revenue'], rel_tol=1e-12, abs_tol=1e-6):
        raise ValueError('Saved scenario baseline differs from current FY2028 forecast')

    checks = {}
    for key, report in reports.items():
        details = report.get('forecast_reconciliations', report.get('checks', []))
        inputs = report.get('input_tests', [])
        checks[key] = {
            'label': {'historical': 'Historical statements', 'interim': 'Interim statements',
                      'operating': 'Operating inputs', 'model': 'Forecast model'}[key],
            'passed': bool(report.get('all_passed', report.get('passed', False))),
            'check_count': len(details), 'passed_count': sum(bool(c.get('passed')) for c in details),
            'input_test_count': len(inputs),
            'input_tests_passed': sum(bool(c.get('passed')) for c in inputs),
            'provenance_error_count': len(report.get('provenance_errors', [])),
            'provenance': project_ref(report_files[key]),
        }
    checks['counts'] = {
        'arithmetic_checks': sum(c['check_count'] for c in checks.values()),
        'arithmetic_checks_passed': sum(c['passed_count'] for c in checks.values()),
        'input_tests': len(reports['model']['input_tests']),
        'input_tests_passed': sum(bool(t['passed']) for t in reports['model']['input_tests']),
        'historical_statement_observations': reports['historical']['observation_count'],
        'interim_statement_observations': reports['interim']['observation_count'],
        'annual_operating_observations': reports['operating']['annual_observation_count'],
        'interim_operating_observations': reports['operating']['interim_observation_count'],
        'registered_sources': len(sources),
    }
    checks['nativeExcel'] = {
        'opening': reports['model'].get('native_Excel_file_opening'),
        'recalculation': reports['model']['native_Excel_application_recalculation'],
    }

    payload = {
        'meta': {
            'title': 'Dollarama operating model', 'ticker': 'TSX: DOL',
            'research_cutoff': forecast_summary['as_of'], 'latest_actual_period_end': forecast_summary['actual_cutoff'],
            'status': 'Historical statements and operating forecast. DCF and recommendation are pending.',
            'money_unit': 'CAD_thousands', 'money_unit_label': 'CAD thousands',
            'currency': 'CAD', 'history_percent_storage': 'Percentage points: 4.6 means 4.6%.',
            'assumption_percent_storage': 'Decimal fractions: 0.0445 means 4.45%.',
            'source_count': len(sources),
            'forecast_note': 'FY2027E combines 39 reported weeks with an estimated final quarter; '
                             'FY2028E–FY2032E are full-year analyst forecasts.',
            'workbook': project_ref(WORKBOOK), 'workbook_sha256': workbook_sha256,
            'download_url': f'{REPOSITORY}/raw/refs/heads/main/{WORKBOOK}',
            'repository_url': REPOSITORY,
            'refresh_command': 'python3 scripts/build_demo_data.py',
            'no_market_inputs': True,
        },
        'annualHistory': annual_history, 'forecast': forecast,
        'segments': {'annual': segment_annual, 'interim': segment_interim, 'forecast': segment_forecast},
        'assumptions': assumptions, 'guidance': operations['guidance'], 'checks': checks,
        'verifiedScenario': verified_scenario,
        'sources': sources,
        'qualityNotes': [
            {'title': 'FY2025 cash capex', 'text': operations['capex_bridge']['conclusion'],
             'provenance': project_ref('data/processed/operating_inputs.json'),
             'source_ids': ['DOL_FS_FY2025', 'DOL_FS_FY2026']},
            {'title': 'Annual and interim classifications',
             'text': operations['interim_comparative_bs_bridge']['conclusion'],
             'provenance': project_ref('data/processed/operating_inputs.json'),
             'source_ids': ['DOL_FS_FY2026', 'DOL_FS_Q3FY2027']},
            {'title': 'Period and business scope',
             'text': 'FY2025 has 53 weeks. FY2026 consolidated results include a partial year of Australia. '
                     'Canadian store and comparable-sales data cover Canada, while consolidated sales '
                     'also include Australia. Dollarcity sales are equity accounted, not consolidated line by line.',
             'source_ids': ['DOL_FS_FY2026', 'DOL_MDA_FY2026']},
            {'title': 'Cash accumulation',
             'text': 'The forecast assumes no further buybacks or share issuance after Q3, '
                     'holds borrowing principal constant and leaves excess cash on the balance sheet.',
             'provenance': project_ref('data/processed/forecast_assumptions.json')},
        ],
    }
    demo = ROOT / 'demo'
    demo.mkdir(exist_ok=True)
    serialized = json.dumps(payload, ensure_ascii=False, indent=2, allow_nan=False) + '\n'
    (demo / 'data.json').write_text(serialized)
    (demo / 'data.js').write_text('window.DOLLARAMA_DATA = ' + serialized.rstrip() + ';\n')
    print(f'Exported {len(annual_history)} annual periods, {len(forecast)} forecast periods, '
          f'{len(segment_forecast)} segment forecasts and {len(sources)} registered sources.')
    print(f'Checked {checks["counts"]["arithmetic_checks"]} arithmetic checks and '
          f'{checks["counts"]["input_tests"]} model input tests. Workbook cache matches summary.')


if __name__ == '__main__':
    main()
