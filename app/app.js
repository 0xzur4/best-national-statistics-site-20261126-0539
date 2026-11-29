/* NusaStat — Indonesia in Numbers. Plain JavaScript, no libraries, no network.
   Seven hash-routed views render from the data in data.js and the charts in
   charts.js. Nothing is sent anywhere; the site works from its own files. */

(function () {
  'use strict';

  var D = nusastatData();
  var C = window.NusaCharts;
  var TOTAL_POP = 281.6;

  /* ---------- helpers ---------- */

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function num(n, digits) {
    var v = Number(n) || 0;
    return v.toLocaleString('en-US', { minimumFractionDigits: digits || 0, maximumFractionDigits: digits || 0 });
  }

  function navActive(route) {
    $all('.site-nav a').forEach(function (a) {
      if (a.getAttribute('data-nav') === route) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  function sourceNote(source, year) {
    return '<p class="source-note">Source: ' + esc(source) + ', ' + esc(year) + '.</p>';
  }

  function legend(items) {
    return '<ul class="legend">' + items.map(function (it, i) {
      return '<li><span class="swatch" style="background:' + C.PALETTE[i % C.PALETTE.length] + '"></span>' + esc(it) + '</li>';
    }).join('') + '</ul>';
  }

  /* ---------- overview ---------- */

  function renderOverview() {
    var top = D.provinces.slice(0, 5);
    var html = '<h1>Indonesia in numbers</h1>' +
      '<p class="page-intro">The national statistics of Indonesia, in one place: how many people ' +
      'there are, how the economy is doing, how healthy and educated the country is, and how ' +
      'the 38 provinces compare. Every figure names its source and year.</p>' +
      '<div class="stats" role="group" aria-label="Key indicators">' +
      D.indicators.slice(0, 8).map(function (ind) {
        return '<div class="stat"><p class="stat-label">' + esc(ind.label) + '</p>' +
          '<p class="stat-value">' + esc(ind.value) + '</p>' +
          '<p class="stat-note">' + esc(ind.note) + ' · ' + esc(ind.source) + '</p></div>';
      }).join('') + '</div>' +
      '<div class="grid grid-2">' +
      '<section class="card" aria-labelledby="ov-pop"><h2 id="ov-pop">Population, 2015–2025</h2>' +
      '<div class="chart-wrap"><canvas class="chart" id="ov-pop-chart" role="img" aria-label="Line chart of Indonesia population 2015 to 2025, rising from 255.6 to 284.4 million"></canvas></div>' +
      '<p class="chart-note">From 255.6 million in 2015 to 281.6 million in 2024, growing about 1% a year. ' +
      'Java alone holds 55.9% of everyone in the country.</p>' +
      '<p class="card-link"><a href="#/population">Population in detail</a></p>' + sourceNote('BPS', '2024') + '</section>' +
      '<section class="card" aria-labelledby="ov-econ"><h2 id="ov-econ">Economy: GDP and growth</h2>' +
      '<div class="chart-wrap"><canvas class="chart" id="ov-gdp-chart" role="img" aria-label="Bar chart of nominal GDP 2019 to 2024, rising from 15,833 to 22,139 trillion rupiah"></canvas></div>' +
      '<p class="chart-note">Nominal GDP reached Rp 22,139 trillion in 2024, growing 5.03% in real terms. ' +
      'Manufacturing is the largest sector at 18.7% of GDP.</p>' +
      '<p class="card-link"><a href="#/economy">Economy in detail</a></p>' + sourceNote('BPS', '2024') + '</section>' +
      '</div>' +
      '<div class="grid grid-2" style="margin-top:1rem">' +
      '<section class="card" aria-labelledby="ov-hdi"><h2 id="ov-hdi">Human development keeps rising</h2>' +
      '<div class="chart-wrap"><canvas class="chart" id="ov-hdi-chart" role="img" aria-label="Line chart of the Human Development Index 2015 to 2024, rising from 69.6 to 75.0"></canvas></div>' +
      '<p class="chart-note">The Human Development Index rose from 69.6 in 2015 to 75.02 in 2024. ' +
      'Life expectancy is 73.8 years; adult literacy is 97.8%.</p>' +
      '<p class="card-link"><a href="#/health">Health</a> · <a href="#/education">Education</a></p>' + sourceNote('BPS', '2024') + '</section>' +
      '<section class="card" aria-labelledby="ov-top"><h2 id="ov-top">Largest provinces</h2>' +
      '<ol class="rank-list">' + top.map(function (p, i) {
        return '<li><span class="rank-num">' + (i + 1) + '</span><span class="rank-name">' + esc(p.name) + '</span>' +
          '<span class="rank-value">' + num(p.pop, 1) + ' million</span></li>';
      }).join('') + '</ol>' +
      '<p class="chart-note">West Java is the most populous province; Jakarta, the capital, is the ' +
      'densest place in the country at about 16,000 people per km².</p>' +
      '<p class="card-link"><a href="#/regions">All 38 provinces, sortable</a></p>' + sourceNote('BPS', '2024') + '</section>' +
      '</div>' +
      '<section class="card" style="margin-top:1rem" aria-labelledby="ov-facts"><h2 id="ov-facts">About Indonesia</h2>' +
      '<dl class="facts">' + D.facts.map(function (f) {
        return '<div><dt>' + esc(f.label) + '</dt><dd>' + esc(f.value) + '</dd></div>';
      }).join('') + '</dl>' +
      '<p class="card-link"><a href="#/data">Full data tables and sources</a></p></section>';
    $('#view').innerHTML = html;
    C.drawLine($('#ov-pop-chart'), D.population.map(function (p) { return { label: String(p.year).slice(2), value: p.value }; }),
      { min: 240, max: 290, format: function (v) { return num(v, 0) + 'M'; }, showValues: false, height: 240 });
    C.drawBars($('#ov-gdp-chart'), D.economy.map(function (e) { return { label: String(e.year).slice(2), value: e.gdp }; }),
      { format: function (v) { return 'Rp ' + num(v, 0) + 'T'; }, height: 240 });
    C.drawLine($('#ov-hdi-chart'), D.hdi.map(function (p) { return { label: String(p.year).slice(2), value: p.value }; }),
      { min: 65, max: 78, format: function (v) { return num(v, 1); }, showValues: false, height: 240 });
  }

  /* ---------- population ---------- */

  function renderPopulation() {
    var html = '<h1>Population</h1>' +
      '<p class="page-intro">281.6 million people in 2024, the fourth-largest population in the world. ' +
      'Growth has slowed to about 1% a year, the population is young — median age about 31 — ' +
      'and more than half of everyone lives on Java.</p>' +
      '<div class="stats" role="group" aria-label="Population at a glance">' +
      '<div class="stat"><p class="stat-label">Population, 2024</p><p class="stat-value">281.6 million</p><p class="stat-note">BPS mid-year estimate</p></div>' +
      '<div class="stat"><p class="stat-label">Growth, 2024</p><p class="stat-value">1.0% a year</p><p class="stat-note">Down from 1.3% in 2015</p></div>' +
      '<div class="stat"><p class="stat-label">Density</p><p class="stat-value">148 / km²</p><p class="stat-note">National average, 2024</p></div>' +
      '<div class="stat"><p class="stat-label">Urban share</p><p class="stat-value">58.6%</p><p class="stat-note">Live in towns and cities, 2024</p></div>' +
      '</div>' +
      '<div class="grid grid-2">' +
      '<section class="card" aria-labelledby="pop-trend"><h2 id="pop-trend">Population, 2015–2025</h2>' +
      '<div class="chart-wrap"><canvas class="chart" id="pop-line" role="img" aria-label="Line chart of population 2015 to 2025"></canvas></div>' +
      sourceNote('BPS', '2015–2025, mid-year estimates') + '</section>' +
      '<section class="card" aria-labelledby="pop-age"><h2 id="pop-age">Age structure, 2024</h2>' +
      '<div class="chart-wrap"><canvas class="chart" id="pop-donut" role="img" aria-label="Donut chart of age structure: 24.7 percent under 15, 68.9 percent working age, 6.4 percent 65 and over"></canvas></div>' +
      legend(['0–14 years: 24.7%', '15–64 years: 68.9%', '65+ years: 6.4%']) +
      '<p class="chart-note">Nearly seven in ten Indonesians are of working age — the demographic dividend ' +
      'that drives the economy.</p>' + sourceNote('BPS / UN', '2024') + '</section>' +
      '</div>' +
      '<div class="grid grid-2" style="margin-top:1rem">' +
      '<section class="card" aria-labelledby="pop-pyramid"><h2 id="pop-pyramid">Age pyramid, 2024</h2>' +
      '<div class="chart-wrap"><canvas class="chart" id="pop-pyramid-chart" role="img" aria-label="Population pyramid by five-year age band, 2024"></canvas></div>' +
      '<p class="chart-note">Millions of men (left) and women (right) in each five-year band. The wide base ' +
      'is narrowing as fertility falls.</p>' + sourceNote('BPS', '2024') + '</section>' +
      '<section class="card" aria-labelledby="pop-dense"><h2 id="pop-dense">Where people are packed in</h2>' +
      '<div class="chart-wrap"><canvas class="chart" id="pop-dense-chart" role="img" aria-label="Horizontal bar chart of the densest provinces"></canvas></div>' +
      '<p class="chart-note">Jakarta is about twelve times as dense as the next province. ' +
      'Papua, by contrast, averages fewer than 10 people per km².</p>' + sourceNote('BPS', '2024') + '</section>' +
      '</div>' +
      '<section class="card" style="margin-top:1rem" aria-labelledby="pop-islands"><h2 id="pop-islands">Share of population by island group, 2024</h2>' +
      '<div class="chart-wrap"><canvas class="chart" id="pop-islands-chart" role="img" aria-label="Donut chart of population share by island group"></canvas></div>' +
      legend(D.islands.map(function (i) { return i.label + ': ' + i.value + '%'; })) +
      '<p class="card-link"><a href="#/regions">See every province</a></p>' + sourceNote('BPS', '2024') + '</section>';
    $('#view').innerHTML = html;
    C.drawLine($('#pop-line'), D.population.map(function (p) { return { label: String(p.year).slice(2), value: p.value }; }),
      { format: function (v) { return num(v, 0) + 'M'; }, showValues: true, height: 260 });
    C.drawDonut($('#pop-donut'), D.ageStructure.map(function (a) { return { label: a.group, value: a.value }; }),
      { centre: '68.9%', centreLabel: 'working age', height: 240 });
    C.drawPyramid($('#pop-pyramid-chart'), D.pyramid);
    C.drawHbars($('#pop-dense-chart'), D.densest.map(function (p) { return { label: p.name, value: p.value }; }),
      { format: function (v) { return num(v, 0) + '/km²'; }, labelWidth: 110, height: 300 });
    C.drawDonut($('#pop-islands-chart'), D.islands.map(function (i) { return { label: i.label, value: i.value }; }),
      { centre: '55.9%', centreLabel: 'on Java', height: 240 });
  }

  /* ---------- economy ---------- */

  var econYear = 2024;

  function renderEconomy() {
    var row = D.economy.filter(function (e) { return e.year === econYear; })[0] || D.economy[D.economy.length - 1];
    var prev = D.economy.filter(function (e) { return e.year === econYear - 1; })[0];
    var surplus = Math.round((row.exports - row.imports) * 10) / 10;
    var html = '<h1>Economy</h1>' +
      '<p class="page-intro">Southeast Asia’s largest economy. Pick a year to see that year’s figures: ' +
      'GDP, growth, inflation, unemployment, poverty, and trade — all from BPS.</p>' +
      '<div class="year-picker" role="group" aria-label="Choose a year">' +
      '<label for="econ-year">Year</label>' +
      '<select id="econ-year">' + D.economy.map(function (e) {
        return '<option value="' + e.year + '"' + (e.year === econYear ? ' selected' : '') + '>' + e.year + '</option>';
      }).join('') + '</select>' +
      '<span class="year-note" id="econ-year-note">Showing ' + econYear + (prev ? ' (previous year: ' + (econYear - 1) + ')' : '') + '</span>' +
      '</div>' +
      '<div class="stats" role="group" aria-label="Economy in the chosen year">' +
      '<div class="stat"><p class="stat-label">GDP (nominal)</p><p class="stat-value">Rp ' + num(row.gdp, 0) + ' T</p><p class="stat-note">BPS, ' + econYear + '</p></div>' +
      '<div class="stat"><p class="stat-label">Real growth</p><p class="stat-value">' + (row.growth > 0 ? '+' : '') + num(row.growth, 2) + '%</p><p class="stat-note">Year on year, BPS, ' + econYear + '</p></div>' +
      '<div class="stat"><p class="stat-label">Inflation</p><p class="stat-value">' + num(row.inflation, 2) + '%</p><p class="stat-note">CPI, December, BPS, ' + econYear + '</p></div>' +
      '<div class="stat"><p class="stat-label">Unemployment</p><p class="stat-value">' + num(row.unemployment, 2) + '%</p><p class="stat-note">Open rate, August, BPS, ' + econYear + '</p></div>' +
      '<div class="stat"><p class="stat-label">Poverty rate</p><p class="stat-value">' + num(row.poverty, 2) + '%</p><p class="stat-note">BPS, ' + econYear + '</p></div>' +
      '<div class="stat"><p class="stat-label">Exports</p><p class="stat-value">US$' + num(row.exports, 1) + 'B</p><p class="stat-note">BPS, ' + econYear + '</p></div>' +
      '<div class="stat"><p class="stat-label">Imports</p><p class="stat-value">US$' + num(row.imports, 1) + 'B</p><p class="stat-note">BPS, ' + econYear + '</p></div>' +
      '<div class="stat"><p class="stat-label">Trade balance</p><p class="stat-value">' + (surplus >= 0 ? '+' : '−') + 'US$' + num(Math.abs(surplus), 1) + 'B</p><p class="stat-note">' + (surplus >= 0 ? 'Surplus' : 'Deficit') + ', BPS, ' + econYear + '</p></div>' +
      '</div>' +
      '<div class="grid grid-2">' +
      '<section class="card" aria-labelledby="econ-gdp"><h2 id="econ-gdp">GDP, 2019–2024 (Rp trillion)</h2>' +
      '<div class="chart-wrap"><canvas class="chart" id="econ-gdp-chart" role="img" aria-label="Bar chart of nominal GDP 2019 to 2024"></canvas></div>' +
      '<p class="chart-note">GDP dipped in 2020, the pandemic year, then grew every year after. ' +
      'GDP per person reached Rp 78.6 million in 2024.</p>' + sourceNote('BPS', '2019–2024') + '</section>' +
      '<section class="card" aria-labelledby="econ-growth"><h2 id="econ-growth">Growth and inflation, 2019–2024</h2>' +
      '<div class="chart-wrap"><canvas class="chart" id="econ-growth-chart" role="img" aria-label="Line chart of real GDP growth 2019 to 2024, from 5.02 percent down to minus 2.07 in 2020 and back to 5.03"></canvas></div>' +
      '<p class="chart-note">Growth fell to −2.07% in 2020, then settled near 5% a year. Inflation spiked to ' +
      '5.51% in 2022 and cooled to 1.57% in 2024.</p>' + sourceNote('BPS', '2019–2024') + '</section>' +
      '</div>' +
      '<div class="grid grid-2" style="margin-top:1rem">' +
      '<section class="card" aria-labelledby="econ-sectors"><h2 id="econ-sectors">What makes up GDP, 2024</h2>' +
      '<div class="chart-wrap"><canvas class="chart" id="econ-sectors-chart" role="img" aria-label="Donut chart of GDP by sector 2024"></canvas></div>' +
      legend(D.sectors.slice(0, 6).map(function (s) { return s.label + ': ' + s.value + '%'; })) +
      sourceNote('BPS', '2024') + '</section>' +
      '<section class="card" aria-labelledby="econ-trade"><h2 id="econ-trade">Exports vs imports, 2019–2024 (US$B)</h2>' +
      '<div class="chart-wrap"><canvas class="chart" id="econ-trade-chart" role="img" aria-label="Grouped bar chart of exports and imports 2019 to 2024"></canvas></div>' +
      legend(['Exports', 'Imports']) +
      '<p class="chart-note">Indonesia has run a goods trade surplus every year since 2020 — US$31.0B in 2024.</p>' +
      sourceNote('BPS', '2019–2024') + '</section>' +
      '</div>' +
      '<section class="card" style="margin-top:1rem" aria-labelledby="econ-exports"><h2 id="econ-exports">Top export goods, 2024 (US$ billion)</h2>' +
      '<div class="chart-wrap"><canvas class="chart" id="econ-exports-chart" role="img" aria-label="Horizontal bar chart of top export goods 2024"></canvas></div>' +
      '<p class="chart-note">Coal alone earned US$46.8B in 2024; palm oil, iron and steel follow. ' +
      'Manufactured goods now make up most of what Indonesia sells abroad.</p>' + sourceNote('BPS', '2024') + '</section>';
    $('#view').innerHTML = html;
    $('#econ-year').addEventListener('change', function (ev) {
      econYear = Number(ev.target.value);
      renderEconomy();
    });
    C.drawBars($('#econ-gdp-chart'), D.economy.map(function (e) { return { label: String(e.year).slice(2), value: e.gdp }; }),
      { format: function (v) { return 'Rp ' + num(v, 0) + 'T'; }, showValues: false, height: 240 });
    C.drawLine($('#econ-growth-chart'), D.economy.map(function (e) { return { label: String(e.year).slice(2), value: e.growth }; }),
      { min: -3, max: 6, format: function (v) { return num(v, 1) + '%'; }, showValues: true, zeroLine: true, height: 240 });
    C.drawDonut($('#econ-sectors-chart'), D.sectors.map(function (s) { return { label: s.label, value: s.value }; }),
      { centre: '18.7%', centreLabel: 'manufacturing', height: 260 });
    C.drawGroupedBars($('#econ-trade-chart'), D.economy.map(function (e) { return { label: String(e.year).slice(2), a: e.exports, b: e.imports }; }),
      'Exports', 'Imports', { format: function (v) { return '$' + num(v, 0) + 'B'; }, height: 240 });
    C.drawHbars($('#econ-exports-chart'), D.exports.map(function (e) { return { label: e.label, value: e.value }; }),
      { format: function (v) { return '$' + num(v, 1) + 'B'; }, labelWidth: 170, height: 300 });
  }

  /* ---------- health ---------- */

  function renderHealth() {
    var html = '<h1>Health</h1>' +
      '<p class="page-intro">Indonesians live longer than ever — 73.8 years at birth in 2024 — and child ' +
      'health keeps improving, but stunting and uneven access to care remain the big challenges.</p>' +
      '<div class="stats" role="group" aria-label="Health at a glance">' +
      D.health.slice(0, 8).map(function (ind) {
        return '<div class="stat"><p class="stat-label">' + esc(ind.label) + '</p>' +
          '<p class="stat-value">' + esc(ind.value) + '</p>' +
          '<p class="stat-note">' + esc(ind.source) + ', ' + esc(ind.year) + '</p></div>';
      }).join('') + '</div>' +
      '<div class="grid grid-2">' +
      '<section class="card" aria-labelledby="health-life"><h2 id="health-life">Life expectancy, 2015–2024</h2>' +
      '<div class="chart-wrap"><canvas class="chart" id="health-life-chart" role="img" aria-label="Line chart of life expectancy 2015 to 2024, rising from 71.2 to 73.8 years"></canvas></div>' +
      '<p class="chart-note">Life expectancy rose 2.6 years in a decade, with no lost year even through the pandemic.</p>' +
      sourceNote('BPS', '2015–2024') + '</section>' +
      '<section class="card" aria-labelledby="health-stunt"><h2 id="health-stunt">Stunting in children under 5</h2>' +
      '<div class="chart-wrap"><canvas class="chart" id="health-stunt-chart" role="img" aria-label="Bar chart of stunting prevalence falling from 30.8 percent in 2018 to 19.8 percent in 2024"></canvas></div>' +
      '<p class="chart-note">Stunting fell from 30.8% in 2018 to 19.8% in 2024 — still one child in five, ' +
      'and the government’s target is 14% by 2029.</p>' + sourceNote('SSGI, Ministry of Health', '2018–2024') + '</section>' +
      '</div>' +
      '<section class="card" style="margin-top:1rem" aria-labelledby="health-read"><h2 id="health-read">How to read these numbers</h2>' +
      '<p>Infant mortality counts babies who die before their first birthday per 1,000 born alive; ' +
      'maternal mortality counts mothers who die from pregnancy-related causes per 100,000 live births. ' +
      'Stunting means a child is far shorter than the standard for their age — a sign of chronic ' +
      'undernutrition in the first 1,000 days of life. The puskesmas network — over 10,000 community ' +
      'health centres — is the front line of care in villages and small towns.</p>' +
      '<p class="card-link"><a href="#/data">Full health table with sources</a></p></section>';
    $('#view').innerHTML = html;
    C.drawLine($('#health-life-chart'), D.lifeExpectancy.map(function (p) { return { label: String(p.year).slice(2), value: p.value }; }),
      { min: 70, max: 75, format: function (v) { return num(v, 1) + ' yrs'; }, showValues: false, height: 240 });
    C.drawBars($('#health-stunt-chart'), D.stunting.map(function (p) { return { label: String(p.year).slice(2), value: p.value }; }),
      { format: function (v) { return num(v, 1) + '%'; }, showValues: true, color: '#a63a2a', height: 240 });
  }

  /* ---------- education ---------- */

  function renderEducation() {
    var html = '<h1>Education</h1>' +
      '<p class="page-intro">Nearly every child now finishes primary school, and the average Indonesian ' +
      'spends 9 years in school — up from 7.9 a decade ago. The gap is at the top: only about ' +
      'three in eight young people reach university.</p>' +
      '<div class="stats" role="group" aria-label="Education at a glance">' +
      D.education.slice(0, 8).map(function (ind) {
        return '<div class="stat"><p class="stat-label">' + esc(ind.label) + '</p>' +
          '<p class="stat-value">' + esc(ind.value) + '</p>' +
          '<p class="stat-note">' + esc(ind.source) + ', ' + esc(ind.year) + '</p></div>';
      }).join('') + '</div>' +
      '<div class="grid grid-2">' +
      '<section class="card" aria-labelledby="edu-school"><h2 id="edu-school">Mean years of schooling, 2015–2024</h2>' +
      '<div class="chart-wrap"><canvas class="chart" id="edu-school-chart" role="img" aria-label="Line chart of mean years of schooling rising from 7.9 in 2015 to 9.0 in 2024"></canvas></div>' +
      '<p class="chart-note">One extra year of schooling in a decade. The average adult has finished junior ' +
      'secondary school; the next milestone is completing senior secondary.</p>' + sourceNote('BPS', '2015–2024') + '</section>' +
      '<section class="card" aria-labelledby="edu-enrol"><h2 id="edu-enrol">Enrolment by level, 2024</h2>' +
      '<div class="chart-wrap"><canvas class="chart" id="edu-enrol-chart" role="img" aria-label="Horizontal bar chart of net enrolment by level"></canvas></div>' +
      '<p class="chart-note">Enrolment is near-universal in primary school, then falls at each step: ' +
      'about a quarter of teenagers are not in senior secondary school.</p>' + sourceNote('BPS', '2024') + '</section>' +
      '</div>' +
      '<section class="card" style="margin-top:1rem" aria-labelledby="edu-read"><h2 id="edu-read">How to read these numbers</h2>' +
      '<p>Net enrolment is the share of children of the official age for a level who are actually enrolled ' +
      'at that level. Mean years of schooling is the average schooling completed by people aged 25 and over. ' +
      'Tertiary gross enrolment counts everyone enrolled in higher education against the population of ' +
      'typical university age, so it can pass 100% in theory — in Indonesia it is 38.4%.</p>' +
      '<p class="card-link"><a href="#/data">Full education table with sources</a></p></section>';
    $('#view').innerHTML = html;
    C.drawLine($('#edu-school-chart'), D.schooling.map(function (p) { return { label: String(p.year).slice(2), value: p.value }; }),
      { min: 7, max: 10, format: function (v) { return num(v, 1) + ' yrs'; }, showValues: false, height: 240 });
    C.drawHbars($('#edu-enrol-chart'), D.enrolment.map(function (e) { return { label: e.label, value: e.value }; }),
      { format: function (v) { return num(v, 1) + '%'; }, labelWidth: 170, height: 200 });
  }

  /* ---------- regions ---------- */

  var regionSort = { key: 'pop', dir: -1 };
  var regionQuery = '';
  var regionIsland = '';

  function regionRows() {
    var rows = D.provinces.map(function (p) {
      return {
        name: p.name, island: p.island, pop: p.pop, hdi: p.hdi,
        share: Math.round((p.pop / TOTAL_POP) * 1000) / 10
      };
    });
    if (regionIsland) rows = rows.filter(function (r) { return r.island === regionIsland; });
    if (regionQuery) {
      var q = regionQuery.toLowerCase();
      rows = rows.filter(function (r) { return r.name.toLowerCase().indexOf(q) !== -1 || r.island.toLowerCase().indexOf(q) !== -1; });
    }
    var k = regionSort.key, d = regionSort.dir;
    rows.sort(function (a, b) {
      var av = a[k], bv = b[k];
      if (typeof av === 'string') return av < bv ? -d : av > bv ? d : 0;
      return (av - bv) * d;
    });
    return rows;
  }

  function regionTableHtml() {
    var rows = regionRows();
    if (!rows.length) return '<p class="empty">No province matches that search. Clear the search or pick another island group.</p>';
    function th(label, key) {
      var arrow = regionSort.key === key ? (regionSort.dir === -1 ? ' ▼' : ' ▲') : '';
      return '<th scope="col"><button type="button" class="sort-btn" data-sort="' + key + '">' + label + arrow + '</button></th>';
    }
    return '<div class="table-wrap"><table><caption>Provinces of Indonesia — population and HDI, 2024</caption>' +
      '<thead><tr>' + th('Province', 'name') + th('Island group', 'island') + th('Population (million)', 'pop') + th('Share of Indonesia', 'share') + th('HDI 2024', 'hdi') + '<th scope="col">Detail</th></tr></thead><tbody>' +
      rows.map(function (r) {
        return '<tr><td><strong>' + esc(r.name) + '</strong></td><td>' + esc(r.island) + '</td>' +
          '<td class="num">' + num(r.pop, 1) + '</td><td class="num">' + num(r.share, 1) + '%</td>' +
          '<td class="num">' + num(r.hdi, 1) + '</td>' +
          '<td><button type="button" class="btn btn-ghost btn-small" data-province="' + esc(r.name) + '">View</button></td></tr>';
      }).join('') + '</tbody></table></div>' +
      '<p class="chart-note" id="region-count">' + rows.length + ' of 38 provinces shown. Click a column heading to sort; click View for a province’s detail.</p>';
  }

  function renderRegions() {
    var islands = [];
    D.provinces.forEach(function (p) { if (islands.indexOf(p.island) === -1) islands.push(p.island); });
    var html = '<h1>Regions: the 38 provinces</h1>' +
      '<p class="page-intro">Indonesia’s provinces range from West Java, with 48.4 million people, to ' +
      'South Papua, with about 600,000. Sort the table, search it, or filter by island group — ' +
      'and open any province for its detail.</p>' +
      '<div class="filters" role="search" aria-label="Filter provinces">' +
      '<div class="field search"><label for="region-search">Search provinces</label><input id="region-search" type="search" placeholder="e.g. Java, Papua, Bali" value="' + esc(regionQuery) + '"></div>' +
      '<div class="field"><label for="region-island">Island group</label><select id="region-island"><option value="">All island groups</option>' +
      islands.map(function (isl) { return '<option' + (isl === regionIsland ? ' selected' : '') + '>' + esc(isl) + '</option>'; }).join('') + '</select></div>' +
      '</div>' +
      '<div id="region-detail"></div>' +
      '<div id="region-table">' + regionTableHtml() + '</div>' +
      sourceNote('BPS', '2024, population mid-year estimates; HDI rounded');
    $('#view').innerHTML = html;
    $('#region-search').addEventListener('input', function (ev) {
      regionQuery = ev.target.value.trim();
      $('#region-table').innerHTML = regionTableHtml();
    });
    $('#region-island').addEventListener('change', function (ev) {
      regionIsland = ev.target.value;
      $('#region-table').innerHTML = regionTableHtml();
    });
    $('#view').addEventListener('click', function (ev) {
      var sortBtn = ev.target.closest('[data-sort]');
      var provBtn = ev.target.closest('[data-province]');
      if (sortBtn) {
        var key = sortBtn.getAttribute('data-sort');
        if (regionSort.key === key) regionSort.dir = -regionSort.dir;
        else regionSort = { key: key, dir: key === 'name' || key === 'island' ? 1 : -1 };
        $('#region-table').innerHTML = regionTableHtml();
      } else if (provBtn) {
        showProvince(provBtn.getAttribute('data-province'));
      }
    });
  }

  function ordinal(n) {
    if (n % 100 >= 11 && n % 100 <= 13) return n + 'th';
    if (n % 10 === 1) return n + 'st';
    if (n % 10 === 2) return n + 'nd';
    if (n % 10 === 3) return n + 'rd';
    return n + 'th';
  }

  function showProvince(name) {
    var p = D.provinces.filter(function (x) { return x.name === name; })[0];
    if (!p) return;
    var rank = D.provinces.slice().sort(function (a, b) { return b.pop - a.pop; }).indexOf(p) + 1;
    var share = Math.round((p.pop / TOTAL_POP) * 1000) / 10;
    var hdiNote = p.hdi >= 80 ? 'very high human development' : p.hdi >= 70 ? 'high human development' : p.hdi >= 60 ? 'medium human development' : 'low human development';
    var box = $('#region-detail');
    box.innerHTML = '<section class="card detail-card" aria-labelledby="prov-title"><h2 id="prov-title">' + esc(p.name) + '</h2>' +
      '<p><strong>' + num(p.pop, 1) + ' million people</strong> — the ' + ordinal(rank) +
      ' largest province, ' + num(share, 1) + '% of Indonesia, in the ' + esc(p.island) + ' group.</p>' +
      '<p>Human Development Index 2024: <strong>' + num(p.hdi, 1) + '</strong> (' + hdiNote + '). ' +
      'The national HDI is 75.02; Jakarta leads at 82.4, Highland Papua is lowest at 56.2.</p>' +
      '<p class="chart-note">Population: BPS mid-year estimate, 2024, rounded. HDI: BPS, 2024.</p>' +
      '<p><button type="button" class="btn btn-ghost btn-small" id="prov-close">Close detail</button></p></section>';
    $('#prov-close').addEventListener('click', function () { box.innerHTML = ''; });
    box.scrollIntoView({ block: 'nearest' });
  }

  /* ---------- data & sources ---------- */

  function download(name, text, type) {
    var blob = new Blob([text], { type: type });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function renderData() {
    var html = '<h1>Data &amp; sources</h1>' +
      '<p class="page-intro">Every figure on this site, in tables you can copy, with its source. ' +
      'Download the whole dataset as CSV or JSON — everything stays on your device.</p>' +
      '<div class="btn-row"><button type="button" class="btn btn-primary" id="dl-csv">Download all data (CSV)</button>' +
      '<button type="button" class="btn btn-ghost" id="dl-json">Download all data (JSON)</button></div>' +
      '<p class="chart-note" id="dl-msg" role="status" aria-live="polite"></p>' +
      '<section class="card" style="margin-top:1rem" aria-labelledby="data-pop"><h2 id="data-pop">Population by year (millions)</h2>' +
      '<div class="table-wrap"><table><caption>Population, mid-year estimates</caption><thead><tr><th scope="col">Year</th><th scope="col" class="num">Population (million)</th></tr></thead><tbody>' +
      D.population.map(function (p) { return '<tr><td>' + p.year + '</td><td class="num">' + num(p.value, 1) + '</td></tr>'; }).join('') +
      '</tbody></table></div>' + sourceNote('BPS', '2015–2025') + '</section>' +
      '<section class="card" style="margin-top:1rem" aria-labelledby="data-econ"><h2 id="data-econ">Economy by year</h2>' +
      '<div class="table-wrap"><table><caption>GDP, growth, inflation, unemployment, poverty, trade</caption><thead><tr><th scope="col">Year</th><th scope="col" class="num">GDP (Rp T)</th><th scope="col" class="num">Growth %</th><th scope="col" class="num">Inflation %</th><th scope="col" class="num">Unemployment %</th><th scope="col" class="num">Poverty %</th><th scope="col" class="num">Exports (US$B)</th><th scope="col" class="num">Imports (US$B)</th></tr></thead><tbody>' +
      D.economy.map(function (e) {
        return '<tr><td>' + e.year + '</td><td class="num">' + num(e.gdp, 0) + '</td><td class="num">' + num(e.growth, 2) + '</td><td class="num">' + num(e.inflation, 2) + '</td><td class="num">' + num(e.unemployment, 2) + '</td><td class="num">' + num(e.poverty, 2) + '</td><td class="num">' + num(e.exports, 1) + '</td><td class="num">' + num(e.imports, 1) + '</td></tr>';
      }).join('') + '</tbody></table></div>' + sourceNote('BPS', '2019–2024') + '</section>' +
      '<section class="card" style="margin-top:1rem" aria-labelledby="data-health"><h2 id="data-health">Health indicators</h2>' +
      '<div class="table-wrap"><table><caption>Health indicators with source and year</caption><thead><tr><th scope="col">Indicator</th><th scope="col">Value</th><th scope="col">Year</th><th scope="col">Source</th></tr></thead><tbody>' +
      D.health.map(function (ind) {
        return '<tr><td>' + esc(ind.label) + '</td><td>' + esc(ind.value) + '</td><td>' + esc(ind.year) + '</td><td>' + esc(ind.source) + '</td></tr>';
      }).join('') + '</tbody></table></div></section>' +
      '<section class="card" style="margin-top:1rem" aria-labelledby="data-edu"><h2 id="data-edu">Education indicators</h2>' +
      '<div class="table-wrap"><table><caption>Education indicators with source and year</caption><thead><tr><th scope="col">Indicator</th><th scope="col">Value</th><th scope="col">Year</th><th scope="col">Source</th></tr></thead><tbody>' +
      D.education.map(function (ind) {
        return '<tr><td>' + esc(ind.label) + '</td><td>' + esc(ind.value) + '</td><td>' + esc(ind.year) + '</td><td>' + esc(ind.source) + '</td></tr>';
      }).join('') + '</tbody></table></div></section>' +
      '<section class="card" style="margin-top:1rem" aria-labelledby="data-src"><h2 id="data-src">Sources and method</h2>' +
      '<p><strong>BPS (Statistics Indonesia)</strong> — population, GDP, inflation, unemployment, poverty, ' +
      'HDI, literacy and schooling. Figures are the latest BPS releases at the time of writing (November 2026); ' +
      'population is the mid-year estimate, GDP is nominal unless a view says real growth.</p>' +
      '<p><strong>World Bank</strong> — infant and under-5 mortality, 2023. <strong>WHO / UN</strong> — maternal ' +
      'mortality, 2020; health spending, 2022. <strong>SSGI, Ministry of Health</strong> — stunting, 2018–2024. ' +
      '<strong>Ministry of Education</strong> — number of primary schools, 2023/24. <strong>Bank Indonesia</strong> — ' +
      'average rupiah exchange rate, 2024.</p>' +
      '<p>Figures are rounded for display; where a source publishes a range, the headline figure is shown. ' +
      'This site is not affiliated with BPS or any government body. It runs entirely offline: the data ships ' +
      'in its own files and nothing is fetched from a network.</p>' +
      '<p><a href="#/">Back to the overview</a></p></section>';
    $('#view').innerHTML = html;
    $('#dl-csv').addEventListener('click', function () {
      var lines = ['dataset,year,indicator,value,source'];
      D.population.forEach(function (p) { lines.push(['population', p.year, 'Population (million)', p.value, 'BPS'].join(',')); });
      D.economy.forEach(function (e) {
        lines.push(['economy', e.year, 'GDP (Rp trillion)', e.gdp, 'BPS'].join(','));
        lines.push(['economy', e.year, 'Real growth (%)', e.growth, 'BPS'].join(','));
        lines.push(['economy', e.year, 'Inflation (%)', e.inflation, 'BPS'].join(','));
        lines.push(['economy', e.year, 'Unemployment (%)', e.unemployment, 'BPS'].join(','));
        lines.push(['economy', e.year, 'Poverty (%)', e.poverty, 'BPS'].join(','));
        lines.push(['economy', e.year, 'Exports (US$B)', e.exports, 'BPS'].join(','));
        lines.push(['economy', e.year, 'Imports (US$B)', e.imports, 'BPS'].join(','));
      });
      D.provinces.forEach(function (p) {
        lines.push(['provinces', 2024, 'Population: ' + p.name + ' (million)', p.pop, 'BPS'].join(','));
        lines.push(['provinces', 2024, 'HDI: ' + p.name, p.hdi, 'BPS'].join(','));
      });
      download('nusastat-indonesia-data.csv', lines.join('\n'), 'text/csv');
      $('#dl-msg').textContent = 'CSV downloaded: ' + lines.length + ' rows.';
    });
    $('#dl-json').addEventListener('click', function () {
      download('nusastat-indonesia-data.json', JSON.stringify(D, null, 2), 'application/json');
      $('#dl-msg').textContent = 'JSON downloaded: the full dataset behind this site.';
    });
  }

  /* ---------- router ---------- */

  var ROUTES = {
    overview: renderOverview,
    population: renderPopulation,
    economy: renderEconomy,
    health: renderHealth,
    education: renderEducation,
    regions: renderRegions,
    data: renderData
  };

  function render() {
    var hash = window.location.hash || '#/';
    var route = hash.replace(/^#\/?/, '').split('/')[0] || 'overview';
    if (!ROUTES[route]) route = 'overview';
    navActive(route);
    ROUTES[route]();
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', render);
  document.addEventListener('DOMContentLoaded', render);
  if (document.readyState !== 'loading') render();
})();
