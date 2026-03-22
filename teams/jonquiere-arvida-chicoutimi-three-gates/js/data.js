/**
 * Jonquière - Arvida - Chicoutimi Three Gates
 */
window.CLUB_SITE_DATA = {
  logo: "https://haklweb.b-cdn.net/UKHL/chicoutimi.png",

  club: {
    name: "Jonquière - Arvida - Chicoutimi Three Gates",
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
    footerName: "Jonquière - Arvida - Chicoutimi Three Gates",
    footerClubLine: "Klub MHL · oficiální stránky v rámci UKHL-AK.",
    sponsorName: "—",
    sponsorDetail: "Hlavní partner klubu",
  },

  merch: [],
  gallery: [],

  matches: [
    { date: "2026-02-18", home: "Jonquière - Arvida - Chicoutimi Three Gates", away: "Quebec Remparts", score: "4 : 3", type: "past" },
    { date: "2026-02-22", home: "Halifax Fire Aeros", away: "Jonquière - Arvida - Chicoutimi Three Gates", score: "2 : 5", type: "past" },
    { date: "2026-02-25", home: "Jonquière - Arvida - Chicoutimi Three Gates", away: "Sherbrooke Phoenix", score: "3 : 3", type: "past" },
    { date: "2026-03-01", home: "Brandon Wheat Kings", away: "Jonquière - Arvida - Chicoutimi Three Gates", score: "1 : 4", type: "past" },
    { date: "2026-03-05", home: "Jonquière - Arvida - Chicoutimi Three Gates", away: "Fredericton First Eagles", score: "6 : 2", type: "past" },
    { date: "2026-03-10", home: "Hamilton Bulldogs", away: "Jonquière - Arvida - Chicoutimi Three Gates", score: "2 : 2", type: "past" },
    { date: "2026-03-14", home: "Jonquière - Arvida - Chicoutimi Three Gates", away: "Kelowna Vikings", score: "5 : 1", type: "past" },
    { date: "2026-03-18", home: "London Knights", away: "Jonquière - Arvida - Chicoutimi Three Gates", score: "0 : 3", type: "past" },
    { date: "2026-03-25", home: "Jonquière - Arvida - Chicoutimi Three Gates", away: "Red Deer Rebels", score: null, type: "future" },
    { date: "2026-03-29", home: "Vancouver Giants", away: "Jonquière - Arvida - Chicoutimi Three Gates", score: null, type: "future" },
    { date: "2026-04-02", home: "Jonquière - Arvida - Chicoutimi Three Gates", away: "Regina Pats", score: null, type: "future" },
    { date: "2026-04-08", home: "Montreal Capitals", away: "Jonquière - Arvida - Chicoutimi Three Gates", score: null, type: "future" },
  ],

  news: [
    {
      title: "Domácí série pokračuje",
      date: "2026-03-18",
      excerpt: "Tým sbírá body v závěru základní části — děkujeme fanouškům za podporu.",
    },
    {
      title: "Příprava na play-off",
      date: "2026-03-12",
      excerpt: "Trenérský štáb ladí sestavu a speciální týmy před vyřazovacími boji.",
    },
    {
      title: "Fanshop v přípravě",
      date: "2026-03-08",
      excerpt: "Chystáme domácí sortiment — až bude hotový, objeví se ve fanshopu na těchto stránkách.",
    },
  ],

  roster: {
    forwardLabel: "Útočníci / křídla",
    defenseLabel: "Obránci (OO / DO)",
    goalieLabel: "Brankáři",
    forwards: [
      { pos: "SU", first: "Erik", last: "Kletton", num: 15, state: "ABA" },
      { pos: "PK", first: "Stan", last: "Wackquack", num: 91, state: "ABA" },
      { pos: "LK", first: "Dan", last: "Zenza", num: 6, state: "ABA" },
      { pos: "SU", first: "Herman", last: "Hund", num: 4, state: "GER" },
      { pos: "LK", first: "Tim", last: "Fonoly", num: 44, state: "USA" },
      { pos: "PK", first: "Bob", last: "Logmann", num: 10, state: "ABA" },
      { pos: "LK", first: "Johan", last: "Götersberg", num: 3, state: "SWE" },
      { pos: "SU", first: "George", last: "Zahrada", num: 24, state: "CZE" },
      { pos: "PK", first: "Kundi", last: "Alisson", num: 12, state: "ABA" },
      { pos: "SU", first: "Juan", last: "Baughmeister", num: 25, state: "ABA" },
      { pos: "PK", first: "Paul", last: "Jontoy", num: 20, state: "USA" },
      { pos: "PK", first: "Jarko", last: "Desladin", num: 65, state: "FIN" },
      { pos: "SU", first: "Scott", last: "Wolker", num: 13, state: "ABA" },
      { pos: "LK", first: "Cory", last: "Murphy", num: 82, state: "ABA" },
      { pos: "LK", first: "George", last: "Haji", num: 19, state: "USA" },
      { pos: "LK", first: "Steve", last: "Rug", num: 77, state: "GB" },
      { pos: "PK", first: "Johanes", last: "Glug", num: 26, state: "AUS" },
      { pos: "LK", first: "Adam", last: "Nijasisj", num: 32, state: "SWI" },
    ],
    defense: [
      { pos: "OO", first: "George", last: "Don", num: 34, state: "ABA" },
      { pos: "DO", first: "Bob", last: "Headmaker", num: 39, state: "USA" },
      { pos: "OO", first: "Sag", last: "Delejir", num: 79, state: "LAT" },
      { pos: "DO", first: "Ron", last: "Havloor", num: 11, state: "BOL" },
      { pos: "OO", first: "Adrian", last: "Monete", num: 90, state: "ABA" },
      { pos: "DO", first: "Hanu", last: "Siomienen", num: 49, state: "FIN" },
      { pos: "OO", first: "Turgay", last: "Zurbikov", num: 7, state: "KAZ" },
      { pos: "OO", first: "Frank", last: "Water", num: 16, state: "USA" },
      { pos: "OO", first: "Chris", last: "Webnode", num: 35, state: "ABA" },
    ],
    goalies: [
      { pos: "G", first: "Marian", last: "Blate", num: 30, state: "ABA" },
      { pos: "G", first: "Colin", last: "Dayter", num: 1, state: "USA" },
      { pos: "G", first: "Ken", last: "Tanter", num: 89, state: "BOL" },
    ],
  },
};
