/**
 * AquaPulse AI — Round 1 mock data.
 * Everything in this file is illustrative demo data. Nothing is fetched,
 * measured or predicted: there is no backend and no model in this repo yet.
 */

export type RiskState = 'safe' | 'watch' | 'danger';
export type Impact = 'high' | 'med' | 'low';

export type SpeciesKey = 'pangas' | 'tilapia' | 'koi' | 'shing' | 'pabda' | 'ruiKatla';
export type UpazilaKey =
  | 'trishal'
  | 'muktagacha'
  | 'phulpur'
  | 'jhikargacha'
  | 'sharsha'
  | 'abhaynagar';

export type ReasonKey =
  | 'cloudy'
  | 'waterGreen'
  | 'feedHigh'
  | 'hotCalm'
  | 'partlyCloudy'
  | 'waterGreenMid'
  | 'sunny'
  | 'waterNormal'
  | 'windy';

export type ActionKey =
  | 'stopFeed'
  | 'aeratorFrom1'
  | 'noFertilizer'
  | 'halfFeed'
  | 'checkDawn';

export interface Pond {
  id: string;
  name_bn: string;
  name_en: string;
  areaDecimal: number;
  depthFt: number;
  species: SpeciesKey[];
  fishCount: number;
  avgWeightG: number;
  hasAerator: boolean;
  upazila: UpazilaKey;
}

export interface HourPoint {
  time: string; // e.g. '18:00'
  risk: number; // 0–100
  cloud: number; // %
  tempC: number;
  windKmh: number;
}

export interface Weather {
  cloudPct: number;
  tempNightC: number;
  windKmh: number;
  sunHours: number;
}

export interface Forecast {
  pondId: string;
  state: RiskState;
  riskPct: number;
  peakWindow: string; // 'HH:MM-HH:MM'
  reasons: { key: ReasonKey; impact: Impact }[];
  actions: ActionKey[];
  hours: HourPoint[];
  weather: Weather;
}

export const SPECIES: SpeciesKey[] = ['pangas', 'tilapia', 'koi', 'shing', 'pabda', 'ruiKatla'];
export const UPAZILAS: UpazilaKey[] = [
  'trishal',
  'muktagacha',
  'phulpur',
  'jhikargacha',
  'sharsha',
  'abhaynagar',
];

/** Risk-band thresholds used everywhere in the UI (illustrative). */
export const BANDS = { watch: 40, danger: 70 } as const;

export function stateFromRisk(risk: number): RiskState {
  if (risk >= BANDS.danger) return 'danger';
  if (risk >= BANDS.watch) return 'watch';
  return 'safe';
}

export const PONDS: Pond[] = [
  {
    id: 'south',
    name_bn: 'দক্ষিণ পুকুর',
    name_en: 'South Pond',
    areaDecimal: 33,
    depthFt: 5,
    species: ['pangas'],
    fishCount: 6000,
    avgWeightG: 450,
    hasAerator: true,
    upazila: 'trishal',
  },
  {
    id: 'east',
    name_bn: 'পূর্ব পুকুর',
    name_en: 'East Pond',
    areaDecimal: 25,
    depthFt: 4.5,
    species: ['tilapia', 'ruiKatla'],
    fishCount: 4000,
    avgWeightG: 220,
    hasAerator: false,
    upazila: 'trishal',
  },
  {
    id: 'new',
    name_bn: 'নতুন পুকুর',
    name_en: 'New Pond',
    areaDecimal: 15,
    depthFt: 4,
    species: ['koi', 'shing'],
    fishCount: 3000,
    avgWeightG: 60,
    hasAerator: false,
    upazila: 'trishal',
  },
];

const TIMES = [
  '18:00', '19:00', '20:00', '21:00', '22:00', '23:00', '00:00',
  '01:00', '02:00', '03:00', '04:00', '05:00', '06:00',
];

function buildHours(
  risk: number[],
  cloud: number[],
  temp: number[],
  wind: number[],
): HourPoint[] {
  return TIMES.map((time, i) => ({
    time,
    risk: risk[i],
    cloud: cloud[i],
    tempC: temp[i],
    windKmh: wind[i],
  }));
}

