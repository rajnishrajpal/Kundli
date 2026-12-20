// ==========================================================================
// INDUS KUNDLI APP — MAIN COORDINATOR & APPLICATION LOGIC (app.js)
// ==========================================================================

let currentChartData = null;
let currentChartStyle = "north";
let currentVargaMethod = "parashara";
let d1RotatedBhava = 1;
let d9RotatedBhava = 1;

const RASHIS = [
  { id: 1, name: "Aries", sanskrit: "Mesha", short: "Ar", lord: "Mars", element: "Fire", quality: "Movable" },
  { id: 2, name: "Taurus", sanskrit: "Vrishabha", short: "Ta", lord: "Venus", element: "Earth", quality: "Fixed" },
  { id: 3, name: "Gemini", sanskrit: "Mithuna", short: "Ge", lord: "Mercury", element: "Air", quality: "Dual" },
  { id: 4, name: "Cancer", sanskrit: "Karka", short: "Cn", lord: "Moon", element: "Water", quality: "Movable" },
  { id: 5, name: "Leo", sanskrit: "Simha", short: "Le", lord: "Sun", element: "Fire", quality: "Fixed" },
  { id: 6, name: "Virgo", sanskrit: "Kanya", short: "Vi", lord: "Mercury", element: "Earth", quality: "Dual" },
  { id: 7, name: "Libra", sanskrit: "Tula", short: "Li", lord: "Venus", element: "Air", quality: "Movable" },
  { id: 8, name: "Scorpio", sanskrit: "Vrischika", short: "Sc", lord: "Mars", element: "Water", quality: "Fixed" },
  { id: 9, name: "Sagittarius", sanskrit: "Dhanu", short: "Sg", lord: "Jupiter", element: "Fire", quality: "Dual" },
  { id: 10, name: "Capricorn", sanskrit: "Makara", short: "Cp", lord: "Saturn", element: "Earth", quality: "Movable" },
  { id: 11, name: "Aquarius", sanskrit: "Kumbha", short: "Aq", lord: "Saturn", element: "Air", quality: "Fixed" },
  { id: 12, name: "Pisces", sanskrit: "Meena", short: "Pi", lord: "Jupiter", element: "Water", quality: "Dual" }
];

const NAKSHATRAS = [
  { id: 1, name: "Ashwini", lord: "Ketu", years: 7 },
  { id: 2, name: "Bharani", lord: "Venus", years: 20 },
  { id: 3, name: "Krittika", lord: "Sun", years: 6 },
  { id: 4, name: "Rohini", lord: "Moon", years: 10 },
  { id: 5, name: "Mrigashira", lord: "Mars", years: 7 },
  { id: 6, name: "Ardra", lord: "Rahu", years: 18 },
  { id: 7, name: "Punarvasu", lord: "Jupiter", years: 16 },
  { id: 8, name: "Pushya", lord: "Saturn", years: 19 },
  { id: 9, name: "Ashlesha", lord: "Mercury", years: 17 },
  { id: 10, name: "Magha", lord: "Ketu", years: 7 },
  { id: 11, name: "Purva Phalguni", lord: "Venus", years: 20 },
  { id: 12, name: "Uttara Phalguni", lord: "Sun", years: 6 },
  { id: 13, name: "Hasta", lord: "Moon", years: 10 },
  { id: 14, name: "Chitra", lord: "Mars", years: 7 },
  { id: 15, name: "Swati", lord: "Rahu", years: 18 },
  { id: 16, name: "Vishakha", lord: "Jupiter", years: 16 },
  { id: 17, name: "Anuradha", lord: "Saturn", years: 19 },
  { id: 18, name: "Jyeshtha", lord: "Mercury", years: 17 },
  { id: 19, name: "Mula", lord: "Ketu", years: 7 },
  { id: 20, name: "Purva Ashadha", lord: "Venus", years: 20 },
  { id: 21, name: "Uttara Ashadha", lord: "Sun", years: 6 },
  { id: 22, name: "Shravana", lord: "Moon", years: 10 },
  { id: 23, name: "Dhanishta", lord: "Mars", years: 7 },
  { id: 24, name: "Shatabhisha", lord: "Rahu", years: 18 },
  { id: 25, name: "Purva Bhadrapada", lord: "Jupiter", years: 16 },
  { id: 26, name: "Uttara Bhadrapada", lord: "Saturn", years: 19 },
  { id: 27, name: "Revati", lord: "Mercury", years: 17 }
];

const DASHA_ORDER = ["Ketu", "Venus", "Sun", "Moon", "Mars", "Rahu", "Jupiter", "Saturn", "Mercury"];
const DASHA_YEARS = { Ketu: 7, Venus: 20, Sun: 6, Moon: 10, Mars: 7, Rahu: 18, Jupiter: 16, Saturn: 19, Mercury: 17 };

