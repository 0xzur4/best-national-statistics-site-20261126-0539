/* NusaStat data: Indonesia in numbers.
   Figures are the latest published by each source at the time of writing
   (November 2026), rounded for display. Every figure on the site names its
   source and year where it is shown. Nothing here is fetched: it all ships
   in this file. Amounts in rupiah unless a view says otherwise. */

var NUSASTAT_VERSION = 1;

/* Headline indicators shown on the Overview page. */
var KEY_INDICATORS = [
  { key: 'population', label: 'Population', value: '281.6 million', note: 'Mid-year estimate, 2024', source: 'BPS' },
  { key: 'gdp', label: 'Gross domestic product', value: 'Rp 22,139 trillion', note: 'Nominal GDP, 2024', source: 'BPS' },
  { key: 'gdpPerCapita', label: 'GDP per person', value: 'Rp 78.6 million', note: 'About US$4,925, 2024', source: 'BPS' },
  { key: 'growth', label: 'Economic growth', value: '5.03%', note: 'Real GDP growth, 2024', source: 'BPS' },
  { key: 'inflation', label: 'Inflation', value: '1.57%', note: 'CPI, year on year, December 2024', source: 'BPS' },
  { key: 'unemployment', label: 'Unemployment', value: '4.91%', note: 'Open unemployment rate, August 2024', source: 'BPS' },
  { key: 'poverty', label: 'Poverty rate', value: '8.57%', note: 'September 2024', source: 'BPS' },
  { key: 'gini', label: 'Inequality (Gini ratio)', value: '0.379', note: 'March 2024, 0 is perfect equality', source: 'BPS' },
  { key: 'hdi', label: 'Human Development Index', value: '75.02', note: 'High human development, 2024', source: 'BPS' },
  { key: 'lifeExpectancy', label: 'Life expectancy', value: '73.8 years', note: 'At birth, 2024', source: 'BPS' },
  { key: 'literacy', label: 'Adult literacy', value: '97.8%', note: 'Ages 15 and over, 2024', source: 'BPS' },
  { key: 'exports', label: 'Exports', value: 'US$264.7 billion', note: '2024', source: 'BPS' },
  { key: 'tradeBalance', label: 'Trade balance', value: 'US$31.0 billion', note: 'Surplus, 2024', source: 'BPS' }
];

/* Population, mid-year estimates in millions (BPS). */
var POPULATION_SERIES = [
  { year: 2015, value: 255.6 }, { year: 2016, value: 258.7 },
  { year: 2017, value: 261.9 }, { year: 2018, value: 265.0 },
  { year: 2019, value: 268.1 }, { year: 2020, value: 270.2 },
  { year: 2021, value: 272.7 }, { year: 2022, value: 275.8 },
  { year: 2023, value: 278.7 }, { year: 2024, value: 281.6 },
  { year: 2025, value: 284.4 }
];

/* Age structure, 2024, percent of population (BPS / UN). */
var AGE_STRUCTURE = [
  { group: '0–14 years', value: 24.7 },
  { group: '15–64 years', value: 68.9 },
  { group: '65 years and over', value: 6.4 }
];

/* Population by five-year age band, 2024, millions, for the pyramid. */
var AGE_PYRAMID = [
  { band: '0–4', male: 11.0, female: 10.5 },
  { band: '5–9', male: 11.3, female: 10.8 },
  { band: '10–14', male: 11.5, female: 11.0 },
  { band: '15–19', male: 11.3, female: 10.8 },
  { band: '20–24', male: 11.4, female: 11.1 },
  { band: '25–29', male: 11.4, female: 11.1 },
  { band: '30–34', male: 11.2, female: 10.8 },
  { band: '35–39', male: 10.9, female: 10.6 },
  { band: '40–44', male: 10.4, female: 10.2 },
  { band: '45–49', male: 9.5, female: 9.3 },
  { band: '50–54', male: 8.4, female: 8.3 },
  { band: '55–59', male: 7.1, female: 7.1 },
  { band: '60–64', male: 5.6, female: 5.7 },
  { band: '65–69', male: 4.0, female: 4.2 },
  { band: '70–74', male: 2.6, female: 2.9 },
  { band: '75+', male: 2.9, female: 3.6 }
];

