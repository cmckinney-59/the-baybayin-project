export type BaybayinFontId =
  | "noto-sans"
  | "noto-serif"
  | "open-baybayin"
  | "baybayin-neue"
  | "tagalog-doctrina"
  | "baybayin-lopez"
  | "bikol-mintz"
  | "bisaya-hervas"
  | "stylized"
  | "tayo"
  | "bagwis"
  | "hiraya"
  | "mahiwaga"
  | "rounded"
  | "kasarinlan"
  | "taal"
  | "tagalogika"
  | "doctrina-lor"
  | "doctrina-lor-clear"
  | "tawbid"
  | "robotika"
  | "chochin"
  | "malibata-neue"
  | "matatas-one"
  | "nordenx-alemania"
  | "nordenx-alphabeta"
  | "nordenx-bern"
  | "nordenx-bloc"
  | "nordenx-bolats"
  | "nordenx-brush"
  | "nordenx-club"
  | "nordenx-damo"
  | "nordenx-divine"
  | "nordenx-doctrina"
  | "nordenx-gana"
  | "nordenx-impen"
  | "nordenx-jepoy"
  | "nordenx-kana"
  | "nordenx-kufic"
  | "nordenx-laso"
  | "nordenx-leets"
  | "nordenx-lopezmodern"
  | "nordenx-mckudlit"
  | "nordenx-mindoro"
  | "nordenx-modern"
  | "nordenx-mono"
  | "nordenx-print"
  | "nordenx-ringo"
  | "nordenx-round"
  | "nordenx-sinta"
  | "nordenx-sulat"
  | "nordenx-tanso"
  | "nordenx-tulsok"
  | "nordenx-varsitita"
  | "nordenx-varsitito";

export type BaybayinFont = {
  id: BaybayinFontId;
  label: string;
  /** CSS font-family name declared in font-faces.css */
  familyName: string;
  outputFontClass: string;
  /** Path under `src/assets/fonts/`. */
  downloadPath: string;
  downloadName: string;
  license: string;
  /** Display value for Fonts table Unicode column. */
  supportsUnicodeLabel: "Yes" | "No" | "Both";
  sample: string;
  creator?: string;
  /** Attribution / homepage for the font family. */
  sourceUrl?: string;
  /** When true, the user can toggle Latin-mapped vs Unicode output. */
  supportsUnicodeOption?: boolean;
  /** Always emit Unicode Tagalog code points (no Latin remap path). */
  unicodeOnly?: boolean;
  supportsXVowelKiller?: boolean;
  /** Hollow kudlit marks for e/o (Noto-style Unicode fonts). */
  supportsHollowKudlits?: boolean;
  /** Dedicated on-screen keyboard key for ra. */
  supportsRaKey?: boolean;
  /**
   * Vowel-killer character for a Latin-encoded font.
   * "+" is the usual mark. Some faces only draw "x" or "?".
   */
  latinVowelKiller?: "+" | "x" | "?";
  /** Draw the typed spelling in this face instead of rewriting it into syllables. */
  latinPassthrough?: boolean;
  /** This Unicode font has no ra, so ra is written with da. */
  raFallsBackToDa?: boolean;
};