const EXALTATION = {
  Sun: { sign: 1, deepDeg: 10 },
  Moon: { sign: 2, deepDeg: 3 },
  Mars: { sign: 10, deepDeg: 28 },
  Mercury: { sign: 6, deepDeg: 15 },
  Jupiter: { sign: 4, deepDeg: 5 },
  Venus: { sign: 12, deepDeg: 27 },
  Saturn: { sign: 7, deepDeg: 20 },
  Rahu: { sign: 2, deepDeg: 15 },
  Ketu: { sign: 8, deepDeg: 15 }
};

const DEBILITATION = {
  Sun: { sign: 7, deepDeg: 10 },
  Moon: { sign: 8, deepDeg: 3 },
  Mars: { sign: 4, deepDeg: 28 },
  Mercury: { sign: 12, deepDeg: 15 },
  Jupiter: { sign: 10, deepDeg: 5 },
  Venus: { sign: 6, deepDeg: 27 },
  Saturn: { sign: 1, deepDeg: 20 },
  Rahu: { sign: 8, deepDeg: 15 },
  Ketu: { sign: 2, deepDeg: 15 }
};

const OWN_SIGNS = {
  Sun: [5],
  Moon: [4],
  Mars: [1, 8],
  Mercury: [3, 6],
  Jupiter: [9, 12],
  Venus: [2, 7],
  Saturn: [10, 11],
  Rahu: [11],
  Ketu: [8]
};

const SHASHTIAMSA_DEVATAS = [
  { name: "Ghora", nature: "Ashubha", desc: "Terrible, dread and sudden peril" },
  { name: "Rakshasa", nature: "Ashubha", desc: "Demonic, destructive tendencies" },
  { name: "Deva", nature: "Shubha", desc: "Divine grace, righteousness and virtue" },
  { name: "Kubera", nature: "Shubha", desc: "Lord of wealth and material abundance" },
  { name: "Yaksha", nature: "Shubha", desc: "Mystical guardian of subterranean treasures" },
  { name: "Kinnara", nature: "Shubha", desc: "Celestial musician, artistic harmony" },
  { name: "Bhrashta", nature: "Ashubha", desc: "Fallen, loss of honor and moral prestige" },
  { name: "Kulaghna", nature: "Ashubha", desc: "Ruin or disruption of ancestral lineage" },
  { name: "Garala", nature: "Ashubha", desc: "Poisonous, bitter and toxic experiences" },
  { name: "Vahni", nature: "Ashubha", desc: "Fiery, intense trials and consuming obstacles" },
  { name: "Maya", nature: "Ashubha", desc: "Illusion, deceptive appearances, glamour" },
  { name: "Purishaka", nature: "Ashubha", desc: "Impurity, debasing associations" },
  { name: "Apampati", nature: "Shubha", desc: "Lord Varuna, flow of vital resources" },
  { name: "Marutvan", nature: "Shubha", desc: "Deity of swift vitality, energetic enterprise" },
  { name: "Kaala", nature: "Ashubha", desc: "Time's inescapable reckoning and delay" },
  { name: "Sarpa", nature: "Ashubha", desc: "Serpentine venom, jealousy and intrigue" },
  { name: "Amrita", nature: "Shubha", desc: "Nectar of rejuvenation and longevity" },
  { name: "Indu", nature: "Shubha", desc: "Luminous moon, soothing domestic comfort" },
  { name: "Mridu", nature: "Shubha", desc: "Gentle compassion, amiable social disposition" },
  { name: "Komala", nature: "Shubha", desc: "Delicate aesthetic sensitivity, grace" },
  { name: "Heramba", nature: "Shubha", desc: "Lord Ganesha, vanquisher of all obstacles" },
  { name: "Brahma", nature: "Shubha", desc: "Cosmic creator, innovative intellect" },
  { name: "Vishnu", nature: "Shubha", desc: "Cosmic preserver, righteous prosperity" },
  { name: "Maheshwara", nature: "Shubha", desc: "Lord Shiva, supreme spiritual transformation" },
  { name: "Deva", nature: "Shubha", desc: "Celestial illumination and virtue" },
  { name: "Aardra", nature: "Shubha", desc: "Moistening compassion and spiritual fertility" },
  { name: "Kalinasana", nature: "Shubha", desc: "Destruction of conflict and litigation" },
  { name: "Kshiteesa", nature: "Shubha", desc: "Ruler of lands, stability and authority" },
  { name: "Kamalakara", nature: "Shubha", desc: "Lotus lake, abundance of Sri Lakshmi" },
  { name: "Gulika", nature: "Ashubha", desc: "Son of Saturn, heavy karmic sorrow and burden" },