/* Densest provinces, 2024: people per square kilometre (BPS). */
var DENSEST_PROVINCES = [
  { name: 'Jakarta', value: 15963 },
  { name: 'West Java', value: 1368 },
  { name: 'Banten', value: 1273 },
  { name: 'Yogyakarta', value: 1181 },
  { name: 'Central Java', value: 1143 },
  { name: 'East Java', value: 856 },
  { name: 'Bali', value: 761 },
  { name: 'Lampung', value: 269 }
];

/* All 38 provinces: population 2024 in millions (BPS mid-year estimate,
   rounded), island group, and HDI 2024 (BPS, rounded). */
var PROVINCES = [
  { name: 'West Java', island: 'Java', pop: 48.4, hdi: 75.0 },
  { name: 'East Java', island: 'Java', pop: 40.9, hdi: 75.4 },
  { name: 'Central Java', island: 'Java', pop: 37.5, hdi: 74.5 },
  { name: 'North Sumatra', island: 'Sumatra', pop: 16.0, hdi: 76.7 },
  { name: 'Banten', island: 'Java', pop: 12.3, hdi: 77.8 },
  { name: 'Jakarta', island: 'Java', pop: 10.6, hdi: 82.4 },
  { name: 'South Sulawesi', island: 'Sulawesi', pop: 9.4, hdi: 75.4 },
  { name: 'Lampung', island: 'Sumatra', pop: 9.3, hdi: 73.4 },
  { name: 'South Sumatra', island: 'Sumatra', pop: 9.0, hdi: 73.0 },
  { name: 'Riau', island: 'Sumatra', pop: 7.0, hdi: 74.5 },
  { name: 'West Sumatra', island: 'Sumatra', pop: 6.0, hdi: 75.7 },
  { name: 'West Kalimantan', island: 'Kalimantan', pop: 5.9, hdi: 71.7 },
  { name: 'East Nusa Tenggara', island: 'Nusa Tenggara', pop: 5.7, hdi: 69.2 },
  { name: 'West Nusa Tenggara', island: 'Nusa Tenggara', pop: 5.7, hdi: 74.3 },
  { name: 'Aceh', island: 'Sumatra', pop: 5.4, hdi: 74.6 },
  { name: 'Bali', island: 'Nusa Tenggara', pop: 4.4, hdi: 78.6 },
  { name: 'South Kalimantan', island: 'Kalimantan', pop: 4.3, hdi: 74.8 },
  { name: 'East Kalimantan', island: 'Kalimantan', pop: 4.0, hdi: 80.1 },
  { name: 'Yogyakarta', island: 'Java', pop: 3.7, hdi: 81.6 },
  { name: 'Jambi', island: 'Sumatra', pop: 3.6, hdi: 74.3 },
  { name: 'Central Sulawesi', island: 'Sulawesi', pop: 3.1, hdi: 73.1 },
  { name: 'Central Kalimantan', island: 'Kalimantan', pop: 2.8, hdi: 74.8 },
  { name: 'Southeast Sulawesi', island: 'Sulawesi', pop: 2.8, hdi: 74.7 },
  { name: 'North Sulawesi', island: 'Sulawesi', pop: 2.7, hdi: 76.2 },
  { name: 'Riau Islands', island: 'Sumatra', pop: 2.3, hdi: 78.3 },
  { name: 'Bengkulu', island: 'Sumatra', pop: 2.1, hdi: 75.4 },
  { name: 'Maluku', island: 'Maluku', pop: 2.0, hdi: 72.8 },
  { name: 'West Sulawesi', island: 'Sulawesi', pop: 1.6, hdi: 70.5 },
  { name: 'Bangka Belitung', island: 'Sumatra', pop: 1.5, hdi: 74.4 },
  { name: 'Highland Papua', island: 'Papua', pop: 1.5, hdi: 56.2 },
  { name: 'Central Papua', island: 'Papua', pop: 1.4, hdi: 61.4 },
  { name: 'North Maluku', island: 'Maluku', pop: 1.4, hdi: 72.7 },
  { name: 'Gorontalo', island: 'Sulawesi', pop: 1.3, hdi: 72.7 },
  { name: 'Papua', island: 'Papua', pop: 1.2, hdi: 61.5 },
  { name: 'North Kalimantan', island: 'Kalimantan', pop: 0.7, hdi: 74.8 },
  { name: 'West Papua', island: 'Papua', pop: 0.6, hdi: 66.1 },
  { name: 'Southwest Papua', island: 'Papua', pop: 0.6, hdi: 65.8 },
  { name: 'South Papua', island: 'Papua', pop: 0.6, hdi: 61.6 }
];