export const BAYBAYIN_FONTS: BaybayinFont[] = [
  {
    id: "noto-sans",
    label: "Noto Sans Baybayin",
    familyName: "Noto Sans Baybayin",
    outputFontClass: "noto-sans-baybayin",
    downloadPath: "baybayin/NotoSansTagalog-Regular.ttf",
    downloadName: "NotoSansTagalog-Regular.ttf",
    license: "OFL",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    creator: "Google",
    sourceUrl: "https://fonts.google.com/noto/specimen/Noto+Sans+Tagalog",
    unicodeOnly: true,
    supportsHollowKudlits: true,
    supportsRaKey: true,
  },
  {
    id: "noto-serif",
    label: "Noto Serif Baybayin",
    familyName: "Noto Serif Baybayin",
    outputFontClass: "noto-serif-baybayin",
    downloadPath: "baybayin/NotoSerifTagalog/NotoSerifTagalog-Regular.ttf",
    downloadName: "NotoSerifTagalog-Regular.ttf",
    license: "OFL",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    creator: "Fredrick Brennan / Google Noto",
    sourceUrl: "https://github.com/ctrlcctrlv/Noto-Serif-Tagalog",
    unicodeOnly: true,
    supportsHollowKudlits: true,
    supportsRaKey: true,
  },
  {
    id: "open-baybayin",
    label: "OpenBaybayin",
    familyName: "OpenBaybayin",
    outputFontClass: "open-baybayin-font",
    downloadPath: "baybayin/OpenBaybayin/OpenBaybayin.otf",
    downloadName: "OpenBaybayin.otf",
    license: "OFL",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    creator: "Fredrick Brennan",
    sourceUrl: "https://github.com/ctrlcctrlv/OpenBaybayin",
    unicodeOnly: true,
    supportsHollowKudlits: true,
    supportsRaKey: true,
  },
  {
    id: "baybayin-neue",
    label: "Baybayin Neue",
    familyName: "Baybayin Neue",
    outputFontClass: "baybayin-neue-font",
    downloadPath: "baybayin/BaybayinNeue/BaybayinNeue-Regular.otf",
    downloadName: "BaybayinNeue-Regular.otf",
    license: "OFL",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    creator: "John Abila",
    sourceUrl: "https://github.com/JohnAbila/BaybayinNeue",
    unicodeOnly: true,
  },
  {
    id: "tagalog-doctrina",
    label: "Tagalog Doctrina 1593",
    familyName: "Baybayin",
    outputFontClass: "baybayin-font",
    downloadPath: "baybayin/TagDoc93.ttf",
    downloadName: "TagDoc93.ttf",
    license: "Free",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    unicodeOnly: true,
    creator: "Paul Morrow",
    sourceUrl: "http://www.paulmorrow.ca/fonts.htm",
  },
  {
    id: "baybayin-lopez",
    label: "Baybayin Lopez",
    familyName: "Baybayin Lopez",
    outputFontClass: "baybayin-lopez-font",
    downloadPath: "baybayin/PaulMorrow/BayLopez.ttf",
    downloadName: "BayLopez.ttf",
    license: "Free",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    unicodeOnly: true,
    creator: "Paul Morrow",
    sourceUrl: "http://www.paulmorrow.ca/fonts.htm",
  },
  {
    id: "bikol-mintz",
    label: "Bikol Mintz",
    familyName: "Bikol Mintz",
    outputFontClass: "bikol-mintz-font",
    downloadPath: "baybayin/PaulMorrow/BikMintz.ttf",
    downloadName: "BikMintz.ttf",
    license: "Free",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    unicodeOnly: true,
    creator: "Paul Morrow",
    sourceUrl: "http://www.paulmorrow.ca/fonts.htm",
  },
  {
    id: "bisaya-hervas",
    label: "Bisaya Hervás",
    familyName: "Bisaya Hervas",
    outputFontClass: "bisaya-hervas-font",
    downloadPath: "baybayin/PaulMorrow/BisHerv.ttf",
    downloadName: "BisHerv.ttf",
    license: "Free",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    unicodeOnly: true,
    creator: "Paul Morrow",
    sourceUrl: "http://www.paulmorrow.ca/fonts.htm",
  },
  {
    id: "stylized",
    label: "Tagalog Stylized",
    familyName: "Baybayin Stylized",
    outputFontClass: "baybayin-stylized-font",
    downloadPath: "baybayin/tagalog-stylized-font.zip",
    downloadName: "tagalog-stylized-font.zip",
    license: "Free",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    unicodeOnly: true,
    creator: "Paul Morrow",
    sourceUrl: "http://www.paulmorrow.ca/fonts.htm",
  },
  {
    id: "tayo",
    label: "Baybayin Tayo Handwriting",
    familyName: "Baybayin Tayo Handwriting",
    outputFontClass: "baybayin-tayo-font",
    downloadPath: "baybayin/Tayo/BaybayinBTB30.ttf",
    downloadName: "BaybayinBTB30.ttf",
    license: "OFL",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    unicodeOnly: true,
    creator: "Elijah Bayles",
    sourceUrl: "https://www.facebook.com/groups/BaybayinTayo/",
  },
  {
    id: "bagwis",
    label: "Bagwis Baybayin",
    familyName: "Bagwis Baybayin",
    outputFontClass: "bagwis-font",
    downloadPath: "baybayin/bagwis-baybayin-font.zip",
    downloadName: "bagwis-baybayin-font.zip",
    license: "Freeware",
    supportsUnicodeLabel: "No",
    sample: "Mbuhy+",
    creator: "EdeL (edelpona)",
    sourceUrl: "https://www.dafont.com/bagwis-baybayin.font",
    supportsXVowelKiller: true,
    supportsRaKey: true,
  },
  {
    id: "hiraya",
    label: "Hiraya Baybayin",
    familyName: "Hiraya_edl_b18x",
    outputFontClass: "hiraya-baybayin-font",
    downloadPath: "baybayin/Hiraya/Hiraya_Baybayin.ttf",
    downloadName: "Hiraya_Baybayin.ttf",
    license: "Freeware",
    supportsUnicodeLabel: "No",
    sample: "Mbuhy+",
    creator: "EdeL (edelpona)",
    sourceUrl: "https://www.dafont.com/hiraya-baybayin.font",
    supportsXVowelKiller: true,
  },
  {
    id: "mahiwaga",
    label: "Mahiwaga Baybayin",
    familyName: "Mahiwaga_baybayin_font",
    outputFontClass: "mahiwaga-baybayin-font",
    downloadPath: "baybayin/Mahiwaga/Mahiwaga_Baybayin_Font.ttf",
    downloadName: "Mahiwaga_Baybayin_Font.ttf",
    license: "Freeware",
    supportsUnicodeLabel: "No",
    sample: "Mbuhy+",
    creator: "EdeL (edelpona)",
    sourceUrl: "https://www.dafont.com/mahiwaga-baybayin.font",
    supportsXVowelKiller: true,
  },
  {
    id: "rounded",
    label: "Baybayin Rounded",
    familyName: "Baybayin Rounded",
    outputFontClass: "baybayin-rounded-font",
    downloadPath: "baybayin/Rounded/BaybayinRoundedRegular-3VXy.ttf",
    downloadName: "BaybayinRoundedRegular-3VXy.ttf",
    license: "Freeware",
    supportsUnicodeLabel: "No",
    sample: "Mbuhy?",
    latinVowelKiller: "?",
    creator: "Alvin Funelas",
    sourceUrl: "https://www.fontspace.com/baybayin-rounded-font-f30348",
  },
  {
    id: "kasarinlan",
    label: "Kasarinlan Baybayin",
    familyName: "Kasarinlan Baybayin Font",
    outputFontClass: "kasarinlan-baybayin-font",
    downloadPath: "baybayin/Kasarinlan/KasarinlanBaybayinFont-Regular.ttf",
    downloadName: "KasarinlanBaybayinFont-Regular.ttf",
    license: "Freeware",
    supportsUnicodeLabel: "No",
    sample: "Mbuhy?",
    latinVowelKiller: "?",
    creator: "Alvin Funelas",
    sourceUrl: "https://www.dafont.com/kasarinlan-baybayin.font",
  },
  {
    id: "taal",
    label: "TAAL",
    familyName: "TAAL",
    outputFontClass: "taal-baybayin-font",
    downloadPath: "baybayin/TAAL/TAAL.ttf",
    downloadName: "TAAL.ttf",
    license: "Personal use only",
    supportsUnicodeLabel: "No",
    sample: "Mbuhy+",
    creator: "Apulakan Siklab (Marthy Austria)",
    sourceUrl: "https://www.dafont.com/taal.font",
    supportsXVowelKiller: true,
  },
  {
    id: "tagalogika",
    label: "Tagalogika",
    familyName: "Tagalogika",
    outputFontClass: "tagalogika-font",
    downloadPath: "baybayin/Tagalogika/Tagalogika.ttf",
    downloadName: "Tagalogika.ttf",
    license: "Freeware",
    supportsUnicodeLabel: "No",
    sample: "Mabuhay",
    latinPassthrough: true,
    creator: "Gunarta",
    sourceUrl: "https://www.fontspace.com/tagalogika-font-f22087",
  },
  {
    id: "doctrina-lor",
    label: "Baybayin Doctrina (Lor)",
    familyName: "Baybayin Doctrina",
    outputFontClass: "baybayin-doctrina-lor-font",
    downloadPath: "baybayin/JohnrelLor/BaybayinDoctrina.otf",
    downloadName: "BaybayinDoctrina.otf",
    license: "Personal use only",
    supportsUnicodeLabel: "No",
    sample: "Mbuhyx",
    latinVowelKiller: "x",
    creator: "Johnrel Lor",
    sourceUrl: "https://www.dafont.com/baybayin-doctrina.font",
  },
  {
    id: "doctrina-lor-clear",
    label: "Baybayin Doctrina Clear",
    familyName: "BaybayinDoctrinaClear",
    outputFontClass: "baybayin-doctrina-clear-font",
    downloadPath: "baybayin/JohnrelLor/BaybayinDoctrinaClear.ttf",
    downloadName: "BaybayinDoctrinaClear.ttf",
    license: "Personal use only",
    supportsUnicodeLabel: "No",
    sample: "Mbuhyx",
    latinVowelKiller: "x",
    creator: "Johnrel Lor",
    sourceUrl: "https://www.dafont.com/baybayin-doctrina.font",
  },
  {
    id: "tawbid",
    label: "Tawbid Pilipinas",
    familyName: "Tawbid Pilipinas",
    outputFontClass: "tawbid-pilipinas-font",
    downloadPath: "baybayin/Tawbid/TawbidPilipinas21R.ttf",
    downloadName: "TawbidPilipinas21R.ttf",
    license: "Personal use only",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    unicodeOnly: true,
    creator: "Tawbid Baybayin / John Van Leyson",
    sourceUrl: "https://www.dafont.com/tawbid-pilipinas.font",
  },
  {
    id: "robotika",
    label: "Baybayin Robotika",
    familyName: "Baybayin Robotika",
    outputFontClass: "baybayin-robotika-font",
    downloadPath: "baybayin/BaybayinRobotika.ttf",
    downloadName: "BaybayinRobotika.ttf",
    license: "Free (personal & commercial)",
    supportsUnicodeLabel: "No",
    sample: "Mbuhy+",
    creator: "Lloyd Zapanta",
    sourceUrl: "https://lloydzapanta.gumroad.com/",
  },
  {
    id: "chochin",
    label: "Baybayin Chochin",
    familyName: "Baybayin Chochin",
    outputFontClass: "baybayin-chochin-font",
    downloadPath: "baybayin/BAYBAYIN CHOCHIN FREE_09242018.ttf",
    downloadName: "BaybayinChochin.ttf",
    license: "Freeware",
    supportsUnicodeLabel: "No",
    sample: "Mbuhy+",
    creator: "Lloyd Zapanta",
    sourceUrl: "https://lloydzapanta.gumroad.com/",
  },
  {
    id: "malibata-neue",
    label: "Malibata Neue",
    familyName: "Malibata Neue",
    outputFontClass: "malibata-neue-font",
    downloadPath: "baybayin/Malibata-Neue.zip",
    downloadName: "Malibata-Neue.zip",
    license: "CC BY-SA 3.0",
    supportsUnicodeLabel: "No",
    sample: "Mbuhy+",
    creator: "Aaron Amar",
    sourceUrl: "https://fontstruct.com/fontstructions/show/635926",
  },
  {
    id: "matatas-one",
    label: "Matatas One",
    familyName: "Matatas One",
    outputFontClass: "matatas-one-font",
    downloadPath: "baybayin/matatas_one.otf",
    downloadName: "matatas_one.otf",
    license: "Free (personal & commercial)",
    supportsUnicodeLabel: "No",
    sample: "Mbuhyx",
    latinVowelKiller: "x",
    creator: "Aaron Amar",
    sourceUrl: "https://aaronamar.gumroad.com/l/matatas1",
  },
  {
    id: "nordenx-alemania",
    label: "Baybayin Modern Alemania",
    familyName: "Baybayin Modern Alemania",
    outputFontClass: "baybayin-font-nordenx-alemania",
    downloadPath: "baybayin/Nordenx/BaybayinModern-Alemania.ttf",
    downloadName: "BaybayinModern-Alemania.ttf",
    license: "Personal use only",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    unicodeOnly: true,
    creator: "Norman de los Santos (Nordenx)",
    sourceUrl: "http://nordenx.blogspot.com/p/downloads.html",
  },
  {
    id: "nordenx-alphabeta",
    label: "Baybayin Modern Alphabeta",
    familyName: "Baybayin Modern Alpabeta",
    outputFontClass: "baybayin-font-nordenx-alphabeta",
    downloadPath: "baybayin/Nordenx/BaybayinModern-Alphabeta.ttf",
    downloadName: "BaybayinModern-Alphabeta.ttf",
    license: "Personal use only",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    unicodeOnly: true,
    creator: "Norman de los Santos (Nordenx)",
    sourceUrl: "http://nordenx.blogspot.com/p/downloads.html",
  },
  {
    id: "nordenx-bern",
    label: "Baybayin Modern Bern",
    familyName: "Baybayin Modern Bern",
    outputFontClass: "baybayin-font-nordenx-bern",
    downloadPath: "baybayin/Nordenx/BaybayinModern-Bern.ttf",
    downloadName: "BaybayinModern-Bern.ttf",
    license: "Personal use only",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    unicodeOnly: true,
    creator: "Norman de los Santos (Nordenx)",
    sourceUrl: "http://nordenx.blogspot.com/p/downloads.html",
  },
  {
    id: "nordenx-bloc",
    label: "Baybayin Modern Bloc",
    familyName: "Baybayin Modern Block",
    outputFontClass: "baybayin-font-nordenx-bloc",
    downloadPath: "baybayin/Nordenx/BaybayinModern-Bloc.ttf",
    downloadName: "BaybayinModern-Bloc.ttf",
    license: "Personal use only",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    unicodeOnly: true,
    creator: "Norman de los Santos (Nordenx)",
    sourceUrl: "http://nordenx.blogspot.com/p/downloads.html",
  },
  {
    id: "nordenx-bolats",
    label: "Baybayin Modern Bolats",
    familyName: "Baybayin Modern Bolats",
    outputFontClass: "baybayin-font-nordenx-bolats",
    downloadPath: "baybayin/Nordenx/BaybayinModern-Bolats.ttf",
    downloadName: "BaybayinModern-Bolats.ttf",
    license: "Personal use only",
    supportsUnicodeLabel: "No",
    sample: "Mbuhy+",
    creator: "Norman de los Santos (Nordenx)",
    sourceUrl: "http://nordenx.blogspot.com/p/downloads.html",
  },
  {
    id: "nordenx-brush",
    label: "Baybayin Modern Brush",
    familyName: "Baybayin Modern Brush 1",
    outputFontClass: "baybayin-font-nordenx-brush",
    downloadPath: "baybayin/Nordenx/BaybayinModern-Brush.ttf",
    downloadName: "BaybayinModern-Brush.ttf",
    license: "Personal use only",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    unicodeOnly: true,
    creator: "Norman de los Santos (Nordenx)",
    sourceUrl: "http://nordenx.blogspot.com/p/downloads.html",
  },
  {
    id: "nordenx-club",
    label: "Baybayin Modern Club",
    familyName: "Baybayin Modern Club",
    outputFontClass: "baybayin-font-nordenx-club",
    downloadPath: "baybayin/Nordenx/BaybayinModern-Club.ttf",
    downloadName: "BaybayinModern-Club.ttf",
    license: "Personal use only",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    unicodeOnly: true,
    creator: "Norman de los Santos (Nordenx)",
    sourceUrl: "http://nordenx.blogspot.com/p/downloads.html",
  },
  {
    id: "nordenx-damo",
    label: "Baybayin Modern Damo",
    familyName: "Baybayin Modern Damo",
    outputFontClass: "baybayin-font-nordenx-damo",
    downloadPath: "baybayin/Nordenx/BaybayinModern-Damo.ttf",
    downloadName: "BaybayinModern-Damo.ttf",
    license: "Personal use only",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    unicodeOnly: true,
    creator: "Norman de los Santos (Nordenx)",
    sourceUrl: "http://nordenx.blogspot.com/p/downloads.html",
  },
  {
    id: "nordenx-divine",
    label: "Baybayin Modern Divine",
    familyName: "Baybayin Modern Divine",
    outputFontClass: "baybayin-font-nordenx-divine",
    downloadPath: "baybayin/Nordenx/BaybayinModern-Divine.ttf",
    downloadName: "BaybayinModern-Divine.ttf",
    raFallsBackToDa: true,
    license: "Personal use only",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    unicodeOnly: true,
    creator: "Norman de los Santos (Nordenx)",
    sourceUrl: "http://nordenx.blogspot.com/p/downloads.html",
  },
  {
    id: "nordenx-doctrina",
    label: "Baybayin Modern Doctrina",
    familyName: "Baybayin Modern Doctrina",
    outputFontClass: "baybayin-font-nordenx-doctrina",
    downloadPath: "baybayin/Nordenx/BaybayinModern-Doctrina.ttf",
    downloadName: "BaybayinModern-Doctrina.ttf",
    license: "Personal use only",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    unicodeOnly: true,
    creator: "Norman de los Santos (Nordenx)",
    sourceUrl: "http://nordenx.blogspot.com/p/downloads.html",
  },
  {
    id: "nordenx-gana",
    label: "Baybayin Modern Gana",
    familyName: "Baybayin Modern Gana",
    outputFontClass: "baybayin-font-nordenx-gana",
    downloadPath: "baybayin/Nordenx/BaybayinModern-Gana.ttf",
    downloadName: "BaybayinModern-Gana.ttf",
    license: "Personal use only",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    unicodeOnly: true,
    creator: "Norman de los Santos (Nordenx)",
    sourceUrl: "http://nordenx.blogspot.com/p/downloads.html",
  },
  {
    id: "nordenx-impen",
    label: "Baybayin Modern Impen",
    familyName: "Baybayin Modern Impen",
    outputFontClass: "baybayin-font-nordenx-impen",
    downloadPath: "baybayin/Nordenx/BaybayinModern-Impen.ttf",
    downloadName: "BaybayinModern-Impen.ttf",
    license: "Personal use only",
    supportsUnicodeLabel: "No",
    sample: "Mbuhy+",
    creator: "Norman de los Santos (Nordenx)",
    sourceUrl: "http://nordenx.blogspot.com/p/downloads.html",
  },
  {
    id: "nordenx-jepoy",
    label: "Baybayin Modern Jepoy",
    familyName: "Baybayin Modern Jepoy",
    outputFontClass: "baybayin-font-nordenx-jepoy",
    downloadPath: "baybayin/Nordenx/BaybayinModern-Jepoy.ttf",
    downloadName: "BaybayinModern-Jepoy.ttf",
    license: "Personal use only",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    unicodeOnly: true,
    creator: "Norman de los Santos (Nordenx)",
    sourceUrl: "http://nordenx.blogspot.com/p/downloads.html",
  },
  {
    id: "nordenx-kana",
    label: "Baybayin Modern Kana",
    familyName: "Baybayin Modern Kana",
    outputFontClass: "baybayin-font-nordenx-kana",
    downloadPath: "baybayin/Nordenx/BaybayinModern-Kana.ttf",
    downloadName: "BaybayinModern-Kana.ttf",
    license: "Personal use only",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    unicodeOnly: true,
    creator: "Norman de los Santos (Nordenx)",
    sourceUrl: "http://nordenx.blogspot.com/p/downloads.html",
  },
  {
    id: "nordenx-kufic",
    label: "Baybayin Modern Kufic",
    familyName: "Baybayin Modern Kufic",
    outputFontClass: "baybayin-font-nordenx-kufic",
    downloadPath: "baybayin/Nordenx/BaybayinModern-Kufic.ttf",
    downloadName: "BaybayinModern-Kufic.ttf",
    license: "Personal use only",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    unicodeOnly: true,
    creator: "Norman de los Santos (Nordenx)",
    sourceUrl: "http://nordenx.blogspot.com/p/downloads.html",
  },
  {
    id: "nordenx-laso",
    label: "Baybayin Modern Laso",
    familyName: "Baybayin Modern Laso",
    outputFontClass: "baybayin-font-nordenx-laso",
    downloadPath: "baybayin/Nordenx/BaybayinModern-Laso.ttf",
    downloadName: "BaybayinModern-Laso.ttf",
    license: "Personal use only",
    supportsUnicodeLabel: "No",
    sample: "Mbuhy+",
    creator: "Norman de los Santos (Nordenx)",
    sourceUrl: "http://nordenx.blogspot.com/p/downloads.html",
  },
  {
    id: "nordenx-leets",
    label: "Baybayin Modern Leets",
    familyName: "Baybayin Modern Leets",
    outputFontClass: "baybayin-font-nordenx-leets",
    downloadPath: "baybayin/Nordenx/BaybayinModern-Leets.ttf",
    downloadName: "BaybayinModern-Leets.ttf",
    license: "Personal use only",
    supportsUnicodeLabel: "No",
    sample: "Mbuhy+",
    creator: "Norman de los Santos (Nordenx)",
    sourceUrl: "http://nordenx.blogspot.com/p/downloads.html",
  },
  {
    id: "nordenx-lopezmodern",
    label: "Baybayin Modern LopezModern",
    familyName: "Baybayin Modern LoCaNo",
    outputFontClass: "baybayin-font-nordenx-lopezmodern",
    downloadPath: "baybayin/Nordenx/BaybayinModern-LopezModern.otf",
    downloadName: "BaybayinModern-LopezModern.otf",
    license: "Personal use only",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    unicodeOnly: true,
    creator: "Norman de los Santos (Nordenx)",
    sourceUrl: "http://nordenx.blogspot.com/p/downloads.html",
  },
  {
    id: "nordenx-mckudlit",
    label: "Baybayin Modern McKudlit",
    familyName: "Baybayin Modern McKudlit",
    outputFontClass: "baybayin-font-nordenx-mckudlit",
    downloadPath: "baybayin/Nordenx/BaybayinModern-McKudlit.ttf",
    downloadName: "BaybayinModern-McKudlit.ttf",
    license: "Personal use only",
    supportsUnicodeLabel: "No",
    sample: "Mbuhy+",
    creator: "Norman de los Santos (Nordenx)",
    sourceUrl: "http://nordenx.blogspot.com/p/downloads.html",
  },
  {
    id: "nordenx-mindoro",
    label: "Baybayin Modern Mindoro",
    familyName: "Baybayin Modern Mindoro",
    outputFontClass: "baybayin-font-nordenx-mindoro",
    downloadPath: "baybayin/Nordenx/BaybayinModern-Mindoro.ttf",
    downloadName: "BaybayinModern-Mindoro.ttf",
    raFallsBackToDa: true,
    license: "Personal use only",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    unicodeOnly: true,
    creator: "Norman de los Santos (Nordenx)",
    sourceUrl: "http://nordenx.blogspot.com/p/downloads.html",
  },
  {
    id: "nordenx-modern",
    label: "Baybayin Modern Modern",
    familyName: "Baybayin Modern Script",
    outputFontClass: "baybayin-font-nordenx-modern",
    downloadPath: "baybayin/Nordenx/BaybayinModern-Modern.ttf",
    downloadName: "BaybayinModern-Modern.ttf",
    license: "Personal use only",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    unicodeOnly: true,
    creator: "Norman de los Santos (Nordenx)",
    sourceUrl: "http://nordenx.blogspot.com/p/downloads.html",
  },
  {
    id: "nordenx-mono",
    label: "Baybayin Modern Mono",
    familyName: "Baybayin Modern Mono",
    outputFontClass: "baybayin-font-nordenx-mono",
    downloadPath: "baybayin/Nordenx/BaybayinModern-Mono.ttf",
    downloadName: "BaybayinModern-Mono.ttf",
    license: "Personal use only",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    unicodeOnly: true,
    creator: "Norman de los Santos (Nordenx)",
    sourceUrl: "http://nordenx.blogspot.com/p/downloads.html",
  },
  {
    id: "nordenx-print",
    label: "Baybayin Modern Print",
    familyName: "Baybayin Modern Print",
    outputFontClass: "baybayin-font-nordenx-print",
    downloadPath: "baybayin/Nordenx/BaybayinModern-Print.ttf",
    downloadName: "BaybayinModern-Print.ttf",
    license: "Personal use only",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    unicodeOnly: true,
    creator: "Norman de los Santos (Nordenx)",
    sourceUrl: "http://nordenx.blogspot.com/p/downloads.html",
  },
  {
    id: "nordenx-ringo",
    label: "Baybayin Modern Ringo",
    familyName: "Baybayin Modern Ringo",
    outputFontClass: "baybayin-font-nordenx-ringo",
    downloadPath: "baybayin/Nordenx/BaybayinModern-Ringo.ttf",
    downloadName: "BaybayinModern-Ringo.ttf",
    license: "Personal use only",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    unicodeOnly: true,
    creator: "Norman de los Santos (Nordenx)",
    sourceUrl: "http://nordenx.blogspot.com/p/downloads.html",
  },
  {
    id: "nordenx-round",
    label: "Baybayin Modern Round",
    familyName: "Baybayin Modern Round",
    outputFontClass: "baybayin-font-nordenx-round",
    downloadPath: "baybayin/Nordenx/BaybayinModern-Round.ttf",
    downloadName: "BaybayinModern-Round.ttf",
    license: "Personal use only",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    unicodeOnly: true,
    creator: "Norman de los Santos (Nordenx)",
    sourceUrl: "http://nordenx.blogspot.com/p/downloads.html",
  },
  {
    id: "nordenx-sinta",
    label: "Baybayin Modern Sinta",
    familyName: "Baybayin Modern Sinta",
    outputFontClass: "baybayin-font-nordenx-sinta",
    downloadPath: "baybayin/Nordenx/BaybayinModern-Sinta.ttf",
    downloadName: "BaybayinModern-Sinta.ttf",
    raFallsBackToDa: true,
    license: "Personal use only",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    unicodeOnly: true,
    creator: "Norman de los Santos (Nordenx)",
    sourceUrl: "http://nordenx.blogspot.com/p/downloads.html",
  },
  {
    id: "nordenx-sulat",
    label: "Baybayin Modern Sulat",
    familyName: "Baybayin Modern Sulat",
    outputFontClass: "baybayin-font-nordenx-sulat",
    downloadPath: "baybayin/Nordenx/BaybayinModern-Sulat.ttf",
    downloadName: "BaybayinModern-Sulat.ttf",
    raFallsBackToDa: true,
    license: "Personal use only",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    unicodeOnly: true,
    creator: "Norman de los Santos (Nordenx)",
    sourceUrl: "http://nordenx.blogspot.com/p/downloads.html",
  },
  {
    id: "nordenx-tanso",
    label: "Baybayin Modern Tanso",
    familyName: "Baybayin Modern Tanso",
    outputFontClass: "baybayin-font-nordenx-tanso",
    downloadPath: "baybayin/Nordenx/BaybayinModern-Tanso.ttf",
    downloadName: "BaybayinModern-Tanso.ttf",
    license: "Personal use only",
    supportsUnicodeLabel: "Yes",
    sample: "ᜋᜊᜓᜑᜌ᜔",
    unicodeOnly: true,
    creator: "Norman de los Santos (Nordenx)",
    sourceUrl: "http://nordenx.blogspot.com/p/downloads.html",
  },
  {
    id: "nordenx-tulsok",
    label: "Baybayin Modern Tulsok",
    familyName: "Baybayin Modern Tulsok",
    outputFontClass: "baybayin-font-nordenx-tulsok",
    downloadPath: "baybayin/Nordenx/BaybayinModern-Tulsok.ttf",
    downloadName: "BaybayinModern-Tulsok.ttf",
    license: "Personal use only",
    supportsUnicodeLabel: "No",
    sample: "Mbuhy+",
    creator: "Norman de los Santos (Nordenx)",
    sourceUrl: "http://nordenx.blogspot.com/p/downloads.html",
  },
  {
    id: "nordenx-varsitita",
    label: "Baybayin Modern Varsitita",
    familyName: "Baybayin Modern Varsitita",
    outputFontClass: "baybayin-font-nordenx-varsitita",
    downloadPath: "baybayin/Nordenx/BaybayinModern-Varsitita.ttf",
    downloadName: "BaybayinModern-Varsitita.ttf",
    license: "Personal use only",
    supportsUnicodeLabel: "No",
    sample: "Mbuhy+",
    creator: "Norman de los Santos (Nordenx)",
    sourceUrl: "http://nordenx.blogspot.com/p/downloads.html",
  },
  {
    id: "nordenx-varsitito",
    label: "Baybayin Modern Varsitito",
    familyName: "Baybayin Modern Varsitito",
    outputFontClass: "baybayin-font-nordenx-varsitito",
    downloadPath: "baybayin/Nordenx/BaybayinModern-Varsitito.ttf",
    downloadName: "BaybayinModern-Varsitito.ttf",
    license: "Personal use only",
    supportsUnicodeLabel: "No",
    sample: "Mbuhy+",
    creator: "Norman de los Santos (Nordenx)",
    sourceUrl: "http://nordenx.blogspot.com/p/downloads.html",
  },
];

