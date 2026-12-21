(function () {
  'use strict';

  const METRICS = {
    revenue: { label: 'Consolidated revenue', short: 'Revenue', divisor: 1000000, axisUnit: 'CAD BILLIONS' },
    net_income: { label: 'Consolidated net earnings', short: 'Net earnings', divisor: 1000000, axisUnit: 'CAD BILLIONS' },
    cash_flow_operations: { label: 'Operating cash flow', short: 'Operating cash flow', divisor: 1000000, axisUnit: 'CAD BILLIONS' },
    cash_capex: { label: 'Cash capital expenditures', short: 'Cash capex', divisor: 1000, axisUnit: 'CAD MILLIONS' }
  };

  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const number = (value, digits = 0) => Number(value).toLocaleString('en-CA', { minimumFractionDigits: digits, maximumFractionDigits: digits });
  const money = (value, digits = 2) => Math.abs(value) >= 1000000 ? `$${number(value / 1000000, digits)}bn` : `$${number(value / 1000, digits)}m`;
  const percent = (value, digits = 1) => `${number(value * 100, digits)}%`;

  function buildSeries(data, metric, estimates) {
    if (!METRICS[metric]) throw new Error('Unknown financial metric');
    const rows = estimates ? [...data.annualHistory, ...data.forecast] : [...data.annualHistory];
    return rows.map(row => {
      if (typeof row[metric] !== 'number' || !Number.isFinite(row[metric])) throw new Error(`Missing ${metric}: ${row.label}`);
      return { ...row, value: row[metric], estimate: row.fiscal_year > 2026 };
    });
  }

  function scenarioValues(data, selected) {
    const test = data.verifiedScenario;
    if (!test || !test.passed) throw new Error('Verified workbook example unavailable');
    return selected === 'test'
      ? { sales: test.changedSales, cash: test.changedCash, salesDelta: test.changedSales - test.baselineSales, cashDelta: test.changedCash - test.baselineCash }
      : { sales: test.baselineSales, cash: test.baselineCash, salesDelta: 0, cashDelta: 0 };
  }

  function filterSources(sources, query) {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return sources.filter(source => terms.every(term => `${source.title} ${source.source_id} ${source.issuer} ${source.period_end} ${source.document_type}`.toLowerCase().includes(term)));
  }

  function niceCeiling(maximum) {
    const raw = maximum / 4;
    const magnitude = 10 ** Math.floor(Math.log10(raw || 1));
    const scaled = raw / magnitude;
    const step = (scaled <= 1 ? 1 : scaled <= 2 ? 2 : scaled <= 2.5 ? 2.5 : scaled <= 5 ? 5 : 10) * magnitude;
    return Math.ceil(maximum / step) * step;
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = { METRICS, money, percent, buildSeries, scenarioValues, filterSources, niceCeiling };
  if (typeof document === 'undefined') return;

  const data = window.DOLLARAMA_DATA;
  const repo = 'https://github.com/321NERIN/dollarama-equity-valuation';
  let metric = 'revenue';
  let includeEstimates = true;
  let selectedYear = 2026;
  let lastEvidenceTrigger = null;

  function sourceButton(year, key, text, className = 'source-chip') {
    return `<button type="button" class="${className}" data-evidence-year="${year}" data-evidence-metric="${key}" aria-label="View evidence for FY${year} ${escape(METRICS[key]?.short || key.replace(/_/g, ' '))}">${escape(text)}</button>`;
  }

  function renderSnapshot() {
    const row = data.annualHistory.find(item => item.fiscal_year === 2026);
    const cards = [
      ['Revenue', money(row.revenue), 'Consolidated · Canada & Australia', 'revenue'],
      ['Operating cash flow', money(row.cash_flow_operations), 'Reported operating cash flow', 'cash_flow_operations'],
      ['Canadian stores', number(row.canada_store_count), 'Period-end store count · Canada only', 'canada_store_count'],
      ['Comparable sales', `${number(row.canada_comparable_sales_growth, 1)}%`, 'Same-store sales growth · Canada only', 'canada_comparable_sales_growth']
    ];
    document.getElementById('snapshot-cards').innerHTML = cards.map(([label, value, note, key]) => `<article class="kpi"><div class="kpi-label"><span>${label}</span>${sourceButton(2026, key, 'SRC ↗')}</div><p class="kpi-value">${value}</p><p class="kpi-sub">${note}</p></article>`).join('');
  }

  function renderChart() {
    const config = METRICS[metric];
    const series = buildSeries(data, metric, includeEstimates);
    if (!series.some(row => row.fiscal_year === selectedYear)) selectedYear = series[series.length - 1].fiscal_year;
    const width = 1060, height = 302, left = 46, right = 20, top = 27, bottom = 43;
    const plotHeight = height - top - bottom;
    const plotWidth = width - left - right;
    const ceiling = niceCeiling(Math.max(...series.map(row => row.value / config.divisor)) * 1.12);
    const spacing = plotWidth / series.length;
    const barWidth = Math.min(42, spacing * .49);
    const forecastStart = series.findIndex(row => row.estimate);
    let svg = `<svg viewBox="0 0 ${width} ${height}" role="group" aria-labelledby="chart-heading chart-description"><desc id="chart-description">${escape(config.label)} in ${config.axisUnit.toLowerCase()}. Select a fiscal year to inspect its value and evidence. A full data table is available below.</desc>`;
    if (forecastStart >= 0) {
      const boundary = left + forecastStart * spacing;
      svg += `<rect x="${boundary}" y="${top - 14}" width="${width - right - boundary}" height="${plotHeight + 14}" fill="#f4f6fc"/><text x="${boundary + 10}" y="${top - 1}" font-size="8" fill="#7184ad" font-family="monospace" letter-spacing="1">MODEL ESTIMATES</text><line x1="${boundary}" x2="${boundary}" y1="${top + 10}" y2="${top + plotHeight}" stroke="#c5d0e7" stroke-dasharray="3 4"/>`;
    }
    for (let i = 0; i <= 4; i++) {
      const amount = ceiling * i / 4;
      const y = top + plotHeight - (amount / ceiling) * plotHeight;
      const digits = config.divisor === 1000 ? 0 : ceiling < 3 ? 2 : 1;
      svg += `<line x1="${left}" x2="${width - right}" y1="${y}" y2="${y}" stroke="#e7ebf3"/><text x="${left - 12}" y="${y + 3}" text-anchor="end" class="chart-axis-label">${number(amount, digits)}</text>`;
    }
    series.forEach(row => {
      const index = series.indexOf(row);
      const x = left + spacing * index + spacing / 2;
      const barHeight = (row.value / config.divisor / ceiling) * plotHeight;
      const y = top + plotHeight - barHeight;
      const selected = row.fiscal_year === selectedYear;
      const fill = selected ? '#ffb08a' : row.estimate ? '#aabefb' : '#101928';
      const title = `${row.label}: ${money(row.value)}. ${row.estimate ? 'Model estimate' : 'Reported actual'}`;
      svg += `<g class="bar-hit" tabindex="0" role="button" aria-pressed="${selected}" aria-label="${escape(title)}" data-chart-year="${row.fiscal_year}"><title>${escape(title)}</title><rect x="${x - spacing / 2 + 2}" y="${top}" width="${spacing - 4}" height="${plotHeight + bottom}" fill="transparent"/><rect class="chart-bar" x="${x - barWidth / 2}" y="${y}" width="${barWidth}" height="${barHeight}" rx="2" fill="${fill}"/><text x="${x}" y="${y - 9}" text-anchor="middle" class="chart-axis-label" fill="${selected ? '#8b604a' : '#667187'}">${number(row.value / config.divisor, config.divisor === 1000 ? 0 : 2)}</text><text x="${x}" y="${height - 17}" text-anchor="middle" class="chart-label" font-weight="${selected ? 700 : 400}">${row.label}</text>${selected ? `<circle cx="${x}" cy="${height - 5}" r="2" fill="#c48561"/>` : ''}</g>`;
    });
    svg += '</svg>';
    document.getElementById('financial-chart').innerHTML = svg;
    document.getElementById('chart-heading').textContent = config.label;
    document.getElementById('chart-unit').textContent = config.axisUnit;
    document.querySelectorAll('[data-metric]').forEach(button => {
      const active = button.dataset.metric === metric;
      button.setAttribute('aria-pressed', String(active));
      button.classList.toggle('active', active);
    });
    const selected = series.find(row => row.fiscal_year === selectedYear);
    document.getElementById('chart-detail').innerHTML = `<div class="chart-detail-main"><span class="year-badge">${selected.label}</span><div><p class="chart-value">${money(selected.value)}</p><p class="chart-detail-label">${selected.estimate ? selected.fiscal_year === 2027 ? 'Actual YTD + estimated final quarter' : 'Full-year analyst forecast' : `Reported annual actual · ${selected.weeks} weeks`}</p></div></div>${sourceButton(selectedYear, metric, selected.estimate ? 'View model calculation ↗' : 'View source & page ↗', 'detail-evidence')}`;
    document.getElementById('financial-table-caption').textContent = `${config.label} · CAD millions; A = reported, E = estimate`;
    document.querySelector('#financial-table tbody').innerHTML = series.map(row => `<tr><th scope="row">${row.label}</th><td>${row.estimate ? row.fiscal_year === 2027 ? 'Actual YTD + forecast' : 'Analyst forecast' : 'Reported annual'}</td><td class="numeric">${number(row.value / 1000, 2)}</td><td>${sourceButton(row.fiscal_year, metric, row.estimate ? 'Model cell ↗' : 'Source & page ↗', '')}</td></tr>`).join('');
  }

  function selectChartYear(year, focus = false) {
    selectedYear = year;
    renderChart();
    if (focus) document.querySelector(`[data-chart-year="${year}"]`).focus();
  }

  function renderScenario() {
    const selected = document.querySelector('input[name="workbook-case"]:checked').value;
    const result = scenarioValues(data, selected);
    const test = data.verifiedScenario;
    document.getElementById('base-sss').textContent = percent(test.baseSss, 1);
    document.getElementById('test-sss').textContent = percent(test.testSss, 1);
    document.getElementById('scenario-results').innerHTML = [
      ['Consolidated revenue', result.sales, result.salesDelta, 'Operating sales forecast'],
      ['Closing cash', result.cash, result.cashDelta, 'Flows through costs & working capital']
    ].map(([label, value, delta, description]) => `<div class="scenario-result"><div class="scenario-result-label">${label}<small>${description}</small></div><div class="scenario-value">${money(value, 3)}<span class="scenario-delta">${selected === 'test' ? `+$${number(delta / 1000, 2)}m vs. starting model` : 'Starting model assumptions'}</span></div></div>`).join('');
    document.getElementById('scenario-verification').innerHTML = `<span class="tick" aria-hidden="true">✓</span><span>${test.actualsUnchanged ? 'Historical actuals unchanged in the verified input test' : 'See the workbook test report for actuals checks'}</span>`;
  }

  function driverValue(driver, value) {
    if (driver.unit === 'percent') return `${Number((value * 100).toFixed(2))}%`;
    if (driver.unit === 'CAD_thousands') return money(value);
    return number(value, driver.unit === 'days' ? 1 : 0);
  }

  function renderDriver() {
    const selected = document.getElementById('driver-select').value;
    const driver = data.assumptions.drivers.find(item => item.id === selected);
    if (!driver) throw new Error('Forecast driver not found');
    const isFullYear = Boolean(driver.guidance);
    const periods = data.assumptions.periods.map((period, i) => i === 0 ? isFullYear ? 'FY2027' : 'Q4 FY27' : period.replace('FY20', 'FY'));
    const basis = isFullYear
      ? 'FY2027: management-guidance midpoint. FY2028–FY2032: analyst estimates.'
      : 'Analyst assumptions. First column is the remaining quarter; later columns are full fiscal years.';
    document.getElementById('driver-detail').innerHTML = `<h4>${escape(driver.label)}</h4><div class="driver-periods">${driver.values.map((value, i) => `<div><span>${periods[i]}</span><strong>${driverValue(driver, value)}</strong></div>`).join('')}</div><p class="driver-rationale">${escape(driver.rationale)}</p><div class="driver-classification">${basis}${driver.guidance_source ? ` <a href="${escape(driver.guidance_source.url)}#page=${driver.guidance_source.pdf_page}" target="_blank" rel="noopener">Guidance · p. ${driver.guidance_source.printed_page} ↗</a>` : ''}</div>`;
  }

  function renderChecks() {
    const config = [
      ['historical', 'Annual statements', 'Statement totals & cross-statement ties'],
      ['interim', 'Interim statements', '39-week flows & quarter-end balances'],
      ['operating', 'Operating inputs', 'Segments, leases, D&A & classifications'],
      ['model', 'Forecast reconciliations', '+ 5 saved-workbook input tests']
    ];
    document.getElementById('checks-grid').innerHTML = config.map(([key, label, description]) => {
      const check = data.checks[key];
      return `<article class="check-item"><div class="check-number">${check.check_count}<span>${check.passed ? 'PASS' : 'REVIEW'}</span></div><h3>${label}</h3><p>${description}</p><a href="${escape(check.provenance.url)}" target="_blank" rel="noopener">Inspect results ↗</a></article>`;
    }).join('');
  }

  function renderSources() {
    const rows = filterSources(data.sources, document.getElementById('source-search').value);
    document.getElementById('source-count').textContent = `${rows.length} OF ${data.sources.length} OFFICIAL SOURCES`;
    document.getElementById('source-list').innerHTML = rows.length ? rows.map(source => `<article class="source-item"><span class="source-doc-icon" aria-hidden="true">${/\.pdf(?:$|[?#])/i.test(source.url) ? 'PDF' : 'WEB'}</span><div><a href="${escape(source.url)}" target="_blank" rel="noopener">${escape(source.title)}</a><small>${escape(source.source_id)} · ${source.published_date ? `Published ${escape(source.published_date)}` : `Reviewed ${escape(source.accessed_date)}`}</small></div><a href="${escape(source.url)}" class="source-arrow" target="_blank" rel="noopener" aria-label="Open ${escape(source.title)}">↗</a></article>`).join('') : '<p class="source-empty">No sources match this search. Try a fiscal year, such as 2026, or a document type, such as MD&amp;A.</p>';
  }

  function showEvidence(year, key, trigger) {
    const row = [...data.annualHistory, ...data.forecast].find(item => item.fiscal_year === year);
    if (!row) return;
    const amount = key === 'canada_store_count' ? `${number(row[key])} stores` : key === 'canada_comparable_sales_growth' || key === 'gross_margin' ? `${number(row[key], 1)}%` : money(row[key], 3);
    const title = METRICS[key]?.short || ({ canada_store_count: 'Canadian stores', canada_comparable_sales_growth: 'Canadian comparable sales', gross_margin: 'Gross margin' }[key]);
    let content = `<h2 id="evidence-title" class="evidence-title">${row.label} · ${escape(title)}</h2><p class="evidence-amount">${amount}</p>`;
    if (year <= 2026) {
      const source = row.provenance[key];
      const locations = [source.printed_page && `Printed page ${source.printed_page}`, source.pdf_page && `PDF page ${source.pdf_page}`].filter(Boolean).join(' · ');
      const url = `${source.url}${source.pdf_page ? `#page=${source.pdf_page}` : ''}`;
      content += `<p class="evidence-classification">REPORTED HISTORICAL OBSERVATION</p><p class="evidence-location"><strong>${escape(source.title)}</strong><br>${escape(locations)}<br>${escape(source.section)}</p>${source.notes ? `<p class="evidence-notes">${escape(source.notes)}</p>` : ''}<a class="evidence-link" href="${escape(url)}" target="_blank" rel="noopener">Open official source at the cited page <span aria-hidden="true">↗</span></a><p class="evidence-code">${escape(source.source_id)} · ${escape(source.status)}</p>`;
    } else {
      const source = row.provenance;
      const cell = source.cells[key];
      content += `<p class="evidence-classification">${year === 2027 ? 'REPORTED YTD + REMAINING-QUARTER ESTIMATE' : 'FULL-YEAR ANALYST FORECAST'}</p><p class="evidence-location">The Excel workbook calculates this estimate from its operating assumptions and linked financial statements.<br><strong>${escape(cell.sheet)}!${escape(cell.cell)}</strong></p><p class="evidence-code">Formula: ${escape(cell.formula)}</p><a class="evidence-link" href="${escape(source.summary.url)}" target="_blank" rel="noopener">Inspect forecast output <span aria-hidden="true">↗</span></a><br><a class="evidence-link" href="${escape(source.assumptions.url)}" target="_blank" rel="noopener">Review assumptions & rationale <span aria-hidden="true">↗</span></a>`;
    }
    document.getElementById('evidence-content').innerHTML = content;
    lastEvidenceTrigger = trigger;
    document.getElementById('evidence-dialog').showModal();
  }

  function closeEvidence() {
    document.getElementById('evidence-dialog').close();
  }

  function initialize() {
    if (!data) throw new Error('The packaged financial dataset did not load. Open this page from the complete repository.');
    renderSnapshot();
    renderChart();
    renderScenario();
    renderDriver();
    renderChecks();
    renderSources();
    document.querySelectorAll('[data-metric]').forEach(button => button.addEventListener('click', () => { metric = button.dataset.metric; renderChart(); }));
    document.getElementById('show-estimates').addEventListener('change', event => { includeEstimates = event.target.checked; renderChart(); });
    document.querySelectorAll('input[name="workbook-case"]').forEach(input => input.addEventListener('change', renderScenario));
    document.getElementById('driver-select').addEventListener('change', renderDriver);
    document.getElementById('source-search').addEventListener('input', renderSources);
    document.addEventListener('click', event => {
      const evidence = event.target.closest('[data-evidence-year]');
      if (evidence) showEvidence(Number(evidence.dataset.evidenceYear), evidence.dataset.evidenceMetric, evidence);
      const point = event.target.closest('[data-chart-year]');
      if (point) selectChartYear(Number(point.dataset.chartYear), true);
    });
    document.getElementById('financial-chart').addEventListener('keydown', event => {
      const point = event.target.closest('[data-chart-year]');
      if (!point) return;
      const series = buildSeries(data, metric, includeEstimates);
      const index = series.findIndex(row => row.fiscal_year === Number(point.dataset.chartYear));
      if (['ArrowRight', 'ArrowLeft', 'Home', 'End', 'Enter', ' '].includes(event.key)) {
        event.preventDefault();
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? series.length - 1 : event.key === 'ArrowRight' ? Math.min(index + 1, series.length - 1) : event.key === 'ArrowLeft' ? Math.max(index - 1, 0) : index;
        selectChartYear(series[next].fiscal_year, true);
      }
    });
    const dialog = document.getElementById('evidence-dialog');
    document.querySelector('.close-dialog').addEventListener('click', closeEvidence);
    dialog.addEventListener('click', event => { if (event.target === dialog) { const bounds = dialog.getBoundingClientRect(); if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closeEvidence(); } });
    dialog.addEventListener('close', () => { lastEvidenceTrigger?.focus(); });
    document.documentElement.dataset.demoReady = 'true';
  }

  try { initialize(); } catch (error) {
    document.getElementById('snapshot-cards').innerHTML = `<p class="load-error">${escape(error.message)} The Excel workbook and source records remain available through the repository links.</p>`;
    console.error(error);
  }
}());
