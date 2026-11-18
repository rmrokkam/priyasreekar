// Translations for sheet-sourced content (names, venues, notes, Wedding Day
// Plan rows). Everything here is keyed by the EXACT English string as it
// appears today — a sheet edit that introduces brand-new text simply falls
// back to showing the original English until a new entry is added here,
// the same safety-first pattern already used for EVENT_DETAILS_MAP /
// DRESS_CODE_EVENT_MAP (see server/sheetMapping.js). Reviewed and confirmed
// with the family before going live — see conversation history for the
// question-by-question sign-off.

export const VENUE_TRANSLATIONS = {
  Airport: { te: 'విమానాశ్రయం', hi: 'हवाई अड्डा' },
  'Meher Home': { te: 'మెహర్ ఇల్లు', hi: 'मेहर का घर' },
  'Madhuram (Goutham Sridevi Residence)': { te: 'మధురం (గౌతమ్ శ్రీదేవి నివాసం)', hi: 'मधुरम (गौतम श्रीदेवी निवास)' },
  'Vinukonda / Vididhi Illu': { te: 'వినుకొండ / విదిధి ఇల్లు', hi: 'विनुकोंडा / विदिधि घर' },
  'Vinukonda / Hotel Avenue': { te: 'వినుకొండ / Hotel Avenue', hi: 'विनुकोंडा / Hotel Avenue' },
  'Vididhi Illu': { te: 'విదిధి ఇల్లు', hi: 'विदिधि घर' },
  'Durga Gudi Temple': { te: 'దుర్గా గుడి', hi: 'दुर्गा गुड़ी मंदिर' },
  Home: { te: 'ఇల్లు', hi: 'घर' },
  // "Hotel Ilapuram" stays in English (confirmed) — only the "Home" half
  // of this composite venue translates.
  'Home / Hotel Ilapuram': { te: 'ఇల్లు / Hotel Ilapuram', hi: 'घर / Hotel Ilapuram' },
  // Exact wording the sheet itself uses for this venue ("Ilapuram", not
  // "Hotel Ilapuram") — kept separate since lookups are exact-string.
  'Home / Ilapuram': { te: 'ఇల్లు / Ilapuram', hi: 'घर / Ilapuram' },
  'Vijayawada Intl. Airport': { te: 'విజయవాడ అంతర్జాతీయ విమానాశ్రయం', hi: 'विजयवाड़ा अंतरराष्ट्रीय हवाई अड्डा' },
  'Goutham Sridevi': { te: 'గౌతమ్ శ్రీదేవి', hi: 'गौतम श्रीदेवी' },
};

