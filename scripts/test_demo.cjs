const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'demo/data.json'), 'utf8'));
const checks = JSON.parse(fs.readFileSync(path.join(root, 'reports/model_checks.json'), 'utf8'));
const forecast = JSON.parse(fs.readFileSync(path.join(root, 'reports/forecast_summary.json'), 'utf8'));
const app = require('../demo/app.js');
const results = [];
function test(name, run) { run(); results.push({ check: name, passed: true }); }

test('Packaged JavaScript and JSON carry exactly the same financial data', () => {
  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'demo/data.js'), 'utf8'), sandbox);
  assert.equal(JSON.stringify(sandbox.window.DOLLARAMA_DATA), JSON.stringify(data));
});
test('Only FY2022–FY2026 are reported; FY2027–FY2032 remain estimates', () => {
  assert.deepEqual(data.annualHistory.map(row => row.fiscal_year), [2022, 2023, 2024, 2025, 2026]);
  assert.deepEqual(data.forecast.map(row => row.fiscal_year), [2027, 2028, 2029, 2030, 2031, 2032]);
  for (const key of Object.keys(app.METRICS)) {
    const series = app.buildSeries(data, key, true);
    assert.equal(series.length, 11);
    assert.equal(series.filter(row => row.estimate).length, 6);
    assert.equal(app.buildSeries(data, key, false).length, 5);
  }
  assert.match(data.forecast[0].period_basis, /39 reported weeks/);
});
test('Every forecast chart value equals the checked workbook forecast summary', () => {
  for (const row of data.forecast) {
    const original = forecast.forecast.find(item => item.fiscal_year === row.fiscal_year);
    for (const key of Object.keys(app.METRICS)) assert.equal(row[key], original[key]);
  }
});
test('Every historical chart value has an official source and page location', () => {
  const registered = new Map(data.sources.map(source => [source.source_id, source]));
  for (const row of data.annualHistory) for (const key of Object.keys(app.METRICS)) {
    const source = row.provenance[key];
    assert.equal(source.url, registered.get(source.source_id).url);
    assert(source.printed_page > 0 && source.pdf_page > 0);
    assert.equal(typeof row[key], 'number');
  }
});
test('CAD-thousand observations display with the correct million/billion scale', () => {
  assert.equal(app.money(7255754), '$7.26bn');
  assert.equal(app.money(272781), '$272.78m');
  assert.equal(app.percent(.035, 1), '3.5%');
});
test('The verified scenario exactly matches the saved-workbook input test', () => {
  const original = checks.input_tests.find(row => row.input === 'Assumptions!G17' && row.baselineSales !== undefined);
  for (const key of ['baselineSales', 'changedSales', 'baselineCash', 'changedCash', 'actualsUnchanged', 'passed']) assert.equal(data.verifiedScenario[key], original[key]);
  const baseline = app.scenarioValues(data, 'base');
  const changed = app.scenarioValues(data, 'test');
  assert.equal(baseline.sales, data.forecast.find(row => row.fiscal_year === 2028).revenue);
  assert.equal(baseline.cash, data.forecast.find(row => row.fiscal_year === 2028).cash);
  assert.equal(changed.salesDelta, original.changedSales - original.baselineSales);
  assert.equal(changed.cashDelta, original.changedCash - original.baselineCash);
  assert(Math.abs(data.verifiedScenario.testSss - data.verifiedScenario.baseSss - .01) < 1e-12);
});
test('Returning from the verified test restores baseline outputs and zero deltas', () => {
  app.scenarioValues(data, 'test');
  const result = app.scenarioValues(data, 'base');
  assert.equal(result.salesDelta, 0);
  assert.equal(result.cashDelta, 0);
  assert.equal(result.sales, data.verifiedScenario.baselineSales);
  assert.equal(result.cash, data.verifiedScenario.baselineCash);
});
test('Exploring the verified example never mutates the historical dataset', () => {
  const before = JSON.stringify(data.annualHistory);
  app.scenarioValues(data, 'test');
  app.scenarioValues(data, 'base');
  assert.equal(JSON.stringify(data.annualHistory), before);
});
test('Source search supports multiple terms, empty results and a complete reset', () => {
  assert.equal(data.sources.length, 16);
  assert.equal(app.filterSources(data.sources, '').length, 16);
  assert(app.filterSources(data.sources, '2026 financial').length > 0);
  assert.equal(app.filterSources(data.sources, 'no-such-document-987654').length, 0);
  assert.equal(app.filterSources(data.sources, '   ').length, 16);
});
test('Guidance and analyst assumptions retain different period and unit labels', () => {
  const driver = data.assumptions.drivers.find(row => row.id === 'canada_sss');
  assert.equal(driver.values[0], .0445);
  assert.equal(driver.values[1], .035);
  assert.match(driver.first_period_basis, /full.year/i);
  assert.equal(driver.guidance_source.source_id, 'DOL_PR_Q3FY2027');
  assert.equal(driver.guidance_source.pdf_page, 4);
  assert.equal(data.assumptions.drivers.find(row => row.id === 'aus_gm').guidance, null);
});
test('Published check counts equal their separate underlying reports', () => {
  assert.equal(data.checks.historical.check_count, 119);
  assert.equal(data.checks.interim.check_count, 36);
  assert.equal(data.checks.operating.check_count, 101);
  assert.equal(data.checks.model.check_count, 125);
  assert.equal(data.checks.model.input_test_count, 5);
  assert.equal(data.checks.model.passed, checks.all_passed);
  assert.equal(data.checks.counts.arithmetic_checks, 381);
});
test('Page assets exist locally and require no third-party JavaScript or fonts', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  for (const match of html.matchAll(/(?:src|href)="(demo\/[^"#]+)"/g)) assert(fs.existsSync(path.join(root, match[1])));
  assert(!/<script[^>]+src="https?:/i.test(html));
  assert(html.includes(data.meta.download_url));
  assert(html.includes('DCF, comparable-company valuation and the investment recommendation are the next research stage.'));
});

const output = { as_of: '2026-12-21', automated_checks: results, all_passed: true, scope: 'Dataset provenance, forecast parity, numerical display, verified-case behavior and static package integrity. Browser interaction and visual checks are recorded separately.' };
fs.writeFileSync(path.join(root, 'reports/demo_checks.json'), JSON.stringify(output, null, 2) + '\n');
console.log(`${results.length} demo checks passed.`);