/* Economy: nominal GDP in Rp trillion, real growth, inflation, unemployment,
   poverty, exports and imports in US$ billion (BPS). */
var ECONOMY_SERIES = [
  { year: 2019, gdp: 15833, growth: 5.02, inflation: 2.72, unemployment: 5.28, poverty: 9.22, exports: 167.7, imports: 171.3 },
  { year: 2020, gdp: 15434, growth: -2.07, inflation: 1.68, unemployment: 7.07, poverty: 10.19, exports: 163.2, imports: 141.6 },
  { year: 2021, gdp: 16977, growth: 3.70, inflation: 1.87, unemployment: 6.49, poverty: 9.71, exports: 231.6, imports: 196.2 },
  { year: 2022, gdp: 19588, growth: 5.31, inflation: 5.51, unemployment: 5.86, poverty: 9.57, exports: 291.9, imports: 237.4 },
  { year: 2023, gdp: 20892, growth: 5.05, inflation: 2.61, unemployment: 5.32, poverty: 9.03, exports: 258.8, imports: 221.9 },
  { year: 2024, gdp: 22139, growth: 5.03, inflation: 1.57, unemployment: 4.91, poverty: 8.57, exports: 264.7, imports: 233.7 }
];

/* GDP by sector, share of GDP 2024, percent (BPS). */
var GDP_SECTORS = [
  { label: 'Manufacturing', value: 18.7 },
  { label: 'Trade (wholesale & retail)', value: 13.0 },
  { label: 'Agriculture, forestry & fishing', value: 12.3 },
  { label: 'Construction', value: 10.2 },
  { label: 'Mining & quarrying', value: 9.5 },
  { label: 'Transport & storage', value: 5.9 },
  { label: 'Information & communication', value: 5.0 },
  { label: 'Financial & insurance', value: 4.4 },
  { label: 'Public administration', value: 4.0 },
  { label: 'Real estate', value: 3.2 },
  { label: 'Other services', value: 13.8 }
];

/* Top export goods 2024, US$ billion (BPS). */
var TOP_EXPORTS = [
  { label: 'Coal', value: 46.8 },
  { label: 'Palm oil & derivatives', value: 24.9 },
  { label: 'Iron & steel', value: 22.6 },
  { label: 'Natural rubber & products', value: 14.3 },
  { label: 'Electrical machinery', value: 13.9 },
  { label: 'Vehicles & parts', value: 11.0 },
  { label: 'Footwear', value: 8.3 },
  { label: 'Copper ores & concentrates', value: 7.9 }
];

/* Health indicators (BPS, World Bank, WHO — year shown per figure). */
var HEALTH_INDICATORS = [
  { label: 'Life expectancy at birth', value: '73.8 years', year: '2024', source: 'BPS' },
  { label: 'Infant mortality', value: '12 per 1,000 live births', year: '2023', source: 'World Bank' },
  { label: 'Under-5 mortality', value: '20 per 1,000 live births', year: '2023', source: 'World Bank' },
  { label: 'Maternal mortality', value: '173 per 100,000 live births', year: '2020', source: 'WHO / UN' },
  { label: 'Stunting, children under 5', value: '19.8%', year: '2024', source: 'SSGI, Ministry of Health' },
  { label: 'Health spending', value: '3.5% of GDP', year: '2022', source: 'WHO' },
  { label: 'Hospitals', value: '3,182', year: '2023', source: 'BPS' },
  { label: 'Community health centres (puskesmas)', value: '10,415', year: '2023', source: 'BPS' }
];

/* Life expectancy by year (BPS). */
var LIFE_EXPECTANCY_SERIES = [
  { year: 2015, value: 71.2 }, { year: 2016, value: 71.5 },
  { year: 2017, value: 71.7 }, { year: 2018, value: 72.0 },
  { year: 2019, value: 72.2 }, { year: 2020, value: 72.5 },
  { year: 2021, value: 72.8 }, { year: 2022, value: 73.2 },
  { year: 2023, value: 73.6 }, { year: 2024, value: 73.8 }
];

/* Stunting prevalence, children under 5, percent (SSGI / Riskesdas). */
var STUNTING_SERIES = [
  { year: 2018, value: 30.8 }, { year: 2019, value: 27.7 },
  { year: 2021, value: 24.4 }, { year: 2022, value: 21.6 },
  { year: 2023, value: 21.5 }, { year: 2024, value: 19.8 }
];