/** Fonts that expose the "Use Unicode" checkbox. */
export function baybayinSupportsUnicodeOption(fontId: BaybayinFontId): boolean {
  return !!getBaybayinFontById(fontId).supportsUnicodeOption;
}

/** Whether Baybayin output should use Unicode glyphs for the active font + option. */
export function baybayinUsesUnicodeOutput(
  fontId: BaybayinFontId,
  useUnicodeOption: boolean,
): boolean {
  const font = getBaybayinFontById(fontId);
  if (font.unicodeOnly) return true;
  if (baybayinSupportsUnicodeOption(fontId)) return useUnicodeOption;
  return false;
}

/** Character a Latin-encoded font uses to cancel a vowel. Empty when unused. */
export function baybayinLatinVowelKiller(
  fontId: BaybayinFontId,
  useXVowelKiller: boolean,
): string {
  const font = getBaybayinFontById(fontId);
  if (font.latinPassthrough) return "";
  if (font.latinVowelKiller === "x" || font.latinVowelKiller === "?") {
    return font.latinVowelKiller;
  }
  return useXVowelKiller ? "x" : "+";
}

export const DEFAULT_BAYBAYIN_FONT_ID: BaybayinFontId = "noto-sans";

export function getBaybayinFontById(id: BaybayinFontId): BaybayinFont {
  return BAYBAYIN_FONTS.find((font) => font.id === id) ?? BAYBAYIN_FONTS[0];
}

export function getBaybayinFontClass(id: BaybayinFontId): string {
  return getBaybayinFontById(id).outputFontClass;
}
