import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export const ACTIVE_LANGS: { code: string; label: string; short: string }[] = [
  { code: "en", label: "English", short: "EN" },
  { code: "hi", label: "हिन्दी", short: "हि" },
  { code: "ta", label: "தமிழ்", short: "த" },
  { code: "kn", label: "ಕನ್ನಡ", short: "ಕ" },
  { code: "te", label: "తెలుగు", short: "త" },
  { code: "ml", label: "മലയാളം", short: "മ" },
  { code: "mr", label: "मराठी", short: "म" },
  { code: "gu", label: "ગુજરાતી", short: "ગુ" },
  { code: "or", label: "ଓଡ଼ିଆ", short: "ଓ" },
  { code: "bn", label: "বাংলা", short: "বা" },
  { code: "as", label: "অসমীয়া", short: "অ" },
  { code: "pa", label: "ਪੰਜਾਬੀ", short: "ਪੰ" },
];

export const SOON_LANGS = ["Manipuri", "Mizo", "Kashmiri", "Nyishi"];

type Dict = Record<string, string>;

// ---------- ENGLISH MASTER (every UI string in the app) ----------
const en: Dict = {
  // nav / common
  overview: "Overview", states: "States", risk: "Risk model",
  instruments: "Instruments", simulator: "What-If", myRegion: "My Region", locateMe: "Locate Me",
  signIn: "Sign in", profile: "Profile", logOut: "Log out", comingSoon: "Coming Soon",

  // footer
  tagline: "Live climate digital twin of India — built on open satellite and ground data.",
  product: "Product", dataSources: "Data Sources", sync: "Sync",
  lastSync: "Last data sync",
  disclaimer: "Prototype built for ISRO Hackathon 2026 — data for demonstration purposes only.",
  poweredBy: "Powered by Lovable Cloud",

  // home / index
  homeTitleA: "India ·", homeTitleB: "Live Climate Twin",
  homeSubtitle: "Pick a state on the 3D map for real-time conditions and AI-driven risk insight.",
  sectorAgri: "Agriculture", sectorUrban: "Urban", sectorCoastal: "Coastal", sectorEnergy: "Energy",
  riskOverlay: "Risk Overlay",

  // weather card / metrics
  liveOpenMeteo: "Live · Open-Meteo",
  policyBrief: "Policy Brief",
  pingingSatellite: "Pinging satellite…",
  feelsLike: "Feels like",
  humidity: "Humidity", wind: "Wind", rain: "Rain", rain1h: "Rain (1h)",
  cloud: "Cloud", pressure: "Pressure", heatIdx: "Heat Idx",
  historyMatch: "History Match",
  historyMatchText: "Patterns share {pct}% similarity with the {event}.",
  cannotReachGrid: "Couldn't reach weather grid",

  // dashboard
  dashTitle: "VyomVision · Overview",
  dashSubtitle: "India climate digital twin · cross-state intelligence",
  activeMonitoring: "Active monitoring", activeMonitoringVal: "28 states",
  highRiskZones: "High-risk zones", highRiskZonesVal: "3 zones",
  modelConfidence: "Model confidence",
  cardRainfall: "State comparison · rainfall (mm, last 24h)",
  cardMaxTemp: "State comparison · max temperature (°C)",
  cardDisaster: "Disaster risk · next 72h",
  cardComposition: "Weather composition · Kerala",
  cardTopRisk: "Top-risk states (composite index)",
  cycloneRisk: "Cyclone risk", heatwaveRisk: "Heatwave risk", floodRisk: "Flood risk",
  tierHigh: "High alert", tierModerate: "Moderate", tierLow: "Low",
  pieRain: "Rainfall", pieHeat: "Heat", pieHumidity: "Humidity",
  piePollution: "Pollution", pieWind: "Wind",

  // risk
  selectState: "Select State",
  riskTitle: "Risk Model", insightHeading: "Insight",
  howCalculated: "How is this calculated?",
  methodology: "Each ring is computed from normalised live indicators (temperature, precipitation, humidity, AQI) blended with state-level historical baselines from IMD and ISRO Bhuvan. Higher arcs reflect greater modelled exposure for the past 24 hours.",
  layerHeat: "Heat index", layerRain: "Rainfall rate", layerHumidity: "Humidity",
  layerAqi: "AQI", layerCyclone: "Cyclone",
  liveIndicators: "live indicators",
  warningTpl: "Warning: AQI levels in {state} are exceeding safe limits by {pct}% due to {cause}.",
  causeStubble: "stubble burning & low wind",
  causeHeat: "extreme insolation",
  causeMonsoon: "monsoon trough activity",

  // instruments
  instrumentsTitle: "Instruments",
  dopplerSub: "Doppler radar and gauges for {state}.",
  dopplerRadar: "Doppler Radar",
  temperature: "Temperature",
  atmoGauges: "Atmospheric gauges",
  forecast5: "5-Day forecast",
  gHigh: "High", gNow: "Now", gLow: "Low",
  gWind: "Wind", gUv: "UV Index", gAqi: "AQI",
  mon: "MON", tue: "TUE", wed: "WED", thu: "THU", fri: "FRI",

  // simulator
  simTitle: "What-If Simulator",
  simSubtitle: "Move a slider — see the chain reaction across India's climate system.",
  quickLoad: "Quick load · historical extremes",
  tempDelta: "Temperature delta",
  rainfallDelta: "Rainfall delta",
  trajectoryHorizon: "Trajectory horizon",
  cascadingEffects: "Cascading effects",
  rainfallResponse: "Rainfall response",
  soilDryness: "Soil dryness",
  cropFailureRisk: "Crop failure risk",
  droughtSpread: "Drought spread",
  projectedHeat: "Projected India heat-stress · year {n}",
  severe: "SEVERE", elevated: "ELEVATED", normal: "NORMAL",

  // me / command center
  welcomeBack: "Welcome back,",
  officer: "Officer",
  zoneSynced: "Your monitoring zone is synced to your location.",
  signedInAs: "Signed in as",
  locateMeBtn: "Locate me",
  personalCC: "Personal Command Center",
  navDash: "Dashboard", navDashSub: "Overview",
  navMap: "Live Map", navMapSub: "Real-time Monitoring",
  navWx: "Weather", navWxSub: "Forecast & Analysis",
  navAlerts: "Alerts", navAlertsSub: "Critical Notifications",
  navSat: "Satellite Data", navSatSub: "Imagery & Layers",
  navRep: "Reports", navRepSub: "Analytics & Logs",
  navSet: "Settings", navSetSub: "Preferences",
  navHelp: "Help & Support", navHelpSub: "Documentation",
  systemStatus: "System Status",
  allOperational: "All Systems Operational",
  lastUpdated: "Last Updated",
  initGps: "Initialize Local GPS",
  acquiringSats: "Acquiring satellites… Locking coordinates…",
  acquiringShort: "Acquiring satellites…",
  lockedTo: "Locked to {place}",
  tapLocate: "Tap Locate me to begin",
  gpsFailTitle: "Couldn't lock GPS signal",
  gpsFailHint: "Check location permissions or your network and try again.",
  retry: "Retry",
  accuracy: "Accuracy",
  elevation: "Elevation",
  savedRegions: "Saved regions",
  alertSubs: "Alert subscriptions",
  remove: "Remove",
  noSavedRegions: "No saved regions yet.",
  localMap: "Local Map",
  t1Forecast: "T+1 Local Forecast",
  expectedRain: "Expected localized rainfall over the next 48 hours",
  maxTemp: "Max Temp", minTemp: "Min Temp",
  sourceLine: "Source: IMD & ISRO Model Blend",
  updated: "Updated",
  hyperLocalAlert: "Hyper-Local Alert",
  highPriority: "HIGH PRIORITY",
  thunderstormMsg: "Thunderstorm with lightning expected in {area} and surroundings.",
  validUntil: "Valid Until",
  areaAffected: "Area Affected",
  viewSafety: "View Safety Guidelines →",
  bhuvanTag: "Secure · Reliable · Advanced",
  dataIntegrity: "Data Integrity", verified100: "100% Verified",
  satCoverage: "Satellite Coverage", active100: "100% Active",
  uptime: "Uptime",
  nextPass: "Next Pass",
  loadingDots: "Loading…",
  linkSecure: "LINK: SECURE",
  commandAccess: "Command Access",
  locating: "Locating…",
};