// Event notes now sync live from the sheet's "General Notes" column for
// every mapped event (see server/sheetEnrichment.js) — keyed to the
// sheet's current exact wording, which is why these read slightly
// differently than a hand-written sentence would (no "Name — ..." prefix,
// since "Owner of Task" is now its own column the site doesn't surface).
export const NOTE_TRANSLATIONS = {
  'Coordinate arrival times, vehicles, and pickups': {
    te: 'రాక సమయాలు, వాహనాలు మరియు పికప్‌లను సమన్వయం చేయండి',
    hi: 'आगमन समय, वाहन और पिकअप का समन्वय करें',
  },
  'Everyone required should be at the hall by 7:30 PM': {
    te: 'హాజరు కావాల్సిన వారందరూ సాయంత్రం 7:30 గంటలకు హాల్‌లో ఉండాలి',
    hi: 'सभी आवश्यक लोग शाम 7:30 बजे तक हॉल में मौजूद रहें',
  },
  'Confirm timing and preparations': {
    te: 'సమయం మరియు సన్నాహాలను నిర్ధారించండి',
    hi: 'समय और तैयारियों की पुष्टि करें',
  },
  // The sheet's own text has a typo ("gong" for "going") — left as-is per
  // "the sheet is the source of truth," but translated to the intended
  // meaning rather than propagating the typo into Telugu/Hindi.
  'Cars will be arranged for those gong to Durga gudi': {
    te: 'దుర్గా గుడికి వెళ్లేవారి కోసం కార్లు ఏర్పాటు చేయబడతాయి',
    hi: 'दुर्गा गुड़ी जाने वालों के लिए कारों की व्यवस्था की जाएगी',
  },
  'Priya should be ready by 8:15 AM': {
    te: 'ప్రియ ఉదయం 8:15 గంటలకు సిద్ధంగా ఉండాలి',
    hi: 'प्रिया को सुबह 8:15 बजे तक तैयार रहना चाहिए',
  },
  'Ceremony starts at 11 AM': {
    te: 'కార్యక్రమం ఉదయం 11 గంటలకు ప్రారంభమవుతుంది',
    hi: 'समारोह सुबह 11 बजे शुरू होगा',
  },
  'Lunch following Pelli Koothuru': {
    te: 'పెళ్లికూతురు కార్యక్రమం తర్వాత భోజనం',
    hi: 'पेल्लिकूतुरु के बाद दोपहर का भोजन',
  },
  'Mehendi begins at 3 PM; no fixed end time': {
    te: 'మెహందీ మధ్యాహ్నం 3 గంటలకు ప్రారంభమవుతుంది; నిర్ణీత ముగింపు సమయం లేదు',
    hi: 'मेहंदी दोपहर 3 बजे शुरू होगी; समाप्ति का कोई निश्चित समय नहीं',
  },
  'Prasanna and Rajani to participate. Rajani will coordinate with Poojari Garu': {
    te: 'ప్రసన్న మరియు రజని పాల్గొంటారు. రజని పూజారి గారితో సమన్వయం చేస్తారు',
    hi: 'प्रसन्न और रजनी भाग लेंगे। रजनी पुजारी जी से समन्वय करेंगी',
  },
  'Car required; vehicle arrangement owner TBD': {
    te: 'కారు అవసరం; వాహన ఏర్పాటు బాధ్యత ఇంకా నిర్ణయించలేదు',
    hi: 'कार आवश्यक; वाहन व्यवस्था की जिम्मेदारी अभी तय नहीं हुई',
  },
  "Check details with Groom's Father. Rajani to obtain groom party information": {
    te: 'వరుడి తండ్రితో వివరాలు తెలుసుకోండి. రజని వరుడి పార్టీ సమాచారం పొందుతారు',
    hi: 'वर के पिता से विवरण जानें। रजनी वर पक्ष की जानकारी प्राप्त करेंगी',
  },
  'Bring groom party from Vinukonda, aiming for noon arrival': {
    te: 'వినుకొండ నుండి వరుడి పార్టీని తీసుకురావడం, మధ్యాహ్నానికి చేరుకునేలా లక్ష్యం',
    hi: 'विनुकोंडा से वर पक्ष को लाना, दोपहर तक पहुँचने का लक्ष्य',
  },
  'Coordinate lunch arrangements for groom party': {
    te: 'వరుడి పార్టీ కోసం భోజన ఏర్పాట్లను సమన్వయం చేయండి',
    hi: 'वर पक्ष के लिए भोजन व्यवस्था का समन्वय करें',
  },
};

// "Bride Groom" = the groom's side (confirmed), not "both bride and groom."
export const PARTY_TRANSLATIONS = {
  Bride: { te: 'పెళ్లికూతురు పక్షం', hi: 'दुल्हन पक्ष' },
  'Bride Groom': { te: 'వరుడి పక్షం', hi: 'वर पक्ष' },
};

export const ROOM_TYPE_TRANSLATIONS = {
  Regular: { te: 'సాధారణ గది', hi: 'सामान्य कमरा' },
  Suite: { te: 'సూట్', hi: 'सूट' },
  'Regular (for a few hours)': { te: 'సాధారణ గది (కొన్ని గంటల కోసం)', hi: 'सामान्य कमरा (कुछ घंटों के लिए)' },
};

