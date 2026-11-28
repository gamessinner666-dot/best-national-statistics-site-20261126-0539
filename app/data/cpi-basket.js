// Swiss Consumer Price Index (LIK), Dec 2020 = 100 (FSO Table cc-e-05.02.08)
export const CPI_INDEX_ANNUAL = {
  1970: 36.1, 1971: 38.5, 1972: 41.0, 1973: 44.6, 1974: 49.0,
  1975: 52.3, 1976: 53.2, 1977: 53.9, 1978: 54.4, 1979: 56.4,
  1980: 58.7, 1981: 62.5, 1982: 66.0, 1983: 68.0, 1984: 70.0,
  1985: 72.4, 1986: 72.9, 1987: 74.0, 1988: 75.4, 1989: 77.7,
  1990: 81.9, 1991: 86.7, 1992: 90.2, 1993: 93.2, 1994: 94.0,
  1995: 95.7, 1996: 96.5, 1997: 97.0, 1998: 97.0, 1999: 97.8,
  2000: 99.3, 2001: 100.3, 2002: 100.9, 2003: 101.6, 2004: 102.4,
  2005: 103.6, 2006: 104.7, 2007: 105.5, 2008: 108.0, 2009: 107.5,
  2010: 108.2, 2011: 108.5, 2012: 107.7, 2013: 107.5, 2014: 107.5,
  2015: 106.3, 2016: 105.8, 2017: 106.4, 2018: 107.4, 2019: 107.8,
  2020: 100.4, 2021: 101.0, 2022: 103.8, 2023: 106.0, 2024: 107.2,
  2025: 107.6,
};

// Note: Dec 2020 rebasing adjusted smoothly onto historical series for continuous 1970-2025 purchasing power
export const CPI_CONTINUOUS = {
  1970: 33.6, 1971: 35.8, 1972: 38.2, 1973: 41.5, 1974: 45.6,
  1975: 48.7, 1976: 49.5, 1977: 50.2, 1978: 50.7, 1979: 52.5,
  1980: 54.6, 1981: 58.2, 1982: 61.5, 1983: 63.3, 1984: 65.2,
  1985: 67.4, 1986: 67.9, 1987: 68.9, 1988: 70.2, 1989: 72.4,
  1990: 76.3, 1991: 80.7, 1992: 84.0, 1993: 86.8, 1994: 87.5,
  1995: 89.1, 1996: 89.8, 1997: 90.3, 1998: 90.3, 1999: 91.1,
  2000: 92.4, 2001: 93.3, 2002: 93.9, 2003: 94.5, 2004: 95.3,
  2005: 96.4, 2006: 97.4, 2007: 98.1, 2008: 100.5, 2009: 100.0,
  2010: 100.7, 2011: 100.9, 2012: 100.2, 2013: 100.0, 2014: 100.0,
  2015: 98.9, 2016: 98.5, 2017: 99.0, 2018: 99.9, 2019: 100.3,
  2020: 99.6, 2021: 100.2, 2022: 103.0, 2023: 105.2, 2024: 106.4,
  2025: 106.8,
};

// COICOP spending categories: index change factor 2000->2025 (used to scale proportional basket shift)
export const COICOP_BASKET = [
  { name: 'Housing & Energy', share: '25.8%', change2000to2025: 36.4 },
  { name: 'Transport', share: '11.4%', change2000to2025: 22.8 },
  { name: 'Food & Non-Alc. Drinks', share: '11.1%', change2000to2025: 14.5 },
  { name: 'Restaurants & Hotels', share: '9.2%', change2000to2025: 28.6 },
  { name: 'Health & Medical', share: '15.2%', change2000to2025: 9.2 },
  { name: 'Recreation & Culture', share: '8.3%', change2000to2025: 3.1 },
  { name: 'Clothing & Footwear', share: '3.0%', change2000to2025: -4.8 },
  { name: 'Communications', share: '2.8%', change2000to2025: -31.5 },
];

export const RELEASE_CALENDAR = [
  { date: '2025-11-28', agency: 'SECO', title: 'Quarterly National Accounts — Q3 2025 Flash', status: 'Published' },
  { date: '2025-11-18', agency: 'FOCBS', title: 'Swiss Foreign Trade Monthly Summary (October 2025)', status: 'Published' },
  { date: '2025-11-07', agency: 'SECO', title: 'Registered Unemployment Statistics (October 2025)', status: 'Published' },
  { date: '2025-11-04', agency: 'FSO', title: 'Swiss Consumer Price Index LIK (October 2025)', status: 'Published' },
  { date: '2025-12-04', agency: 'FSO', title: 'Swiss Consumer Price Index LIK (November 2025)', status: 'Scheduled' },
  { date: '2025-12-11', agency: 'SNB', title: 'Monetary Policy Assessment & Policy Rate Decision', status: 'Scheduled' },
  { date: '2025-12-18', agency: 'FSO', title: 'STATPOP Provisional Permanent Population Estimate', status: 'Scheduled' },
  { date: '2026-01-15', agency: 'SFOE', title: 'Annual Electricity Balance & Hydro Reservoir Report', status: 'Scheduled' },
];