// ---------- HINDI (full coverage) ----------
const hi: Dict = {
  overview: "अवलोकन", states: "राज्य", risk: "जोखिम मॉडल",
  instruments: "उपकरण", simulator: "क्या-अगर", myRegion: "मेरा क्षेत्र", locateMe: "मुझे ढूंढें",
  signIn: "साइन इन", profile: "प्रोफ़ाइल", logOut: "लॉग आउट", comingSoon: "जल्द आ रहा है",
  tagline: "भारत का सजीव जलवायु डिजिटल जुड़वाँ — खुले उपग्रह डेटा पर निर्मित।",
  product: "उत्पाद", dataSources: "डेटा स्रोत", sync: "सिंक",
  lastSync: "अंतिम डेटा सिंक",
  disclaimer: "इसरो हैकाथॉन 2026 के लिए प्रोटोटाइप — केवल प्रदर्शन हेतु।",
  poweredBy: "लवेबल क्लाउड द्वारा संचालित",
  homeTitleA: "भारत ·", homeTitleB: "सजीव जलवायु जुड़वाँ",
  homeSubtitle: "वास्तविक समय की स्थिति देखने के लिए 3डी मानचित्र पर एक राज्य चुनें।",
  sectorAgri: "कृषि", sectorUrban: "शहरी", sectorCoastal: "तटीय", sectorEnergy: "ऊर्जा",
  riskOverlay: "जोखिम परत",
  liveOpenMeteo: "लाइव · Open-Meteo",
  policyBrief: "नीति सारांश",
  pingingSatellite: "उपग्रह से संपर्क…",
  feelsLike: "अनुभूति",
  humidity: "आर्द्रता", wind: "हवा", rain: "वर्षा", rain1h: "वर्षा (1घं)",
  cloud: "बादल", pressure: "दबाव", heatIdx: "ताप सूचक",
  historyMatch: "इतिहास मिलान",
  historyMatchText: "पैटर्न {event} से {pct}% समानता रखते हैं।",
  cannotReachGrid: "मौसम ग्रिड तक नहीं पहुँच सके",
  dashTitle: "व्योमविज़न · अवलोकन",
  dashSubtitle: "भारत जलवायु डिजिटल जुड़वाँ · अंतर-राज्यीय बुद्धिमत्ता",
  activeMonitoring: "सक्रिय निगरानी", activeMonitoringVal: "28 राज्य",
  highRiskZones: "उच्च जोखिम क्षेत्र", highRiskZonesVal: "3 क्षेत्र",
  modelConfidence: "मॉडल विश्वास",
  cardRainfall: "राज्य तुलना · वर्षा (मिमी, पिछले 24घं)",
  cardMaxTemp: "राज्य तुलना · अधिकतम तापमान (°C)",
  cardDisaster: "आपदा जोखिम · अगले 72घं",
  cardComposition: "मौसम संरचना · केरल",
  cardTopRisk: "शीर्ष जोखिम राज्य (समग्र सूचकांक)",
  cycloneRisk: "चक्रवात जोखिम", heatwaveRisk: "लू जोखिम", floodRisk: "बाढ़ जोखिम",
  tierHigh: "उच्च चेतावनी", tierModerate: "मध्यम", tierLow: "कम",
  pieRain: "वर्षा", pieHeat: "गर्मी", pieHumidity: "आर्द्रता",
  piePollution: "प्रदूषण", pieWind: "हवा",
  selectState: "राज्य चुनें",
  riskTitle: "जोखिम मॉडल", insightHeading: "अंतर्दृष्टि",
  howCalculated: "इसकी गणना कैसे होती है?",
  methodology: "प्रत्येक रिंग सजीव संकेतकों से गणना की जाती है, जो IMD और इसरो भुवन के ऐतिहासिक आधार के साथ मिश्रित है।",
  layerHeat: "ताप सूचक", layerRain: "वर्षा दर", layerHumidity: "आर्द्रता",
  layerAqi: "AQI", layerCyclone: "चक्रवात",
  liveIndicators: "सजीव संकेतक",
  warningTpl: "चेतावनी: {state} में AQI सुरक्षित सीमा से {pct}% अधिक है ({cause})।",
  causeStubble: "पराली जलाना और कम हवा",
  causeHeat: "अत्यधिक धूप",
  causeMonsoon: "मानसून ट्रफ गतिविधि",
  instrumentsTitle: "उपकरण",
  dopplerSub: "{state} के लिए डॉपलर रडार और गेज।",
  dopplerRadar: "डॉपलर रडार", temperature: "तापमान",
  atmoGauges: "वायुमंडलीय गेज", forecast5: "5-दिवसीय पूर्वानुमान",
  gHigh: "उच्च", gNow: "अभी", gLow: "निम्न",
  gWind: "हवा", gUv: "UV सूचक", gAqi: "AQI",
  mon: "सोम", tue: "मंगल", wed: "बुध", thu: "गुरु", fri: "शुक्र",
  simTitle: "क्या-अगर सिम्युलेटर",
  simSubtitle: "स्लाइडर घुमाएँ — भारत की जलवायु प्रणाली पर श्रृंखला प्रतिक्रिया देखें।",
  quickLoad: "त्वरित लोड · ऐतिहासिक चरम",
  tempDelta: "तापमान डेल्टा", rainfallDelta: "वर्षा डेल्टा",
  trajectoryHorizon: "प्रक्षेपवक्र क्षितिज",
  cascadingEffects: "कैस्केडिंग प्रभाव",
  rainfallResponse: "वर्षा प्रतिक्रिया", soilDryness: "मिट्टी की सूखापन",
  cropFailureRisk: "फसल विफलता जोखिम", droughtSpread: "सूखा प्रसार",
  projectedHeat: "अनुमानित भारत ताप-तनाव · वर्ष {n}",
  severe: "गंभीर", elevated: "उच्च", normal: "सामान्य",
  welcomeBack: "वापसी पर स्वागत है,",
  officer: "अधिकारी",
  zoneSynced: "आपका निगरानी क्षेत्र आपके स्थान से सिंक है।",
  signedInAs: "इस रूप में साइन इन",
  locateMeBtn: "मुझे ढूंढें",
  personalCC: "व्यक्तिगत कमांड सेंटर",
  navDash: "डैशबोर्ड", navDashSub: "अवलोकन",
  navMap: "लाइव मानचित्र", navMapSub: "रीयल-टाइम निगरानी",
  navWx: "मौसम", navWxSub: "पूर्वानुमान और विश्लेषण",
  navAlerts: "अलर्ट", navAlertsSub: "महत्वपूर्ण सूचनाएँ",
  navSat: "उपग्रह डेटा", navSatSub: "इमेजरी और परतें",
  navRep: "रिपोर्ट", navRepSub: "विश्लेषण और लॉग",
  navSet: "सेटिंग्स", navSetSub: "प्राथमिकताएँ",
  navHelp: "सहायता", navHelpSub: "दस्तावेज़",
  systemStatus: "सिस्टम स्थिति",
  allOperational: "सभी सिस्टम चालू",
  lastUpdated: "अंतिम अद्यतन",
  initGps: "स्थानीय GPS आरंभ करें",
  acquiringSats: "उपग्रह प्राप्त किए जा रहे हैं… निर्देशांक लॉक…",
  acquiringShort: "उपग्रह प्राप्त किए जा रहे हैं…",
  lockedTo: "{place} पर लॉक",
  tapLocate: "शुरू करने के लिए मुझे ढूंढें दबाएँ",
  gpsFailTitle: "GPS सिग्नल लॉक नहीं हो सका",
  gpsFailHint: "स्थान अनुमतियाँ या नेटवर्क जाँचें और पुनः प्रयास करें।",
  retry: "पुनः प्रयास", accuracy: "सटीकता", elevation: "ऊँचाई",
  savedRegions: "सहेजे गए क्षेत्र", alertSubs: "अलर्ट सदस्यताएँ",
  remove: "हटाएँ", noSavedRegions: "अभी कोई क्षेत्र सहेजा नहीं गया।",
  localMap: "स्थानीय मानचित्र",
  t1Forecast: "T+1 स्थानीय पूर्वानुमान",
  expectedRain: "अगले 48 घंटों में अपेक्षित स्थानीय वर्षा",
  maxTemp: "अधिकतम तापमान", minTemp: "न्यूनतम तापमान",
  sourceLine: "स्रोत: IMD एवं इसरो मॉडल मिश्रण",
  updated: "अद्यतन",
  hyperLocalAlert: "अति-स्थानीय अलर्ट", highPriority: "उच्च प्राथमिकता",
  thunderstormMsg: "{area} और आसपास तूफ़ान व बिजली की संभावना।",
  validUntil: "मान्य तक", areaAffected: "प्रभावित क्षेत्र",
  viewSafety: "सुरक्षा दिशानिर्देश देखें →",
  bhuvanTag: "सुरक्षित · विश्वसनीय · उन्नत",
  dataIntegrity: "डेटा अखंडता", verified100: "100% सत्यापित",
  satCoverage: "उपग्रह कवरेज", active100: "100% सक्रिय",
  uptime: "अपटाइम", nextPass: "अगला पास",
  loadingDots: "लोड हो रहा है…",
  linkSecure: "लिंक: सुरक्षित", commandAccess: "कमांड एक्सेस",
  locating: "ढूँढ रहे हैं…",
};