// Individual person-name / role tokens. Each is already one atomic sheet
// value (one Rooms occupant cell, one Wedding Day Plan "Person" cell) —
// never split out of a combined sentence. Also doubles as the substitution
// source for Travel's combined "A & B" family-member strings (see
// translateNameList below).
export const NAME_TRANSLATIONS = {
  Praveen: { te: 'ప్రవీణ్', hi: 'प्रवीण' },
  Mani: { te: 'మణి', hi: 'मणि' },
  Siddhu: { te: 'సిద్ధు', hi: 'सिद्धू' },
  Sireesha: { te: 'సిరీష', hi: 'सिरीषा' },
  Neha: { te: 'నేహా', hi: 'नेहा' },
  Rohan: { te: 'రోహన్', hi: 'रोहन' },
  Bhargavi: { te: 'భార్గవి', hi: 'भार्गवी' },
  Gouthami: { te: 'గౌతమి', hi: 'गौतमी' },
  Kiran: { te: 'కిరణ్', hi: 'किरण' },
  Radhika: { te: 'రాధిక', hi: 'राधिका' },
  'Geetha Garu': { te: 'గీత గారు', hi: 'गीता जी' },
  Jeevan: { te: 'జీవన్', hi: 'जीवन' },
  'Krishna Kumari Garu': { te: 'కృష్ణ కుమారి గారు', hi: 'कृष्ण कुमारी जी' },
  Meher: { te: 'మెహర్', hi: 'मेहर' },
  Naveen: { te: 'నవీన్', hi: 'नवीन' },
  Premanand: { te: 'ప్రేమానంద్', hi: 'प्रेमानंद' },
  Pavan: { te: 'పవన్', hi: 'पवन' },
  Archana: { te: 'అర్చన', hi: 'अर्चना' },
  Jai: { te: 'జై', hi: 'जय' },
  Hari: { te: 'హరి', hi: 'हरि' },
  Saket: { te: 'సాకేత్', hi: 'साकेत' },
  Diya: { te: 'దియా', hi: 'दिया' },
  Sudheer: { te: 'సుధీర్', hi: 'सुधीर' },
  Varsha: { te: 'వర్ష', hi: 'वर्षा' },
  Sudha: { te: 'సుధ', hi: 'सुधा' },
  Sumana: { te: 'సుమన', hi: 'सुमन' },
  Navya: { te: 'నవ్య', hi: 'नव्या' },
  Sravya: { te: 'శ్రావ్య', hi: 'श्राव्या' },
  'Madhavi Garu': { te: 'మాధవి గారు', hi: 'माधवी जी' },
  Srinivasa: { te: 'శ్రీనివాస', hi: 'श्रीनिवास' },
  Raju: { te: 'రాజు', hi: 'राजू' },
  Sushmitha: { te: 'సుష్మిత', hi: 'सुष्मिता' },
  Shashi: { te: 'శశి', hi: 'शशि' },
  'Sujatha Garu': { te: 'సుజాత గారు', hi: 'सुजाता जी' },
  Vamsi: { te: 'వంశీ', hi: 'वंशी' },
  'Swamy Naidu': { te: 'స్వామి నాయుడు', hi: 'स्वामी नायडू' },
  'Maha Lakshmi garu': { te: 'మహాలక్ష్మి గారు', hi: 'महालक्ष्मी जी' },
  'Kesava Rao': { te: 'కేశవరావు', hi: 'केशव राव' },
  Priya: { te: 'ప్రియ', hi: 'प्रिया' },
  Sreekar: { te: 'శ్రీకర్', hi: 'श्रीकर' },
  Siree: { te: 'శ్రీ', hi: 'श्री' },
  Babu: { te: 'బాబు', hi: 'बाबू' },
  Bujji: { te: 'బుజ్జి', hi: 'बुज्जी' },
  Honey: { te: 'హనీ', hi: 'हनी' },
  Rajani: { te: 'రజని', hi: 'रजनी' },
  Prasanna: { te: 'ప్రసన్న', hi: 'प्रसन्न' },
  Vedu: { te: 'వేడు', hi: 'वेडू' },
  Purthini: { te: 'పూర్తిని', hi: 'पूर्तिनी' },
  Molly: { te: 'మోలీ', hi: 'मॉली' },
  Bina: { te: 'బీనా', hi: 'बीना' },
  'Koshy Kurian': { te: 'కోషి కురియన్', hi: 'कोशी कुरियन' },
  Kuldip: { te: 'కుల్దీప్', hi: 'कुलदीप' },
  Promodh: { te: 'ప్రమోద్', hi: 'प्रमोद' },
  Helper: { te: 'సహాయకుడు', hi: 'सहायक' },
  Ani: { te: 'అని', hi: 'अनी' },
  // "Dr " stays the literal English abbreviation in every language — only
  // the name after it translates.
  'Dr Premanand Garu': { te: 'Dr. ప్రేమానంద్ గారు', hi: 'Dr. प्रेमानंद जी' },
  'Dr Sudhir': { te: 'Dr. సుధీర్', hi: 'Dr. सुधीर' },
  'Dr Varsha': { te: 'Dr. వర్ష', hi: 'Dr. वर्षा' },
  'Dr Raju': { te: 'Dr. రాజు', hi: 'Dr. राजू' },
  'Dr Sushmitha': { te: 'Dr. సుష్మిత', hi: 'Dr. सुष्मिता' },
  // Structural placeholders — translated as meaning, not as names.
  'Grooms Party 1': { te: 'వరుడి పార్టీ 1', hi: 'वर पक्ष 1' },
  'Grooms Party 2': { te: 'వరుడి పార్టీ 2', hi: 'वर पक्ष 2' },
  'Grooms Party 3': { te: 'వరుడి పార్టీ 3', hi: 'वर पक्ष 3' },
  'Grooms Party 4': { te: 'వరుడి పార్టీ 4', hi: 'वर पक्ष 4' },
  'Grooms Party 5': { te: 'వరుడి పార్టీ 5', hi: 'वर पक्ष 5' },
  'Food and Gathering': { te: 'భోజనం మరియు సమావేశం', hi: 'भोजन और सभा' },
  'Bride Party Change Room': { te: 'పెళ్లికూతురు పార్టీ దుస్తులు మార్చుకునే గది', hi: 'दुल्हन पक्ष का कपड़े बदलने का कमरा' },
  '4 Volunteers': { te: '4 స్వచ్ఛంద సేవకులు', hi: '4 स्वयंसेवक' },
};

