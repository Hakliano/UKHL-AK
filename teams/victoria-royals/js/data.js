/**
 * Victoria Royals — klubová data
 */
window.CLUB_SITE_DATA = {
  logo: "https://haklweb.b-cdn.net/UKHL/victoria%20royals.png",

  club: {
    name: "Victoria Royals",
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
    footerName: "Victoria Royals",
    footerClubLine: "Klub MHL · oficiální stránky v rámci UKHL-AK.",
    sponsorName: "—",
    sponsorDetail: "Hlavní partner klubu",
  },

  merch: [],
  gallery: [],

  matches: [
    { date: "2026-02-18", home: "Victoria Royals", away: "Kelowna Vikings", score: "4 : 3", type: "past" },
    { date: "2026-02-22", home: "Vancouver Giants", away: "Victoria Royals", score: "2 : 5", type: "past" },
    { date: "2026-02-25", home: "Victoria Royals", away: "Saskatoon Blades", score: "3 : 3", type: "past" },
    { date: "2026-03-01", home: "Thunder Bay Sailors", away: "Victoria Royals", score: "1 : 4", type: "past" },
    { date: "2026-03-05", home: "Victoria Royals", away: "Timmins Lizards", score: "6 : 2", type: "past" },
    { date: "2026-03-10", home: "Red Deer Rebels", away: "Victoria Royals", score: "2 : 2", type: "past" },
    { date: "2026-03-14", home: "Victoria Royals", away: "Medicine Hat Tigers", score: "5 : 1", type: "past" },
    { date: "2026-03-18", home: "Regina Pats", away: "Victoria Royals", score: "0 : 3", type: "past" },
    { date: "2026-03-25", home: "Victoria Royals", away: "London Knights", score: null, type: "future" },
    { date: "2026-03-29", home: "Montreal Capitals", away: "Victoria Royals", score: null, type: "future" },
    { date: "2026-04-02", home: "Victoria Royals", away: "Halifax Fire Aeros", score: null, type: "future" },
    { date: "2026-04-08", home: "Brandon Wheat Kings", away: "Victoria Royals", score: null, type: "future" },
  ],

  news: [
    {
      title: "Royals v laufu",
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
      { pos: "SU", first: "Daniel", last: "Mercer", num: 21, state: "ABA" },
      { pos: "LK", first: "Jakub", last: "Havelka", num: 18, state: "CZE" },
      { pos: "PK", first: "Erik", last: "Lundqvist", num: 5, state: "SWE" },
      { pos: "SU", first: "Adam", last: "Brooks", num: 77, state: "ABA" },
      { pos: "LK", first: "Pavel", last: "Kříž", num: 14, state: "CZE" },
      { pos: "PK", first: "Martin", last: "Horák", num: 3, state: "CZE" },
      { pos: "SU", first: "Ryan", last: "O\u2019Connor", num: 91, state: "ABA" },
      { pos: "LK", first: "Teemu", last: "Laaksonen", num: 29, state: "FIN" },
      { pos: "PK", first: "Sergei", last: "Antonov", num: 55, state: "RUS" },
      { pos: "SU", first: "Liam", last: "Carter", num: 11, state: "ABA" },
      { pos: "LK", first: "Filip", last: "Novotný", num: 9, state: "CZE" },
      { pos: "SU", first: "Mason", last: "Wright", num: 88, state: "ABA" },
      { pos: "PK", first: "Lukas", last: "Steiner", num: 44, state: "GER" },
      { pos: "SU", first: "Patrik", last: "Halonen", num: 20, state: "FIN" },
      { pos: "LK", first: "Oliver", last: "Bergström", num: 32, state: "SWE" },
      { pos: "PK", first: "Jan", last: "Vacek", num: 6, state: "CZE" },
      { pos: "SU", first: "Noah", last: "Campbell", num: 25, state: "ABA" },
      { pos: "LK", first: "Dominik", last: "Fiala", num: 12, state: "CZE" },
    ],
    defense: [
      { pos: "OO", first: "Tyler", last: "Bennett", num: 35, state: "ABA" },
      { pos: "DO", first: "Alexei", last: "Morozov", num: 30, state: "RUS" },
      { pos: "OO", first: "Daniel", last: "Král", num: 2, state: "CZE" },
      { pos: "DO", first: "Jonas", last: "Nyström", num: 41, state: "SWE" },
      { pos: "OO", first: "Marc", last: "Dubois", num: 60, state: "ABA" },
      { pos: "DO", first: "Henrik", last: "Olsen", num: 27, state: "DEN" },
    ],
    goalies: [
      { pos: "G", first: "Samuel", last: "Price", num: 1, state: "ABA" },
      { pos: "G", first: "Michal", last: "Dvořák", num: 33, state: "CZE" },
    ],
  },
};
