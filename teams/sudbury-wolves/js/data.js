/**
 * Sudbury Wolves — klubová data
 */
window.CLUB_SITE_DATA = {
  logo: "https://haklweb.b-cdn.net/UKHL/sudbury%20wolves.png",

  club: {
    name: "Sudbury Wolves",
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
    footerName: "Sudbury Wolves",
    footerClubLine: "Klub MHL · oficiální stránky v rámci UKHL-AK.",
    sponsorName: "—",
    sponsorDetail: "Hlavní partner klubu",
  },

  merch: [],
  gallery: [],

  matches: [
    { date: "2026-02-18", home: "Sudbury Wolves", away: "North Bay Battalion", score: "4 : 3", type: "past" },
    { date: "2026-02-22", home: "Ottawa 67's", away: "Sudbury Wolves", score: "2 : 5", type: "past" },
    { date: "2026-02-25", home: "Sudbury Wolves", away: "Sydney Iron Stars", score: "3 : 3", type: "past" },
    { date: "2026-03-01", home: "Thunder Bay Sailors", away: "Sudbury Wolves", score: "1 : 4", type: "past" },
    { date: "2026-03-05", home: "Sudbury Wolves", away: "Timmins Lizards", score: "6 : 2", type: "past" },
    { date: "2026-03-10", home: "Vancouver Giants", away: "Sudbury Wolves", score: "2 : 2", type: "past" },
    { date: "2026-03-14", home: "Sudbury Wolves", away: "Whitehorse Stallions", score: "5 : 1", type: "past" },
    { date: "2026-03-18", home: "Yellowknife Killers", away: "Sudbury Wolves", score: "0 : 3", type: "past" },
    { date: "2026-03-25", home: "Sudbury Wolves", away: "Regina Pats", score: null, type: "future" },
    { date: "2026-03-29", home: "Montreal Capitals", away: "Sudbury Wolves", score: null, type: "future" },
    { date: "2026-04-02", home: "Sudbury Wolves", away: "Kelowna Vikings", score: null, type: "future" },
    { date: "2026-04-08", home: "Brandon Wheat Kings", away: "Sudbury Wolves", score: null, type: "future" },
  ],

  news: [
    {
      title: "Wolves drží tempo",
      date: "2026-03-18",
      excerpt: "Vyrovnané výkony před play-off — body ze šesti zápasů v řadě.",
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
      { pos: "PK", first: "Eric", last: "Muss", num: 90, state: "ABA" },
      { pos: "SU", first: "Yen", last: "Canster", num: 24, state: "ABA" },
      { pos: "LK", first: "Ken", last: "Williems", num: 73, state: "ABA" },
      { pos: "SU", first: "Tan", last: "Rikenis", num: 15, state: "BOL" },
      { pos: "LK", first: "Tie", last: "Troff", num: 19, state: "BOL" },
      { pos: "PK", first: "Kent", last: "Apros", num: 38, state: "BOL" },
      { pos: "SU", first: "Brad", last: "McBranders", num: 29, state: "ABA" },
      { pos: "PK", first: "Luco", last: "Valkez", num: 3, state: "MEX" },
      { pos: "SU", first: "Ferdinand", last: "Cukl", num: 27, state: "CZE" },
      { pos: "LK", first: "Sebastien", last: "HerrZiener", num: 69, state: "GER" },
      { pos: "SU", first: "George", last: "Motee", num: 16, state: "ABA" },
      { pos: "LK", first: "Oskars", last: "Trosgitis", num: 77, state: "LAT" },
      { pos: "SU", first: "Kris", last: "NewBury", num: 54, state: "USA" },
      { pos: "LK", first: "Ivan", last: "Čiernik", num: 31, state: "SK" },
      { pos: "PK", first: "Pavel", last: "Ivuhor", num: 8, state: "SK" },
      { pos: "LK", first: "David", last: "Brein", num: 32, state: "ABA" },
      { pos: "PK", first: "Cal", last: "Clutterbuck", num: 10, state: "USA" },
      { pos: "PK", first: "Vitalij", last: "Fruklov", num: 6, state: "KAZ" },
    ],
    defense: [
      { pos: "OO", first: "Sean", last: "Crob", num: 26, state: "ABA" },
      { pos: "DO", first: "Till", last: "Steinermann", num: 88, state: "GER" },
      { pos: "DO", first: "Sebastien", last: "Drubler", num: 93, state: "GER" },
      { pos: "OO", first: "Johan", last: "Lipsh", num: 18, state: "ABA" },
      { pos: "OO", first: "Peter", last: "Simonson", num: 78, state: "SWE" },
      { pos: "DO", first: "Thomas", last: "Jeew", num: 17, state: "USA" },
      { pos: "DO", first: "Johan", last: "Zartin", num: 9, state: "SWI" },
      { pos: "DO", first: "Boris", last: "Stropolkov", num: 2, state: "UKR" },
      { pos: "DO", first: "Saša", last: "Martinovič", num: 28, state: "GER" },
      { pos: "OO", first: "John", last: "Slaney", num: 34, state: "ABA" },
    ],
    goalies: [
      { pos: "G", first: "George", last: "Ginyer", num: 1, state: "ABA" },
      { pos: "G", first: "Stew", last: "Bookmake", num: 35, state: "USA" },
      { pos: "G", first: "Martin", last: "Chloupek", num: 20, state: "CZE" },
    ],
  },
};