export function translateName(text, language) {
  if (language === 'en' || !text) return text;
  return NAME_TRANSLATIONS[text]?.[language] ?? text;
}

// Travel's "Family Members" cell combines several people into one string
// ("Kiran, Radhika, Vedu & Geetha Garu"). Rather than a dictionary entry per
// combination (fragile — breaks the moment the sheet regroups the same,
// already-known people), this substitutes each known name in place and
// translates the "&" connector, so any new grouping of already-known names
// is handled automatically. Only a structurally different sentence (one
// that adds real vocabulary, not just more names) needs an explicit
// override here.
const FAMILY_STRING_OVERRIDES = {
  'Naveen & Family (Including Premanand Uncle and Aunty)': {
    te: 'నవీన్ & కుటుంబం (ప్రేమానంద్ అంకుల్ మరియు ఆంటీతో సహా)',
    hi: 'नवीन और परिवार (प्रेमानंद अंकल और आंटी सहित)',
  },
};

const AND_CONNECTOR = { te: 'మరియు', hi: 'और' };

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const NAMES_LONGEST_FIRST = Object.keys(NAME_TRANSLATIONS).sort((a, b) => b.length - a.length);

export function translateNameList(raw, language) {
  if (language === 'en' || !raw) return raw;
  if (FAMILY_STRING_OVERRIDES[raw]) return FAMILY_STRING_OVERRIDES[raw][language];

  let result = raw;
  for (const name of NAMES_LONGEST_FIRST) {
    const translated = NAME_TRANSLATIONS[name][language];
    const pattern = new RegExp(`\\b${escapeRegExp(name)}\\b`, 'g');
    result = result.replace(pattern, translated);
  }
  return result.replace(/\s&\s/g, ` ${AND_CONNECTOR[language]} `);
}

