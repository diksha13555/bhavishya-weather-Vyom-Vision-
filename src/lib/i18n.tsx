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
const D: Record<string, Dict> = {
  en: {
    overview: "Overview", states: "States", risk: "Risk model",
    instruments: "Instruments", simulator: "What-If", myRegion: "My Region", locateMe: "Locate Me",
    signIn: "Sign in", profile: "Profile", logOut: "Log out", comingSoon: "Coming Soon",
    tagline: "Live climate digital twin of India — built on open satellite and ground data.",
    product: "Product", dataSources: "Data Sources", sync: "Sync",
    lastSync: "Last data sync", disclaimer: "Prototype built for ISRO Hackathon 2026 — data for demonstration purposes only.",
    poweredBy: "Powered by Lovable Cloud", selectState: "Select State",
    riskTitle: "Risk Model", insightHeading: "Insight",
    howCalculated: "How is this calculated?",
    methodology: "Each ring is computed from normalised live indicators (temperature, precipitation, humidity, AQI) blended with state-level historical baselines from IMD and ISRO Bhuvan. Higher arcs reflect greater modelled exposure for the past 24 hours.",
  },
  hi: {
    overview: "अवलोकन", states: "राज्य", risk: "जोखिम मॉडल",
    instruments: "उपकरण", simulator: "क्या-अगर", myRegion: "मेरा क्षेत्र", locateMe: "मुझे ढूंढें",
    signIn: "साइन इन", profile: "प्रोफ़ाइल", logOut: "लॉग आउट", comingSoon: "जल्द आ रहा है",
    tagline: "भारत का सजीव जलवायु डिजिटल जुड़वाँ — खुले उपग्रह डेटा पर निर्मित।",
    product: "उत्पाद", dataSources: "डेटा स्रोत", sync: "सिंक",
    lastSync: "अंतिम डेटा सिंक", disclaimer: "इसरो हैकाथॉन 2026 के लिए प्रोटोटाइप — केवल प्रदर्शन हेतु।",
    poweredBy: "लवेबल क्लाउड द्वारा संचालित", selectState: "राज्य चुनें",
    riskTitle: "जोखिम मॉडल", insightHeading: "अंतर्दृष्टि",
    howCalculated: "इसकी गणना कैसे होती है?",
    methodology: "प्रत्येक रिंग सजीव संकेतकों (तापमान, वर्षा, आर्द्रता, AQI) से गणना की जाती है, जो IMD और इसरो भुवन के ऐतिहासिक आधार के साथ मिश्रित है। बड़े आर्क पिछले 24 घंटों में अधिक जोखिम दिखाते हैं।",
  },
  ta: { overview: "மேலோட்டம்", states: "மாநிலங்கள்", risk: "ஆபத்து மாதிரி", instruments: "கருவிகள்", simulator: "என்ன-என்றால்", myRegion: "என் பகுதி", locateMe: "என்னை கண்டறி", signIn: "உள்நுழை", profile: "சுயவிவரம்", logOut: "வெளியேறு", comingSoon: "விரைவில்", tagline: "இந்தியாவின் நேரடி காலநிலை டிஜிட்டல் இரட்டையர்.", product: "தயாரிப்பு", dataSources: "தரவு ஆதாரங்கள்", sync: "ஒத்திசை", lastSync: "கடைசி ஒத்திசை", disclaimer: "இஸ்ரோ ஹேக்கத்தான் 2026 முன்மாதிரி.", poweredBy: "Lovable Cloud மூலம்", selectState: "மாநிலத்தைத் தேர்வு செய்க", riskTitle: "ஆபத்து மாதிரி", insightHeading: "நுண்ணறிவு", howCalculated: "இது எப்படி கணக்கிடப்படுகிறது?", methodology: "ஒவ்வொரு வளையமும் நேரடி குறிகாட்டிகளிலிருந்து கணக்கிடப்படுகிறது." },
  kn: { overview: "ಸಮಗ್ರ ನೋಟ", states: "ರಾಜ್ಯಗಳು", risk: "ಅಪಾಯ ಮಾದರಿ", instruments: "ಉಪಕರಣಗಳು", simulator: "ಏನಾದರೆ", myRegion: "ನನ್ನ ಪ್ರದೇಶ", locateMe: "ನನ್ನನ್ನು ಪತ್ತೆಮಾಡಿ", signIn: "ಸೈನ್ ಇನ್", profile: "ಪ್ರೊಫೈಲ್", logOut: "ಲಾಗ್ ಔಟ್", comingSoon: "ಶೀಘ್ರದಲ್ಲಿ", tagline: "ಭಾರತದ ನೇರ ಹವಾಮಾನ ಡಿಜಿಟಲ್ ಅವಳಿ.", product: "ಉತ್ಪನ್ನ", dataSources: "ಡೇಟಾ ಮೂಲಗಳು", sync: "ಸಿಂಕ್", lastSync: "ಕೊನೆಯ ಸಿಂಕ್", disclaimer: "ಇಸ್ರೋ ಹ್ಯಾಕಥಾನ್ 2026 ಮಾದರಿ.", poweredBy: "Lovable Cloud", selectState: "ರಾಜ್ಯ ಆಯ್ಕೆಮಾಡಿ", riskTitle: "ಅಪಾಯ ಮಾದರಿ", insightHeading: "ಒಳನೋಟ", howCalculated: "ಇದನ್ನು ಹೇಗೆ ಲೆಕ್ಕ ಹಾಕಲಾಗಿದೆ?", methodology: "ಪ್ರತಿ ಉಂಗುರವು ನೇರ ಸೂಚಕಗಳಿಂದ ಲೆಕ್ಕ ಹಾಕಲಾಗುತ್ತದೆ." },
  te: { overview: "అవలోకనం", states: "రాష్ట్రాలు", risk: "ప్రమాద నమూనా", instruments: "పరికరాలు", simulator: "ఏమైతే", myRegion: "నా ప్రాంతం", locateMe: "నన్ను గుర్తించు", signIn: "సైన్ ఇన్", profile: "ప్రొఫైల్", logOut: "లాగ్ అవుట్", comingSoon: "త్వరలో", tagline: "భారతదేశం యొక్క సజీవ వాతావరణ డిజిటల్ జంట.", product: "ఉత్పత్తి", dataSources: "డేటా మూలాలు", sync: "సింక్", lastSync: "చివరి సింక్", disclaimer: "ఇస్రో హ్యాకథాన్ 2026 నమూనా.", poweredBy: "Lovable Cloud", selectState: "రాష్ట్రాన్ని ఎంచుకోండి", riskTitle: "ప్రమాద నమూనా", insightHeading: "అంతర్దృష్టి", howCalculated: "ఇది ఎలా లెక్కించబడుతుంది?", methodology: "ప్రతి రింగ్ సజీవ సూచికల నుండి లెక్కించబడుతుంది." },
  ml: { overview: "അവലോകനം", states: "സംസ്ഥാനങ്ങൾ", risk: "റിസ്ക് മോഡൽ", instruments: "ഉപകരണങ്ങൾ", simulator: "എങ്കിൽ-എന്ത്", myRegion: "എന്റെ പ്രദേശം", locateMe: "എന്നെ കണ്ടെത്തുക", signIn: "സൈൻ ഇൻ", profile: "പ്രൊഫൈൽ", logOut: "ലോഗ് ഔട്ട്", comingSoon: "ഉടൻ വരുന്നു", tagline: "ഇന്ത്യയുടെ തത്സമയ കാലാവസ്ഥാ ഡിജിറ്റൽ ഇരട്ട.", product: "ഉൽപ്പന്നം", dataSources: "ഡാറ്റ ഉറവിടങ്ങൾ", sync: "സിങ്ക്", lastSync: "അവസാന സിങ്ക്", disclaimer: "ISRO ഹാക്കത്തോൺ 2026 പ്രോട്ടോടൈപ്പ്.", poweredBy: "Lovable Cloud", selectState: "സംസ്ഥാനം തിരഞ്ഞെടുക്കുക", riskTitle: "റിസ്ക് മോഡൽ", insightHeading: "ഉൾക്കാഴ്ച", howCalculated: "ഇത് എങ്ങനെ കണക്കാക്കുന്നു?", methodology: "ഓരോ വളയവും തത്സമയ സൂചകങ്ങളിൽ നിന്ന് കണക്കാക്കുന്നു." },
  mr: { overview: "विहंगावलोकन", states: "राज्ये", risk: "धोका मॉडेल", instruments: "उपकरणे", simulator: "जर-तर", myRegion: "माझा प्रदेश", locateMe: "मला शोधा", signIn: "साइन इन", profile: "प्रोफाइल", logOut: "लॉग आउट", comingSoon: "लवकरच", tagline: "भारताचा थेट हवामान डिजिटल जुळा.", product: "उत्पादन", dataSources: "डेटा स्रोत", sync: "सिंक", lastSync: "शेवटचा सिंक", disclaimer: "इस्रो हॅकेथॉन 2026 प्रोटोटाइप.", poweredBy: "Lovable Cloud", selectState: "राज्य निवडा", riskTitle: "धोका मॉडेल", insightHeading: "अंतर्दृष्टी", howCalculated: "हे कसे मोजले जाते?", methodology: "प्रत्येक रिंग थेट निर्देशकांवरून मोजली जाते." },
  gu: { overview: "વિહંગાવલોકન", states: "રાજ્યો", risk: "જોખમ મોડેલ", instruments: "ઉપકરણો", simulator: "જો-તો", myRegion: "મારો પ્રદેશ", locateMe: "મને શોધો", signIn: "સાઇન ઇન", profile: "પ્રોફાઇલ", logOut: "લોગ આઉટ", comingSoon: "જલ્દી આવી રહ્યું છે", tagline: "ભારતનું જીવંત આબોહવા ડિજિટલ જોડિયું.", product: "ઉત્પાદન", dataSources: "ડેટા સ્ત્રોત", sync: "સિંક", lastSync: "છેલ્લો સિંક", disclaimer: "ISRO હેકાથોન 2026 પ્રોટોટાઇપ.", poweredBy: "Lovable Cloud", selectState: "રાજ્ય પસંદ કરો", riskTitle: "જોખમ મોડેલ", insightHeading: "આંતરદૃષ્ટિ", howCalculated: "આની ગણતરી કેવી રીતે થાય છે?", methodology: "દરેક રિંગ જીવંત સૂચકાંકોમાંથી ગણવામાં આવે છે." },
  or: { overview: "ସମୀକ୍ଷା", states: "ରାଜ୍ୟ", risk: "ବିପଦ ମଡେଲ", instruments: "ଉପକରଣ", simulator: "ଯଦି-ତେବେ", myRegion: "ମୋ ଅଞ୍ଚଳ", locateMe: "ମୋତେ ଖୋଜ", signIn: "ସାଇନ୍ ଇନ୍", profile: "ପ୍ରୋଫାଇଲ୍", logOut: "ଲଗ୍ ଆଉଟ୍", comingSoon: "ଶୀଘ୍ର ଆସୁଛି", tagline: "ଭାରତର ଲାଇଭ୍ ଜଳବାୟୁ ଡିଜିଟାଲ୍ ଯମଜ।", product: "ଉତ୍ପାଦ", dataSources: "ତଥ୍ୟ ଉତ୍ସ", sync: "ସିଙ୍କ୍", lastSync: "ଶେଷ ସିଙ୍କ୍", disclaimer: "ISRO ହ୍ୟାକାଥନ୍ 2026 ପ୍ରୋଟୋଟାଇପ୍।", poweredBy: "Lovable Cloud", selectState: "ରାଜ୍ୟ ବାଛ", riskTitle: "ବିପଦ ମଡେଲ", insightHeading: "ଅନ୍ତର୍ଦୃଷ୍ଟି", howCalculated: "ଏହା କିପରି ଗଣନା ହୁଏ?", methodology: "ପ୍ରତ୍ୟେକ ରିଙ୍ଗ୍ ଲାଇଭ୍ ସୂଚକରୁ ଗଣନା ହୁଏ।" },
  bn: { overview: "ওভারভিউ", states: "রাজ্যসমূহ", risk: "ঝুঁকি মডেল", instruments: "যন্ত্র", simulator: "যদি-হয়", myRegion: "আমার অঞ্চল", locateMe: "আমাকে খুঁজুন", signIn: "সাইন ইন", profile: "প্রোফাইল", logOut: "লগ আউট", comingSoon: "শীঘ্রই আসছে", tagline: "ভারতের লাইভ জলবায়ু ডিজিটাল যমজ।", product: "পণ্য", dataSources: "ডেটা উৎস", sync: "সিঙ্ক", lastSync: "শেষ সিঙ্ক", disclaimer: "ISRO হ্যাকাথন 2026 প্রোটোটাইপ।", poweredBy: "Lovable Cloud", selectState: "রাজ্য নির্বাচন করুন", riskTitle: "ঝুঁকি মডেল", insightHeading: "অন্তর্দৃষ্টি", howCalculated: "এটি কীভাবে গণনা করা হয়?", methodology: "প্রতিটি রিং লাইভ সূচক থেকে গণনা করা হয়।" },
  as: { overview: "অৱলোকন", states: "ৰাজ্যসমূহ", risk: "বিপদ আৰ্হি", instruments: "সঁজুলি", simulator: "যদি-হয়", myRegion: "মোৰ অঞ্চল", locateMe: "মোক বিচাৰক", signIn: "ছাইন ইন", profile: "প্ৰফাইল", logOut: "লগ আউট", comingSoon: "অহাৰ পথত", tagline: "ভাৰতৰ জীৱন্ত জলবায়ু ডিজিটেল যমজ।", product: "পণ্য", dataSources: "ডেটা উৎস", sync: "ছিংক", lastSync: "শেষ ছিংক", disclaimer: "ISRO হেকাথন 2026 প্ৰটোটাইপ।", poweredBy: "Lovable Cloud", selectState: "ৰাজ্য বাছনি কৰক", riskTitle: "বিপদ আৰ্হি", insightHeading: "অন্তৰ্দৃষ্টি", howCalculated: "এইটো কেনেকৈ গণনা কৰা হয়?", methodology: "প্ৰতিটো ৰিং জীৱন্ত সূচকৰ পৰা গণনা কৰা হয়।" },
  pa: { overview: "ਸੰਖੇਪ", states: "ਰਾਜ", risk: "ਜੋਖਮ ਮਾਡਲ", instruments: "ਯੰਤਰ", simulator: "ਜੇ-ਤਾਂ", myRegion: "ਮੇਰਾ ਖੇਤਰ", locateMe: "ਮੈਨੂੰ ਲੱਭੋ", signIn: "ਸਾਈਨ ਇਨ", profile: "ਪ੍ਰੋਫਾਈਲ", logOut: "ਲੌਗ ਆਊਟ", comingSoon: "ਜਲਦੀ ਆ ਰਿਹਾ", tagline: "ਭਾਰਤ ਦਾ ਲਾਈਵ ਜਲਵਾਯੂ ਡਿਜੀਟਲ ਜੁੜਵਾਂ।", product: "ਉਤਪਾਦ", dataSources: "ਡਾਟਾ ਸਰੋਤ", sync: "ਸਿੰਕ", lastSync: "ਆਖਰੀ ਸਿੰਕ", disclaimer: "ISRO ਹੈਕਾਥਨ 2026 ਪ੍ਰੋਟੋਟਾਈਪ।", poweredBy: "Lovable Cloud", selectState: "ਰਾਜ ਚੁਣੋ", riskTitle: "ਜੋਖਮ ਮਾਡਲ", insightHeading: "ਅੰਤਰਦ੍ਰਿਸ਼ਟੀ", howCalculated: "ਇਹ ਕਿਵੇਂ ਗਿਣਿਆ ਜਾਂਦਾ ਹੈ?", methodology: "ਹਰ ਰਿੰਗ ਲਾਈਵ ਸੂਚਕਾਂ ਤੋਂ ਗਿਣੀ ਜਾਂਦੀ ਹੈ।" },
};

type Ctx = { lang: string; setLang: (c: string) => void; t: (k: string) => string };
const I18nCtx = createContext<Ctx>({ lang: "en", setLang: () => {}, t: (k) => k });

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
  const t = (k: string) => D[lang]?.[k] ?? D.en[k] ?? k;
  return <I18nCtx.Provider value={{ lang, setLang, t }}>{children}</I18nCtx.Provider>;
}

export const useI18n = () => useContext(I18nCtx);
