"use client";

import { useEffect, useMemo, useState } from "react";
import { LANGS as EXTERNAL_LANGS, QUOTE_3WORDS, T as EXTERNAL_T } from "./i18n";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export const INDIA_STATES_UTS = [
  { name: "Andhra Pradesh", discom: "APEPDCL / APSPDCL", rate: 6.2, fixed: 75, portal: "https://apeeasternpower.com", verified: false, freeUnits: 200 },
  { name: "Arunachal Pradesh", discom: "Dept. of Power AR", rate: 4.8, fixed: 50, portal: "https://arpower.nic.in", verified: false, freeUnits: 0 },
  { name: "Assam", discom: "APDCL", rate: 6.5, fixed: 70, portal: "https://apdcl.org", verified: false, freeUnits: 0 },
  { name: "Bihar", discom: "NBPDCL / SBPDCL", rate: 6.6, fixed: 60, portal: "https://nbpdcl.co.in", verified: false, freeUnits: 125 },
  { name: "Chhattisgarh", discom: "CSPDCL", rate: 5.4, fixed: 65, portal: "https://cspdcl.co.in", verified: false, freeUnits: 0 },
  { name: "Goa", discom: "Goa Electricity Dept.", rate: 4.5, fixed: 55, portal: "https://goaelectricity.gov.in", verified: false, freeUnits: 0 },
  { name: "Gujarat", discom: "MGVCL / DGVCL / PGVCL / UGVCL", rate: 5.8, fixed: 75, portal: "https://ugvcl.com", verified: false, freeUnits: 0 },
  { name: "Haryana", discom: "UHBVN / DHBVN", rate: 6.4, fixed: 75, portal: "https://uhbvn.org.in", verified: false, freeUnits: 0 },
  { name: "Himachal Pradesh", discom: "HPSEBL", rate: 5.1, fixed: 60, portal: "https://hpseb.in", verified: false, freeUnits: 125 },
  { name: "Jharkhand", discom: "JBVNL", rate: 6.3, fixed: 70, portal: "https://jbvnl.co.in", verified: false, freeUnits: 200 },
  { name: "Karnataka", discom: "BESCOM / MESCOM / HESCOM / GESCOM", rate: 5.8, fixed: 150, portal: "https://bescom.karnataka.gov.in", verified: true, freeUnits: 200 },
  { name: "Kerala", discom: "KSEB", rate: 6.1, fixed: 80, portal: "https://kseb.in", verified: false, freeUnits: 40 },
  { name: "Madhya Pradesh", discom: "MPMKVVCL / MPPKVVCL / MPPoKVVCL", rate: 6.4, fixed: 85, portal: "https://mpcz.in", verified: false, freeUnits: 0 },
  { name: "Maharashtra", discom: "MSEDCL / Tata / Adani / BEST", rate: 7.4, fixed: 110, portal: "https://mahadiscom.in", verified: false, freeUnits: 0 },
  { name: "Manipur", discom: "MSPDCL", rate: 5.2, fixed: 50, portal: "https://mspdcl.com", verified: false, freeUnits: 0 },
  { name: "Meghalaya", discom: "MePDCL", rate: 5.5, fixed: 60, portal: "https://mepdcl.nic.in", verified: false, freeUnits: 0 },
  { name: "Mizoram", discom: "P&E Dept. Mizoram", rate: 5.0, fixed: 50, portal: "https://power.mizoram.gov.in", verified: false, freeUnits: 0 },
  { name: "Nagaland", discom: "Dept. of Power Nagaland", rate: 5.3, fixed: 50, portal: "https://dopnagaland.com", verified: false, freeUnits: 0 },
  { name: "Odisha", discom: "TPCODL / TPNODL / TPSODL / TPWODL", rate: 5.7, fixed: 65, portal: "https://tpcentralodisha.com", verified: false, freeUnits: 0 },
  { name: "Punjab", discom: "PSPCL", rate: 6.3, fixed: 75, portal: "https://pspcl.in", verified: false, freeUnits: 300 },
  { name: "Rajasthan", discom: "JVVNL / AVVNL / JdVVNL", rate: 6.8, fixed: 90, portal: "https://energy.rajasthan.gov.in", verified: false, freeUnits: 100 },
  { name: "Sikkim", discom: "Energy & Power Dept. Sikkim", rate: 4.4, fixed: 45, portal: "https://sikkimpower.in", verified: false, freeUnits: 0 },
  { name: "Tamil Nadu", discom: "TANGEDCO / TNPOCL", rate: 6.0, fixed: 70, portal: "https://tangedco.gov.in", verified: false, freeUnits: 100 },
  { name: "Telangana", discom: "TGSPDCL / TGNPDCL", rate: 6.2, fixed: 75, portal: "https://tgsouthernpower.com", verified: false, freeUnits: 200 },
  { name: "Tripura", discom: "TSECL", rate: 5.4, fixed: 55, portal: "https://tsecl.in", verified: false, freeUnits: 0 },
  { name: "Uttar Pradesh", discom: "UPPCL (MVVNL / PVVNL / DVVNL / KESCO)", rate: 6.5, fixed: 100, portal: "https://uppcl.org", verified: false, freeUnits: 0 },
  { name: "Uttarakhand", discom: "UPCL", rate: 5.6, fixed: 65, portal: "https://upcl.org", verified: false, freeUnits: 0 },
  { name: "West Bengal", discom: "WBSEDCL / CESC", rate: 7.1, fixed: 95, portal: "https://wbsedcl.in", verified: false, freeUnits: 0 },
  { name: "Andaman & Nicobar Islands", discom: "Electricity Dept. A&N", rate: 4.5, fixed: 50, portal: "https://andaman.gov.in", verified: false, freeUnits: 0 },
  { name: "Chandigarh", discom: "Electricity Wing Chandigarh", rate: 5.2, fixed: 60, portal: "https://chdengineering.gov.in", verified: false, freeUnits: 0 },
  { name: "Dadra & Nagar Haveli and Daman & Diu", discom: "DNHDDPDCL", rate: 4.6, fixed: 50, portal: "https://dnhddpdcl.in", verified: false, freeUnits: 0 },
  { name: "Delhi", discom: "BSES Rajdhani / BSES Yamuna / Tata Power DDL", rate: 6.2, fixed: 90, portal: "https://bsesdelhi.com", verified: false, freeUnits: 200 },
  { name: "Jammu & Kashmir", discom: "JPDCL / KPDCL", rate: 5.0, fixed: 60, portal: "https://jpdcl.co.in", verified: false, freeUnits: 0 },
  { name: "Ladakh", discom: "Power Dev. Dept. Ladakh", rate: 4.5, fixed: 45, portal: "https://ladakh.gov.in", verified: false, freeUnits: 0 },
  { name: "Lakshadweep", discom: "Lakshadweep Electricity Dept.", rate: 4.7, fixed: 45, portal: "https://lakshadweep.gov.in", verified: false, freeUnits: 0 },
  { name: "Puducherry", discom: "Electricity Dept. Puducherry", rate: 5.3, fixed: 60, portal: "https://ped.py.gov.in", verified: false, freeUnits: 0 }
];

export const INITIAL_APPLIANCES = [];

// English + All 22 Scheduled Indian Languages (One-word English label before each language)
export const INDIAN_LANGUAGES = [
  { code: "en", label: "English — English" },
  { code: "hi", label: "Hindi — हिंदी" },
  { code: "bn", label: "Bengali — বাংলা" },
  { code: "ta", label: "Tamil — தமிழ்" },
  { code: "te", label: "Telugu — తెలుగు" },
  { code: "mr", label: "Marathi — मराठी" },
  { code: "gu", label: "Gujarati — ગુજરાતી" },
  { code: "kn", label: "Kannada — ಕನ್ನಡ" },
  { code: "ml", label: "Malayalam — മലയാളം" },
  { code: "pa", label: "Punjabi — ਪੰਜਾਬੀ" },
  { code: "or", label: "Odia — ଓଡ଼ିଆ" },
  { code: "as", label: "Assamese — অসমীয়া" },
  { code: "ur", label: "Urdu — اردو" },
  { code: "mai", label: "Maithili — मैथिली" },
  { code: "sat", label: "Santali — ᱥᱟᱱᱛᱟᱲᱤ" },
  { code: "ks", label: "Kashmiri — کٲشُر" },
  { code: "ne", label: "Nepali — नेपाली" },
  { code: "kok", label: "Konkani — कोंकणी" },
  { code: "sd", label: "Sindhi — سنڌي" },
  { code: "doi", label: "Dogri — डोगरी" },
  { code: "mni", label: "Manipuri — মৈতৈলোন্" },
  { code: "brx", label: "Bodo — बड़ो" },
  { code: "sa", label: "Sanskrit — संस्कृतम्" }
];

