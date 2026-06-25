// Approximate state centroids in India (lat, lon) + viewport position % for our stylized map
export type StateInfo = {
  code: string;
  name: string;
  lat: number;
  lon: number;
  // x/y as percentages within the map container
  x: number;
  y: number;
};

export const INDIA_STATES: StateInfo[] = [
  { code: "DL", name: "Delhi", lat: 28.61, lon: 77.21, x: 41, y: 28 },
  { code: "MH", name: "Maharashtra", lat: 19.75, lon: 75.71, x: 35, y: 56 },
  { code: "KA", name: "Karnataka", lat: 15.32, lon: 75.71, x: 36, y: 68 },
  { code: "TN", name: "Tamil Nadu", lat: 11.13, lon: 78.66, x: 42, y: 78 },
  { code: "KL", name: "Kerala", lat: 10.85, lon: 76.27, x: 36, y: 82 },
  { code: "WB", name: "West Bengal", lat: 22.99, lon: 87.85, x: 64, y: 45 },
  { code: "UP", name: "Uttar Pradesh", lat: 26.85, lon: 80.95, x: 49, y: 33 },
  { code: "RJ", name: "Rajasthan", lat: 27.02, lon: 74.22, x: 30, y: 35 },
  { code: "GJ", name: "Gujarat", lat: 22.26, lon: 71.19, x: 24, y: 50 },
  { code: "MP", name: "Madhya Pradesh", lat: 22.97, lon: 78.65, x: 42, y: 46 },
  { code: "BR", name: "Bihar", lat: 25.1, lon: 85.31, x: 58, y: 38 },
  { code: "OD", name: "Odisha", lat: 20.95, lon: 85.1, x: 58, y: 53 },
  { code: "AS", name: "Assam", lat: 26.2, lon: 92.94, x: 75, y: 38 },
  { code: "PB", name: "Punjab", lat: 31.15, lon: 75.34, x: 35, y: 22 },
  { code: "HR", name: "Haryana", lat: 29.06, lon: 76.09, x: 38, y: 27 },
  { code: "JK", name: "J&K", lat: 33.78, lon: 76.58, x: 34, y: 13 },
  { code: "UK", name: "Uttarakhand", lat: 30.07, lon: 79.02, x: 46, y: 22 },
  { code: "HP", name: "Himachal", lat: 31.1, lon: 77.17, x: 40, y: 18 },
  { code: "CG", name: "Chhattisgarh", lat: 21.27, lon: 81.86, x: 52, y: 50 },
  { code: "JH", name: "Jharkhand", lat: 23.61, lon: 85.28, x: 58, y: 44 },
  { code: "TG", name: "Telangana", lat: 17.42, lon: 78.49, x: 45, y: 62 },
  { code: "AP", name: "Andhra Pradesh", lat: 15.91, lon: 79.74, x: 47, y: 70 },
  { code: "GA", name: "Goa", lat: 15.3, lon: 74.12, x: 31, y: 67 },
  { code: "MN", name: "Manipur", lat: 24.66, lon: 93.91, x: 80, y: 43 },
  { code: "MZ", name: "Mizoram", lat: 23.16, lon: 92.94, x: 78, y: 47 },
  { code: "NL", name: "Nagaland", lat: 26.16, lon: 94.56, x: 82, y: 38 },
  { code: "TR", name: "Tripura", lat: 23.94, lon: 91.99, x: 75, y: 46 },
  { code: "ML", name: "Meghalaya", lat: 25.47, lon: 91.37, x: 73, y: 40 },
  { code: "AR", name: "Arunachal", lat: 28.22, lon: 94.73, x: 82, y: 32 },
  { code: "SK", name: "Sikkim", lat: 27.53, lon: 88.51, x: 67, y: 35 },
];

export const HISTORICAL_PRESETS = [
  { id: "elnino2019", label: "2019 El Niño", tempDelta: 2.5, rainDelta: -35, note: "Driest monsoon in 4 decades." },
  { id: "floods2023", label: "2023 N. India Floods", tempDelta: -1, rainDelta: 65, note: "Catastrophic Himalayan flooding." },
  { id: "heat2015", label: "2015 Heatwave", tempDelta: 4.2, rainDelta: -20, note: "2,500+ casualties across AP/Telangana." },
  { id: "cyclone2020", label: "Cyclone Amphan 2020", tempDelta: 0, rainDelta: 80, note: "Super cyclone over Bengal." },
];

export const LANGUAGES = [
  "English", "Hindi", "Tamil", "Kannada", "Telugu", "Malayalam", "Marathi",
  "Gujarati", "Odia", "Bengali", "Assamese", "Manipuri", "Nyishi", "Mizo",
  "Punjabi", "Kashmiri",
];