// ---------- Short translations (core terms) for the remaining languages.
// Anything missing falls back to English automatically. ----------
const ta: Dict = { overview: "மேலோட்டம்", states: "மாநிலங்கள்", risk: "ஆபத்து மாதிரி", instruments: "கருவிகள்", simulator: "என்ன-என்றால்", myRegion: "என் பகுதி", locateMe: "என்னை கண்டறி", signIn: "உள்நுழை", profile: "சுயவிவரம்", logOut: "வெளியேறு", comingSoon: "விரைவில்", humidity: "ஈரப்பதம்", wind: "காற்று", rain: "மழை", cloud: "மேகம்", pressure: "அழுத்தம்", heatIdx: "வெப்ப குறி", welcomeBack: "மீண்டும் வருக,", zoneSynced: "உங்கள் கண்காணிப்பு பகுதி ஒத்திசைக்கப்பட்டது.", savedRegions: "சேமித்த பகுதிகள்", alertSubs: "எச்சரிக்கை சந்தாக்கள்", systemStatus: "சிஸ்டம் நிலை", selectState: "மாநிலத்தைத் தேர்வு செய்க", insightHeading: "நுண்ணறிவு", howCalculated: "இது எப்படி கணக்கிடப்படுகிறது?", dashTitle: "வியோம்விஷன் · மேலோட்டம்", instrumentsTitle: "கருவிகள்", simTitle: "என்ன-என்றால் சிமுலேட்டர்", policyBrief: "கொள்கை சுருக்கம்", historyMatch: "வரலாற்று பொருத்தம்", tagline: "இந்தியாவின் நேரடி காலநிலை டிஜிட்டல் இரட்டையர்.", product: "தயாரிப்பு", dataSources: "தரவு ஆதாரங்கள்", sync: "ஒத்திசை", lastSync: "கடைசி ஒத்திசை", disclaimer: "ISRO ஹேக்கத்தான் 2026 முன்மாதிரி.", poweredBy: "Lovable Cloud" };
const kn: Dict = { overview: "ಸಮಗ್ರ ನೋಟ", states: "ರಾಜ್ಯಗಳು", risk: "ಅಪಾಯ ಮಾದರಿ", instruments: "ಉಪಕರಣಗಳು", simulator: "ಏನಾದರೆ", myRegion: "ನನ್ನ ಪ್ರದೇಶ", locateMe: "ನನ್ನನ್ನು ಪತ್ತೆಮಾಡಿ", signIn: "ಸೈನ್ ಇನ್", profile: "ಪ್ರೊಫೈಲ್", logOut: "ಲಾಗ್ ಔಟ್", comingSoon: "ಶೀಘ್ರದಲ್ಲಿ", humidity: "ಆರ್ದ್ರತೆ", wind: "ಗಾಳಿ", rain: "ಮಳೆ", cloud: "ಮೋಡ", pressure: "ಒತ್ತಡ", heatIdx: "ತಾಪ ಸೂಚಿ", welcomeBack: "ಮರಳಿ ಸ್ವಾಗತ,", zoneSynced: "ನಿಮ್ಮ ಮೇಲ್ವಿಚಾರಣಾ ವಲಯ ಸಿಂಕ್ ಆಗಿದೆ.", savedRegions: "ಉಳಿಸಿದ ಪ್ರದೇಶಗಳು", alertSubs: "ಎಚ್ಚರಿಕೆ ಚಂದಾ", systemStatus: "ಸಿಸ್ಟಮ್ ಸ್ಥಿತಿ", selectState: "ರಾಜ್ಯ ಆಯ್ಕೆಮಾಡಿ", insightHeading: "ಒಳನೋಟ", howCalculated: "ಇದನ್ನು ಹೇಗೆ ಲೆಕ್ಕ ಹಾಕಲಾಗಿದೆ?", dashTitle: "ವ್ಯೋಮ್‌ವಿಷನ್ · ಸಮಗ್ರ ನೋಟ", instrumentsTitle: "ಉಪಕರಣಗಳು", simTitle: "ಏನಾದರೆ ಸಿಮುಲೇಟರ್", historyMatch: "ಇತಿಹಾಸ ಹೊಂದಾಣಿಕೆ", tagline: "ಭಾರತದ ನೇರ ಹವಾಮಾನ ಡಿಜಿಟಲ್ ಅವಳಿ.", product: "ಉತ್ಪನ್ನ", dataSources: "ಡೇಟಾ ಮೂಲಗಳು", sync: "ಸಿಂಕ್", lastSync: "ಕೊನೆಯ ಸಿಂಕ್", disclaimer: "ಇಸ್ರೋ ಹ್ಯಾಕಥಾನ್ 2026 ಮಾದರಿ.", poweredBy: "Lovable Cloud" };
const te: Dict = { overview: "అవలోకనం", states: "రాష్ట్రాలు", risk: "ప్రమాద నమూనా", instruments: "పరికరాలు", simulator: "ఏమైతే", myRegion: "నా ప్రాంతం", locateMe: "నన్ను గుర్తించు", signIn: "సైన్ ఇన్", profile: "ప్రొఫైల్", logOut: "లాగ్ అవుట్", comingSoon: "త్వరలో", humidity: "ఆర్ద్రత", wind: "గాలి", rain: "వర్షం", cloud: "మేఘం", pressure: "పీడనం", heatIdx: "వేడి సూచిక", welcomeBack: "తిరిగి స్వాగతం,", zoneSynced: "మీ పర్యవేక్షణ జోన్ సింక్ చేయబడింది.", savedRegions: "సేవ్ చేసిన ప్రాంతాలు", alertSubs: "హెచ్చరిక చందాలు", systemStatus: "సిస్టమ్ స్థితి", selectState: "రాష్ట్రాన్ని ఎంచుకోండి", insightHeading: "అంతర్దృష్టి", howCalculated: "ఇది ఎలా లెక్కించబడుతుంది?", dashTitle: "వ్యోమ్ విజన్ · అవలోకనం", instrumentsTitle: "పరికరాలు", simTitle: "ఏమైతే సిమ్యులేటర్", historyMatch: "చరిత్ర సరిపోలిక", tagline: "భారతదేశం యొక్క సజీవ వాతావరణ డిజిటల్ జంట.", product: "ఉత్పత్తి", dataSources: "డేటా మూలాలు", sync: "సింక్", lastSync: "చివరి సింక్", disclaimer: "ఇస్రో హ్యాకథాన్ 2026 నమూనా.", poweredBy: "Lovable Cloud" };
const ml: Dict = { overview: "അവലോകനം", states: "സംസ്ഥാനങ്ങൾ", risk: "റിസ്ക് മോഡൽ", instruments: "ഉപകരണങ്ങൾ", simulator: "എങ്കിൽ-എന്ത്", myRegion: "എന്റെ പ്രദേശം", locateMe: "എന്നെ കണ്ടെത്തുക", signIn: "സൈൻ ഇൻ", profile: "പ്രൊഫൈൽ", logOut: "ലോഗ് ഔട്ട്", comingSoon: "ഉടൻ വരുന്നു", humidity: "ഈർപ്പം", wind: "കാറ്റ്", rain: "മഴ", cloud: "മേഘം", pressure: "മർദ്ദം", heatIdx: "ചൂട് സൂചിക", welcomeBack: "തിരികെ സ്വാഗതം,", zoneSynced: "നിങ്ങളുടെ നിരീക്ഷണ മേഖല സമന്വയിച്ചു.", savedRegions: "സംരക്ഷിത പ്രദേശങ്ങൾ", alertSubs: "അലേർട്ട് വരിസംഖ്യകൾ", systemStatus: "സിസ്റ്റം നില", selectState: "സംസ്ഥാനം തിരഞ്ഞെടുക്കുക", insightHeading: "ഉൾക്കാഴ്ച", howCalculated: "ഇത് എങ്ങനെ കണക്കാക്കുന്നു?", dashTitle: "വ്യോംവിഷൻ · അവലോകനം", instrumentsTitle: "ഉപകരണങ്ങൾ", simTitle: "എങ്കിൽ-എന്ത് സിമുലേറ്റർ", historyMatch: "ചരിത്ര പൊരുത്തം", tagline: "ഇന്ത്യയുടെ തത്സമയ കാലാവസ്ഥാ ഡിജിറ്റൽ ഇരട്ട.", product: "ഉൽപ്പന്നം", dataSources: "ഡാറ്റ ഉറവിടങ്ങൾ", sync: "സിങ്ക്", lastSync: "അവസാന സിങ്ക്", disclaimer: "ISRO ഹാക്കത്തോൺ 2026 പ്രോട്ടോടൈപ്പ്.", poweredBy: "Lovable Cloud" };
const mr: Dict = { overview: "विहंगावलोकन", states: "राज्ये", risk: "धोका मॉडेल", instruments: "उपकरणे", simulator: "जर-तर", myRegion: "माझा प्रदेश", locateMe: "मला शोधा", signIn: "साइन इन", profile: "प्रोफाइल", logOut: "लॉग आउट", comingSoon: "लवकरच", humidity: "आर्द्रता", wind: "वारा", rain: "पाऊस", cloud: "ढग", pressure: "दाब", heatIdx: "उष्णता निर्देशांक", welcomeBack: "पुन्हा स्वागत,", zoneSynced: "तुमचा निरीक्षण झोन सिंक केला आहे.", savedRegions: "जतन केलेले प्रदेश", alertSubs: "अलर्ट सदस्यता", systemStatus: "सिस्टम स्थिती", selectState: "राज्य निवडा", insightHeading: "अंतर्दृष्टी", howCalculated: "हे कसे मोजले जाते?", dashTitle: "व्योमविजन · विहंगावलोकन", instrumentsTitle: "उपकरणे", simTitle: "जर-तर सिम्युलेटर", historyMatch: "इतिहास जुळणी", tagline: "भारताचा थेट हवामान डिजिटल जुळा.", product: "उत्पादन", dataSources: "डेटा स्रोत", sync: "सिंक", lastSync: "शेवटचा सिंक", disclaimer: "इस्रो हॅकेथॉन 2026 प्रोटोटाइप.", poweredBy: "Lovable Cloud" };
const gu: Dict = { overview: "વિહંગાવલોકન", states: "રાજ્યો", risk: "જોખમ મોડેલ", instruments: "ઉપકરણો", simulator: "જો-તો", myRegion: "મારો પ્રદેશ", locateMe: "મને શોધો", signIn: "સાઇન ઇન", profile: "પ્રોફાઇલ", logOut: "લોગ આઉટ", comingSoon: "જલ્દી આવી રહ્યું છે", humidity: "ભેજ", wind: "પવન", rain: "વરસાદ", cloud: "વાદળ", pressure: "દબાણ", heatIdx: "ગરમી સૂચક", welcomeBack: "ફરી સ્વાગત,", zoneSynced: "તમારો મોનિટરિંગ ઝોન સિંક છે.", savedRegions: "સાચવેલા પ્રદેશો", alertSubs: "એલર્ટ સબ્સ્ક્રિપ્શન્સ", systemStatus: "સિસ્ટમ સ્થિતિ", selectState: "રાજ્ય પસંદ કરો", insightHeading: "આંતરદૃષ્ટિ", howCalculated: "આની ગણતરી કેવી રીતે થાય છે?", dashTitle: "વ્યોમવિઝન · વિહંગાવલોકન", instrumentsTitle: "ઉપકરણો", simTitle: "જો-તો સિમ્યુલેટર", historyMatch: "ઇતિહાસ મેળ", tagline: "ભારતનું જીવંત આબોહવા ડિજિટલ જોડિયું.", product: "ઉત્પાદન", dataSources: "ડેટા સ્ત્રોત", sync: "સિંક", lastSync: "છેલ્લો સિંક", disclaimer: "ISRO હેકાથોન 2026 પ્રોટોટાઇપ.", poweredBy: "Lovable Cloud" };
const or: Dict = { overview: "ସମୀକ୍ଷା", states: "ରାଜ୍ୟ", risk: "ବିପଦ ମଡେଲ", instruments: "ଉପକରଣ", simulator: "ଯଦି-ତେବେ", myRegion: "ମୋ ଅଞ୍ଚଳ", locateMe: "ମୋତେ ଖୋଜ", signIn: "ସାଇନ୍ ଇନ୍", profile: "ପ୍ରୋଫାଇଲ୍", logOut: "ଲଗ୍ ଆଉଟ୍", comingSoon: "ଶୀଘ୍ର ଆସୁଛି", humidity: "ଆର୍ଦ୍ରତା", wind: "ପବନ", rain: "ବର୍ଷା", cloud: "ମେଘ", pressure: "ଚାପ", heatIdx: "ତାପ ସୂଚକ", welcomeBack: "ପୁନଶ୍ଚ ସ୍ୱାଗତ,", zoneSynced: "ଆପଣଙ୍କ ମନିଟରିଂ ଜୋନ୍ ସିଙ୍କ୍ ହୋଇଛି।", savedRegions: "ସଞ୍ଚିତ ଅଞ୍ଚଳ", alertSubs: "ଆଲର୍ଟ ସବସ୍କ୍ରିପସନ୍", systemStatus: "ସିଷ୍ଟମ୍ ସ୍ଥିତି", selectState: "ରାଜ୍ୟ ବାଛ", insightHeading: "ଅନ୍ତର୍ଦୃଷ୍ଟି", howCalculated: "ଏହା କିପରି ଗଣନା ହୁଏ?", dashTitle: "ବ୍ୟୋମ୍‌ଭିଜନ୍ · ସମୀକ୍ଷା", instrumentsTitle: "ଉପକରଣ", simTitle: "ଯଦି-ତେବେ ସିମୁଲେଟର", historyMatch: "ଇତିହାସ ମେଳ", tagline: "ଭାରତର ଲାଇଭ୍ ଜଳବାୟୁ ଡିଜିଟାଲ୍ ଯମଜ।", product: "ଉତ୍ପାଦ", dataSources: "ତଥ୍ୟ ଉତ୍ସ", sync: "ସିଙ୍କ୍", lastSync: "ଶେଷ ସିଙ୍କ୍", disclaimer: "ISRO ହ୍ୟାକାଥନ୍ 2026 ପ୍ରୋଟୋଟାଇପ୍।", poweredBy: "Lovable Cloud" };
const bn: Dict = { overview: "ওভারভিউ", states: "রাজ্যসমূহ", risk: "ঝুঁকি মডেল", instruments: "যন্ত্র", simulator: "যদি-হয়", myRegion: "আমার অঞ্চল", locateMe: "আমাকে খুঁজুন", signIn: "সাইন ইন", profile: "প্রোফাইল", logOut: "লগ আউট", comingSoon: "শীঘ্রই আসছে", humidity: "আর্দ্রতা", wind: "বাতাস", rain: "বৃষ্টি", cloud: "মেঘ", pressure: "চাপ", heatIdx: "তাপ সূচক", welcomeBack: "ফিরে আসায় স্বাগতম,", zoneSynced: "আপনার মনিটরিং জোন সিঙ্ক করা হয়েছে।", savedRegions: "সংরক্ষিত অঞ্চল", alertSubs: "সতর্কতা সদস্যতা", systemStatus: "সিস্টেম স্থিতি", selectState: "রাজ্য নির্বাচন করুন", insightHeading: "অন্তর্দৃষ্টি", howCalculated: "এটি কীভাবে গণনা করা হয়?", dashTitle: "ব্যোমভিশন · ওভারভিউ", instrumentsTitle: "যন্ত্র", simTitle: "যদি-হয় সিমুলেটর", historyMatch: "ইতিহাস মিল", tagline: "ভারতের লাইভ জলবায়ু ডিজিটাল যমজ।", product: "পণ্য", dataSources: "ডেটা উৎস", sync: "সিঙ্ক", lastSync: "শেষ সিঙ্ক", disclaimer: "ISRO হ্যাকাথন 2026 প্রোটোটাইপ।", poweredBy: "Lovable Cloud" };
const as: Dict = { overview: "অৱলোকন", states: "ৰাজ্যসমূহ", risk: "বিপদ আৰ্হি", instruments: "সঁজুলি", simulator: "যদি-হয়", myRegion: "মোৰ অঞ্চল", locateMe: "মোক বিচাৰক", signIn: "ছাইন ইন", profile: "প্ৰফাইল", logOut: "লগ আউট", comingSoon: "অহাৰ পথত", humidity: "আৰ্দ্ৰতা", wind: "বতাহ", rain: "বৰষুণ", cloud: "মেঘ", pressure: "চাপ", heatIdx: "তাপ সূচক", welcomeBack: "পুনৰ স্বাগতম,", zoneSynced: "আপোনাৰ নিৰীক্ষণ অঞ্চল ছিংক হৈছে।", savedRegions: "ৰক্ষিত অঞ্চল", alertSubs: "সতৰ্কবাণী চাবস্ক্ৰিপচন", systemStatus: "ছিষ্টেম স্থিতি", selectState: "ৰাজ্য বাছনি কৰক", insightHeading: "অন্তৰ্দৃষ্টি", howCalculated: "এইটো কেনেকৈ গণনা কৰা হয়?", dashTitle: "ব্যোমভিজন · অৱলোকন", instrumentsTitle: "সঁজুলি", simTitle: "যদি-হয় ছিমুলেটৰ", historyMatch: "ইতিহাস মিল", tagline: "ভাৰতৰ জীৱন্ত জলবায়ু ডিজিটেল যমজ।", product: "পণ্য", dataSources: "ডেটা উৎস", sync: "ছিংক", lastSync: "শেষ ছিংক", disclaimer: "ISRO হেকাথন 2026 প্ৰটোটাইপ।", poweredBy: "Lovable Cloud" };
const pa: Dict = { overview: "ਸੰਖੇਪ", states: "ਰਾਜ", risk: "ਜੋਖਮ ਮਾਡਲ", instruments: "ਯੰਤਰ", simulator: "ਜੇ-ਤਾਂ", myRegion: "ਮੇਰਾ ਖੇਤਰ", locateMe: "ਮੈਨੂੰ ਲੱਭੋ", signIn: "ਸਾਈਨ ਇਨ", profile: "ਪ੍ਰੋਫਾਈਲ", logOut: "ਲੌਗ ਆਊਟ", comingSoon: "ਜਲਦੀ ਆ ਰਿਹਾ", humidity: "ਨਮੀ", wind: "ਹਵਾ", rain: "ਮੀਂਹ", cloud: "ਬੱਦਲ", pressure: "ਦਬਾਅ", heatIdx: "ਗਰਮੀ ਸੂਚਕ", welcomeBack: "ਮੁੜ ਸਵਾਗਤ,", zoneSynced: "ਤੁਹਾਡਾ ਨਿਗਰਾਨੀ ਜ਼ੋਨ ਸਿੰਕ ਹੈ।", savedRegions: "ਸੰਭਾਲੇ ਖੇਤਰ", alertSubs: "ਅਲਰਟ ਸਬਸਕ੍ਰਿਪਸ਼ਨ", systemStatus: "ਸਿਸਟਮ ਸਥਿਤੀ", selectState: "ਰਾਜ ਚੁਣੋ", insightHeading: "ਅੰਤਰਦ੍ਰਿਸ਼ਟੀ", howCalculated: "ਇਹ ਕਿਵੇਂ ਗਿਣਿਆ ਜਾਂਦਾ ਹੈ?", dashTitle: "ਵਯੋਮਵਿਜ਼ਨ · ਸੰਖੇਪ", instrumentsTitle: "ਯੰਤਰ", simTitle: "ਜੇ-ਤਾਂ ਸਿਮੂਲੇਟਰ", historyMatch: "ਇਤਿਹਾਸ ਮੇਲ", tagline: "ਭਾਰਤ ਦਾ ਲਾਈਵ ਜਲਵਾਯੂ ਡਿਜੀਟਲ ਜੁੜਵਾਂ।", product: "ਉਤਪਾਦ", dataSources: "ਡਾਟਾ ਸਰੋਤ", sync: "ਸਿੰਕ", lastSync: "ਆਖਰੀ ਸਿੰਕ", disclaimer: "ISRO ਹੈਕਾਥਨ 2026 ਪ੍ਰੋਟੋਟਾਈਪ।", poweredBy: "Lovable Cloud" };

const D: Record<string, Dict> = { en, hi, ta, kn, te, ml, mr, gu, or, bn, as, pa };

type Ctx = { lang: string; setLang: (c: string) => void; t: (k: string, vars?: Record<string, string | number>) => string };
const I18nCtx = createContext<Ctx>({ lang: "en", setLang: () => {}, t: (k) => k });

function interp(s: string, vars?: Record<string, string | number>) {
  if (!vars) return s;
  return s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? String(vars[k]) : `{${k}}`));
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState("en");
  useEffect(() => {
    try {
      const stored = localStorage.getItem("lang");
      if (stored && D[stored]) setLangState(stored);
    } catch {}
  }, []);
  const setLang = (c: string) => {
    setLangState(c);
    try { localStorage.setItem("lang", c); } catch {}
  };
  const t = (k: string, vars?: Record<string, string | number>) => {
    const raw = D[lang]?.[k] ?? D.en[k] ?? k;
    return interp(raw, vars);
  };
  return <I18nCtx.Provider value={{ lang, setLang, t }}>{children}</I18nCtx.Provider>;
}

export const useI18n = () => useContext(I18nCtx);