const PHRASE_DICT = {
  "YOUR HOME IS ALREADY TALKING. START LISTENING.": {
    hi: "आपका घर पहले से बोल रहा है। सुनना शुरू करें।",
    bn: "আপনার বাড়ি ইতিমধ্যেই কথা বলছে। শুনতে শুরু করুন।",
    ta: "உங்கள் வீடு ஏற்கனவே பேசுகிறது. கேட்கத் தொடங்குங்கள்.",
    te: "మీ ఇల్లు ఇప్పటికే మాట్లాడుతోంది. వినడం ప్రారంభించండి.",
    mr: "तुमचे घर आधीच बोलत आहे. ऐकायला सुरुवात करा.",
    gu: "તમારું ઘર પહેલેથી જ બોલી રહ્યું છે. સાંભળવાનું શરૂ કરો.",
    kn: "ನಿಮ್ಮ ಮನೆ ಈಗಾಗಲೇ ಮಾತನಾಡುತ್ತಿದೆ. ಕೇಳಲು ಪ್ರಾರಂಭಿಸಿ.",
    ml: "നിങ്ങളുടെ വീട് ഇതിനകം സംസാരിക്കുന്നുണ്ട്. കേൾക്കാൻ തുടങ്ങുക.",
    pa: "ਤੁਹਾਡਾ ਘਰ ਪਹਿਲਾਂ ਹੀ ਬੋਲ ਰਿਹਾ ਹੈ। ਸੁਣਨਾ ਸ਼ੁਰੂ ਕਰੋ।"
  },
  "Plug in. Tune in. Take control. Your home’s energy, decoded in real time.": {
    hi: "प्लग इन करें। ट्यून इन करें। नियंत्रण लें। आपके घर की ऊर्जा, रियल टाइम में डिकोड।",
    bn: "প্লাগ ইন করুন। টিউন ইন করুন। নিয়ন্ত্রণ নিন। আপনার বাড়ির শক্তি, রিয়েল টাইমে ডিকোড।",
    ta: "பிளக் இன் செய்யவும். டியூன் இன் செய்யவும். கட்டுப்பாட்டை எடுக்கவும். உங்கள் வீட்டின் ஆற்றல், நேரலையில்.",
    te: "ప్లగ్ ఇన్ చేయండి. ట్యూన్ ఇన్ చేయండి. నియంత్రణ తీసుకోండి. మీ ఇంటి శక్తి, రియల్ టైమ్‌లో.",
    mr: "प्लग इन करा. ट्यून इन करा. नियंत्रण घ्या. तुमच्या घराची ऊर्जा, रिअल टाइममध्ये.",
    gu: "પ્લગ ઇન કરો. ટ્યુન ઇન કરો. નિયંત્રણ લો. તમારા ઘરની ઊર્જા, રિયલ ટાઇમમાં.",
    kn: "ಪ್ಲಗ್ ಇನ್ ಮಾಡಿ. ಟ್ಯೂನ್ ಇನ್ ಮಾಡಿ. ನಿಯಂತ್ರಣ ತೆಗೆದುಕೊಳ್ಳಿ. ನಿಮ್ಮ ಮನೆಯ ಶಕ್ತಿ, ರಿಯಲ್ ಟೈಮ್‌ನಲ್ಲಿ.",
    ml: "പ്ലഗ് ഇൻ ചെയ്യുക. ട്യൂൺ ഇൻ ചെയ്യുക. നിയന്ത്രണം എടുക്കുക. നിങ്ങളുടെ വീടിന്റെ ഊർജ്ജം, തത്സമയം.",
    pa: "ਪਲੱਗ ਇਨ ਕਰੋ। ਟਿਊਨ ਇਨ ਕਰੋ। ਕੰਟਰੋਲ ਲਵੋ। ਤੁਹਾਡੇ ਘਰ ਦੀ ਊਰਜਾ, ਰੀਅਲ ਟਾਈਮ ਵਿੱਚ।"
  },
  "Connect your meter →": {
    hi: "अपना मीटर कनेक्ट करें →",
    bn: "আপনার মিটার কানেক্ট করুন →",
    ta: "உங்கள் மீட்டரை இணைக்கவும் →",
    te: "మీ మీటర్‌ను కనెక్ట్ చేయండి →",
    mr: "तुमचा मीटर कनेक्ट करा →",
    gu: "તમારું મીટર કનેક્ટ કરો →",
    kn: "ನಿಮ್ಮ ಮೀಟರ್ ಸಂಪರ್ಕಿಸಿ →",
    ml: "നിങ്ങളുടെ മീറ്റർ ബന്ധിപ്പിക്കുക →",
    pa: "ਆਪਣਾ ਮੀਟਰ ਕਨੈਕਟ ਕਰੋ →"
  },
  "Language": {
    hi: "भाषा",
    bn: "ভাষা",
    ta: "மொழி",
    te: "భాష",
    mr: "भाषा",
    gu: "ભાષા",
    kn: "ಭಾಷೆ",
    ml: "ഭാഷ",
    pa: "ਭਾਸ਼ਾ"
  },
  "Dark": { hi: "डार्क", bn: "ডার্ক", ta: "டார்க்", te: "డార్క్", mr: "डार्क", gu: "ડાર્ક", kn: "ಡಾರ್ಕ್", ml: "ഡാർക്ക്", pa: "ਡਾਰਕ" },
  "Light": { hi: "लाइट", bn: "লাইট", ta: "லைட்", te: "లైట్", mr: "लाइट", gu: "લાઇટ", kn: "ಲೈಟ್", ml: "ലൈറ്റ്", pa: "ਲਾਈਟ" },
  "Logout": { hi: "लॉगआउट", bn: "লগআউট", ta: "வெளியேறு", te: "లాగ్అవుట్", mr: "लॉगआउट", gu: "લૉગઆઉટ", kn: "ಲಾಗ್ ಔಟ್", ml: "ലോഗ് ഔട്ട്", pa: "ਲੌਗ ਆਊਟ" },
  "Sign In": { hi: "लॉगिन करें", bn: "সাইন ইন", ta: "உள்நுழைக", te: "సైన్ ఇన్", mr: "साइन इन", gu: "સાઇન ઇન", kn: "ಸೈನ್ ಇನ್", ml: "സൈൻ ഇൻ", pa: "ਸਾਈਨ ਇਨ" },
  "Mobile Number": { hi: "मोबाइल नंबर", bn: "মোবাইল নম্বর", ta: "கைபேசி எண்", te: "మొబైల్ నంబర్", mr: "मोबाईल नंबर", gu: "મોબાઇલ નંબર", kn: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ", ml: "മൊബൈൽ നമ്പർ", pa: "ਮੋਬਾਈਲ ਨੰਬਰ" },
  "Send OTP": { hi: "OTP भेजें", bn: "OTP পাঠান", ta: "OTP அனுப்பவும்", te: "OTP పంపండి", mr: "OTP पाठवा", gu: "OTP મોકલો", kn: "OTP ಕಳುಹಿಸಿ", ml: "OTP അയക്കുക", pa: "OTP ਭੇਜੋ" },
  "Resend New OTP": { hi: "नया OTP भेजें", bn: "নতুন OTP পাঠান", ta: "புதிய OTP அனுப்பவும்", te: "కొత్త OTP పంపండి", mr: "नवीन OTP पाठवा", gu: "નવો OTP મોકલો", kn: "ಹೊಸ OTP ಕಳುಹಿಸಿ", ml: "പുതിയ OTP അയക്കുക", pa: "ਨਵਾਂ OTP ਭੇਜੋ" },
  "Change Number": { hi: "नंबर बदलें", bn: "নম্বর পরিবর্তন করুন", ta: "எண்ணை மாற்றவும்", te: "నంబర్ మార్చండి", mr: "नंबर बदला", gu: "નંબર બદલો", kn: "ಸಂಖ್ಯೆ ಬದಲಾಯಿಸಿ", ml: "നമ്പർ മാറ്റുക", pa: "ਨੰਬਰ ਬਦਲੋ" },
  "Connect Smart Meter": { hi: "स्मार्ट मीटर कनेक्ट करें", bn: "স্মার্ট মিটার কানেক্ট করুন", ta: "ஸ்மார்ட் மீட்டரை இணைக்கவும்", te: "స్మార్ట్ మీటర్ కనెక్ట్ చేయండి", mr: "स्मार्ट मीटर कनेक्ट करा", gu: "સ્માર્ટ મીટર કનેક્ટ કરો", kn: "ಸ್ಮಾರ್ಟ್ ಮೀಟರ್ ಸಂಪರ್ಕಿಸಿ", ml: "സ്മാർട്ട് മീറ്റർ ബന്ധിപ്പിക്കുക", pa: "ਸਮਾਰਟ ਮੀਟਰ ਕਨੈਕਟ ਕਰੋ" },
  "Smart Meter IP Address": { hi: "स्मार्ट मीटर IP Address", bn: "স্মার্ট মিটার IP Address", ta: "ஸ்மார்ட் மீட்டர் IP Address", te: "స్మార్ట్ మీటర్ IP Address", mr: "स्मार्ट मीटर IP Address", gu: "સ્માર્ટ મીટર IP Address", kn: "ಸ್ಮಾರ್ಟ್ ಮೀಟರ್ IP Address", ml: "സ്മാർട്ട് മീറ്റർ IP Address", pa: "ਸਮਾਰਟ ਮੀਟਰ IP Address" },
  "Change Meter IP": { hi: "मीटर IP बदलें", bn: "মিটার IP পরিবর্তন করুন", ta: "மீட்டர் IP மாற்றவும்", te: "మీటర్ IP మార్చండి", mr: "मीटर IP बदला", gu: "મીટર IP બદલો", kn: "ಮೀಟರ್ IP ಬದಲಾಯಿಸಿ", ml: "മീറ്റർ IP മാറ്റുക", pa: "ਮੀਟਰ IP ਬਦਲੋ" },
  "Live GPS": { hi: "लाइव GPS", bn: "লাইভ GPS", ta: "நேரலை GPS", te: "లైవ్ GPS", mr: "लाइव्ह GPS", gu: "લાઇવ GPS", kn: "ಲೈವ್ GPS", ml: "ലൈവ് GPS", pa: "ਲਾਈਵ GPS" },
  "Live": { hi: "लाइव", bn: "লাইভ", ta: "நேரலை", te: "లైవ్", mr: "लाइव्ह", gu: "લાઇવ", kn: "ಲೈವ್", ml: "ലൈവ്", pa: "ਲਾਈਵ" },
  "Connected": { hi: "कनेक्टेड", bn: "সংযুক্ত", ta: "இணைக்கப்பட்டது", te: "కనెక్ట్ చేయబడింది", mr: "कनेक्टेड", gu: "કનેક્ટેડ", kn: "ಸಂಪರ್ಕಗೊಂಡಿದೆ", ml: "ബന്ധിപ്പിച്ചു", pa: "ਕਨੈਕਟ ਕੀਤਾ" },
  "State / UT": { hi: "राज्य / केंद्र शासित प्रदेश", bn: "রাজ্য / কেন্দ্রশাসিত অঞ্চল", ta: "மாநிலம் / யூனியன் பிரதேசம்", te: "రాష్ట్రం / కేంద్రపాలిత ప్రాంతం", mr: "राज्य / केंद्रशासित प्रदेश", gu: "રાજ્ય / કેન્દ્રશાસિત પ્રદેશ", kn: "ರಾಜ್ಯ / ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶ", ml: "സംസ്ഥാനം / കേന്ദ്രഭരണ പ്രദേശം", pa: "ਰਾਜ / ਕੇਂਦਰ ਸ਼ਾਸਿਤ ਪ੍ਰਦੇਸ਼" },
  "Accuracy": { hi: "सटीकता", bn: "নির্ভুলতা", ta: "துல்லியம்", te: "ఖచ్చితత్వం", mr: "अचूकता", gu: "ચોકસાઈ", kn: "ನಿಖರತೆ", ml: "കൃത്യത", pa: "ਸ਼ੁੱਧਤਾ" },
  "Updated": { hi: "अपडेटेड", bn: "আপডেট হয়েছে", ta: "புதுப்பிக்கப்பட்டது", te: "నవీకరించబడింది", mr: "अपडेट केले", gu: "અપડેટ થયું", kn: "ನವೀಕರಿಸಲಾಗಿದೆ", ml: "അപ്ഡേറ്റ് ചെയ്തു", pa: "ਅੱਪਡੇਟ ਕੀਤਾ" },
  "Prototype Reference Baseline": {
    hi: "प्रोटोटाइप संदर्भ बेसलाइन",
    bn: "প্রোটোটাইপ রেফারেন্স বেসলাইন",
    ta: "முன்மாதிரி குறிப்பு அடிப்படை",
    te: "ప్రోటోటైప్ రిఫరెన్స్ బేస్‌లైన్",
    mr: "प्रोटोटाइप संदर्भ बेसलाइन",
    gu: "પ્રોટોટાઇપ સંદર્ભ બેઝલાઇન",
    kn: "ಪ್ರೋಟೋಟೈಪ್ ಉಲ್ಲೇಖ ಬೇಸ್‌ಲೈನ್",
    ml: "പ്രോട്ടോടൈപ്പ് റഫറൻസ് ബേസ്‌ലൈൻ",
    pa: "ਪ੍ਰੋਟੋਟਾਈਪ ਰੈਫਰੈਂਸ ਬੇਸਲਾਈਨ"
  },
  "Simulated multi-slab reference estimate; verify on official portal.": {
    hi: "अनुमानित मल्टी-स्लैब संदर्भ गणना; आधिकारिक पोर्टल पर पुष्टि करें।",
    bn: "আনুমানিক মাল্টি-স্ল্যাব রেফারেন্স হিসাব; অফিসিয়াল পোর্টালে যাচাই করুন।",
    ta: "மதிப்பிடப்பட்ட பல-ஸ்லாப் குறிப்பு கணக்கீடு; அதிகாரப்பூர்வ தளத்தில் சரிபார்க்கவும்.",
    te: "అంచనా మల్టీ-స్లాబ్ రిఫరెన్స్ లెక్కింపు; అధికారిక పోర్టల్‌లో తనిఖీ చేయండి.",
    mr: "अंदाजे मल्टी-स्लॅब संदर्भ अंदाज; अधिकृत पोर्टलवर तपासा.",
    gu: "અંદાજિત મલ્ટી-સ્લેબ સંદર્ભ ગણતરી; સત્તાવાર પોર્ટલ પર ચકાસો.",
    kn: "ಅಂದಾಜು ಮಲ್ಟಿ-ಸ್ಲ್ಯಾಬ್ ಉಲ್ಲೇಖ ಲೆಕ್ಕಾಚಾರ; ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.",
    ml: "കണക്കാക്കിയ മൾട്ടി-സ്ലാബ് റഫറൻസ് എസ്റ്റിമേറ്റ്; ഔദ്യോഗിക പോർട്ടലിൽ പരിശോധിക്കുക.",
    pa: "ਅਨੁਮਾਨਿਤ ਮਲਟੀ-ਸਲੈਬ ਰੈਫਰੈਂਸ ਅਨੁਮਾਨ; ਅਧਿਕਾਰਤ ਪੋਰਟਲ 'ਤੇ ਜਾਂਚ ਕਰੋ।"
  },
  "Official Portal": { hi: "आधिकारिक पोर्टल", bn: "অফিসিয়াল পোর্টাল", ta: "அதிகாரப்பூர்வ தளம்", te: "అధికారిక పోర్టల్", mr: "अधिकृत पोर्टल", gu: "સત્તાવાર પોર્ટલ", kn: "ಅಧಿಕೃತ ಪೋರ್ಟಲ್", ml: "ഔദ്യോഗിക പോർട്ടൽ", pa: "ਅਧਿਕਾਰਤ ਪੋਰਟਲ" },
  "Bill, Solar & Free Units": {
    hi: "बिल, सोलर और फ्री यूनिट्स",
    bn: "বিল, সোলার ও ফ্রি ইউনিটস",
    ta: "பில், சூரிய சக்தி மற்றும் இலவச யூனிட்கள்",
    te: "బిల్లు, సోలార్ మరియు ఉచిత యూనిట్లు",
    mr: "बिल, सोलर आणि मोफत युनिट्स",
    gu: "બિલ, સોલર અને ફ્રી યુનિટ્સ",
    kn: "ಬಿಲ್, ಸೋಲಾರ್ ಮತ್ತು ಉಚಿತ ಯೂನಿಟ್‌ಗಳು",
    ml: "ബിൽ, സോളാർ, സൗജന്യ യൂണിറ്റുകൾ",
    pa: "ਬਿੱਲ, ਸੋਲਰ ਅਤੇ ਮੁਫ਼ਤ ਯੂਨਿਟਸ"
  },
  "Normal Grid Units (kWh)": {
    hi: "सामान्य ग्रिड यूनिट्स (kWh)",
    bn: "সাধারণ গ্রিড ইউনিটস (kWh)",
    ta: "வழக்கமான கிரிட் யூனிட்கள் (kWh)",
    te: "సాధారణ గ్రిడ్ యూనిట్లు (kWh)",
    mr: "सामान्य ग्रिड युनिट्स (kWh)",
    gu: "સામાન્ય ગ્રીડ યુનિટ્સ (kWh)",
    kn: "ಸಾಮಾನ್ಯ ಗ್ರಿಡ್ ಯೂನಿಟ್‌ಗಳು (kWh)",
    ml: "സാധാരണ ഗ്രിഡ് യൂണിറ്റുകൾ (kWh)",
    pa: "ਆਮ ਗਰਿੱਡ ਯੂਨਿਟਸ (kWh)"
  },
  "Solar Panel Units (kWh)": {
    hi: "सोलर पैनल यूनिट्स (kWh)",
    bn: "সোলার প্যানেল ইউনিটস (kWh)",
    ta: "சூரிய தகடு யூனிட்கள் (kWh)",
    te: "సోలార్ ప్యానెల్ యూనిట్లు (kWh)",
    mr: "सोलर पॅनेल युनिट्स (kWh)",
    gu: "સોલર પેનલ યુનિટ્સ (kWh)",
    kn: "ಸೋಲಾರ್ ಪ್ಯಾನೆಲ್ ಯೂನಿಟ್‌ಗಳು (kWh)",
    ml: "സോളാർ പാനൽ യൂണിറ്റുകൾ (kWh)",
    pa: "ਸੋਲਰ ਪੈਨਲ ਯੂਨਿਟਸ (kWh)"
  },
  "States With Free Units": {
    hi: "फ्री यूनिट्स वाले राज्य",
    bn: "ফ্রি ইউনিটস যুক্ত রাজ্যসমূহ",
    ta: "இலவச யூனிட் வழங்கும் மாநிலங்கள்",
    te: "ఉచిత యూనిట్లు ఉన్న రాష్ట్రాలు",
    mr: "मोफत युनिट्स असलेली राज्ये",
    gu: "ફ્રી યુનિટ્સ ધરાવતા રાજ્યો",
    kn: "ಉಚಿತ ಯೂನಿಟ್‌ಗಳಿರುವ ರಾಜ್ಯಗಳು",
    ml: "സൗജന്യ യൂണിറ്റുകളുള്ള സംസ്ഥാനങ്ങൾ",
    pa: "ਮੁਫ਼ਤ ਯੂਨਿਟਸ ਵਾਲੇ ਰਾਜ"
  },
  "Apply Free Units Deduction": {
    hi: "फ्री यूनिट्स कटौती लागू करें",
    bn: "ফ্রি ইউনিটস ছাড় প্রয়োগ করুন",
    ta: "இலவச யூனிட் கழிவைப் பயன்படுத்துக",
    te: "ఉచిత యూనిట్ల తగ్గింపు వర్తింపజేయండి",
    mr: "मोफत युनिट्स कपात लागू करा",
    gu: "ફ્રી યુનિટ્સ કપાત લાગુ કરો",
    kn: "ಉಚಿತ ಯೂನಿಟ್ ಕಡಿತವನ್ನು ಅನ್ವಯಿಸಿ",
    ml: "സൗജന്യ യൂണിറ്റ് കിഴിവ് പ്രയോഗിക്കുക",
    pa: "ਮੁਫ਼ਤ ਯੂਨਿਟਸ ਕਟੌਤੀ ਲਾਗੂ ਕਰੋ"
  },
  "Free Units Allowance (kWh)": {
    hi: "फ्री यूनिट्स सीमा (kWh)",
    bn: "ফ্রি ইউনিটস সীমা (kWh)",
    ta: "இலவச யூனிட் வரம்பு (kWh)",
    te: "ఉచిత యూనిట్ల పరిమితి (kWh)",
    mr: "मोफत युनिट्स मर्यादा (kWh)",
    gu: "ફ્રી યુનિટ્સ મર્યાદા (kWh)",
    kn: "ಉಚಿತ ಯೂನಿಟ್ ಮಿತಿ (kWh)",
    ml: "സൗജന്യ യൂണിറ്റ് പരിധി (kWh)",
    pa: "ਮੁਫ਼ਤ ਯੂਨਿਟਸ ਸੀਮਾ (kWh)"
  },
  "Net Grid After Solar": {
    hi: "सोलर के बाद नेट ग्रिड यूनिट्स",
    bn: "সোলারের পর নেট গ্রিড ইউনিটস",
    ta: "சூரிய சக்திக்குப் பிறகு நிகர கிரிட்",
    te: "సోలార్ తర్వాత నికర గ్రిడ్ యూనిట్లు",
    mr: "सोलरनंतर नेट ग्रिड युनिट्स",
    gu: "સોલર પછી નેટ ગ્રીડ યુનિટ્સ",
    kn: "ಸೋಲಾರ್ ನಂತರ ನೆಟ್ ಗ್ರಿಡ್ ಯೂನಿಟ್‌ಗಳು",
    ml: "സോളാറിന് ശേഷമുള്ള നെറ്റ് ഗ്രിഡ്",
    pa: "ਸੋਲਰ ਤੋਂ ਬਾਅਦ ਨੈੱਟ ਗਰਿੱਡ ਯੂਨਿਟਸ"
  },
  "Free Units Removed": {
    hi: "हटाई गई फ्री यूनिट्स",
    bn: "বাদ দেওয়া ফ্রি ইউনিটস",
    ta: "நீக்கப்பட்ட இலவச யூனிட்கள்",
    te: "తొలగించిన ఉచిత యూనిట్లు",
    mr: "वजा केलेली मोफत युनिट्स",
    gu: "બાદ કરેલ ફ્રી યુનિટ્સ",
    kn: "ತೆಗೆದುಹಾಕಲಾದ ಉಚಿತ ಯೂನಿಟ್‌ಗಳು",
    ml: "ഒഴിവാക്കിയ സൗജന്യ യൂണിറ്റുകൾ",
    pa: "ਹਟਾਈਆਂ ਗਈਆਂ ਮੁਫ਼ਤ ਯੂਨਿਟਸ"
  },
  "Chargeable Units Used": {
    hi: "चार्जेबल यूनिट्स (उपयोग)",
    bn: "বিলযোগ্য ব্যবহৃত ইউনিটস",
    ta: "கட்டணத்திற்குரிய பயன்படுத்தப்பட்ட யூனிட்கள்",
    te: "ఛార్జ్ చేయదగిన ఉపయోగించిన యూనిట్లు",
    mr: "शुल्कपात्र वापरलेली युनिट्स",
    gu: "ચાર્જેબલ વપરાયેલ યુનિટ્સ",
    kn: "ಶುಲ್ಕ ವಿಧಿಸಬಹುದಾದ ಬಳಸಿದ ಯೂನಿಟ್‌ಗಳು",
    ml: "ചാർജ് ചെയ്യാവുന്ന ഉപയോഗിച്ച യൂണിറ്റുകൾ",
    pa: "ਚਾਰਜਯੋਗ ਵਰਤੀਆਂ ਯੂਨਿਟਸ"
  },
  "Calculate": { hi: "गणना करें", bn: "হিসাব করুন", ta: "கணக்கிடுக", te: "లెక్కించండి", mr: "मोजा", gu: "ગણતરી કરો", kn: "ಲೆಕ್ಕ ಹಾಕಿ", ml: "കണക്കാക്കുക", pa: "ਗਣਨਾ ਕਰੋ" },
  "Estimated Monthly Bill": {
    hi: "अनुमानित मासिक बिल",
    bn: "আনুমানিক মাসিক বিল",
    ta: "மதிப்பிடப்பட்ட மாதாந்திர பில்",
    te: "అంచనా నెలవారీ బిల్లు",
    mr: "अंदाजे मासिक बिल",
    gu: "અંદાજિત માસિક બિલ",
    kn: "ಅಂದಾಜು ಮಾಸಿಕ ಬಿಲ್",
    ml: "കണക്കാക്കിയ പ്രതിമാസ ബിൽ",
    pa: "ਅਨੁਮਾਨਿਤ ਮਹੀਨਾਵਾਰ ਬਿੱਲ"
  },
  "Slab-Jump / Marginal Cost Alert": {
    hi: "स्लैब-जंप / मार्जिनल कॉस्ट अलर्ट",
    bn: "স্ল্যাব-জাম্প / মার্জিনাল কস্ট অ্যালার্ট",
    ta: "ஸ்லாப்-ஜம்ப் / மார்ஜினல் செலவு எச்சரிக்கை",
    te: "స్లాబ్-జంప్ / మార్జినల్ ఖర్చు అలర్ట్",
    mr: "स्लॅब-जंप / मार्जिनल कॉस्ट अलर्ट",
    gu: "સ્લેબ-જમ્પ / માર્જિનલ કોસ્ટ એલર્ટ",
    kn: "ಸ್ಲ್ಯಾಬ್-ಜಂಪ್ / ಮಾರ್ಜಿನಲ್ ವೆಚ್ಚ ಎಚ್ಚರಿಕೆ",
    ml: "സ്ലാബ്-ജമ്പ് / മാർജിനൽ ചെലവ് മുന്നറിയിപ്പ്",
    pa: "ਸਲੈਬ-ਜੰਪ / ਮਾਰਜਨਲ ਕਾਸਟ ਅਲਰਟ"
  },
  "Slab": { hi: "स्लैब", bn: "স্ল্যাব", ta: "ஸ்லாப்", te: "స్లాబ్", mr: "स्लॅब", gu: "સ્લેબ", kn: "ಸ್ಲ್ಯಾಬ್", ml: "സ്ലാബ്", pa: "ਸਲੈਬ" },
  "Units (kWh)": { hi: "यूनिट्स (kWh)", bn: "ইউনিটস (kWh)", ta: "யூனிட்கள் (kWh)", te: "యూనిట్లు (kWh)", mr: "युनिट्स (kWh)", gu: "યુનિટ્સ (kWh)", kn: "ಯೂನಿಟ್‌ಗಳು (kWh)", ml: "യൂണിറ്റുകൾ (kWh)", pa: "ਯੂਨਿਟਸ (kWh)" },
  "Rate (₹/kWh)": { hi: "दर (₹/kWh)", bn: "হার (₹/kWh)", ta: "கட்டணம் (₹/kWh)", te: "రేటు (₹/kWh)", mr: "दर (₹/kWh)", gu: "દર (₹/kWh)", kn: "ದರ (₹/kWh)", ml: "നിരക്ക് (₹/kWh)", pa: "ਦਰ (₹/kWh)" },
  "Amount (₹)": { hi: "राशि (₹)", bn: "পরিমাণ (₹)", ta: "தொகை (₹)", te: "మొత్తం (₹)", mr: "रक्कम (₹)", gu: "રકમ (₹)", kn: "ಮೊತ್ತ (₹)", ml: "തുക (₹)", pa: "ਰਕਮ (₹)" },
  "Above 400 kWh": { hi: "400 kWh से अधिक", bn: "400 kWh-এর বেশি", ta: "400 kWh மேல்", te: "400 kWh పైన", mr: "400 kWh पेक्षा जास्त", gu: "400 kWh થી વધુ", kn: "400 kWh ಮೇಲ್ಪಟ್ಟು", ml: "400 kWh-ന് മുകളിൽ", pa: "400 kWh ਤੋਂ ਵੱਧ" },
  "Cycle Pace & End-of-Month Projection": {
    hi: "साइकिल पेस और महीने के अंत का अनुमान",
    bn: "সাইকেল পেস ও মাস শেষের পূর্বাভাস",
    ta: "மாத இறுதி கணிப்பு",
    te: "నెల ముగింపు అంచనా",
    mr: "महिनाअखेरचा अंदाज",
    gu: "મહિનાના અંતનો અંદાજ",
    kn: "ತಿಂಗಳ ಕೊನೆಯ ಅಂದಾಜು",
    ml: "മാസാന്ത്യ പ്രവചനം",
    pa: "ਮਹੀਨੇ ਦੇ ਅੰਤ ਦਾ ਅਨੁਮਾਨ"
  },
  "Day of Cycle": { hi: "साइकिल का दिन", bn: "সাইকেলের দিন", ta: "சுழற்சி நாள்", te: "సైకిల్ రోజు", mr: "सायकलचा दिवस", gu: "સાયકલનો દિવસ", kn: "ಸೈಕಲ್ ದಿನ", ml: "സൈക്കിൾ ദിവസം", pa: "ਸਾਈਕਲ ਦਾ ਦਿਨ" },
  "Cycle Days": { hi: "साइकिल दिन", bn: "সাইকেল দিন", ta: "சுழற்சி நாட்கள்", te: "సైకిల్ రోజులు", mr: "सायकल दिवस", gu: "સાયકલ દિવસો", kn: "ಸೈಕಲ್ ದಿನಗಳು", ml: "സൈക്കിൾ ദിവസങ്ങൾ", pa: "ਸਾਈਕਲ ਦਿਨ" },
  "Target Bill (₹)": { hi: "लक्ष्य बिल (₹)", bn: "লক্ষ্য বিল (₹)", ta: "இலக்கு பில் (₹)", te: "లక్ష్య బిల్లు (₹)", mr: "लक्ष्य बिल (₹)", gu: "લક્ષ્ય બિલ (₹)", kn: "ಗುರಿ ಬಿಲ್ (₹)", ml: "ലക്ഷ്യ ബിൽ (₹)", pa: "ਟੀਚਾ ਬਿੱਲ (₹)" },
  "Daily Average": { hi: "दैनिक औसत", bn: "দৈনিক গড়", ta: "தினசரி சராசரி", te: "రోజువారీ సగటు", mr: "दैनिक सरासरी", gu: "દૈનિક સરેરાશ", kn: "ದೈನಂದಿನ ಸರಾಸರಿ", ml: "ദൈനംദിന ശരാശരി", pa: "ਰੋਜ਼ਾਨਾ ਔਸਤ" },
  "Projected End Bill": { hi: "अनुमानित अंतिम बिल", bn: "আনুমানিক শেষ বিল", ta: "கணித்த இறுதி பில்", te: "అంచనా తుది బిల్లు", mr: "अंदाजे अंतिम बिल", gu: "અંદાજિત અંતિમ બિલ", kn: "ಅಂದಾಜು ಅಂತಿಮ ಬಿಲ್", ml: "കണക്കാക്കിയ അന്തിമ ബിൽ", pa: "ਅਨੁਮਾਨਿਤ ਅੰਤਿਮ ਬਿੱਲ" },
  "Bill-vs.-Meter Anomaly Checker": {
    hi: "बिल बनाम मीटर विसंगति जाँच",
    bn: "বিল বনাম মিটার অসঙ্গতি পরীক্ষা",
    ta: "பில் vs மீட்டர் சரிபார்ப்பு",
    te: "బిల్లు vs మీటర్ తనిఖీ",
    mr: "बिल विरुद्ध मीटर तपासणी",
    gu: "બિલ વિરુદ્ધ મીટર તપાસ",
    kn: "ಬಿಲ್ vs ಮೀಟರ್ ಪರಿಶೀಲನೆ",
    ml: "ബിൽ vs മീറ്റർ പരിശോധന",
    pa: "ਬਿੱਲ ਬਨਾਮ ਮੀਟਰ ਜਾਂਚ"
  },
  "Actual Bill Paid (₹)": { hi: "वास्तविक भुगतान बिल (₹)", bn: "প্রকৃত পরিশোধিত বিল (₹)", ta: "செலுத்திய உண்மையான பில் (₹)", te: "చెల్లించిన అసలు బిల్లు (₹)", mr: "प्रत्यक्ष भरलेले बिल (₹)", gu: "ચૂકવેલ વાસ્તવિક બિલ (₹)", kn: "ಪಾವತಿಸಿದ ನೈಜ ಬಿಲ್ (₹)", ml: "അടച്ച യഥാർത്ഥ ബിൽ (₹)", pa: "ਭੁਗਤਾਨ ਕੀਤਾ ਅਸਲ ਬਿੱਲ (₹)" },
  "Billed Units (kWh)": { hi: "बिल की गई यूनिट्स (kWh)", bn: "বিলকৃত ইউনিটস (kWh)", ta: "பில் செய்யப்பட்ட யூனிட்கள் (kWh)", te: "బిల్లు చేసిన యూనిట్లు (kWh)", mr: "बिल केलेली युनिट्स (kWh)", gu: "બિલ કરેલ યુનિટ્સ (kWh)", kn: "ಬಿಲ್ ಮಾಡಿದ ಯೂನಿಟ್‌ಗಳು (kWh)", ml: "ബിൽ ചെയ്ത യൂണിറ്റുകൾ (kWh)", pa: "ਬਿੱਲ ਕੀਤੀਆਂ ਯੂਨਿਟਸ (kWh)" },
  "Appliance Load, Daily Cost & % Share of Bill": {
    hi: "उपकरण लोड, दैनिक लागत और बिल में हिस्सा",
    bn: "যন্ত্রপাতির লোড, দৈনিক খরচ ও বিলের শতাংশ ভাগ",
    ta: "சாதன சுமை, தினசரி செலவு மற்றும் பில் பங்கு",
    te: "ఉపకరణాల లోడ్, రోజువారీ ఖర్చు మరియు బిల్లు వాటా",
    mr: "उपकरण लोड, दैनिक खर्च आणि बिलातील हिस्सा",
    gu: "ઉપકરણ લોડ, દૈનિક ખર્ચ અને બિલનો હિસ્સો",
    kn: "ಉಪಕರಣಗಳ ಲೋಡ್, ದೈನಂದಿನ ವೆಚ್ಚ ಮತ್ತು ಬಿಲ್ ಪಾಲು",
    ml: "ഉപകരണ ലോഡ്, ദൈനംദിന ചെലവ്, ബിൽ വിഹിതം",
    pa: "ਉਪਕਰਨ ਲੋਡ, ਰੋਜ਼ਾਨਾ ਲਾਗਤ ਅਤੇ ਬਿੱਲ ਵਿੱਚ ਹਿੱਸਾ"
  },
  "What-If Simulator": { hi: "व्हाट-इफ सिम्युलेटर", bn: "হোয়াট-ইফ সিমুলেটর", ta: "What-If சிமுலேட்டர்", te: "What-If సిమ్యులేటర్", mr: "What-If सिम्युलेटर", gu: "What-If સિમ્યુલેટર", kn: "What-If ಸಿಮ್ಯುಲೇಟರ್", ml: "What-If സിമുലേറ്റർ", pa: "What-If ਸਿਮੂਲੇਟਰ" },
  "Increase AC setpoint by +2°C (~8% reduction)": {
    hi: "AC सेटपॉइंट +2°C बढ़ाएं (~8% बचत)",
    bn: "AC সেটপয়েন্ট +2°C বাড়ান (~8% সাশ্রয়)",
    ta: "AC வெப்பநிலையை +2°C உயர்த்தவும் (~8% சேமிப்பு)",
    te: "AC సెట్‌పాయింట్‌ను +2°C పెంచండి (~8% ఆదా)",
    mr: "AC सेटपॉइंट +2°C वाढवा (~8% बचत)",
    gu: "AC સેટપોઇન્ટ +2°C વધારો (~8% બચત)",
    kn: "AC ಸೆಟ್‌ಪಾಯಿಂಟ್ ಅನ್ನು +2°C ಹೆಚ್ಚಿಸಿ (~8% ಉಳಿತಾಯ)",
    ml: "AC സെറ്റ്പോയിന്റ് +2°C കൂട്ടുക (~8% ലാഭം)",
    pa: "AC ਸੈੱਟਪੁਆਇੰਟ +2°C ਵਧਾਓ (~8% ਬੱਚਤ)"
  },
  "Shift heavy loads to off-peak hours (~5% reduction)": {
    hi: "भारी लोड ऑफ-पीक समय में शिफ्ट करें (~5% बचत)",
    bn: "ভারী লোড অফ-পিক সময়ে স্থানান্তর করুন (~5% সাশ্রয়)",
    ta: "கனமான சுமைகளை ஆஃப்-பீக் நேரத்திற்கு மாற்றவும் (~5% சேமிப்பு)",
    te: "భారీ లోడ్‌లను ఆఫ్-పీక్ సమయానికి మార్చండి (~5% ఆదా)",
    mr: "जड लोड ऑफ-पीक वेळेत हलवा (~5% बचत)",
    gu: "ભારે લોડ ઑફ-પીક સમયે ખસેડો (~5% બચત)",
    kn: "ಭಾರೀ ಲೋಡ್‌ಗಳನ್ನು ಆಫ್-ಪೀಕ್ ಸಮಯಕ್ಕೆ ಬದಲಾಯಿಸಿ (~5% ಉಳಿತಾಯ)",
    ml: "ഹെവി ലോഡുകൾ ഓഫ്-പീക്ക് സമയത്തേക്ക് മാറ്റുക (~5% ലാഭം)",
    pa: "ਭਾਰੀ ਲੋਡ ਆਫ਼-ਪੀਕ ਸਮੇਂ ਵਿੱਚ ਸ਼ਿਫਟ ਕਰੋ (~5% ਬੱਚਤ)"
  },
  "Rooftop Solar Capacity": { hi: "रूफटॉप सोलर क्षमता", bn: "রুফটপ সোলার ক্ষমতা", ta: "சூரிய மின்சக்தி திறன்", te: "రూఫ్‌టాప్ సోలార్ సామర్థ్యం", mr: "रूफटॉप सोलर क्षमता", gu: "રૂફટોપ સોલર ક્ષમતા", kn: "ರೂಫ್‌ಟಾಪ್ ಸೋಲಾರ್ ಸಾಮರ್ಥ್ಯ", ml: "റൂഫ്ടോപ്പ് സോളാർ ശേഷി", pa: "ਰੂਫਟੌਪ ਸੋਲਰ ਸਮਰੱਥਾ" },
  "Estimated Monthly Savings": { hi: "अनुमानित मासिक बचत", bn: "আনুমানিক মাসিক সাশ্রয়", ta: "மதிப்பிடப்பட்ட மாதாந்திர சேமிப்பு", te: "అంచనా నెలవారీ పొదుపు", mr: "अंदाजे मासिक बचत", gu: "અંદાજિત માસિક બચત", kn: "ಅಂದಾಜು ಮಾಸಿಕ ಉಳಿತಾಯ", ml: "കണക്കാക്കിയ പ്രതിമാസ ലാഭം", pa: "ਅਨੁਮਾਨਿਤ ਮਹੀਨਾਵਾਰ ਬੱਚਤ" },
  "State DISCOM Info": { hi: "राज्य DISCOM जानकारी", bn: "রাজ্য DISCOM তথ্য", ta: "மாநில DISCOM தகவல்", te: "రాష్ట్ర DISCOM సమాచారం", mr: "राज्य DISCOM माहिती", gu: "રાજ્ય DISCOM માહિતી", kn: "ರಾಜ್ಯ DISCOM ಮಾಹಿತಿ", ml: "സംസ്ഥാന DISCOM വിവരങ്ങൾ", pa: "ਰਾਜ DISCOM ਜਾਣਕਾਰੀ" },
  "Utility / DISCOM": { hi: "यूटिलिटी / DISCOM", bn: "ইউটিলিটি / DISCOM", ta: "பயன்பாடு / DISCOM", te: "యుటిలిటీ / DISCOM", mr: "युटिलिटी / DISCOM", gu: "યુટિલિટી / DISCOM", kn: "ಯುಟಿಲಿಟಿ / DISCOM", ml: "യൂട്ടിലിറ്റി / DISCOM", pa: "ਯੂਟੀਲਿਟੀ / DISCOM" },
  "Configured Rate": { hi: "निर्धारित दर", bn: "নির্ধারিত হার", ta: "நிர்ணயிக்கப்பட்ட கட்டணம்", te: "నిర్ణయించిన రేటు", mr: "निश्चित दर", gu: "નિર્ધારિત દર", kn: "ನಿಗದಿತ ದರ", ml: "നിശ്ചിത നിരക്ക്", pa: "ਨਿਰਧਾਰਤ ਦਰ" },
  "Data Source Status": { hi: "डेटा स्रोत स्थिति", bn: "ডেটা উৎসের স্থিতি", ta: "தரவு மூல நிலை", te: "డేటా మూల స్థితి", mr: "डेटा स्रोत स्थिती", gu: "ડેટા સ્ત્રોત સ્થિતિ", kn: "ಡೇಟಾ ಮೂಲ ಸ್ಥಿತಿ", ml: "ഡാറ്റാ സോഴ്സ് നില", pa: "ਡੇਟਾ ਸਰੋਤ ਸਥਿਤੀ" }
};

// Translates text while leaving all numbers, symbols, IPs, and coordinates untouched
function translateText(input, langCode) {
  if (!input || langCode === "en") return input;

  // 1. Direct exact phrase match
  if (PHRASE_DICT[input]?.[langCode]) {
    return PHRASE_DICT[input][langCode];
  }

  // 2. Match known phrases inside compound strings while keeping numbers intact
  let result = input;
  const sortedKeys = Object.keys(PHRASE_DICT).sort((a, b) => b.length - a.length);
  for (const key of sortedKeys) {
    const mapped = PHRASE_DICT[key]?.[langCode];
    if (mapped && result.includes(key)) {
      result = result.split(key).join(mapped);
    }
  }
  return result;
}

function computeSlabBill(units, baseRate, fixedCharge) {
  const u = Math.max(0, Number(units) || 0);
  const s1 = Math.min(u, 100);
  const s2 = Math.max(0, Math.min(u - 100, 100));
  const s3 = Math.max(0, Math.min(u - 200, 200));
  const s4 = Math.max(0, u - 400);

  const r1 = Number((baseRate * 0.78).toFixed(2));
  const r2 = Number(baseRate.toFixed(2));
  const r3 = Number((baseRate * 1.18).toFixed(2));
  const r4 = Number((baseRate * 1.35).toFixed(2));

  const energy = s1 * r1 + s2 * r2 + s3 * r3 + s4 * r4;
  return +(energy + fixedCharge).toFixed(2);
}

function isValidIpOrHost(value) {
  const trimmed = value.trim();
  if (!trimmed) return false;
  const ipv4PortRegex = /^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}(:\d{1,5})?$/;
  const hostRegex = /^[a-zA-Z0-9.-]+(:\d{1,5})?$/;
  return ipv4PortRegex.test(trimmed) || (trimmed.includes(".") && hostRegex.test(trimmed));
}

