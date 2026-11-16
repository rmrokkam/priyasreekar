// Translations are a reasonable first draft, not reviewed by a native
// speaker — worth a proofread pass by a Telugu/Hindi speaker before guests
// see this page. "Rokkam" (the family name) is a proper noun and keeps the
// same name in every language, just transliterated into that language's
// script; venue names are also left untranslated.

export const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'te', label: 'తెలుగు' },
  { code: 'hi', label: 'हिन्दी' },
];

export const DEFAULT_LANGUAGE = 'en';

// "Rokkam Vari Pelli Sandadi" is Telugu for "Rokkam family's wedding
// celebration" — translated per language rather than kept as a fixed string.
export const WEDDING_TITLE = {
  en: 'Rokkam Family Wedding Celebration',
  te: 'రొక్కం వారి పెళ్లి సందడి',
  hi: 'रोक्कम परिवार का विवाह उत्सव',
};

export const UI_TEXT = {
  en: {
    eyebrow: "You're Invited",
    subtitle: 'Event Schedule',
    addFullCalendar: 'Add Full Schedule to Calendar',
    addCalendar: '+ Calendar',
    getDirections: 'Get Directions',
    onwards: 'onwards',
    chatButton: 'Ask a Question',
    chatTitle: 'Wedding Assistant',
    chatGreeting: "Hi! Ask me anything about the wedding schedule — I'm happy to help in English, Telugu, or Hindi.",
    chatPlaceholder: 'Type your question...',
    chatSend: 'Send',
    chatError: 'Something went wrong — please try again.',
    chatClose: 'Close',
    dressCode: 'Dress Code',
    men: 'Men',
    women: 'Women',
    girls: 'Girls',
    boys: 'Boys',
    food: 'Food',
    navSchedule: 'Schedule',
    navStay: 'Stay & Travel',
    roomsHeading: 'Room Assignments',
    travelHeading: 'Travel (Arrivals & Departures)',
    arrival: 'Arrival',
    departure: 'Departure',
    pickup: 'Pickup',
    lastUpdated: 'Last updated',
  },
  te: {
    eyebrow: 'మీకు ఆహ్వానం',
    subtitle: 'కార్యక్రమ షెడ్యూల్',
    addFullCalendar: 'పూర్తి షెడ్యూల్‌ను క్యాలెండర్‌కు జోడించండి',
    addCalendar: '+ క్యాలెండర్',
    getDirections: 'దిశలను పొందండి',
    onwards: 'నుండి',
    chatButton: 'ప్రశ్న అడగండి',
    chatTitle: 'వివాహ సహాయకుడు',
    chatGreeting: 'నమస్కారం! వివాహ షెడ్యూల్ గురించి ఏదైనా అడగండి — ఇంగ్లీష్, తెలుగు, హిందీలో సహాయం చేయగలను.',
    chatPlaceholder: 'మీ ప్రశ్నను టైప్ చేయండి...',
    chatSend: 'పంపండి',
    chatError: 'ఏదో తప్పు జరిగింది — దయచేసి మళ్లీ ప్రయత్నించండి.',
    chatClose: 'మూసివేయండి',
    dressCode: 'డ్రెస్ కోడ్',
    men: 'పురుషులు',
    women: 'స్త్రీలు',
    girls: 'అమ్మాయిలు',
    boys: 'అబ్బాయిలు',
    food: 'భోజనం',
    navSchedule: 'షెడ్యూల్',
    navStay: 'బస & ప్రయాణం',
    roomsHeading: 'గది కేటాయింపులు',
    travelHeading: 'ప్రయాణం (రాక & పోక)',
    arrival: 'రాక',
    departure: 'పోక',
    pickup: 'పికప్',
    lastUpdated: 'చివరిగా నవీకరించబడింది',
  },
  hi: {
    eyebrow: 'आपको आमंत्रित किया गया है',
    subtitle: 'कार्यक्रम अनुसूची',
    addFullCalendar: 'पूरा शेड्यूल कैलेंडर में जोड़ें',
    addCalendar: '+ कैलेंडर',
    getDirections: 'दिशा-निर्देश प्राप्त करें',
    onwards: 'से',
    chatButton: 'सवाल पूछें',
    chatTitle: 'विवाह सहायक',
    chatGreeting: 'नमस्ते! शादी के शेड्यूल के बारे में कुछ भी पूछें — मैं अंग्रेज़ी, तेलुगु और हिंदी में मदद कर सकता हूँ।',
    chatPlaceholder: 'अपना सवाल लिखें...',
    chatSend: 'भेजें',
    chatError: 'कुछ गड़बड़ हो गई — कृपया फिर से कोशिश करें।',
    chatClose: 'बंद करें',
    dressCode: 'ड्रेस कोड',
    men: 'पुरुष',
    women: 'महिलाएं',
    girls: 'लड़कियां',
    boys: 'लड़के',
    food: 'भोजन',
    navSchedule: 'शेड्यूल',
    navStay: 'ठहरना और यात्रा',
    roomsHeading: 'कमरा आवंटन',
    travelHeading: 'यात्रा (आगमन और प्रस्थान)',
    arrival: 'आगमन',
    departure: 'प्रस्थान',
    pickup: 'पिकअप',
    lastUpdated: 'आखिरी बार अपडेट किया गया',
  },
};

