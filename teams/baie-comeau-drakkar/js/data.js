/**
 * Baie-Comeau Drakkar — klubová data
 */
window.CLUB_SITE_DATA = {
  logo: "https://haklweb.b-cdn.net/UKHL/baie%20comeau.png",

  club: {
    name: "Baie-Comeau Drakkar",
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
    footerName: "Baie-Comeau Drakkar",
    footerClubLine: "Klub MHL · oficiální stránky v rámci UKHL-AK.",
    sponsorName: "—",
    sponsorDetail: "Hlavní partner klubu",
  },

  merch: [],
  gallery: [],

  matches: [
    { date: "2026-02-18", home: "Baie-Comeau Drakkar", away: "Fredericton First Eagles", score: "4 : 3", type: "past" },
    { date: "2026-02-22", home: "Sherbrooke Phoenix", away: "Baie-Comeau Drakkar", score: "2 : 5", type: "past" },
    { date: "2026-02-25", home: "Baie-Comeau Drakkar", away: "Jonquière - Arvida - Chicoutimi Three Gates", score: "3 : 3", type: "past" },
    { date: "2026-03-01", home: "Rouyn-Noranda Huskies", away: "Baie-Comeau Drakkar", score: "1 : 4", type: "past" },
    { date: "2026-03-05", home: "Baie-Comeau Drakkar", away: "Halifax Fire Aeros", score: "6 : 2", type: "past" },
    { date: "2026-03-10", home: "Arcadie-Bathurst Titan", away: "Baie-Comeau Drakkar", score: "2 : 2", type: "past" },
    { date: "2026-03-14", home: "Baie-Comeau Drakkar", away: "Victoria Royals", score: "5 : 1", type: "past" },
    { date: "2026-03-18", home: "Kelowna Vikings", away: "Baie-Comeau Drakkar", score: "0 : 3", type: "past" },
    { date: "2026-03-25", home: "Baie-Comeau Drakkar", away: "Regina Pats", score: null, type: "future" },
    { date: "2026-03-29", home: "Montreal Capitals", away: "Baie-Comeau Drakkar", score: null, type: "future" },
    { date: "2026-04-02", home: "Baie-Comeau Drakkar", away: "London Knights", score: null, type: "future" },
    { date: "2026-04-08", home: "Brandon Wheat Kings", away: "Baie-Comeau Drakkar", score: null, type: "future" },
  ],

  news: [
    {
      title: "Drakkar v laufu",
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
      { pos: "SU", first: "Marc-André", last: "Pelletier", num: 27, state: "ABA" },
      { pos: "LK", first: "Tomáš", last: "Zajíček", num: 18, state: "CZE" },
      { pos: "PK", first: "Viktor", last: "Sidorov", num: 55, state: "RUS" },
      { pos: "SU", first: "Étienne", last: "Bouchard", num: 71, state: "ABA" },
      { pos: "LK", first: "Filip", last: "Konečný", num: 14, state: "CZE" },
      { pos: "PK", first: "Radim", last: "Holub", num: 6, state: "CZE" },
      { pos: "SU", first: "Nicolas", last: "Gervais", num: 90, state: "ABA" },
      { pos: "LK", first: "Elias", last: "Lindgren", num: 22, state: "SWE" },
      { pos: "PK", first: "Sergei", last: "Kovalchuk", num: 37, state: "RUS" },
      { pos: "SU", first: "Daniel", last: "Krupa", num: 11, state: "CZE" },
      { pos: "LK", first: "Patrik", last: "Hrubý", num: 28, state: "CZE" },
      { pos: "SU", first: "Mathieu", last: "Dufresne", num: 16, state: "ABA" },
      { pos: "PK", first: "Joonas", last: "Lehtinen", num: 52, state: "FIN" },
      { pos: "SU", first: "Lukáš", last: "Marek", num: 17, state: "CZE" },
      { pos: "LK", first: "Emil", last: "Nyberg", num: 9, state: "SWE" },
      { pos: "PK", first: "Jakub", last: "Švec", num: 4, state: "CZE" },
      { pos: "SU", first: "Olivier", last: "Caron", num: 44, state: "ABA" },
      { pos: "LK", first: "Martin", last: "Sládek", num: 23, state: "CZE" },
    ],
    defense: [
      { pos: "OO", first: "Philippe", last: "Tremblay", num: 31, state: "ABA" },
      { pos: "DO", first: "Pavel", last: "Černík", num: 12, state: "CZE" },
      { pos: "OO", first: "Igor", last: "Vasilev", num: 72, state: "RUS" },
      { pos: "DO", first: "Johan", last: "Eriksson", num: 40, state: "SWE" },
      { pos: "OO", first: "René", last: "Lacroix", num: 2, state: "ABA" },
      { pos: "DO", first: "Antti", last: "Koskinen", num: 50, state: "FIN" },
    ],
    goalies: [
      { pos: "G", first: "Samuel", last: "Fournier", num: 1, state: "ABA" },
      { pos: "G", first: "Michal", last: "Bláha", num: 39, state: "CZE" },
    ],
  },
};