export default function Home() {
  const [slide, setSlide] = useState(0);
  const [lang, setLang] = useState("en");
  const [theme, setTheme] = useState("light");

  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [devOtp, setDevOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);

  const [meterIp, setMeterIp] = useState("");
  const [meterConnected, setMeterConnected] = useState(false);
  const [meterStatusText, setMeterStatusText] = useState("Not Connected");
  const [meterConnecting, setMeterConnecting] = useState(false);

  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [tariffs, setTariffs] = useState([]);
  const [tariffCode, setTariffCode] = useState("BESCOM-LT1");
  const [selectedState, setSelectedState] = useState("Karnataka");

  const [unitsInput, setUnitsInput] = useState(240);
  const [solarUnitsInput, setSolarUnitsInput] = useState(40);
  const [freeUnitStates, setFreeUnitStates] = useState([
    "Karnataka",
    "Delhi",
    "Punjab",
    "Himachal Pradesh",
    "Bihar",
    "Jharkhand",
    "Tamil Nadu",
    "Rajasthan",
    "Telangana",
    "Andhra Pradesh"
  ]);
  const [applyFreeUnits, setApplyFreeUnits] = useState(true);
  const [customFreeUnits, setCustomFreeUnits] = useState(200);

  const [apiBill, setApiBill] = useState(null);
  const [apiForecast, setApiForecast] = useState(null);
  const [nilmRes, setNilmRes] = useState(null);
  const [readings, setReadings] = useState([]);

  const [cycleDay, setCycleDay] = useState(18);
  const [cycleLength, setCycleLength] = useState(30);
  const [targetBudget, setTargetBudget] = useState(2000);

  const [actualBillPaid, setActualBillPaid] = useState("");
  const [billedUnitsReported, setBilledUnitsReported] = useState("");

  const [appliances, setAppliances] = useState(INITIAL_APPLIANCES);
  const [newAppName, setNewAppName] = useState("");
  const [newAppWatts, setNewAppWatts] = useState("");
  const [newAppHours, setNewAppHours] = useState("");
  const [newAppQty, setNewAppQty] = useState(1);

  const [acPlus2, setAcPlus2] = useState(true);
  const [offPeakShift, setOffPeakShift] = useState(true);
  const [solarKw, setSolarKw] = useState(2);

  const [gpsStatus, setGpsStatus] = useState("Idle");
  const [gpsCoords, setGpsCoords] = useState(null);
  const [gpsWatchId, setGpsWatchId] = useState(null);

  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const isDark = theme === "dark";
  const palette = useMemo(
    () =>
      isDark
        ? {
            bg: "#09090b",
            surface: "#111113",
            surfaceAlt: "#18181b",
            text: "#fafafa",
            muted: "#a1a1aa",
            border: "#27272a",
            inputBorder: "#3f3f46",
            accentBg: "#fafafa",
            accentText: "#09090b",
            link: "#93c5fd"
          }
        : {
            bg: "#f4f6f9",
            surface: "#ffffff",
            surfaceAlt: "#f1f5f9",
            text: "#0f172a",
            muted: "#475569",
            border: "#e2e8f0",
            inputBorder: "#cbd5e1",
            accentBg: "#0f172a",
            accentText: "#ffffff",
            link: "#0284c7"
          },
    [isDark]
  );

  // Helper function used across the entire UI
  const tr = (str) => translateText(str, lang);

  const langOptions = useMemo(() => {
    const map = new Map();
    INDIAN_LANGUAGES.forEach((item) => map.set(item.code, item));
    if (Array.isArray(EXTERNAL_LANGS)) {
      EXTERNAL_LANGS.forEach((item) => {
        if (item?.code && !map.has(item.code)) {
          map.set(item.code, {
            code: item.code,
            label: `${item.code.toUpperCase()} — ${item.label || item.code}`
          });
        }
      });
    }
    return Array.from(map.values());
  }, []);

  const brandTitle = useMemo(() => {
    return EXTERNAL_T?.[lang]?.title || EXTERNAL_T?.en?.title || "Energy Monitor";
  }, [lang]);

  const quoteText = useMemo(() => {
    if (typeof QUOTE_3WORDS === "string") return tr(QUOTE_3WORDS);
    if (QUOTE_3WORDS && typeof QUOTE_3WORDS === "object") {
      return tr(QUOTE_3WORDS[lang] || QUOTE_3WORDS.en || "YOUR HOME IS ALREADY TALKING. START LISTENING.");
    }
    return tr("YOUR HOME IS ALREADY TALKING. START LISTENING.");
  }, [lang]);

  const currentStateObj = useMemo(() => {
    return INDIA_STATES_UTS.find((s) => s.name === selectedState) || INDIA_STATES_UTS[0];
  }, [selectedState]);

  useEffect(() => {
    const isFreeState = freeUnitStates.includes(selectedState);
    if (isFreeState) {
      setCustomFreeUnits(currentStateObj.freeUnits || 200);
      setApplyFreeUnits(true);
    } else {
      setCustomFreeUnits(0);
      setApplyFreeUnits(false);
    }
  }, [selectedState, freeUnitStates, currentStateObj.freeUnits]);

  const activeTariff = useMemo(() => {
    if (selectedState !== "Karnataka") return null;
    return tariffs.find((x) => x.code === tariffCode) || tariffs[0] || null;
  }, [tariffs, tariffCode, selectedState]);

  const activeRate = activeTariff?.slabs?.[0]?.rate ?? currentStateObj?.rate ?? 5.8;
  const activeFixed = activeTariff?.fixedCharge ?? currentStateObj?.fixed ?? 100;
  const hasRate = typeof activeRate === "number" && !Number.isNaN(activeRate);
  const hasFixed = typeof activeFixed === "number" && !Number.isNaN(activeFixed);

  async function call(path, method = "GET", body = null, authToken = token) {
    const headers = { "Content-Type": "application/json" };
    if (authToken) headers.Authorization = `Bearer ${authToken}`;
    const res = await fetch(`${API}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : null
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Request failed");
    return data;
  }

  useEffect(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    const savedMeterIp = typeof window !== "undefined" ? localStorage.getItem("smartwatt_meter_ip") : null;
    const savedTheme = typeof window !== "undefined" ? localStorage.getItem("smartwatt_theme") : null;
    if (savedTheme === "dark" || savedTheme === "light") {
      setTheme(savedTheme);
    }
    if (savedMeterIp) {
      setMeterIp(savedMeterIp);
      setMeterConnected(true);
      setMeterStatusText(`Connected (${savedMeterIp})`);
    }
    if (saved) {
      setToken(saved);
      setSlide(3);
    }
    call("/api/tariffs")
      .then((list) => {
        setTariffs(list);
        if (list.length && !list.some((x) => x.code === tariffCode)) {
          setTariffCode(list[0].code);
        }
      })
      .catch(() => {});
  }, []);

  function toggleTheme() {
    const next = isDark ? "light" : "dark";
    setTheme(next);
    if (typeof window !== "undefined") {
      localStorage.setItem("smartwatt_theme", next);
    }
  }

  function toggleFreeUnitState(stateName) {
    setFreeUnitStates((prev) =>
      prev.includes(stateName) ? prev.filter((item) => item !== stateName) : [...prev, stateName]
    );
  }

  useEffect(() => {
    if (!token || token === "local-session") return;
    call("/api/me", "GET", null, token)
      .then((u) => {
        setUser(u);
        if (u.tariffCode) setTariffCode(u.tariffCode);
        return call("/api/readings", "GET", null, token);
      })
      .then((list) => setReadings(list))
      .catch(() => {});
  }, [token]);

  useEffect(() => {
    if (slide !== 3) return;
    if (typeof window === "undefined" || !("geolocation" in navigator)) {
      setGpsStatus("Unsupported");
      return;
    }

    setGpsStatus("Locating...");
    const id = navigator.geolocation.watchPosition(
      (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(5));
        const lng = Number(pos.coords.longitude.toFixed(5));
        setGpsStatus("Live");
        setGpsCoords({
          lat,
          lng,
          accuracy: Math.round(pos.coords.accuracy),
          updatedAt: new Date().toLocaleTimeString()
        });

        if (lat >= 11.5 && lat <= 18.5 && lng >= 74.0 && lng <= 78.6) {
          setSelectedState("Karnataka");
        }
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          setGpsStatus("Denied");
        } else {
          setGpsStatus("Error");
        }
      },
      {
        enableHighAccuracy: true,
        maximumAge: 5000,
        timeout: 15000
      }
    );

    setGpsWatchId(id);

    return () => {
      navigator.geolocation.clearWatch(id);
      setGpsWatchId(null);
    };
  }, [slide]);

  function generateRandomOtp() {
    return String(Math.floor(100000 + Math.random() * 900000));
  }

  async function handleSendOtp(e) {
    if (e && e.preventDefault) e.preventDefault();
    setMsg("");
    const cleaned = mobile.replace(/\D/g, "");
    if (cleaned.length < 10) {
      setMsg("Please enter a valid 10-digit mobile number.");
      return;
    }
    setAuthLoading(true);
    const freshOtp = generateRandomOtp();
    try {
      const res = await call("/api/auth/send-otp", "POST", { mobile: cleaned, otp: freshOtp });
      const activeOtp = res?.otp ? String(res.otp) : freshOtp;
      setDevOtp(activeOtp);
      setOtp("");
      setOtpSent(true);
    } catch {
      setDevOtp(freshOtp);
      setOtp("");
      setOtpSent(true);
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleVerifyOtp(e) {
    e.preventDefault();
    setMsg("");
    const entered = otp.trim();
    if (entered.length !== 6) {
      setMsg("Please enter the 6-digit OTP.");
      return;
    }
    setAuthLoading(true);
    try {
      const res = await call("/api/auth/verify-otp", "POST", { mobile: mobile.replace(/\D/g, ""), otp: entered });
      const activeTok = res?.token || "local-session";
      localStorage.setItem("token", activeTok);
      setToken(activeTok);
      setSlide(2);
    } catch {
      if (devOtp && entered === devOtp) {
        localStorage.setItem("token", "local-session");
        setToken("local-session");
        setSlide(2);
      } else {
        setMsg("Invalid OTP. Please try again.");
      }
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleConnectMeter(e) {
    e.preventDefault();
    setMsg("");
    const cleanedIp = meterIp.trim();
    if (!isValidIpOrHost(cleanedIp)) {
      setMsg("Please enter a valid Meter IP Address (e.g., 192.168.1.105 or 192.168.1.105:8080).");
      return;
    }

    setMeterConnecting(true);
    try {
      await call("/api/meter/connect", "POST", { ip: cleanedIp }).catch(() => null);
      localStorage.setItem("smartwatt_meter_ip", cleanedIp);
      setMeterConnected(true);
      setMeterStatusText(`Connected (${cleanedIp})`);
      setSlide(3);
    } finally {
      setMeterConnecting(false);
    }
  }

  function handleSkipMeter() {
    setMsg("");
    setMeterConnected(false);
    setMeterStatusText("Manual Mode");
    setSlide(3);
  }

  function logout() {
    if (gpsWatchId !== null && typeof navigator !== "undefined" && "geolocation" in navigator) {
      navigator.geolocation.clearWatch(gpsWatchId);
    }
    localStorage.removeItem("token");
    localStorage.removeItem("smartwatt_meter_ip");
    setToken(null);
    setGpsWatchId(null);
    setGpsStatus("Idle");
    setGpsCoords(null);
    setOtp("");
    setDevOtp("");
    setOtpSent(false);
    setMeterIp("");
    setMeterConnected(false);
    setMeterStatusText("Not Connected");
    setSlide(0);
  }

  const rawGridUnits = Math.max(0, Number(unitsInput) || 0);
  const solarUnits = Math.max(0, Number(solarUnitsInput) || 0);
  const netGridAfterSolar = Math.max(0, +(rawGridUnits - solarUnits).toFixed(2));

  const isCurrentStateFreeEligible = freeUnitStates.includes(selectedState);
  const freeUnitsQuota = Math.max(0, Number(customFreeUnits) || 0);
  const freeUnitsRemoved =
    applyFreeUnits && isCurrentStateFreeEligible ? Math.min(netGridAfterSolar, freeUnitsQuota) : 0;

  const chargeableUnits = Math.max(0, +(netGridAfterSolar - freeUnitsRemoved).toFixed(2));
  const safeRate = hasRate ? activeRate : 5.8;
  const safeFixed = hasFixed ? activeFixed : 100;

  async function calculateAll(overrideUnits = null) {
    setLoading(true);
    setMsg("");
    try {
      const targetUnits = overrideUnits !== null ? Number(overrideUnits) || 0 : chargeableUnits;
      const appPayload = appliances.map((a) => ({
        name: a.name,
        watts: Number(a.watts) || 0,
        hoursPerDay: Number(a.hours) || 0,
        qty: Number(a.qty) || 1
      }));
      const [b, f, n] = await Promise.all([
        call("/api/bill", "POST", { units: targetUnits }),
        call("/api/predict", "POST", { unitsSoFar: targetUnits, dayOfCycle: Number(cycleDay) || 18, cycleDays: Number(cycleLength) || 30 }),
        call("/api/appliances/breakdown", "POST", { appliances: appPayload, days: 30 })
      ]);
      setApiBill(b);
      setApiForecast(f);
      setNilmRes(n);
      const list = await call("/api/readings");
      setReadings(list);
    } catch (e) {
      setMsg(e.message);
    } finally {
      setLoading(false);
    }
  }

  function handleAddAppliance(e) {
    e.preventDefault();
    const wattsNum = Number(newAppWatts);
    const hoursNum = Number(newAppHours);
    const qtyNum = Math.max(1, Number(newAppQty) || 1);
    if (!newAppName.trim() || wattsNum <= 0 || hoursNum < 0) return;

    setAppliances((prev) => [
      ...prev,
      {
        name: newAppName.trim(),
        watts: wattsNum,
        hours: hoursNum,
        qty: qtyNum
      }
    ]);
    setNewAppName("");
    setNewAppWatts("");
    setNewAppHours("");
    setNewAppQty(1);
  }

  function handleRemoveAppliance(idx) {
    setAppliances((prev) => prev.filter((_, i) => i !== idx));
  }

  const slabRows = useMemo(() => {
    const s1 = Math.min(chargeableUnits, 100);
    const s2 = Math.max(0, Math.min(chargeableUnits - 100, 100));
    const s3 = Math.max(0, Math.min(chargeableUnits - 200, 200));
    const s4 = Math.max(0, chargeableUnits - 400);

    const r1 = Number((safeRate * 0.78).toFixed(2));
    const r2 = Number(safeRate.toFixed(2));
    const r3 = Number((safeRate * 1.18).toFixed(2));
    const r4 = Number((safeRate * 1.35).toFixed(2));

    return [
      { label: "0–100 kWh", cap: 100, units: s1, rate: r1, amount: +(s1 * r1).toFixed(2) },
      { label: "101–200 kWh", cap: 100, units: s2, rate: r2, amount: +(s2 * r2).toFixed(2) },
      { label: "201–400 kWh", cap: 200, units: s3, rate: r3, amount: +(s3 * r3).toFixed(2) },
      { label: tr("Above 400 kWh"), cap: 200, units: s4, rate: r4, amount: +(s4 * r4).toFixed(2) }
    ];
  }, [chargeableUnits, safeRate, lang]);

  const energyCharge = slabRows.reduce((acc, r) => acc + r.amount, 0);
  const localEstimatedTotal = +(energyCharge + safeFixed).toFixed(2);
  const displayTotal = localEstimatedTotal;

  const marginalAlert = useMemo(() => {
    const plus20Units = chargeableUnits + 20;
    const plus20Bill = computeSlabBill(plus20Units, safeRate, safeFixed);
    const extraCost20 = +(plus20Bill - localEstimatedTotal).toFixed(2);
    const marginalRatePerUnit = +(extraCost20 / 20).toFixed(2);

    let nextBoundary = null;
    if (chargeableUnits < 100) nextBoundary = 100;
    else if (chargeableUnits < 200) nextBoundary = 200;
    else if (chargeableUnits < 400) nextBoundary = 400;

    const unitsToNextSlab = nextBoundary !== null ? +(nextBoundary - chargeableUnits).toFixed(2) : 0;
    const crossesSlabIn20 =
      nextBoundary !== null && chargeableUnits < nextBoundary && plus20Units > nextBoundary;

    return {
      extraCost20,
      marginalRatePerUnit,
      nextBoundary,
      unitsToNextSlab,
      crossesSlabIn20
    };
  }, [chargeableUnits, safeRate, safeFixed, localEstimatedTotal]);

  const cycleProjection = useMemo(() => {
    const day = Math.max(1, Math.min(31, Number(cycleDay) || 18));
    const totalDays = Math.max(day, Math.min(35, Number(cycleLength) || 30));
    const dailyAvgUnits = +(chargeableUnits / day).toFixed(2);
    const projectedEndUnits = Math.round(dailyAvgUnits * totalDays);
    const projectedEndBill = computeSlabBill(projectedEndUnits, safeRate, safeFixed);
    const remainingDays = Math.max(0, totalDays - day);

    let maxUnitsForBudget = 0;
    for (let testU = 0; testU <= 2000; testU += 1) {
      if (computeSlabBill(testU, safeRate, safeFixed) <= (Number(targetBudget) || 0)) {
        maxUnitsForBudget = testU;
      } else {
        break;
      }
    }
    const remainingUnitsBudget = Math.max(0, maxUnitsForBudget - chargeableUnits);
    const safeDailyTarget = remainingDays > 0 ? +(remainingUnitsBudget / remainingDays).toFixed(1) : 0;

    return {
      day,
      totalDays,
      dailyAvgUnits,
      projectedEndUnits,
      projectedEndBill,
      remainingDays,
      maxUnitsForBudget,
      safeDailyTarget
    };
  }, [chargeableUnits, cycleDay, cycleLength, safeRate, safeFixed, targetBudget]);

  const anomalyCheck = useMemo(() => {
    const paid = Number(actualBillPaid);
    if (!actualBillPaid || Number.isNaN(paid) || paid <= 0) return null;

    const refUnits = Number(billedUnitsReported) > 0 ? Number(billedUnitsReported) : chargeableUnits;
    const expectedForRef = computeSlabBill(refUnits, safeRate, safeFixed);
    const diffRs = +(paid - expectedForRef).toFixed(2);
    const diffPct = expectedForRef > 0 ? Math.round((Math.abs(diffRs) / expectedForRef) * 100) : 0;

    let status = "Normal";
    let note = "Actual bill matches expected slab + fixed charge range.";
    if (diffPct >= 25 && diffRs > 0) {
      status = "High Anomaly Alert";
      note = `Actual bill is ₹${diffRs} (+${diffPct}%) higher than expected for ${refUnits} kWh.`;
    } else if (diffPct >= 12 && diffRs > 0) {
      status = "Moderate Variance";
      note = `Actual bill is ₹${diffRs} (+${diffPct}%) above base estimate.`;
    } else if (diffRs < -50) {
      status = "Lower Than Base";
      note = `Actual bill is ₹${Math.abs(diffRs)} lower due to subsidy or solar credit.`;
    }

    return { refUnits, expectedForRef, paid, diffRs, diffPct, status, note };
  }, [actualBillPaid, billedUnitsReported, chargeableUnits, safeRate, safeFixed]);

  const applianceBreakdown = useMemo(() => {
    const effectiveRatePerKwh = chargeableUnits > 0 ? energyCharge / chargeableUnits : safeRate;
    const rows = appliances.map((a) => {
      const dailyKwh = ((Number(a.watts) || 0) * (Number(a.hours) || 0) * (Number(a.qty) || 1)) / 1000;
      const monthlyKwh = dailyKwh * 30;
      const dailyCost = +(dailyKwh * effectiveRatePerKwh).toFixed(2);
      const monthlyCost = +(monthlyKwh * effectiveRatePerKwh).toFixed(2);
      const sharePct = displayTotal > 0 ? Math.min(100, Math.round((monthlyCost / displayTotal) * 100)) : 0;
      return {
        ...a,
        dailyKwh: +dailyKwh.toFixed(2),
        monthlyKwh: +monthlyKwh.toFixed(2),
        dailyCost,
        monthlyCost,
        sharePct
      };
    });

    const totalMonthlyKwh = rows.reduce((s, r) => s + r.monthlyKwh, 0);
    const totalMonthlyCost = rows.reduce((s, r) => s + r.monthlyCost, 0);
    return { rows, totalMonthlyKwh, totalMonthlyCost };
  }, [appliances, chargeableUnits, energyCharge, safeRate, displayTotal]);

  const monthlySavingsEst = useMemo(() => {
    let savedKwh = 0;
    if (acPlus2) savedKwh += chargeableUnits * 0.08;
    if (offPeakShift) savedKwh += chargeableUnits * 0.05;
    savedKwh += (Number(solarKw) || 0) * 110;
    return Math.round(savedKwh * safeRate);
  }, [safeRate, acPlus2, offPeakShift, solarKw, chargeableUnits]);

  const gpsBadgeColor =
    gpsStatus === "Live"
      ? "#16a34a"
      : gpsStatus === "Locating..."
      ? "#d97706"
      : gpsStatus === "Denied" || gpsStatus === "Error" || gpsStatus === "Unsupported"
      ? "#dc2626"
      : "#64748b";

  const TopHeaderBar = (
    <header
      style={{
        width: "100%",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "16px 28px",
        borderBottom: `1px solid ${palette.border}`,
        background: palette.surface,
        boxSizing: "border-box"
      }}
    >
      <div
        onClick={() => setSlide(0)}
        style={{
          fontWeight: 800,
          letterSpacing: "0.08em",
          fontSize: 16,
          color: palette.text,
          cursor: "pointer"
        }}
      >
        {brandTitle}
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
        <label style={{ fontSize: 12, color: palette.muted, fontWeight: 600 }}>{tr("Language")}:</label>
        <select
          value={lang}
          onChange={(e) => setLang(e.target.value)}
          style={{
            background: palette.surfaceAlt,
            color: palette.text,
            border: `1px solid ${palette.inputBorder}`,
            borderRadius: 8,
            padding: "7px 12px",
            fontSize: 13
          }}
        >
          {langOptions.map((l) => (
            <option key={l.code} value={l.code}>
              {l.label}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={toggleTheme}
          style={{
            background: palette.surfaceAlt,
            color: palette.text,
            border: `1px solid ${palette.inputBorder}`,
            borderRadius: 8,
            padding: "7px 12px",
            fontSize: 13,
            fontWeight: 600,
            cursor: "pointer"
          }}
        >
          {isDark ? `☀ ${tr("Light")}` : `☾ ${tr("Dark")}`}
        </button>

        {slide >= 2 && (
          <button
            type="button"
            onClick={logout}
            style={{
              background: palette.accentBg,
              color: palette.accentText,
              border: "none",
              borderRadius: 8,
              padding: "7px 14px",
              fontWeight: 700,
              fontSize: 13,
              cursor: "pointer"
            }}
          >
            {tr("Logout")}
          </button>
        )}
      </div>
    </header>
  );

  if (slide === 0) {
    return (
      <main
        style={{
          minHeight: "100vh",
          background: isDark
            ? "radial-gradient(circle at 20% 20%, rgba(217,119,6,0.14), transparent 45%), radial-gradient(circle at 80% 30%, rgba(2,132,199,0.14), transparent 45%), #09090b"
            : "radial-gradient(circle at 20% 20%, rgba(245,158,11,0.14), transparent 45%), radial-gradient(circle at 80% 25%, rgba(14,165,233,0.14), transparent 45%), #f8fafc",
          color: palette.text,
          fontFamily: "system-ui, sans-serif",
          display: "flex",
          flexDirection: "column"
        }}
      >
        {TopHeaderBar}

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "36px 24px",
            maxWidth: 820,
            margin: "0 auto"
          }}
        >
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: palette.muted,
              marginBottom: 14
            }}
          >
            {quoteText}
          </div>

          <h1
            style={{
              fontSize: "clamp(2.8rem, 7vw, 4.8rem)",
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              margin: 0,
              background: "linear-gradient(90deg, #d97706 0%, #0d9488 50%, #0284c7 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}
          >
            {brandTitle}
          </h1>

          <p
            style={{
              marginTop: 20,
              fontSize: "clamp(1rem, 2.2vw, 1.2rem)",
              lineHeight: 1.6,
              color: palette.muted,
              maxWidth: 640
            }}
          >
            {tr("Plug in. Tune in. Take control. Your home’s energy, decoded in real time.")}
          </p>

          <button
            type="button"
            onClick={() => {
              setMsg("");
              setSlide(1);
            }}
            style={{
              marginTop: 32,
              background: "linear-gradient(90deg, #d97706 0%, #0284c7 100%)",
              color: "#ffffff",
              border: "none",
              borderRadius: 999,
              padding: "14px 32px",
              fontSize: 15,
              fontWeight: 700,
              cursor: "pointer",
              boxShadow: "0 10px 25px rgba(2, 132, 199, 0.22)"
            }}
          >
            {tr("Connect your meter →")}
          </button>
        </div>
      </main>
    );
  }

  if (slide === 1) {
    return (
      <main style={{ minHeight: "100vh", background: palette.bg, color: palette.text, fontFamily: "system-ui, sans-serif", display: "flex", flexDirection: "column" }}>
        {TopHeaderBar}
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div style={{ width: "100%", maxWidth: 410, border: `1px solid ${palette.border}`, background: palette.surface, borderRadius: 16, padding: 28 }}>
            <h2 style={{ margin: "0 0 16px", fontSize: 22 }}>{tr("Sign In")}</h2>

            {msg && (
              <div style={{ marginBottom: 14, padding: 10, borderRadius: 8, border: "1px solid #dc2626", background: "rgba(220,38,38,0.12)", color: "#ef4444", fontSize: 13 }}>
                {msg}
              </div>
            )}

            {!otpSent ? (
              <form onSubmit={handleSendOtp}>
                <label style={{ display: "block", fontSize: 13, marginBottom: 6, fontWeight: 600 }}>{tr("Mobile Number")}</label>
                <input
                  type="tel"
                  maxLength={10}
                  placeholder="9876543210"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    background: palette.surfaceAlt,
                    color: palette.text,
                    border: `1px solid ${palette.inputBorder}`,
                    borderRadius: 8,
                    padding: "12px 14px",
                    fontSize: 15,
                    marginBottom: 16
                  }}
                />
                <button
                  type="submit"
                  disabled={authLoading}
                  style={{
                    width: "100%",
                    background: palette.accentBg,
                    color: palette.accentText,
                    border: "none",
                    borderRadius: 8,
                    padding: "12px",
                    fontSize: 15,
                    fontWeight: 700,
                    cursor: "pointer"
                  }}
                >
                  {tr("Send OTP")}
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp}>
                <label style={{ display: "block", fontSize: 13, marginBottom: 6, fontWeight: 600 }}>OTP ({mobile})</label>
                <input
                  type="text"
                  maxLength={6}
                  placeholder="6-digit OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  style={{
                    width: "100%",
                    boxSizing: "border-box",
                    background: palette.surfaceAlt,
                    color: palette.text,
                    border: `1px solid ${palette.inputBorder}`,
                    borderRadius: 8,
                    padding: "12px 14px",
                    fontSize: 16,
                    letterSpacing: "0.25em",
                    marginBottom: 10
                  }}
                />
                {devOtp && (
                  <div style={{ fontSize: 12, color: palette.muted, marginBottom: 14 }}>
                    OTP: <strong>{devOtp}</strong>
                  </div>
                )}
                <button
                  type="submit"
                  disabled={authLoading}
                  style={{
                    width: "100%",
                    background: palette.accentBg,
                    color: palette.accentText,
                    border: "none",
                    borderRadius: 8,
                    padding: "12px",
                    fontSize: 15,
                    fontWeight: 700,
                    cursor: "pointer"
                  }}
                >
                  {tr("Connect your meter →")}
                </button>

                <button
                  type="button"
                  onClick={handleSendOtp}
                  disabled={authLoading}
                  style={{
                    width: "100%",
                    marginTop: 10,
                    background: palette.surfaceAlt,
                    color: palette.text,
                    border: `1px solid ${palette.inputBorder}`,
                    borderRadius: 8,
                    padding: "9px",
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: "pointer"
                  }}
                >
                  {tr("Resend New OTP")}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setOtpSent(false);
                    setOtp("");
                    setDevOtp("");
                    setMsg("");
                  }}
                  style={{
                    width: "100%",
                    marginTop: 8,
                    background: "transparent",
                    color: palette.muted,
                    border: `1px solid ${palette.border}`,
                    borderRadius: 8,
                    padding: "8px",
                    fontSize: 13,
                    cursor: "pointer"
                  }}
                >
                  ← {tr("Change Number")}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
    );
  }

  if (slide === 2) {
    return (
      <main style={{ minHeight: "100vh", background: palette.bg, color: palette.text, fontFamily: "system-ui, sans-serif", display: "flex", flexDirection: "column" }}>
        {TopHeaderBar}
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div style={{ width: "100%", maxWidth: 440, border: `1px solid ${palette.border}`, background: palette.surface, borderRadius: 16, padding: 28 }}>
            <h2 style={{ margin: "0 0 16px", fontSize: 22 }}>{tr("Connect Smart Meter")}</h2>

            {msg && (
              <div style={{ marginBottom: 14, padding: 10, borderRadius: 8, border: "1px solid #dc2626", background: "rgba(220,38,38,0.12)", color: "#ef4444", fontSize: 13 }}>
                {msg}
              </div>
            )}

            <form onSubmit={handleConnectMeter}>
              <label style={{ display: "block", fontSize: 13, marginBottom: 6, fontWeight: 600 }}>{tr("Smart Meter IP Address")}</label>
              <input
                type="text"
                placeholder="192.168.1.105"
                value={meterIp}
                onChange={(e) => setMeterIp(e.target.value)}
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  background: palette.surfaceAlt,
                  color: palette.text,
                  border: `1px solid ${palette.inputBorder}`,
                  borderRadius: 8,
                  padding: "12px 14px",
                  fontSize: 15,
                  marginBottom: 16
                }}
              />
              <button
                type="submit"
                disabled={meterConnecting}
                style={{
                  width: "100%",
                  background: palette.accentBg,
                  color: palette.accentText,
                  border: "none",
                  borderRadius: 8,
                  padding: "12px",
                  fontSize: 15,
                  fontWeight: 700,
                  cursor: "pointer"
                }}
              >
                {tr("Connect your meter →")}
              </button>
            </form>

            <button
              type="button"
              onClick={handleSkipMeter}
              style={{
                width: "100%",
                marginTop: 12,
                background: "transparent",
                color: palette.muted,
                border: `1px solid ${palette.border}`,
                borderRadius: 8,
                padding: "10px",
                fontSize: 13,
                cursor: "pointer"
              }}
            >
              Manual Mode
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main style={{ minHeight: "100vh", background: palette.bg, color: palette.text, fontFamily: "system-ui, sans-serif" }}>
      {TopHeaderBar}

      <div style={{ maxWidth: 880, margin: "0 auto", padding: "24px 20px 64px" }}>
        {/* AUTO LIVE GPS, METER IP STATUS & STATE SELECTOR BAR */}
        <section style={{ border: `1px solid ${palette.border}`, background: palette.surface, borderRadius: 14, padding: 18 }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: gpsBadgeColor,
                  display: "inline-block"
                }}
              />
              <strong style={{ fontSize: 14 }}>{tr("Live GPS")}:</strong>
              <span
                style={{
                  background: palette.surfaceAlt,
                  border: `1px solid ${gpsBadgeColor}`,
                  color: gpsBadgeColor,
                  padding: "2px 10px",
                  borderRadius: 999,
                  fontSize: 12,
                  fontWeight: 700
                }}
              >
                {tr(gpsStatus)}
              </span>

              <span
                style={{
                  background: palette.surfaceAlt,
                  border: `1px solid ${meterConnected ? "#16a34a" : palette.inputBorder}`,
                  color: meterConnected ? "#16a34a" : palette.muted,
                  padding: "2px 10px",
                  borderRadius: 999,
                  fontSize: 12,
                  fontWeight: 600
                }}
              >
                {tr(meterStatusText)}
              </span>

              <button
                type="button"
                onClick={() => {
                  setMsg("");
                  setSlide(2);
                }}
                style={{
                  background: "transparent",
                  color: palette.link,
                  border: `1px solid ${palette.border}`,
                  borderRadius: 6,
                  padding: "3px 8px",
                  fontSize: 11,
                  fontWeight: 600,
                  cursor: "pointer"
                }}
              >
                {tr("Change Meter IP")}
              </button>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <label style={{ fontSize: 13, color: palette.muted, fontWeight: 600 }}>{tr("State / UT")}:</label>
              <select
                value={selectedState}
                onChange={(e) => {
                  setSelectedState(e.target.value);
                  setApiBill(null);
                }}
                style={{
                  background: palette.surfaceAlt,
                  color: palette.text,
                  border: `1px solid ${palette.inputBorder}`,
                  borderRadius: 8,
                  padding: "6px 10px",
                  fontSize: 13
                }}
              >
                {INDIA_STATES_UTS.map((s) => (
                  <option key={s.name} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {gpsCoords && (
            <div style={{ marginTop: 10, fontSize: 13, color: palette.muted, display: "flex", flexWrap: "wrap", gap: 16 }}>
              <span><strong>Lat:</strong> {gpsCoords.lat}</span>
              <span><strong>Lng:</strong> {gpsCoords.lng}</span>
              <span><strong>{tr("Accuracy")}:</strong> ±{gpsCoords.accuracy}m</span>
              <span><strong>{tr("Updated")}:</strong> {gpsCoords.updatedAt}</span>
            </div>
          )}

          <div
            style={{
              marginTop: 12,
              paddingTop: 10,
              borderTop: `1px solid ${palette.border}`,
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 8,
              fontSize: 12
            }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
              <span
                style={{
                  padding: "2px 8px",
                  borderRadius: 6,
                  fontWeight: 700,
                  background: currentStateObj.verified ? "rgba(22,163,74,0.14)" : palette.surfaceAlt,
                  color: currentStateObj.verified ? "#16a34a" : palette.text,
                  border: `1px solid ${currentStateObj.verified ? "#16a34a" : palette.inputBorder}`
                }}
              >
                {tr("Prototype Reference Baseline")}
              </span>
              <span style={{ color: palette.muted }}>
                {tr("Simulated multi-slab reference estimate; verify on official portal.")}
              </span>
            </div>
            <a href={currentStateObj.portal} target="_blank" rel="noreferrer" style={{ color: palette.link, textDecoration: "underline", fontWeight: 600 }}>
              {currentStateObj.name} — {tr("Official Portal")} ↗
            </a>
          </div>
        </section>

        {/* 1. BILL, SOLAR SUBTRACTION & FREE UNITS */}
        <section style={{ border: `1px solid ${palette.border}`, background: palette.surface, borderRadius: 14, padding: 20, marginTop: 20 }}>
          <h2 style={{ margin: "0 0 12px", fontSize: 19 }}>1. {tr("Bill, Solar & Free Units")}</h2>

          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 16 }}>
            <div style={{ flex: "1 1 420px" }}>
              <div style={{ fontSize: 13, color: palette.muted }}>
                {tr("State / UT")}: <strong>{currentStateObj.name}</strong> ({currentStateObj.discom})
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 12 }}>
                <div>
                  <label style={{ fontSize: 12, color: palette.muted, display: "block", marginBottom: 4, fontWeight: 600 }}>
                    {tr("Normal Grid Units (kWh)")}
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={unitsInput}
                    onChange={(e) => setUnitsInput(e.target.value)}
                    style={{
                      background: palette.surfaceAlt,
                      color: palette.text,
                      border: `1px solid ${palette.inputBorder}`,
                      borderRadius: 8,
                      padding: "8px 12px",
                      width: 150
                    }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: 12, color: palette.muted, display: "block", marginBottom: 4, fontWeight: 600 }}>
                    {tr("Solar Panel Units (kWh)")}
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={solarUnitsInput}
                    onChange={(e) => setSolarUnitsInput(e.target.value)}
                    style={{
                      background: palette.surfaceAlt,
                      color: palette.text,
                      border: `1px solid ${palette.inputBorder}`,
                      borderRadius: 8,
                      padding: "8px 12px",
                      width: 150
                    }}
                  />
                </div>
              </div>

              <div style={{ marginTop: 14, padding: 12, borderRadius: 10, background: palette.surfaceAlt, border: `1px solid ${palette.border}` }}>
                <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 8 }}>{tr("States With Free Units")}:</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {INDIA_STATES_UTS.filter((s) => s.freeUnits > 0).map((s) => {
                    const active = freeUnitStates.includes(s.name);
                    return (
                      <button
                        key={s.name}
                        type="button"
                        onClick={() => toggleFreeUnitState(s.name)}
                        style={{
                          padding: "4px 9px",
                          borderRadius: 999,
                          fontSize: 11,
                          fontWeight: 600,
                          cursor: "pointer",
                          background: active ? palette.accentBg : "transparent",
                          color: active ? palette.accentText : palette.muted,
                          border: `1px solid ${active ? palette.accentBg : palette.inputBorder}`
                        }}
                      >
                        {s.name} ({s.freeUnits}u)
                      </button>
                    );
                  })}
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12, marginTop: 10, fontSize: 12 }}>
                  <label style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer" }}>
                    <input
                      type="checkbox"
                      checked={applyFreeUnits}
                      onChange={(e) => setApplyFreeUnits(e.target.checked)}
                    />
                    {tr("Apply Free Units Deduction")}
                  </label>

                  <label style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span>{tr("Free Units Allowance (kWh)")}:</span>
                    <input
                      type="number"
                      min="0"
                      max="1000"
                      value={customFreeUnits}
                      onChange={(e) => setCustomFreeUnits(e.target.value)}
                      style={{
                        background: palette.surface,
                        color: palette.text,
                        border: `1px solid ${palette.inputBorder}`,
                        borderRadius: 6,
                        padding: "4px 8px",
                        width: 80
                      }}
                    />
                  </label>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 8, marginTop: 12 }}>
                <div style={{ padding: 10, borderRadius: 8, background: palette.surfaceAlt, border: `1px solid ${palette.border}` }}>
                  <div style={{ fontSize: 11, color: palette.muted }}>{tr("Net Grid After Solar")}</div>
                  <div style={{ fontSize: 16, fontWeight: 700, marginTop: 2 }}>{netGridAfterSolar} kWh</div>
                </div>
                <div style={{ padding: 10, borderRadius: 8, background: palette.surfaceAlt, border: `1px solid ${palette.border}` }}>
                  <div style={{ fontSize: 11, color: palette.muted }}>{tr("Free Units Removed")}</div>
                  <div style={{ fontSize: 16, fontWeight: 700, marginTop: 2, color: "#16a34a" }}>-{freeUnitsRemoved} kWh</div>
                </div>
                <div style={{ padding: 10, borderRadius: 8, background: palette.surfaceAlt, border: `1px solid ${palette.border}` }}>
                  <div style={{ fontSize: 11, color: palette.muted }}>{tr("Chargeable Units Used")}</div>
                  <div style={{ fontSize: 16, fontWeight: 700, marginTop: 2 }}>{chargeableUnits} kWh</div>
                </div>
              </div>

              <div style={{ marginTop: 12 }}>
                <button
                  type="button"
                  onClick={() => calculateAll(chargeableUnits)}
                  disabled={loading}
                  style={{
                    background: palette.accentBg,
                    color: palette.accentText,
                    border: "none",
                    borderRadius: 8,
                    padding: "8px 16px",
                    fontWeight: 700,
                    cursor: "pointer"
                  }}
                >
                  {tr("Calculate")}
                </button>
              </div>
            </div>

            <div style={{ border: `1px solid ${palette.border}`, borderRadius: 12, padding: 14, minWidth: 230, height: "fit-content", background: palette.surfaceAlt }}>
              <div style={{ fontSize: 12, color: palette.muted }}>{tr("Estimated Monthly Bill")}</div>
              <div style={{ fontSize: 28, fontWeight: 800, marginTop: 4 }}>₹{Number(displayTotal).toFixed(2)}</div>
              <div style={{ fontSize: 12, color: palette.muted, marginTop: 4 }}>
                {chargeableUnits} kWh × ₹{safeRate.toFixed(2)} + ₹{safeFixed.toFixed(2)}
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: 16,
              padding: 14,
              borderRadius: 10,
              background: palette.surfaceAlt,
              border: `1px solid ${marginalAlert.crossesSlabIn20 ? "#d97706" : palette.border}`
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 700, color: marginalAlert.crossesSlabIn20 ? "#d97706" : palette.text }}>
              {tr("Slab-Jump / Marginal Cost Alert")}
            </div>
            <div style={{ fontSize: 13, marginTop: 6 }}>
              +20 ({chargeableUnits + 20} kWh) → <strong>+₹{marginalAlert.extraCost20}</strong> (₹{marginalAlert.marginalRatePerUnit}/kWh)
            </div>
          </div>

          <div style={{ marginTop: 18, overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ borderBottom: `1px solid ${palette.border}`, textAlign: "left", color: palette.muted }}>
                  <th style={{ padding: "8px 6px" }}>{tr("Slab")}</th>
                  <th style={{ padding: "8px 6px" }}>{tr("Units (kWh)")}</th>
                  <th style={{ padding: "8px 6px" }}>{tr("Rate (₹/kWh)")}</th>
                  <th style={{ padding: "8px 6px" }}>{tr("Amount (₹)")}</th>
                </tr>
              </thead>
              <tbody>
                {slabRows.map((row) => (
                  <tr key={row.label} style={{ borderBottom: `1px solid ${palette.border}` }}>
                    <td style={{ padding: "8px 6px" }}>{row.label}</td>
                    <td style={{ padding: "8px 6px" }}>{row.units}</td>
                    <td style={{ padding: "8px 6px" }}>₹{row.rate.toFixed(2)}</td>
                    <td style={{ padding: "8px 6px" }}>₹{row.amount.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 2. CYCLE PACE & END-OF-MONTH PROJECTION */}
        <section style={{ border: `1px solid ${palette.border}`, background: palette.surface, borderRadius: 14, padding: 20, marginTop: 20 }}>
          <h2 style={{ margin: "0 0 12px", fontSize: 19 }}>2. {tr("Cycle Pace & End-of-Month Projection")}</h2>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 14 }}>
            <div>
              <label style={{ display: "block", fontSize: 12, color: palette.muted, marginBottom: 4 }}>{tr("Day of Cycle")}</label>
              <input
                type="number"
                min="1"
                max="31"
                value={cycleDay}
                onChange={(e) => setCycleDay(e.target.value)}
                style={{ background: palette.surfaceAlt, color: palette.text, border: `1px solid ${palette.inputBorder}`, borderRadius: 8, padding: "7px 10px", width: 110 }}
              />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, color: palette.muted, marginBottom: 4 }}>{tr("Cycle Days")}</label>
              <input
                type="number"
                min="28"
                max="35"
                value={cycleLength}
                onChange={(e) => setCycleLength(e.target.value)}
                style={{ background: palette.surfaceAlt, color: palette.text, border: `1px solid ${palette.inputBorder}`, borderRadius: 8, padding: "7px 10px", width: 110 }}
              />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, color: palette.muted, marginBottom: 4 }}>{tr("Target Bill (₹)")}</label>
              <input
                type="number"
                min="100"
                step="50"
                value={targetBudget}
                onChange={(e) => setTargetBudget(e.target.value)}
                style={{ background: palette.surfaceAlt, color: palette.text, border: `1px solid ${palette.inputBorder}`, borderRadius: 8, padding: "7px 10px", width: 130 }}
              />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 10 }}>
            <div style={{ background: palette.surfaceAlt, border: `1px solid ${palette.border}`, borderRadius: 10, padding: 12 }}>
              <div style={{ fontSize: 12, color: palette.muted }}>{tr("Daily Average")}</div>
              <div style={{ fontSize: 20, fontWeight: 700, marginTop: 4 }}>{cycleProjection.dailyAvgUnits} kWh</div>
            </div>
            <div style={{ background: palette.surfaceAlt, border: `1px solid ${palette.border}`, borderRadius: 10, padding: 12 }}>
              <div style={{ fontSize: 12, color: palette.muted }}>{tr("Projected End Bill")}</div>
              <div style={{ fontSize: 20, fontWeight: 700, marginTop: 4 }}>₹{cycleProjection.projectedEndBill.toFixed(2)}</div>
            </div>
          </div>
        </section>

        {/* 3. BILL-VS.-METER ANOMALY CHECKER */}
        <section style={{ border: `1px solid ${palette.border}`, background: palette.surface, borderRadius: 14, padding: 20, marginTop: 20 }}>
          <h2 style={{ margin: "0 0 12px", fontSize: 19 }}>3. {tr("Bill-vs.-Meter Anomaly Checker")}</h2>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <div>
              <label style={{ display: "block", fontSize: 12, color: palette.muted, marginBottom: 4 }}>{tr("Actual Bill Paid (₹)")}</label>
              <input
                type="number"
                min="0"
                placeholder="2450"
                value={actualBillPaid}
                onChange={(e) => setActualBillPaid(e.target.value)}
                style={{ background: palette.surfaceAlt, color: palette.text, border: `1px solid ${palette.inputBorder}`, borderRadius: 8, padding: "8px 12px", width: 160 }}
              />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, color: palette.muted, marginBottom: 4 }}>{tr("Billed Units (kWh)")}</label>
              <input
                type="number"
                min="0"
                placeholder={`${chargeableUnits}`}
                value={billedUnitsReported}
                onChange={(e) => setBilledUnitsReported(e.target.value)}
                style={{ background: palette.surfaceAlt, color: palette.text, border: `1px solid ${palette.inputBorder}`, borderRadius: 8, padding: "8px 12px", width: 160 }}
              />
            </div>
          </div>

          {anomalyCheck && (
            <div style={{ marginTop: 14, padding: 14, borderRadius: 10, background: palette.surfaceAlt, border: `1px solid ${palette.border}` }}>
              <strong>{anomalyCheck.status}</strong> — ₹{anomalyCheck.paid} / ₹{anomalyCheck.expectedForRef}
            </div>
          )}
        </section>

        {/* 4. APPLIANCE SHARE OF BILL & DAILY COST */}
        <section style={{ border: `1px solid ${palette.border}`, background: palette.surface, borderRadius: 14, padding: 20, marginTop: 20 }}>
          <h2 style={{ margin: "0 0 12px", fontSize: 19 }}>4. {tr("Appliance Load, Daily Cost & % Share of Bill")}</h2>

          <form onSubmit={handleAddAppliance} style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
            <input
              type="text"
              placeholder="AC"
              value={newAppName}
              onChange={(e) => setNewAppName(e.target.value)}
              style={{ background: palette.surfaceAlt, color: palette.text, border: `1px solid ${palette.inputBorder}`, borderRadius: 8, padding: "8px 10px", flex: "1 1 180px" }}
            />
            <input
              type="number"
              min="1"
              placeholder="1500"
              value={newAppWatts}
              onChange={(e) => setNewAppWatts(e.target.value)}
              style={{ background: palette.surfaceAlt, color: palette.text, border: `1px solid ${palette.inputBorder}`, borderRadius: 8, padding: "8px 10px", width: 130 }}
            />
            <input
              type="number"
              min="0"
              step="0.25"
              placeholder="6"
              value={newAppHours}
              onChange={(e) => setNewAppHours(e.target.value)}
              style={{ background: palette.surfaceAlt, color: palette.text, border: `1px solid ${palette.inputBorder}`, borderRadius: 8, padding: "8px 10px", width: 120 }}
            />
            <input
              type="number"
              min="1"
              placeholder="1"
              value={newAppQty}
              onChange={(e) => setNewAppQty(e.target.value)}
              style={{ background: palette.surfaceAlt, color: palette.text, border: `1px solid ${palette.inputBorder}`, borderRadius: 8, padding: "8px 10px", width: 80 }}
            />
            <button
              type="submit"
              style={{ background: palette.accentBg, color: palette.accentText, border: "none", borderRadius: 8, padding: "8px 16px", fontWeight: 700, cursor: "pointer" }}
            >
              +
            </button>
          </form>

          {applianceBreakdown.rows.map((a, idx) => (
            <div
              key={`${a.name}-${idx}`}
              style={{
                padding: "12px 14px",
                border: `1px solid ${palette.border}`,
                borderRadius: 10,
                marginBottom: 10,
                background: palette.surfaceAlt
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <strong>{a.name}</strong>
                <span>{a.sharePct}%</span>
              </div>
              <div style={{ marginTop: 6, fontSize: 13 }}>
                {a.dailyKwh} kWh/d (₹{a.dailyCost}/d) | {a.monthlyKwh} kWh/m (₹{a.monthlyCost}/m)
              </div>
            </div>
          ))}
        </section>

        {/* 5. WHAT-IF SIMULATOR */}
        <section style={{ border: `1px solid ${palette.border}`, background: palette.surface, borderRadius: 14, padding: 20, marginTop: 20 }}>
          <h2 style={{ margin: "0 0 12px", fontSize: 19 }}>5. {tr("What-If Simulator")}</h2>

          <div style={{ display: "grid", gap: 12, fontSize: 14 }}>
            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input type="checkbox" checked={acPlus2} onChange={(e) => setAcPlus2(e.target.checked)} />
              {tr("Increase AC setpoint by +2°C (~8% reduction)")}
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <input type="checkbox" checked={offPeakShift} onChange={(e) => setOffPeakShift(e.target.checked)} />
              {tr("Shift heavy loads to off-peak hours (~5% reduction)")}
            </label>
            <div>
              <label style={{ display: "block", marginBottom: 4 }}>
                {tr("Rooftop Solar Capacity")}: <strong>{solarKw} kW</strong>
              </label>
              <input
                type="range"
                min="0"
                max="10"
                step="0.5"
                value={solarKw}
                onChange={(e) => setSolarKw(Number(e.target.value))}
                style={{ width: 240 }}
              />
            </div>
          </div>

          <div style={{ marginTop: 16, padding: 14, borderRadius: 10, background: palette.surfaceAlt, border: `1px solid ${palette.border}` }}>
            {tr("Estimated Monthly Savings")}: <strong style={{ fontSize: 20 }}>₹{monthlySavingsEst}</strong>
          </div>
        </section>

        {/* 6. STATE DISCOM INFO */}
        <section style={{ border: `1px solid ${palette.border}`, background: palette.surface, borderRadius: 14, padding: 20, marginTop: 20 }}>
          <h2 style={{ margin: "0 0 10px", fontSize: 19 }}>6. {tr("State DISCOM Info")} ({currentStateObj.name})</h2>

          <p style={{ fontSize: 14, margin: "6px 0" }}>
            <strong>{tr("Utility / DISCOM")}:</strong> {currentStateObj.discom}
          </p>
          <p style={{ fontSize: 14, margin: "6px 0" }}>
            <strong>{tr("Configured Rate")}:</strong> ₹{safeRate.toFixed(2)}/kWh (₹{safeFixed.toFixed(2)})
          </p>
          <p style={{ fontSize: 14, margin: "6px 0" }}>
            <strong>{tr("Data Source Status")}:</strong> {tr("Prototype Reference Baseline")}
          </p>
          <p style={{ fontSize: 14, margin: "6px 0" }}>
            <strong>{tr("Official Portal")}:</strong>{" "}
            <a href={currentStateObj.portal} target="_blank" rel="noreferrer" style={{ color: palette.link }}>
              {currentStateObj.portal}
            </a>
          </p>
        </section>
      </div>
    </main>
  );
}