export const DAY_LABELS = {
  Thursday: { en: 'Thursday', te: 'గురువారం', hi: 'गुरुवार' },
  Friday: { en: 'Friday', te: 'శుక్రవారం', hi: 'शुक्रवार' },
  Saturday: { en: 'Saturday', te: 'శనివారం', hi: 'शनिवार' },
  Sunday: { en: 'Sunday', te: 'ఆదివారం', hi: 'रविवार' },
};

export const EVENT_TITLES = {
  'thu-lunch': { en: 'Lunch', te: 'భోజనం', hi: 'दोपहर का भोजन' },
  'thu-sangeet': { en: 'Sangeet', te: 'సంగీత్', hi: 'संगीत' },
  'fri-photoshoot': { en: 'Family Photoshoot', te: 'కుటుంబ ఫోటోషూట్', hi: 'पारिवारिक फोटोशूट' },
  'fri-lunch': { en: 'Lunch', te: 'భోజనం', hi: 'दोपहर का भोजन' },
  'fri-dinner': { en: 'Dinner', te: 'రాత్రి భోజనం', hi: 'रात्रि भोज' },
  'sat-haldi': { en: 'Haldi (Muhurtham)', te: 'పసుపు (ముహూర్తం)', hi: 'हल्दी (मुहूर्त)' },
  'sat-pellikuturu': { en: 'Pellikuturu', te: 'పెళ్లికూతురు', hi: 'पेल्लिकूतुरु' },
  'sat-lunch': { en: 'Lunch', te: 'భోజనం', hi: 'दोपहर का भोजन' },
  'sat-mehendi': { en: 'Mehendi', te: 'మెహందీ', hi: 'मेहंदी' },
  'sat-dinner': { en: 'Dinner', te: 'రాత్రి భోజనం', hi: 'रात्रि भोज' },
  'sun-vratam': { en: 'Vratam', te: 'వ్రతం', hi: 'व्रतम' },
  'sun-brunch': { en: 'Brunch', te: 'భోజనం', hi: 'दोपहर का भोजन' },
  'sun-wedding-event': {
    en: 'Wedding Event (Programme Begins)',
    te: 'వివాహ కార్యక్రమం (ప్రారంభం)',
    hi: 'विवाह समारोह (कार्यक्रम प्रारंभ)',
  },
  'sun-muhurtham': { en: 'Muhurtham', te: 'ముహూర్తం', hi: 'मुहूर्त' },
};