/** One forecast template per risk state. Also used by demo mode. */
export const FORECAST_TEMPLATES: Record<RiskState, Omit<Forecast, 'pondId'>> = {
  danger: {
    state: 'danger',
    riskPct: 82,
    peakWindow: '02:00-05:00',
    reasons: [
      { key: 'cloudy', impact: 'high' },
      { key: 'waterGreen', impact: 'high' },
      { key: 'feedHigh', impact: 'med' },
      { key: 'hotCalm', impact: 'low' },
    ],
    actions: ['stopFeed', 'aeratorFrom1', 'noFertilizer'],
    hours: buildHours(
      [22, 26, 31, 38, 46, 55, 64, 72, 80, 88, 85, 76, 48],
      [88, 90, 90, 86, 84, 85, 82, 80, 78, 80, 76, 70, 62],
      [30, 30, 29, 29, 29, 28, 28, 28, 28, 27, 27, 27, 27],
      [5, 4, 4, 3, 3, 3, 2, 2, 2, 2, 3, 3, 4],
    ),
    weather: { cloudPct: 88, tempNightC: 28, windKmh: 3, sunHours: 2 },
  },
  watch: {
    state: 'watch',
    riskPct: 54,
    peakWindow: '01:00-04:00',
    reasons: [
      { key: 'partlyCloudy', impact: 'med' },
      { key: 'feedHigh', impact: 'med' },
      { key: 'hotCalm', impact: 'low' },
    ],
    actions: ['halfFeed', 'checkDawn'],
    hours: buildHours(
      [15, 18, 22, 27, 33, 39, 45, 50, 52, 54, 51, 44, 28],
      [55, 52, 50, 48, 50, 52, 55, 56, 54, 50, 48, 45, 40],
      [29, 29, 28, 28, 28, 27, 27, 27, 26, 26, 26, 26, 26],
      [7, 6, 6, 5, 5, 5, 4, 4, 4, 4, 5, 5, 6],
    ),
    weather: { cloudPct: 52, tempNightC: 27, windKmh: 5, sunHours: 5 },
  },
  safe: {
    state: 'safe',
    riskPct: 18,
    peakWindow: '03:00-05:00',
    reasons: [
      { key: 'sunny', impact: 'high' },
      { key: 'waterNormal', impact: 'med' },
      { key: 'windy', impact: 'low' },
    ],
    actions: [],
    hours: buildHours(
      [8, 9, 10, 11, 12, 14, 15, 16, 17, 18, 18, 15, 9],
      [15, 12, 10, 10, 12, 14, 15, 15, 14, 12, 10, 10, 12],
      [27, 27, 26, 26, 26, 25, 25, 25, 24, 24, 24, 24, 24],
      [12, 12, 11, 11, 10, 10, 10, 9, 9, 9, 10, 10, 11],
    ),
    weather: { cloudPct: 12, tempNightC: 25, windKmh: 11, sunHours: 9 },
  },
};

const POND_STATE: Record<string, RiskState> = {
  south: 'danger',
  east: 'watch',
  new: 'safe',
};

/** Demo mode: each state button selects the pond that has that state tonight. */
export const STATE_POND: Record<RiskState, string> = {
  danger: 'south',
  watch: 'east',
  safe: 'new',
};

/** Tonight's state for a pond. Ponds added in /setup use the 'watch' template. */
export function pondStateTonight(pondId: string): RiskState {
  return POND_STATE[pondId] ?? 'watch';
}

/** Tonight's mock forecast for a pond — always the pond's own forecast. */
export function forecastFor(pondId: string): Forecast {
  return { pondId, ...FORECAST_TEMPLATES[pondStateTonight(pondId)] };
}

/** 14-day risk history per pond, oldest first. */
export const POND_HISTORY: Record<string, RiskState[]> = {
  south: [
    'safe', 'safe', 'watch', 'safe', 'watch', 'watch', 'danger',
    'watch', 'safe', 'watch', 'danger', 'watch', 'watch', 'danger',
  ],
  east: [
    'safe', 'safe', 'safe', 'watch', 'safe', 'safe', 'watch',
    'watch', 'safe', 'safe', 'watch', 'safe', 'watch', 'watch',
  ],
  new: [
    'safe', 'safe', 'safe', 'safe', 'watch', 'safe', 'safe',
    'safe', 'safe', 'safe', 'safe', 'watch', 'safe', 'safe',
  ],
};

export interface AlertRecord {
  id: string;
  daysAgo: number;
  pondId: string;
  state: RiskState;
  actionTaken: boolean | null; // null = no action needed
}