const PICKUP_OVERRIDES = {
  '2 Drivers (Goutham will arrange)': { te: '2 డ్రైవర్లు (గౌతమ్ ఏర్పాటు చేస్తారు)', hi: '2 ड्राइवर (गौतम व्यवस्था करेंगे)' },
  '1 Driver (Goutham will arrange)': { te: '1 డ్రైవర్ (గౌతమ్ ఏర్పాటు చేస్తారు)', hi: '1 ड्राइवर (गौतम व्यवस्था करेंगे)' },
};

export function translatePickup(raw, language) {
  if (language === 'en' || !raw) return raw;
  if (PICKUP_OVERRIDES[raw]) return PICKUP_OVERRIDES[raw][language];
  return translateName(raw, language); // solo pickup person (e.g. "Ani"); "CSN" falls back unchanged
}

export function translateVenue(text, language) {
  if (language === 'en' || !text) return text;
  return VENUE_TRANSLATIONS[text]?.[language] ?? text;
}

export function translateNote(text, language) {
  if (language === 'en' || !text) return text;
  return NOTE_TRANSLATIONS[text]?.[language] ?? text;
}

export function translateParty(text, language) {
  if (language === 'en' || !text) return text;
  return PARTY_TRANSLATIONS[text]?.[language] ?? text;
}

export function translateRoomType(text, language) {
  if (language === 'en' || !text) return text;
  return ROOM_TYPE_TRANSLATIONS[text]?.[language] ?? text;
}

// The quoted phrase in the check-in instructions isn't printed anywhere, so
// it's fully translated too, using a distinct ("party" rather than "side")
// phrasing to read as a specific group name rather than a generic faction.
const CHECKIN_PARTY_NAME_TRANSLATIONS = {
  Bride: { te: 'పెళ్లికూతురు పార్టీ', hi: 'दुल्हन पार्टी' },
  'Bride Groom': { te: 'వరుడి పార్టీ', hi: 'वर पार्टी' },
};

export function translateCheckInNote(note, language) {
  if (language === 'en' || !note) return note;
  const partyKey = note.startsWith('Bride Groom Party') ? 'Bride Groom' : 'Bride';
  const subject = PARTY_TRANSLATIONS[partyKey]?.[language];
  const quoted = CHECKIN_PARTY_NAME_TRANSLATIONS[partyKey]?.[language];
  if (!subject || !quoted) return note;
  if (language === 'te') return `${subject} వారు హోటల్ చెక్-ఇన్ కౌంటర్‌లో 'రొక్కం ${quoted}' అని చెప్పండి.`;
  if (language === 'hi') return `${subject} के लोग होटल चेक-इन काउंटर पर 'रोक्कम ${quoted}' कहें।`;
  return note;
}

