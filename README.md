# NusaStat — Indonesia in Numbers

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/0xzur4/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/0xzur4/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

NusaStat is a national statistics site for Indonesia: population, economy, health,
education and the 38 provinces, with real figures, sources and charts. It runs in a
web browser from static files, works fully offline, and keeps everything on the
device it runs on. No account, no server, no tracking.

## What it does

- **Overview** — key indicators for 2024 (population, GDP, growth, inflation,
  unemployment, poverty, HDI, life expectancy), population and GDP trends, and the
  largest provinces.
- **Population** — population 2015–2025, age structure and a full age pyramid,
  the densest provinces, and population share by island group.
- **Economy** — a year selector (2019–2024) that changes every figure on the page:
  GDP, growth, inflation, unemployment, poverty and trade, plus GDP by sector and
  the top export goods.
- **Health** — life expectancy, infant and child mortality, maternal mortality,
  stunting, hospitals and health centres, with sources and years.
- **Education** — literacy, years of schooling, and enrolment by level, with a
  ten-year trend.
- **Regions** — all 38 provinces in a sortable, searchable table with an island-group
  filter; open any province for its detail (population, rank, share, HDI).
- **Data &amp; sources** — every figure in tables you can copy, with its source, and
  the whole dataset as a CSV or JSON download.

## Design

Deep forest green, warm amber and terracotta on cream paper, with a serif face for
body text and a sans face for headings and figures. Charts are drawn on canvas by
`app/charts.js` — line, bar, grouped-bar, donut, horizontal-bar and population-pyramid
charts, with labelled axes. The layout is responsive: two-column grids and
four-across stat tiles collapse to one and two columns on a phone.

## Data

Figures are the latest published by each source at the time of writing
(November 2026), rounded for display: BPS (Statistics Indonesia) for population,
GDP, inflation, unemployment, poverty, HDI, literacy and schooling; the World Bank
for child mortality; WHO / UN for maternal mortality and health spending; SSGI
(Ministry of Health) for stunting; the Ministry of Education for schools; Bank
Indonesia for the exchange rate. Every figure on the site names its source and year.

## Screenshots

Four real renders of the site's own code, under `screenshots/`:

1. `1-overview.jpg` — overview at desktop size (1280x800)
2. `2-economy.jpg` — economy at desktop size (1280x800)
3. `3-regions.jpg` — regions at desktop size (1280x800)
4. `4-overview-phone.jpg` — overview at phone size (390x844)

## Run it

```sh
node serve.ts
```

Then open <http://localhost:8080>. The site is plain HTML, CSS, and JavaScript
under `app/` — no build step, no libraries, no network requests. Charts are drawn
on canvas by `app/charts.js`; figures live in `app/data.js`.

## Hand in

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored make.fun library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Built as an entry for the [make.fun bounty](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
"Make the best national statistics site". MIT licensed. Not affiliated with BPS or
any government body.
