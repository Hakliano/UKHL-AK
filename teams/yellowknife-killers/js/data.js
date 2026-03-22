/**
 * Yellowknife Killers — klubová data
 */
window.CLUB_SITE_DATA = {
  logo: "https://haklweb.b-cdn.net/UKHL/yellowknife.png",

  club: {
    name: "Yellowknife Killers",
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
    footerName: "Yellowknife Killers",
    footerClubLine: "Klub MHL · oficiální stránky v rámci UKHL-AK.",
    sponsorName: "—",
    sponsorDetail: "Hlavní partner klubu",
  },

  merch: [],
  gallery: [],

  matches: [
    { date: "2026-02-18", home: "Yellowknife Killers", away: "Whitehorse Stallions", score: "3 : 4", type: "past" },
    { date: "2026-02-22", home: "Thunder Bay Sailors", away: "Yellowknife Killers", score: "2 : 5", type: "past" },
    { date: "2026-02-25", home: "Yellowknife Killers", away: "Vancouver Giants", score: "3 : 3", type: "past" },
    { date: "2026-03-01", home: "Timmins Lizards", away: "Yellowknife Killers", score: "1 : 4", type: "past" },
    { date: "2026-03-05", home: "Yellowknife Killers", away: "Sudbury Wolves", score: "6 : 2", type: "past" },
    { date: "2026-03-10", home: "Sydney Iron Stars", away: "Yellowknife Killers", score: "2 : 2", type: "past" },
    { date: "2026-03-14", home: "Yellowknife Killers", away: "St. John\u2019s Lighthouse", score: "5 : 1", type: "past" },
    { date: "2026-03-18", home: "Kelowna Vikings", away: "Yellowknife Killers", score: "0 : 3", type: "past" },
    { date: "2026-03-25", home: "Yellowknife Killers", away: "Regina Pats", score: null, type: "future" },
    { date: "2026-03-29", home: "Montreal Capitals", away: "Yellowknife Killers", score: null, type: "future" },
    { date: "2026-04-02", home: "Yellowknife Killers", away: "Halifax Fire Aeros", score: null, type: "future" },
    { date: "2026-04-08", home: "Brandon Wheat Kings", away: "Yellowknife Killers", score: null, type: "future" },
  ],

  news: [
    {
      title: "Killers v laufu",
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
      { pos: "LK", first: "Rasmus", last: "Mörksen", num: 24, state: "SWE" },
      { pos: "SU", first: "Kurt", last: "Gant", num: 52, state: "ABA" },
      { pos: "SU", first: "Andreas", last: "Lobr", num: 21, state: "NOR" },
      { pos: "PK", first: "Gunt", last: "Deep", num: 42, state: "ABA" },
      { pos: "SU", first: "Tie", last: "Rehi", num: 76, state: "BOL" },
      { pos: "PK", first: "Manuel", last: "Oper", num: 27, state: "ABA" },
      { pos: "LK", first: "Saku", last: "Ijuvilis", num: 8, state: "FIN" },
      { pos: "LK", first: "Lukas", last: "Kos", num: 39, state: "ABA" },
      { pos: "SU", first: "Aaron", last: "White", num: 20, state: "USA" },
      { pos: "PK", first: "Johnas", last: "Sederburg", num: 18, state: "SWE" },
      { pos: "LK", first: "Lui", last: "Boko", num: 82, state: "ABA" },
      { pos: "SU", first: "Lam", last: "Kuzdov", num: 29, state: "BOL" },
      { pos: "SU", first: "John", last: "Rallys", num: 19, state: "USA" },
      { pos: "PK", first: "Nuna", last: "Pessr", num: 28, state: "ABA" },
      { pos: "LK", first: "Jonas", last: "Gunisson", num: 12, state: "NOR" },
      { pos: "SU", first: "Frank", last: "Tesse", num: 26, state: "SWE" },
      { pos: "PK", first: "Tie", last: "Lesov", num: 25, state: "BOL" },
      { pos: "PK", first: "Eric", last: "Matral", num: 7, state: "FRA" },
    ],
    defense: [
      { pos: "OO", first: "Kent", last: "Hitkon", num: 6, state: "BOL" },
      { pos: "DO", first: "Martin", last: "Zis", num: 17, state: "BOL" },
      { pos: "OO", first: "Martin", last: "Galnug", num: 3, state: "BOL" },
      { pos: "DO", first: "Nuna", last: "Jeet", num: 43, state: "ABA" },
      { pos: "DO", first: "Chris", last: "Küv", num: 80, state: "USA" },
      { pos: "OO", first: "Morten", last: "Wekker", num: 32, state: "NOR" },
      { pos: "DO", first: "Boris", last: "Cernov", num: 77, state: "RUS" },
      { pos: "OO", first: "Martin", last: "Witlet", num: 47, state: "BOL" },
      { pos: "OO", first: "Ino", last: "Kitto", num: 10, state: "BOL" },
      { pos: "OO", first: "Bruno", last: "Valchas", num: 9, state: "ITA" },
    ],
    goalies: [
      { pos: "G", first: "Artus", last: "Flech", num: 1, state: "BOL" },
      { pos: "G", first: "Lam", last: "Berkos", num: 35, state: "BOL" },
      { pos: "G", first: "Dax", last: "Wedlan", num: 5, state: "BOL" },
    ],
  },
};