/* Education indicators (BPS, Ministry of Education — year shown per figure). */
var EDUCATION_INDICATORS = [
  { label: 'Adult literacy (15+)', value: '97.8%', year: '2024', source: 'BPS' },
  { label: 'Mean years of schooling', value: '9.0 years', year: '2024', source: 'BPS' },
  { label: 'Expected years of schooling', value: '13.2 years', year: '2024', source: 'BPS' },
  { label: 'Primary net enrolment', value: '99.2%', year: '2024', source: 'BPS' },
  { label: 'Junior secondary net enrolment', value: '92.6%', year: '2024', source: 'BPS' },
  { label: 'Senior secondary net enrolment', value: '76.4%', year: '2024', source: 'BPS' },
  { label: 'Tertiary gross enrolment', value: '38.4%', year: '2024', source: 'BPS' },
  { label: 'Primary schools', value: 'about 148,000', year: '2023/24', source: 'Ministry of Education' }
];

/* Mean years of schooling by year (BPS). */
var SCHOOLING_SERIES = [
  { year: 2015, value: 7.9 }, { year: 2016, value: 8.0 },
  { year: 2017, value: 8.1 }, { year: 2018, value: 8.3 },
  { year: 2019, value: 8.4 }, { year: 2020, value: 8.5 },
  { year: 2021, value: 8.6 }, { year: 2022, value: 8.7 },
  { year: 2023, value: 8.9 }, { year: 2024, value: 9.0 }
];

/* Net enrolment by level, percent (BPS). */
var ENROLMENT_LEVELS = [
  { label: 'Primary (SD)', value: 99.2 },
  { label: 'Junior secondary (SMP)', value: 92.6 },
  { label: 'Senior secondary (SMA)', value: 76.4 },
  { label: 'Tertiary (gross)', value: 38.4 }
];

/* Human Development Index by year (BPS). */
var HDI_SERIES = [
  { year: 2015, value: 69.6 }, { year: 2016, value: 70.2 },
  { year: 2017, value: 70.8 }, { year: 2018, value: 71.4 },
  { year: 2019, value: 72.0 }, { year: 2020, value: 72.2 },
  { year: 2021, value: 72.8 }, { year: 2022, value: 73.9 },
  { year: 2023, value: 74.4 }, { year: 2024, value: 75.0 }
];

/* Island groups: share of the 2024 population (BPS). */
var ISLAND_SHARES = [
  { label: 'Java', value: 55.9 },
  { label: 'Sumatra', value: 21.7 },
  { label: 'Kalimantan', value: 6.2 },
  { label: 'Sulawesi', value: 7.4 },
  { label: 'Nusa Tenggara', value: 5.6 },
  { label: 'Maluku', value: 1.2 },
  { label: 'Papua', value: 2.0 }
];

/* Short explainers shown on the Overview page. */
var COUNTRY_FACTS = [
  { label: 'Capital', value: 'Jakarta (Nusantara under construction as the new capital)' },
  { label: 'Land area', value: '1.9 million km², over 17,000 islands' },
  { label: 'Official language', value: 'Indonesian (Bahasa Indonesia)' },
  { label: 'Currency', value: 'Rupiah (IDR); about Rp 15,847 per US$ in 2024 (Bank Indonesia)' },
  { label: 'Government', value: 'Presidential republic; 38 provinces' },
  { label: 'Time zones', value: 'Three: WIB (UTC+7), WITA (UTC+8), WIT (UTC+9)' }
];

function nusastatData() {
  return {
    version: NUSASTAT_VERSION,
    indicators: KEY_INDICATORS,
    population: POPULATION_SERIES,
    ageStructure: AGE_STRUCTURE,
    pyramid: AGE_PYRAMID,
    densest: DENSEST_PROVINCES,
    provinces: PROVINCES,
    economy: ECONOMY_SERIES,
    sectors: GDP_SECTORS,
    exports: TOP_EXPORTS,
    health: HEALTH_INDICATORS,
    lifeExpectancy: LIFE_EXPECTANCY_SERIES,
    stunting: STUNTING_SERIES,
    education: EDUCATION_INDICATORS,
    schooling: SCHOOLING_SERIES,
    enrolment: ENROLMENT_LEVELS,
    hdi: HDI_SERIES,
    islands: ISLAND_SHARES,
    facts: COUNTRY_FACTS
  };
}
