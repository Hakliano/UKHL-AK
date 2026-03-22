/**
 * Windsor Spitfires — klubová data (název dle ukhl-data: Windsort)
 */
window.CLUB_SITE_DATA = {
  logo: "https://haklweb.b-cdn.net/UKHL/windsort.png",

  club: {
    name: "Windsort Spitfires",
    brandSub: "Hokejový klub",
    heroEyebrow: "Hokejový klub · sezóna v plném proudu",
    tagline:
      "Novinky ze šatny, výsledky a nadcházející zápasy — v barvách, které na ledě poznáš na první pohled.",
    pills: [
      { label: "Generální manažer", value: "—" },
      { label: "Hlavní sponzor", value: "—" },
    ],
    fanshopLead:
      "Fanshop a fotografie výhradně tohoto klubu zatím připravujeme — produkty a snímky doplníte v souboru js/data.js.",
    galleryLead:
      "Fotogalerie je zatím prázdná; vlastní fotky klubu doplníte v poli gallery v js/data.js (nepoužívejte materiály jiných týmů).",
    footerName: "Windsort Spitfires",
    footerClubLine: "Klub MHL · oficiální stránky v rámci UKHL-AK.",
    sponsorName: "—",
    sponsorDetail: "Hlavní partner klubu",
  },

  merch: [],
  gallery: [],

  matches: [
    { date: "2026-02-18", home: "Windsort Spitfires", away: "London Knights", score: "4 : 3", type: "past" },
    { date: "2026-02-22", home: "Hamilton Bulldogs", away: "Windsort Spitfires", score: "2 : 5", type: "past" },
    { date: "2026-02-25", home: "Windsort Spitfires", away: "Saskatoon Blades", score: "3 : 3", type: "past" },
    { date: "2026-03-01", home: "Medicine Hat Tigers", away: "Windsort Spitfires", score: "1 : 4", type: "past" },
    { date: "2026-03-05", home: "Windsort Spitfires", away: "Itsokitna Lions", score: "6 : 2", type: "past" },
    { date: "2026-03-10", home: "Hamilton Bulldogs", away: "Windsort Spitfires", score: "2 : 2", type: "past" },
    { date: "2026-03-14", home: "Windsort Spitfires", away: "Sherbrooke Phoenix", score: "5 : 1", type: "past" },
    { date: "2026-03-18", home: "Princ Albert Reiders", away: "Windsort Spitfires", score: "0 : 3", type: "past" },
    { date: "2026-03-24", home: "Itsokitna Lions", away: "Windsort Spitfires", score: null, type: "future" },
    { date: "2026-03-29", home: "Montreal Capitals", away: "Windsort Spitfires", score: null, type: "future" },
    { date: "2026-04-02", home: "Windsort Spitfires", away: "Kelowna Vikings", score: null, type: "future" },
    { date: "2026-04-08", home: "Brandon Wheat Kings", away: "Windsort Spitfires", score: null, type: "future" },
  ],

  news: [
    {
      title: "Spitfires drží tempo",
      date: "2026-03-18",
      excerpt: "Vyrovnané výkony — tým sbírá body před play-off.",
    },
    {
      title: "Příprava arény",
      date: "2026-03-12",
      excerpt: "Servis ledu a šatna jedou naplno.",
    },
    {
      title: "Fanshop v přípravě",
      date: "2026-03-08",
      excerpt: "Domácí sortiment doplníte ve fanshopu na těchto stránkách.",
    },
  ],

  roster: {
    forwardLabel: "Útočníci / křídla",
    defenseLabel: "Obránci (OO / DO)",
    goalieLabel: "Brankáři",
    forwards: [
      { pos: "SU", first: "Jack", last: "Thompson", num: 17, state: "ABA" },
      { pos: "LK", first: "Ondřej", last: "Černý", num: 24, state: "CZE" },
      { pos: "PK", first: "Lukas", last: "Weber", num: 7, state: "GER" },
      { pos: "SU", first: "Cole", last: "Richardson", num: 88, state: "ABA" },
      { pos: "LK", first: "Roman", last: "Pospíšil", num: 19, state: "SVK" },
      { pos: "PK", first: "David", last: "Špaček", num: 3, state: "CZE" },
      { pos: "SU", first: "Ethan", last: "Collins", num: 91, state: "ABA" },
      { pos: "LK", first: "Mikko", last: "Virtanen", num: 28, state: "FIN" },
      { pos: "PK", first: "Andrei", last: "Volkov", num: 55, state: "RUS" },
      { pos: "SU", first: "Tyler", last: "Hughes", num: 14, state: "ABA" },
      { pos: "LK", first: "Jakub", last: "Krejčí", num: 9, state: "CZE" },
      { pos: "SU", first: "Ryan", last: "Bell", num: 20, state: "ABA" },
      { pos: "PK", first: "Patrik", last: "Němec", num: 6, state: "CZE" },
      { pos: "SU", first: "Daniel", last: "Kuusela", num: 25, state: "FIN" },
      { pos: "LK", first: "Oliver", last: "Ekström", num: 32, state: "SWE" },
      { pos: "PK", first: "Tomáš", last: "Vondrák", num: 44, state: "CZE" },
      { pos: "SU", first: "Logan", last: "Murphy", num: 11, state: "ABA" },
      { pos: "LK", first: "Filip", last: "Král", num: 12, state: "CZE" },
    ],
    defense: [
      { pos: "OO", first: "Brandon", last: "Ellis", num: 30, state: "ABA" },
      { pos: "DO", first: "Sergei", last: "Makarov", num: 33, state: "RUS" },
      { pos: "OO", first: "Petr", last: "Konečný", num: 2, state: "CZE" },
      { pos: "DO", first: "Johan", last: "Lindström", num: 41, state: "SWE" },
      { pos: "OO", first: "Lucas", last: "Martin", num: 60, state: "ABA" },
      { pos: "DO", first: "Antti", last: "Lehtinen", num: 27, state: "FIN" },
    ],
    goalies: [
      { pos: "G", first: "Connor", last: "Walsh", num: 1, state: "ABA" },
      { pos: "G", first: "Jan", last: "Svoboda", num: 35, state: "CZE" },
    ],
  },
};