/** Last 10 days of alerts (most recent first). */
export const ALERT_HISTORY: AlertRecord[] = [
  { id: 'a1', daysAgo: 1, pondId: 'south', state: 'watch', actionTaken: true },
  { id: 'a2', daysAgo: 2, pondId: 'east', state: 'watch', actionTaken: true },
  { id: 'a3', daysAgo: 3, pondId: 'south', state: 'danger', actionTaken: true },
  { id: 'a4', daysAgo: 4, pondId: 'new', state: 'safe', actionTaken: null },
  { id: 'a5', daysAgo: 5, pondId: 'south', state: 'watch', actionTaken: false },
  { id: 'a6', daysAgo: 6, pondId: 'east', state: 'watch', actionTaken: true },
  { id: 'a7', daysAgo: 7, pondId: 'south', state: 'danger', actionTaken: true },
  { id: 'a8', daysAgo: 8, pondId: 'new', state: 'safe', actionTaken: null },
  { id: 'a9', daysAgo: 9, pondId: 'south', state: 'watch', actionTaken: true },
  { id: 'a10', daysAgo: 10, pondId: 'east', state: 'safe', actionTaken: null },
];

/** Feed given (kg) over the previous 6 days, oldest first. Today's value is entered on /log. */
export const FEED_LOG_PREV_KG: number[] = [12, 12.5, 13, 12, 14, 13.5];
export const FEED_TODAY_DEFAULT_KG = 16;
export const FEED_USUAL_KG = 13;

export interface DealerPond {
  id: string;
  name_bn: string;
  name_en: string;
  farmer_bn: string;
  farmer_en: string;
  upazila: UpazilaKey;
  species: SpeciesKey;
  risk: number;
  lastLogDaysAgo: number;
  /** Position on the stylised SVG map (viewBox 0 0 400 300). */
  x: number;
  y: number;
}