// Wedding Day Plan — every event/details/note/responsibility text string
// currently in the sheet's "Wedding Day Plan" tab. Person names use
// translateName() instead (same dictionary as Rooms/Travel). Keyed flat
// (not per-field) since none of these strings collide in meaning across
// fields in the current sheet.
export const WDP_TEXT_TRANSLATIONS = {
  'Poojary Meeting': { te: 'పూజారి సమావేశం', hi: 'पुजारी से मुलाकात' },
  'Meeting with Poojary': { te: 'పూజారితో సమావేశం', hi: 'पुजारी के साथ बैठक' },
  'Morning rituals': { te: 'ఉదయం పూజా కార్యక్రమాలు', hi: 'सुबह की रस्में' },
  'Morning Preparation': { te: 'ఉదయం సన్నాహాలు', hi: 'सुबह की तैयारी' },
  'Preparations begin': { te: 'సన్నాహాలు మొదలవుతాయి', hi: 'तैयारियाँ शुरू' },
  'Venkateswara Swamy Deepa Aaradhana': { te: 'వేంకటేశ్వర స్వామి దీప ఆరాధన', hi: 'वेंकटेश्वर स्वामी दीप आराधना' },
  'Followed by Satyanarayana Swamy Vratham': { te: 'తర్వాత సత్యనారాయణ స్వామి వ్రతం', hi: 'उसके बाद सत्यनारायण स्वामी व्रत' },
  'Satyanarayana Swamy Vratham': { te: 'సత్యనారాయణ స్వామి వ్రతం', hi: 'सत्यनारायण स्वामी व्रत' },
  'Expected to conclude around 7:00 AM': { te: 'సుమారు ఉదయం 7:00 గంటలకు ముగియవచ్చు', hi: 'लगभग सुबह 7:00 बजे समाप्त होने की संभावना' },
  'Sannai Melam': { te: 'సన్నాయి మేళం', hi: 'सन्नई मेलम' },
  'Rajani to arrange': { te: 'రజని ఏర్పాటు చేస్తారు', hi: 'रजनी व्यवस्था करेंगी' },
  Task: { te: 'పని', hi: 'कार्य' },
  'Rajani to confirm': { te: 'రజని నిర్ధారిస్తారు', hi: 'रजनी पुष्टि करेंगी' },
  Samanam: { te: 'సామాను', hi: 'पूजा सामग्री' },
  'Purohit will bring': { te: 'పురోహితుడు తీసుకువస్తారు', hi: 'पुरोहित लाएँगे' },
  'Flowers, Cow Milk, Banana, Tamalapaku, Tulasi Mala': {
    te: 'పూలు, ఆవు పాలు, అరటిపండ్లు, తమలపాకు, తులసి మాల',
    hi: 'फूल, गाय का दूध, केला, पान के पत्ते, तुलसी माला',
  },
  'Praveen (office boy) to arrange': { te: 'ప్రవీణ్ (సహాయకుడు) ఏర్పాటు చేస్తారు', hi: 'प्रवीण (सहायक) व्यवस्था करेंगे' },
  'Travel to Vinukonda': { te: 'వినుకొండకు ప్రయాణం', hi: 'विनुकोंडा की यात्रा' },
  'Praveen and Mani': { te: 'ప్రవీణ్ మరియు మణి', hi: 'प्रवीण और मणि' },
  Kallagollu: { te: 'కాళ్ళగొల్లు', hi: 'कल्लगोल्लु' },
  'Traditional toe/nail ceremony; mostly ends by 7:15–7:30 AM': {
    te: 'సాంప్రదాయ పాద/గోరు కార్యక్రమం; సాధారణంగా 7:15–7:30 AMకి ముగుస్తుంది',
    hi: 'पारंपरिक पैर/नाखून रस्म; आमतौर पर 7:15–7:30 AM तक समाप्त',
  },
  Mangali: { te: 'మంగలి', hi: 'मंगली (पारंपरिक वादक)' },
  'Bride Kalyanam Bottu': { te: 'వధువు కళ్యాణం బొట్టు', hi: 'दुल्हन का कल्याणम बोट्टू (तिलक)' },
  "After the bride's bath": { te: 'వధువు స్నానం తర్వాత', hi: 'दुल्हन के स्नान के बाद' },
  Lunch: { te: 'భోజనం', hi: 'दोपहर का भोजन' },
  'Afternoon meal; Kesava Rao – coordination': { te: 'మధ్యాహ్న భోజనం; కేశవరావు – సమన్వయం', hi: 'दोपहर का भोजन; केशव राव – समन्वय' },
  'Prasanna and Swamy Naidu Arrive': { te: 'ప్రసన్న మరియు స్వామి నాయుడు రాక', hi: 'प्रसन्न और स्वामी नायडू का आगमन' },
  'Reach A Convention by the time the groom arrives': {
    te: 'వరుడు వచ్చేలోపు A Convention చేరుకోవాలి',
    hi: 'वर के आने तक A Convention पहुँचना',
  },
  Suitcase: { te: 'సూట్‌కేస్', hi: 'सूटकेस' },
  'Prasanna to carry the suitcase': { te: 'ప్రసన్న సూట్‌కేస్ తీసుకువెళ్తారు', hi: 'प्रसन्न सूटकेस लेकर जाएँगे' },
  'Priya and Siree Arrive': { te: 'ప్రియ మరియు శ్రీ రాక', hi: 'प्रिया और श्री का आगमन' },
  'Should be present at A Convention': { te: 'A Conventionలో ఉండాలి', hi: 'A Convention में उपस्थित रहें' },
  Edurukolu: { te: 'ఎదురుకోలు', hi: 'एदुरुकोलु' },
  "Traditional welcoming ceremony of the groom's party": {
    te: 'వరుడి పార్టీని స్వాగతించే సాంప్రదాయ కార్యక్రమం',
    hi: 'वर पक्ष का पारंपरिक स्वागत समारोह',
  },
  'Edurukolu – Welcoming Team': { te: 'ఎదురుకోలు – స్వాగత బృందం', hi: 'एदुरुकोलु – स्वागत दल' },
  'Prasanna, Praveen, Swamy Naidu, Babu, Mani, Kiran, CSN, Naveen': {
    te: 'ప్రసన్న, ప్రవీణ్, స్వామి నాయుడు, బాబు, మణి, కిరణ్, CSN, నవీన్',
    hi: 'प्रसन्न, प्रवीण, स्वामी नायडू, बाबू, मणि, किरण, CSN, नवीन',
  },
  "Groom's side must arrange 9 people. Rajani to communicate this requirement to Maha Lakshmi garu.": {
    te: 'వరుడి పక్షం వారు 9 మందిని ఏర్పాటు చేయాలి. ఈ అవసరాన్ని రజని మహాలక్ష్మి గారికి తెలియజేస్తారు.',
    hi: 'वर पक्ष को 9 लोगों की व्यवस्था करनी होगी। रजनी यह आवश्यकता महालक्ष्मी जी को बताएँगी।',
  },
  'Evening and wedding ceremonies': { te: 'సాయంత్రం మరియు వివాహ కార్యక్రమాలు', hi: 'शाम और विवाह समारोह' },
  'Pradhanam + Gauri Puja': { te: 'ప్రధానం + గౌరీ పూజ', hi: 'प्रधानम + गौरी पूजा' },
  'Wedding rituals': { te: 'వివాహ పూజా కార్యక్రమాలు', hi: 'विवाह की रस्में' },
  'Priya Saree Change': { te: 'ప్రియ చీర మార్పు', hi: 'प्रिया की साड़ी बदलना' },
  'Bride changes saree': { te: 'వధువు చీర మార్చుకుంటారు', hi: 'दुल्हन साड़ी बदलेंगी' },
  'Jeelakarra Bellam': { te: 'జీలకర్ర బెల్లం', hi: 'जीलकर्रा बेल्लम' },
  'Cumin and jaggery ritual': { te: 'జీలకర్ర-బెల్లం కార్యక్రమం', hi: 'जीरा-गुड़ की रस्म' },
  Mangalyadharana: { te: 'మంగళ్యధారణ', hi: 'मंगल्यधारण' },
  'Tying of the sacred thread': { te: 'మంగళసూత్రం కట్టడం', hi: 'मंगलसूत्र बांधना' },
  'Saree Change': { te: 'చీర మార్పు', hi: 'साड़ी बदलना' },
  "Bride's saree change": { te: 'వధువు చీర మార్పు', hi: 'दुल्हन की साड़ी बदलना' },
  Talambralu: { te: 'తలంబ్రాలు', hi: 'तलंब्रालु' },
  'Traditional wedding ritual': { te: 'సాంప్రదాయ వివాహ కార్యక్రమం', hi: 'पारंपरिक विवाह रस्म' },
  'Arundhati Nakshatram': { te: 'అరుంధతీ నక్షత్రం', hi: 'अरुंधती नक्षत्र' },
  'Star viewing; visible at the bottom right': { te: 'నక్షత్ర దర్శనం; కుడి దిగువ వైపు కనిపిస్తుంది', hi: 'तारा दर्शन; नीचे दाईं ओर दिखाई देता है' },
  'Wedding-day responsibilities': { te: 'వివాహ దినం బాధ్యతలు', hi: 'शादी के दिन की ज़िम्मेदारियाँ' },
  'Gifts coordination': { te: 'బహుమతుల సమన్వయం', hi: 'उपहार समन्वय' },
  'Pradhanam box in-charge; hand over to Poojary and sit near the Poojary': {
    te: 'ప్రధానం పెట్టె బాధ్యత; పూజారికి అందజేసి పూజారి పక్కన కూర్చోవాలి',
    hi: 'प्रधानम पेटी प्रभारी; पुजारी को सौंपकर पुजारी के पास बैठें',
  },
  "Sreekar's assistant": { te: 'శ్రీకర్ సహాయకుడు', hi: 'श्रीकर के सहायक' },
  "Priya's assistant": { te: 'ప్రియ సహాయకురాలు', hi: 'प्रिया की सहायक' },
  'Assist the Panthulu': { te: 'పంతులుకు సహాయం చేయాలి', hi: 'पंतुलु की सहायता करें' },
};

