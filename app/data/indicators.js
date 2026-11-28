export const MACRO_YEARS = [
  2005, 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014,
  2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025,
];

export const HEADLINE_KPIS = [
  {
    id: 'pop_total',
    label: 'Population',
    value: '9.05M',
    delta: '+1.0% YoY',
    tone: 'pos',
    source: 'FSO · px-x-0102010000_101 · 2025',
    domain: 'population',
    color: '#0F5C6E',
    spark: [8.33, 8.42, 8.48, 8.54, 8.61, 8.67, 8.74, 8.82, 8.96, 9.05],
  },
  {
    id: 'gdp_nominal',
    label: 'Nominal GDP',
    value: 'CHF 813.4B',
    delta: '+1.4% real',
    tone: 'pos',
    source: 'SECO · qna_nom_ch · 2025',
    domain: 'economy',
    color: '#141B24',
    spark: [676, 686, 694, 719, 727, 706, 745, 781, 795, 804, 813.4],
  },
  {
    id: 'cpi_annual',
    label: 'CPI Inflation',
    value: '+0.4%',
    delta: '−0.7 pp YoY',
    tone: 'pos',
    source: 'FSO · cc-e-05.02.08 · Oct 2025',
    domain: 'economy',
    color: '#B81D24',
    spark: [-0.4, 0.5, 0.9, 0.4, -0.7, 0.6, 2.8, 2.1, 1.1, 0.4],
  },
  {
    id: 'snb_rate',
    label: 'SNB Policy Rate',
    value: '0.25%',
    delta: '−1.00 pp YoY',
    tone: 'neu',
    source: 'SNB · snbrepo_ch · Q4 2025',
    domain: 'economy',
    color: '#A96B11',
    spark: [-0.75, -0.75, -0.75, -0.75, -0.75, -0.75, 1.00, 1.75, 1.25, 0.25],
  },
  {
    id: 'unemployment_seco',
    label: 'Unemployment',
    value: '2.7%',
    delta: '+0.3 pp YoY',
    tone: 'neg',
    source: 'SECO · amstat_rate_ch · Oct 2025',
    domain: 'labour',
    color: '#334E68',
    spark: [3.3, 3.1, 2.5, 2.3, 3.1, 3.0, 2.2, 2.0, 2.4, 2.7],
  },
  {
    id: 'clean_elec',
    label: 'Clean Electricity',
    value: '97.9%',
    delta: '+0.4 pp YoY',
    tone: 'pos',
    source: 'SFOE · bfe_el_mix_ch · 2025',
    domain: 'energy',
    color: '#136F4A',
    spark: [96.2, 96.4, 96.6, 96.8, 97.1, 97.0, 97.2, 97.3, 97.5, 97.9],
  },
];

export const PYRAMID_2025_2000 = [
  { band: '90+', m25: 0.4, f25: 0.9, m00: 0.2, f00: 0.5 },
  { band: '80–89', m25: 2.0, f25: 2.8, m00: 1.2, f00: 2.3 },
  { band: '70–79', m25: 4.3, f25: 4.9, m00: 3.1, f00: 4.2 },
  { band: '60–69', m25: 6.1, f25: 6.2, m00: 4.7, f00: 5.2 },
  { band: '50–59', m25: 7.4, f25: 7.3, m00: 6.6, f00: 6.6 },
  { band: '40–49', m25: 7.1, f25: 6.9, m00: 7.6, f00: 7.4 },
  { band: '30–39', m25: 7.3, f25: 7.0, m00: 8.3, f00: 8.1 },
  { band: '20–29', m25: 5.9, f25: 5.6, m00: 6.2, f00: 6.1 },
  { band: '10–19', m25: 5.1, f25: 4.8, m00: 5.8, f00: 5.5 },
  { band: '0–9', m25: 4.8, f25: 4.5, m00: 5.7, f00: 5.4 },
];

export const ELECTRICITY_MIX = {
  years: [1990, 1995, 2000, 2005, 2010, 2015, 2020, 2021, 2022, 2023, 2024, 2025],
  hydro: [30.9, 35.9, 38.2, 33.1, 37.8, 39.5, 40.9, 39.8, 33.6, 40.8, 43.2, 44.0],
  nuclear: [23.6, 24.9, 26.4, 23.3, 26.3, 22.1, 23.0, 18.5, 23.1, 23.3, 21.8, 20.6],
  solarWind: [0.0, 0.1, 0.2, 0.3, 0.6, 1.5, 2.9, 3.1, 4.0, 4.7, 5.0, 5.1],
  thermal: [1.3, 1.4, 1.4, 1.6, 1.7, 1.7, 1.6, 1.6, 1.5, 1.5, 1.5, 1.5],
};