/** ~20 fictional ponds for the dealer dashboard. All names are made up. */
export const DEALER_PONDS: DealerPond[] = [
  { id: 'd01', name_bn: 'বড় পুকুর', name_en: 'Big Pond', farmer_bn: 'করিম উদ্দিন', farmer_en: 'Karim Uddin', upazila: 'trishal', species: 'pangas', risk: 86, lastLogDaysAgo: 0, x: 120, y: 90 },
  { id: 'd02', name_bn: 'বাড়ির পুকুর', name_en: 'Home Pond', farmer_bn: 'সালমা বেগম', farmer_en: 'Salma Begum', upazila: 'trishal', species: 'tilapia', risk: 74, lastLogDaysAgo: 0, x: 168, y: 120 },
  { id: 'd03', name_bn: 'খালপাড় পুকুর', name_en: 'Canal-side Pond', farmer_bn: 'হাবিব মিয়া', farmer_en: 'Habib Mia', upazila: 'trishal', species: 'pangas', risk: 79, lastLogDaysAgo: 1, x: 210, y: 80 },
  { id: 'd04', name_bn: 'উত্তর পুকুর', name_en: 'North Pond', farmer_bn: 'জামাল হোসেন', farmer_en: 'Jamal Hossain', upazila: 'muktagacha', species: 'koi', risk: 71, lastLogDaysAgo: 2, x: 92, y: 160 },
  { id: 'd05', name_bn: 'আমবাগান পুকুর', name_en: 'Mango-grove Pond', farmer_bn: 'রুবিনা খাতুন', farmer_en: 'Rubina Khatun', upazila: 'trishal', species: 'shing', risk: 77, lastLogDaysAgo: 0, x: 250, y: 140 },
  { id: 'd06', name_bn: 'মাঝের পুকুর', name_en: 'Middle Pond', farmer_bn: 'আলমগীর শেখ', farmer_en: 'Alamgir Sheikh', upazila: 'trishal', species: 'tilapia', risk: 58, lastLogDaysAgo: 0, x: 190, y: 170 },
  { id: 'd07', name_bn: 'পশ্চিম পুকুর', name_en: 'West Pond', farmer_bn: 'নাসির আহমেদ', farmer_en: 'Nasir Ahmed', upazila: 'muktagacha', species: 'ruiKatla', risk: 47, lastLogDaysAgo: 1, x: 70, y: 110 },
  { id: 'd08', name_bn: 'স্কুলের পাশের পুকুর', name_en: 'School-side Pond', farmer_bn: 'শাহানা পারভীন', farmer_en: 'Shahana Parvin', upazila: 'trishal', species: 'pabda', risk: 63, lastLogDaysAgo: 3, x: 140, y: 200 },
  { id: 'd09', name_bn: 'নদীর ধারের পুকুর', name_en: 'Riverside Pond', farmer_bn: 'মোস্তফা কামাল', farmer_en: 'Mostafa Kamal', upazila: 'phulpur', species: 'pangas', risk: 52, lastLogDaysAgo: 0, x: 290, y: 95 },
  { id: 'd10', name_bn: 'লম্বা পুকুর', name_en: 'Long Pond', farmer_bn: 'ফরিদা ইয়াসমিন', farmer_en: 'Farida Yasmin', upazila: 'trishal', species: 'tilapia', risk: 44, lastLogDaysAgo: 2, x: 230, y: 210 },
  { id: 'd11', name_bn: 'নতুন খনন পুকুর', name_en: 'Newly-dug Pond', farmer_bn: 'রফিক ইসলাম', farmer_en: 'Rafiq Islam', upazila: 'phulpur', species: 'koi', risk: 66, lastLogDaysAgo: 1, x: 315, y: 150 },
  { id: 'd12', name_bn: 'ছোট পুকুর', name_en: 'Small Pond', farmer_bn: 'মরিয়ম আক্তার', farmer_en: 'Mariam Akter', upazila: 'trishal', species: 'shing', risk: 41, lastLogDaysAgo: 0, x: 160, y: 60 },
  { id: 'd13', name_bn: 'পূর্বপাড়া পুকুর', name_en: 'East-para Pond', farmer_bn: 'বাবুল সরকার', farmer_en: 'Babul Sarkar', upazila: 'trishal', species: 'ruiKatla', risk: 24, lastLogDaysAgo: 0, x: 270, y: 60 },
  { id: 'd14', name_bn: 'বটতলা পুকুর', name_en: 'Banyan Pond', farmer_bn: 'আনোয়ারা বিবি', farmer_en: 'Anowara Bibi', upazila: 'muktagacha', species: 'tilapia', risk: 18, lastLogDaysAgo: 1, x: 60, y: 200 },
  { id: 'd15', name_bn: 'হাটের পুকুর', name_en: 'Market Pond', farmer_bn: 'সোহেল রানা', farmer_en: 'Sohel Rana', upazila: 'trishal', species: 'pangas', risk: 33, lastLogDaysAgo: 4, x: 200, y: 245 },
  { id: 'd16', name_bn: 'দীঘি', name_en: 'Big Tank', farmer_bn: 'তাহমিনা হক', farmer_en: 'Tahmina Haque', upazila: 'phulpur', species: 'ruiKatla', risk: 12, lastLogDaysAgo: 0, x: 335, y: 210 },
  { id: 'd17', name_bn: 'বাঁশঝাড় পুকুর', name_en: 'Bamboo-grove Pond', farmer_bn: 'জসিম উদ্দিন', farmer_en: 'Jashim Uddin', upazila: 'trishal', species: 'pabda', risk: 29, lastLogDaysAgo: 2, x: 110, y: 240 },
  { id: 'd18', name_bn: 'মসজিদ পুকুর', name_en: 'Mosque Pond', farmer_bn: 'কামরুন নাহার', farmer_en: 'Kamrun Nahar', upazila: 'trishal', species: 'koi', risk: 21, lastLogDaysAgo: 0, x: 250, y: 260 },
  { id: 'd19', name_bn: 'চরের পুকুর', name_en: 'Char Pond', farmer_bn: 'মিজানুর রহমান', farmer_en: 'Mizanur Rahman', upazila: 'muktagacha', species: 'tilapia', risk: 36, lastLogDaysAgo: 5, x: 40, y: 140 },
  { id: 'd20', name_bn: 'মাঠের পুকুর', name_en: 'Field Pond', farmer_bn: 'লাভলী আক্তার', farmer_en: 'Lovely Akter', upazila: 'phulpur', species: 'shing', risk: 15, lastLogDaysAgo: 1, x: 300, y: 250 },
];

export const DEALER_KPIS = {
  pondsFollowed: 128,
  redTonight: 14,
  amberTonight: 31,
  actedYesterdayPct: 89,
};