export function translateWdpText(text, language) {
  if (language === 'en' || !text) return text;
  return WDP_TEXT_TRANSLATIONS[text]?.[language] ?? text;
}

const MONTH_INDEX = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
const LOCALE_BY_LANGUAGE = { te: 'te-IN', hi: 'hi-IN' };

// Parses the Travel tab's free-text dates ("Nov 15 (Sun)", "Nov 27 (Fri),
// Morning", "Nov 23 (Mon) 12:30pm") well enough to re-render the weekday +
// month natively per language via Intl, instead of a hand-maintained
// dictionary — robust to any date, and any trailing note gets translated
// too if it's a known time-of-day phrase (falls back to itself otherwise,
// e.g. a literal clock time like "12:30pm").
export function translateTravelDate(raw, language, translateTimePhrase) {
  if (language === 'en' || !raw) return raw;
  const locale = LOCALE_BY_LANGUAGE[language];
  if (!locale) return raw;

  const match = raw.match(/^([A-Za-z]{3,9})\s+(\d{1,2})\s*(?:\([^)]*\))?\s*(.*)$/);
  if (!match) return raw;
  const [, monthText, dayText, rest] = match;
  const monthIndex = MONTH_INDEX[monthText.slice(0, 3).toLowerCase()];
  if (monthIndex == null) return raw;

  const date = new Date(Date.UTC(2026, monthIndex, parseInt(dayText, 10)));
  const formatted = new Intl.DateTimeFormat(locale, { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(date);

  const trailingRaw = rest.replace(/^,\s*/, '').trim();
  if (!trailingRaw) return formatted;
  const trailing = translateTimePhrase ? translateTimePhrase(trailingRaw, language) : trailingRaw;
  return `${formatted}, ${trailing}`;
}

// Same Intl-based approach for the Wedding Day Plan page's day-divider
// headings — see parseWeddingDayPlan() in server/sheetSync.js, which
// supplies the real dateKey alongside the (English) heading text.
export function translateDayHeading(day, language) {
  if (language === 'en' || !day.dateKey) return day.heading;
  const locale = LOCALE_BY_LANGUAGE[language];
  if (!locale) return day.heading;
  const [year, month, dayNum] = day.dateKey.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, dayNum));
  return new Intl.DateTimeFormat(locale, { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(date);
}