function makeSeries(startYear, values) {
  return values.map((v, idx) => ({ year: startYear + idx, value: v }));
}

function s(id, name, domain, domainLabel, category, unit, decimals, latestText, deltaText, deltaTone, year, source, table, summary, vals) {
  return { id, name, domain, domainLabel, category, unit, decimals, latestText, deltaText, deltaTone, year, source, table, summary, series: makeSeries(2005, vals) };
}

export const INDICATORS = [
  // ECONOMY & TRADE (14)
  s('gdp_growth', 'Real GDP Growth (Annual)', 'economy', 'Economy', 'Economy', '%', 1, '+1.4%', '+0.1 pp vs 2024', 'pos', '2025', 'SECO', 'qna_annual_ch', 'Calendar-adjusted real gross domestic product growth across goods and services.', [2.8, 4.1, 3.9, 2.7, -2.3, 3.2, 1.8, 1.2, 1.8, 2.3, 1.6, 2.1, 1.4, 2.9, 1.1, -2.1, 5.6, 3.0, 0.7, 1.3, 1.4]),
  s('gdp_nominal', 'Nominal Gross Domestic Product', 'economy', 'Economy', 'Economy', 'CHF B', 1, 'CHF 813.4B', '+1.2% nominal YoY', 'pos', '2025', 'SECO', 'qna_nom_ch', 'Current-price Swiss GDP compiled under ESA 2010 national accounting standards.', [508, 538, 574, 598, 588, 609, 622, 626, 638, 650, 654, 661, 670, 694, 719, 706, 745, 781, 795, 804, 813.4]),
  s('gdp_per_capita', 'GDP per Capita (Nominal)', 'economy', 'Economy', 'Economy', 'CHF', 0, 'CHF 89,868', '+0.4% YoY', 'pos', '2025', 'FSO / SECO', 'je-e-04.02.01', 'Gross domestic product divided by average permanent resident population.', [68200, 71700, 75600, 77700, 75500, 77400, 78200, 77900, 78500, 79000, 78600, 78600, 79000, 81200, 83500, 81500, 85300, 88600, 89200, 89500, 89868]),
  s('cpi_annual', 'Consumer Price Inflation (LIK)', 'economy', 'Economy', 'Economy', '%', 1, '+0.4%', '−0.7 pp vs 2024', 'pos', '2025', 'FSO', 'cc-e-05.02.08', 'Annual average change in the Swiss Consumer Price Index (LIK), within SNB stability band.', [1.2, 1.1, 0.7, 2.4, -0.5, 0.7, 0.2, -0.7, -0.2, 0.0, -1.1, -0.4, 0.5, 0.9, 0.4, -0.7, 0.6, 2.8, 2.1, 1.1, 0.4]),
  s('core_cpi', 'Core CPI (Ex-Fresh Food & Energy)', 'economy', 'Economy', 'Economy', '%', 1, '+0.6%', '−0.4 pp YoY', 'pos', '2025', 'FSO', 'cc-e-05.02.12', 'Underlying consumer inflation excluding volatile energy and seasonal food items.', [0.7, 0.6, 0.7, 1.5, 0.8, 0.2, 0.1, -0.4, 0.1, 0.2, -0.3, -0.2, 0.3, 0.4, 0.5, -0.1, 0.3, 1.8, 1.8, 1.0, 0.6]),
  s('snb_rate', 'SNB Policy Rate (End of Year)', 'economy', 'Economy', 'Economy', '%', 2, '0.25%', '−1.00 pp YoY', 'neu', '2025', 'SNB', 'snbrepo_ch', 'Swiss National Bank policy rate guiding money-market SARON rates and price stability.', [1.00, 2.00, 2.75, 0.50, 0.25, 0.25, 0.00, 0.00, 0.00, -0.25, -0.75, -0.75, -0.75, -0.75, -0.75, -0.75, -0.75, 1.00, 1.75, 1.25, 0.25]),
  s('goods_exports', 'Goods Exports (Total)', 'economy', 'Economy', 'Economy', 'CHF B', 1, 'CHF 284.6B', '+3.8% YoY', 'pos', '2025', 'FOCBS', 'swiss_impex_01', 'Annual Swiss merchandise exports led by pharmaceuticals, precision instruments, and machinery.', [157, 177, 197, 206, 180, 193, 197, 200, 201, 208, 203, 210, 220, 233, 242, 225, 259, 278, 274, 274.2, 284.6]),
  s('goods_imports', 'Goods Imports (Total)', 'economy', 'Economy', 'Economy', 'CHF B', 1, 'CHF 229.4B', '+2.1% YoY', 'neu', '2025', 'FOCBS', 'swiss_impex_02', 'Annual Swiss merchandise imports excluding non-monetary gold and transit trade.', [149, 165, 183, 187, 160, 173, 173, 177, 178, 178, 166, 173, 185, 201, 205, 182, 201, 231, 224, 224.7, 229.4]),
  s('trade_balance', 'Merchandise Trade Surplus', 'economy', 'Economy', 'Economy', 'CHF B', 1, 'CHF 55.2B', '+11.5% YoY', 'pos', '2025', 'FOCBS', 'swiss_impex_bal', 'Net annual surplus of merchandise exports over imports (excluding gold bullion).', [8.0, 12.0, 14.0, 19.0, 20.0, 20.0, 24.0, 23.0, 23.0, 30.0, 37.0, 37.0, 35.0, 32.0, 37.0, 43.0, 58.0, 47.0, 50.0, 49.5, 55.2]),
  s('current_acct', 'Current Account Balance (% GDP)', 'economy', 'Economy', 'Economy', '%', 1, '+7.6%', '+0.4 pp YoY', 'pos', '2024', 'SNB', 'bop_curr_ch', 'External surplus including merchanting, financial services, and primary investment income.', [13.2, 13.8, 8.9, 2.4, 7.6, 14.8, 7.4, 10.2, 11.1, 8.5, 10.4, 9.5, 6.2, 7.8, 6.4, 0.5, 7.5, 9.2, 7.2, 7.6, 7.6]),
  s('debt_gdp', 'General Government Debt (% GDP)', 'economy', 'Economy', 'Economy', '%', 1, '27.4%', '−0.8 pp YoY', 'pos', '2025', 'EFV', 'fs_maastricht_ch', 'Consolidated Confederation, cantons, and municipalities debt (Maastricht definition).', [37.4, 34.3, 31.8, 30.2, 29.7, 29.1, 28.9, 29.5, 29.8, 30.0, 29.5, 29.0, 29.3, 27.9, 27.6, 30.4, 29.6, 28.6, 28.5, 28.2, 27.4]),
  s('eur_chf', 'EUR/CHF Annual Average Rate', 'economy', 'Economy', 'Economy', 'CHF', 3, 'CHF 0.942', '−1.2% YoY', 'neu', '2025', 'SNB', 'devkursa_ch', 'Annual average Swiss franc exchange rate per 1 euro across foreign-exchange markets.', [1.548, 1.573, 1.643, 1.587, 1.510, 1.380, 1.233, 1.205, 1.231, 1.215, 1.068, 1.090, 1.112, 1.155, 1.113, 1.070, 1.081, 1.005, 0.972, 0.953, 0.942]),
  s('rd_gdp', 'R&D Expenditure (% GDP)', 'economy', 'Economy', 'Economy', '%', 2, '3.36%', '+0.04 pp', 'pos', '2023', 'FSO', 'cc-e-15.02.01', 'Gross domestic spending on research & development across private industry and ETH/universities.', [2.68, 2.71, 2.74, 2.73, 2.84, 2.91, 2.99, 3.06, 3.12, 3.18, 3.37, 3.35, 3.28, 3.24, 3.29, 3.31, 3.32, 3.34, 3.36, 3.36, 3.36]),
  s('tourism_nights', 'Hotel Overnight Stays', 'economy', 'Economy', 'Economy', 'M', 1, '42.8M', '+2.4% YoY', 'pos', '2024', 'FSO', 'hesta_nights_ch', 'Annual domestic and international overnight stays across Swiss hotels and spa establishments.', [32.9, 34.8, 36.4, 37.3, 35.6, 36.2, 35.5, 34.8, 35.6, 35.9, 35.6, 35.5, 37.4, 38.8, 39.6, 23.7, 29.6, 38.2, 41.8, 42.8, 42.8]),

  // POPULATION & DEMOGRAPHICS (12)
  s('pop_total', 'Permanent Resident Population', 'population', 'Population', 'Population', 'M', 2, '9.05M', '+1.0% YoY', 'pos', '2025', 'FSO', 'px-x-0102010000_101', 'Permanent resident population of Switzerland at year-end across all 26 cantons.', [7.46, 7.51, 7.59, 7.70, 7.79, 7.87, 7.95, 8.04, 8.14, 8.24, 8.33, 8.42, 8.48, 8.54, 8.61, 8.67, 8.74, 8.82, 8.96, 9.01, 9.05]),
  s('pop_growth', 'Annual Population Growth Rate', 'population', 'Population', 'Population', '%', 2, '+0.98%', '−0.12 pp YoY', 'neu', '2025', 'FSO', 'px-x-0102010000_102', 'Net annual change combining natural balance and net international migration.', [0.59, 0.67, 1.12, 1.43, 1.11, 1.09, 1.07, 1.07, 1.25, 1.22, 1.09, 1.11, 0.78, 0.71, 0.72, 0.75, 0.80, 0.88, 1.65, 1.10, 0.98]),
  s('life_expectancy', 'Life Expectancy at Birth (Combined)', 'population', 'Population', 'Population', 'yrs', 1, '84.3 yrs', '+0.1 yrs YoY', 'pos', '2025', 'FSO', 'be-e-01.04.01', 'Combined life expectancy at birth (86.0 years for women, 82.6 years for men).', [81.2, 81.6, 81.8, 82.1, 82.2, 82.5, 82.7, 82.8, 82.9, 83.2, 83.0, 83.6, 83.6, 83.8, 84.0, 83.1, 83.9, 83.7, 84.1, 84.2, 84.3]),
  s('fertility_rate', 'Total Fertility Rate', 'population', 'Population', 'Population', 'children', 2, '1.33', '−0.01 YoY', 'neg', '2025', 'FSO', 'be-e-01.04.02', 'Average number of live births per woman over a lifetime across Swiss municipalities.', [1.42, 1.44, 1.46, 1.48, 1.50, 1.52, 1.52, 1.52, 1.52, 1.54, 1.54, 1.54, 1.52, 1.52, 1.48, 1.46, 1.52, 1.39, 1.33, 1.34, 1.33]),
  s('aged_65_plus', 'Share Aged 65 and Over', 'population', 'Population', 'Population', '%', 1, '19.5%', '+0.1 pp YoY', 'neu', '2025', 'FSO', 'px-x-0102010000_104', 'Percentage of permanent residents aged 65 years and older.', [16.0, 16.2, 16.4, 16.6, 16.8, 16.9, 17.2, 17.4, 17.6, 17.8, 18.0, 18.1, 18.3, 18.5, 18.7, 18.8, 19.0, 19.2, 19.3, 19.4, 19.5]),
  s('youth_under_20', 'Share Aged Under 20', 'population', 'Population', 'Population', '%', 1, '19.8%', '−0.1 pp YoY', 'neu', '2025', 'FSO', 'px-x-0102010000_103', 'Share of permanent residents aged 0–19 years across Swiss cantons.', [22.1, 21.8, 21.5, 21.3, 21.0, 20.8, 20.6, 20.4, 20.3, 20.2, 20.1, 20.1, 20.0, 20.0, 20.0, 20.0, 20.0, 19.9, 19.9, 19.9, 19.8]),
  s('median_age', 'Median Age of Residents', 'population', 'Population', 'Population', 'yrs', 1, '43.1 yrs', '+0.1 yrs YoY', 'neu', '2025', 'FSO', 'px-x-0102010000_105', 'Age dividing the permanent resident population into two equal halves.', [40.4, 40.7, 40.9, 41.1, 41.3, 41.5, 41.7, 41.9, 42.0, 42.1, 42.2, 42.3, 42.4, 42.5, 42.6, 42.7, 42.8, 42.9, 43.0, 43.0, 43.1]),
  s('foreign_share', 'Foreign Resident Share', 'population', 'Population', 'Population', '%', 1, '27.3%', '+0.2 pp YoY', 'neu', '2025', 'FSO', 'px-x-0102010000_108', 'Share of permanent residents holding non-Swiss citizenship across cantons.', [20.7, 20.9, 21.3, 21.9, 22.1, 22.4, 22.8, 23.3, 23.8, 24.3, 24.6, 24.9, 25.1, 25.1, 25.3, 25.5, 25.7, 26.0, 26.8, 27.1, 27.3]),
  s('net_migration', 'Net International Migration', 'population', 'Population', 'Population', 'k', 1, '82.4 k', '−10.2% YoY', 'neu', '2025', 'SEM / FSO', 'be-e-01.05.01', 'Permanent resident immigration minus emigration per calendar year (thousands).', [41.8, 46.1, 75.5, 98.2, 74.6, 65.1, 78.4, 79.8, 86.2, 78.9, 71.5, 65.4, 52.8, 54.8, 55.1, 56.4, 61.9, 81.3, 98.9, 91.8, 82.4]),
  s('live_births', 'Annual Live Births', 'population', 'Population', 'Population', 'k', 1, '78.2 k', '−1.1% YoY', 'neg', '2025', 'FSO', 'be-e-01.04.03', 'Total live births registered in Switzerland each calendar year (thousands).', [72.9, 73.4, 74.5, 76.7, 78.3, 80.3, 80.8, 82.2, 82.7, 85.3, 86.6, 87.9, 87.4, 87.9, 86.2, 85.9, 89.6, 82.4, 80.0, 79.1, 78.2]),
  s('annual_deaths', 'Annual Registered Deaths', 'population', 'Population', 'Population', 'k', 1, '71.8 k', '+0.6% YoY', 'neu', '2025', 'FSO', 'be-e-01.04.04', 'Total resident deaths recorded per year across all civil registry districts.', [61.1, 60.3, 61.1, 61.2, 62.5, 62.6, 62.1, 64.2, 65.0, 63.9, 67.6, 65.0, 67.0, 67.1, 67.8, 76.2, 71.2, 74.4, 71.8, 71.4, 71.8]),
  s('naturalizations', 'Swiss Citizenship Naturalizations', 'population', 'Population', 'Population', 'k', 1, '42.6 k', '+2.9% YoY', 'pos', '2024', 'SEM / FSO', 'be-e-01.06.01', 'Ordinary and facilitated acquisitions of Swiss nationality per year.', [38.4, 46.7, 43.9, 44.4, 43.4, 39.3, 36.8, 34.2, 34.3, 33.4, 40.7, 43.0, 44.9, 42.5, 41.1, 34.0, 37.3, 41.4, 41.4, 42.6, 42.6]),

  // LABOUR & WAGES (10)
  s('unemployment_seco', 'Registered Unemployment Rate (SECO)', 'labour', 'Labour', 'Labour', '%', 1, '2.7%', '+0.3 pp YoY', 'neg', '2025', 'SECO', 'amstat_rate_ch', 'Share of active labour force registered at regional employment centres (RAV/ORP).', [3.8, 3.3, 2.8, 2.6, 3.7, 3.5, 2.8, 2.9, 3.2, 3.2, 3.3, 3.3, 3.1, 2.5, 2.3, 3.1, 3.0, 2.2, 2.0, 2.4, 2.7]),
  s('unemployment_ilo', 'ILO Unemployment Rate (SLFS)', 'labour', 'Labour', 'Labour', '%', 1, '4.4%', '+0.2 pp YoY', 'neg', '2025', 'FSO', 'sa_ilo_ch', 'Internationally comparable unemployment rate from the Swiss Labour Force Survey.', [4.4, 4.0, 3.6, 3.4, 4.1, 4.8, 4.4, 4.5, 4.7, 4.8, 4.8, 4.9, 4.8, 4.7, 4.4, 4.8, 5.1, 4.3, 4.0, 4.2, 4.4]),
  s('median_wage', 'Median Gross Monthly Wage (FTE)', 'labour', 'Labour', 'Labour', 'CHF', 0, 'CHF 7,024', '+1.7% nominal', 'pos', '2024', 'FSO', 'lse_median_ch', 'Standardized full-time equivalent gross monthly salary across private and public sectors.', [5560, 5674, 5765, 5872, 5950, 5979, 6045, 6118, 6156, 6189, 6430, 6502, 6520, 6538, 6610, 6665, 6725, 6788, 6905, 7024, 7024]),
  s('real_wage_growth', 'Real Wage Growth (Annual)', 'labour', 'Labour', 'Labour', '%', 1, '+0.7%', '+0.9 pp vs 2023', 'pos', '2024', 'FSO', 'sli_real_ch', 'Change in Swiss nominal wage index deflated by consumer price inflation.', [0.2, 0.1, 0.9, -0.4, 2.6, 0.1, 0.8, 1.5, 0.9, 0.8, 1.5, 1.1, -0.1, -0.4, 0.5, 1.5, -0.8, -1.9, -0.4, 0.7, 0.7]),
  s('employment_rate', 'Employment Rate (Ages 15–64)', 'labour', 'Labour', 'Labour', '%', 1, '80.6%', '+0.2 pp YoY', 'pos', '2025', 'FSO', 'sa_emp_rate_ch', 'Share of working-age residents (15–64) actively employed — among highest in OECD.', [77.2, 77.9, 78.6, 79.5, 79.0, 77.4, 78.1, 78.4, 78.6, 79.0, 79.4, 79.6, 79.8, 80.1, 80.5, 79.8, 79.3, 80.1, 80.3, 80.4, 80.6]),
  s('female_lfp', 'Female Employment Rate (Ages 15–64)', 'labour', 'Labour', 'Labour', '%', 1, '76.8%', '+0.3 pp YoY', 'pos', '2025', 'FSO', 'sa_emp_fem_ch', 'Proportion of women aged 15–64 active in the Swiss paid labour force.', [70.4, 71.1, 71.6, 73.5, 73.6, 72.5, 73.1, 73.6, 74.1, 74.7, 75.3, 75.6, 75.7, 76.0, 76.3, 75.8, 75.7, 76.2, 76.4, 76.5, 76.8]),
  s('cross_border', 'Cross-Border Commuters (G-Permit)', 'labour', 'Labour', 'Labour', 'k', 1, '403.5 k', '+2.4% YoY', 'pos', '2025', 'FSO', 'grenzgaenger_ch', 'Foreign residents living in France, Italy, Germany, or Austria commuting to Swiss jobs.', [181, 191, 206, 219, 224, 234, 250, 265, 278, 290, 303, 315, 323, 325, 336, 342, 355, 376, 389, 394, 403.5]),
  s('part_time', 'Part-Time Employment Share', 'labour', 'Labour', 'Labour', '%', 1, '37.4%', '+0.2 pp YoY', 'neu', '2025', 'FSO', 'sa_parttime_ch', 'Share of employed workers working below 90% of a standard full-time workweek.', [31.5, 32.0, 32.3, 32.8, 33.4, 34.1, 34.3, 34.8, 35.3, 35.9, 36.2, 36.5, 36.8, 36.9, 37.0, 36.8, 36.9, 37.1, 37.2, 37.3, 37.4]),
  s('youth_unemp', 'Youth Unemployment (Ages 15–24)', 'labour', 'Labour', 'Labour', '%', 1, '2.5%', '+0.2 pp YoY', 'neg', '2025', 'SECO', 'amstat_youth_ch', 'Registered unemployment among ages 15–24, buffered by dual vocational training.', [4.6, 4.1, 3.4, 3.1, 4.3, 3.8, 3.2, 3.3, 3.5, 3.5, 3.4, 3.3, 3.0, 2.4, 2.2, 3.2, 2.8, 1.9, 1.9, 2.3, 2.5]),
  s('hours_worked', 'Average Weekly Hours (Full-Time)', 'labour', 'Labour', 'Labour', 'hrs', 1, '41.6 hrs', '−0.1 hrs YoY', 'neu', '2024', 'FSO', 'busta_hours_ch', 'Normal contractual weekly working hours for full-time employees across enterprises.', [41.7, 41.7, 41.7, 41.7, 41.7, 41.7, 41.7, 41.7, 41.7, 41.7, 41.7, 41.7, 41.7, 41.7, 41.7, 41.6, 41.6, 41.6, 41.6, 41.6, 41.6]),

  // ENERGY & CLIMATE (10)
  s('clean_elec', 'Low-Carbon Electricity Share', 'energy', 'Energy', 'Energy', '%', 1, '97.9%', '+0.4 pp YoY', 'pos', '2025', 'SFOE', 'bfe_el_mix_ch', 'Combined share of domestic electricity generated by hydropower, nuclear, solar, and wind.', [97.3, 97.4, 97.5, 97.4, 97.4, 97.4, 97.5, 97.6, 97.6, 97.4, 97.4, 96.2, 96.4, 96.6, 96.8, 97.1, 97.0, 97.2, 97.3, 97.5, 97.9]),
  s('hydro_share', 'Hydropower Electricity Share', 'energy', 'Energy', 'Energy', '%', 1, '61.8%', '+1.3 pp YoY', 'pos', '2025', 'SFOE', 'bfe_hydro_ch', 'Run-of-river and Alpine storage hydro plants as a percentage of domestic generation.', [56.8, 53.5, 55.4, 56.1, 56.4, 56.9, 53.8, 58.7, 58.1, 56.4, 60.9, 59.1, 58.2, 57.6, 56.4, 59.8, 63.2, 54.0, 58.0, 60.5, 61.8]),
  s('nuclear_share', 'Nuclear Electricity Share', 'energy', 'Energy', 'Energy', '%', 1, '28.9%', '−1.6 pp YoY', 'neu', '2025', 'SFOE', 'bfe_nuc_ch', 'Domestic baseload electricity supplied by Beznau, Gösgen, and Leibstadt reactors.', [38.9, 41.9, 40.3, 39.7, 39.3, 38.8, 41.7, 36.8, 37.0, 38.5, 33.8, 33.6, 33.4, 36.2, 36.4, 32.9, 28.9, 36.4, 32.8, 30.5, 28.9]),
  s('solar_twh', 'Solar & Wind Generation', 'energy', 'Energy', 'Energy', 'TWh', 1, '5.1 TWh', '+2.0% YoY', 'pos', '2025', 'SFOE', 'bfe_pv_wind_ch', 'Annual photovoltaic and wind electricity production under Energy Strategy 2050.', [0.3, 0.3, 0.3, 0.4, 0.4, 0.6, 0.7, 0.9, 1.1, 1.3, 1.5, 1.7, 1.9, 2.2, 2.5, 2.9, 3.1, 4.0, 4.7, 5.0, 5.1]),
  s('elec_total', 'Total Domestic Electricity Production', 'energy', 'Energy', 'Energy', 'TWh', 1, '71.2 TWh', '+1.0% YoY', 'pos', '2025', 'SFOE', 'bfe_el_tot_ch', 'Net annual electricity generated by all Swiss power plants (71.2 TWh in 2025).', [58.3, 62.1, 65.9, 67.0, 66.5, 66.4, 62.9, 68.0, 68.3, 69.5, 64.8, 61.6, 61.5, 67.5, 67.9, 68.4, 63.0, 62.2, 70.3, 70.5, 71.2]),
  s('co2_capita', 'Territorial CO2 Emissions per Capita', 'energy', 'Energy', 'Energy', 't', 1, '3.8 t', '−2.6% YoY', 'pos', '2024', 'FOEN', 'bafu_ghg_ch', 'Domestic greenhouse-gas CO2 emissions per resident (metric tons, excluding aviation bunker).', [6.0, 5.9, 5.6, 5.7, 5.5, 5.6, 5.1, 5.2, 5.2, 4.7, 4.6, 4.6, 4.5, 4.3, 4.3, 4.0, 4.1, 3.9, 3.9, 3.8, 3.8]),
  s('energy_renew_heat', 'Renewable Space Heating Share', 'energy', 'Energy', 'Energy', '%', 1, '29.4%', '+1.6 pp YoY', 'pos', '2024', 'SFOE', 'bfe_heat_ch', 'Heat pumps, wood biomass, and district heating share of residential building heat.', [15.4, 16.0, 16.5, 17.2, 17.9, 18.6, 19.3, 20.1, 20.9, 21.8, 22.6, 23.3, 24.0, 24.7, 25.4, 26.1, 26.8, 27.4, 28.1, 29.4, 29.4]),
  s('rail_share', 'Rail Share of Passenger-Kilometres', 'energy', 'Energy', 'Energy', '%', 1, '19.8%', '+0.4 pp YoY', 'pos', '2024', 'FSO / FOT', 'cc-e-11.04.01', 'Share of total domestic land passenger-kilometres travelled on the Swiss rail network.', [16.8, 17.2, 17.7, 18.2, 18.4, 18.7, 18.9, 19.0, 19.1, 19.4, 19.6, 19.8, 19.7, 19.8, 20.1, 15.1, 16.5, 18.6, 19.4, 19.8, 19.8]),
  s('freight_rail', 'Rail Share of Alpine Freight', 'energy', 'Energy', 'Energy', '%', 1, '71.4%', '+0.5 pp YoY', 'pos', '2024', 'FOT', 'bav_alpen_ch', 'Share of trans-Alpine freight tonnage carried by rail (Gotthard & Lötschberg corridors).', [65.4, 65.1, 63.7, 62.6, 61.2, 62.8, 63.6, 64.3, 66.1, 68.1, 69.9, 71.0, 69.2, 70.1, 71.1, 71.9, 74.9, 73.5, 71.9, 71.4, 71.4]),
  s('ev_share', 'Battery & Plug-In Share of New Cars', 'energy', 'Energy', 'Energy', '%', 1, '28.9%', '+0.7 pp YoY', 'pos', '2025', 'FSO', 'mofa_ev_ch', 'Battery-electric and plug-in hybrid passenger cars as a share of new registrations.', [0.1, 0.1, 0.1, 0.1, 0.2, 0.2, 0.4, 0.6, 0.9, 1.3, 2.2, 2.5, 2.7, 3.2, 5.6, 14.3, 22.5, 25.9, 30.1, 28.2, 28.9]),

  // SOCIETY & GOVERNANCE (8 -> routed cleanly through Population or Economy views)
  s('tertiary_edu', 'Tertiary Education Share (Ages 25–64)', 'population', 'Population', 'Society', '%', 1, '46.2%', '+0.5 pp YoY', 'pos', '2025', 'FSO', 'bildung_tert_ch', 'Share of residents aged 25–64 holding a university or professional tertiary qualification.', [28.8, 29.9, 31.3, 33.4, 34.8, 35.4, 36.1, 36.8, 38.6, 40.0, 41.2, 41.4, 42.6, 43.7, 44.2, 44.8, 45.0, 44.9, 45.3, 45.7, 46.2]),
  s('apprenticeship', 'Dual-VET Upper Secondary Share', 'labour', 'Labour', 'Society', '%', 1, '64.8%', '+0.2 pp YoY', 'pos', '2024', 'FSO / SERI', 'sbfi_bb_ch', 'Share of young adults entering upper-secondary vocational apprenticeships.', [68.2, 68.0, 67.8, 67.5, 67.3, 67.0, 66.8, 66.5, 66.2, 66.0, 65.8, 65.5, 65.2, 65.0, 64.9, 64.7, 64.6, 64.5, 64.6, 64.8, 64.8]),
  s('health_gdp', 'Healthcare Expenditure (% GDP)', 'population', 'Population', 'Society', '%', 1, '11.7%', '+0.2 pp YoY', 'neu', '2024', 'FSO', 'cc-e-14.05.01', 'Total public and private healthcare spending as a share of Swiss nominal GDP.', [10.3, 10.0, 9.9, 10.1, 10.7, 10.5, 10.6, 10.9, 11.1, 11.2, 11.5, 11.7, 11.7, 11.4, 11.3, 11.8, 11.7, 11.4, 11.5, 11.7, 11.7]),
  s('doctors_1000', 'Practising Physicians per 1,000', 'population', 'Population', 'Society', 'per 1k', 2, '4.52', '+0.06 YoY', 'pos', '2024', 'FSO / FMH', 'ges_phys_ch', 'Density of practising medical doctors across hospitals and outpatient clinics.', [3.78, 3.81, 3.83, 3.86, 3.88, 3.91, 3.95, 4.02, 4.08, 4.14, 4.20, 4.25, 4.30, 4.34, 4.38, 4.41, 4.44, 4.45, 4.48, 4.52, 4.52]),
  s('homeownership', 'Residential Homeownership Rate', 'population', 'Population', 'Society', '%', 1, '36.1%', '−0.1 pp YoY', 'neu', '2024', 'FSO', 'px-x-0903020000_101', 'Share of occupied primary residences owned by their occupants; 63.9% are rented.', [34.9, 35.2, 35.6, 36.0, 36.4, 36.8, 37.0, 37.3, 37.5, 37.7, 37.5, 37.2, 36.9, 36.7, 36.5, 36.4, 36.3, 36.2, 36.2, 36.1, 36.1]),
  s('rent_index', 'Residential Rent Index (Dec 2020=100)', 'economy', 'Economy', 'Society', 'idx', 1, '108.4', '+2.6% YoY', 'neg', '2025', 'FSO', 'miete_idx_ch', 'Quarterly rental price index reflecting mortgage reference rate adjustments across cantons.', [85.2, 86.9, 89.0, 91.5, 93.4, 94.5, 95.6, 96.3, 97.1, 98.1, 98.8, 99.1, 99.5, 99.8, 100.1, 100.2, 101.1, 102.5, 104.2, 105.6, 108.4]),
  s('broadband_fiber', 'FTTH / Gigabit Broadband Coverage', 'economy', 'Economy', 'Society', '%', 1, '82.5%', '+3.8 pp YoY', 'pos', '2024', 'OFCOM', 'bakom_ftth_ch', 'Share of Swiss households passed by fiber-optic or gigabit fixed broadband.', [12.0, 16.5, 22.0, 28.0, 34.0, 41.0, 48.0, 53.0, 58.0, 61.5, 64.0, 67.2, 70.1, 72.4, 74.5, 76.2, 77.9, 78.8, 79.4, 82.5, 82.5]),
  s('voter_turnout', 'Federal Referendum Avg. Turnout', 'population', 'Population', 'Society', '%', 1, '46.9%', '+1.4 pp vs 2023', 'neu', '2024', 'FSO', 'po_vote_ch', 'Mean citizen participation across Swiss federal popular votes in each calendar year.', [49.4, 42.1, 48.3, 45.2, 46.8, 46.5, 48.9, 43.2, 46.1, 50.2, 43.8, 49.0, 47.4, 42.1, 44.3, 50.1, 57.2, 47.6, 45.5, 46.9, 46.9]),
];
