/**
 * Timmins Lizards — klubová data
 */
window.CLUB_SITE_DATA = {
  logo: "https://haklweb.b-cdn.net/UKHL/timmins.png",

  club: {
    name: "Timmins Lizards",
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
    footerName: "Timmins Lizards",
    footerClubLine: "Klub MHL · oficiální stránky v rámci UKHL-AK.",
    sponsorName: "—",
    sponsorDetail: "Hlavní partner klubu",
  },

  merch: [],
  gallery: [],

  matches: [
    { date: "2026-02-18", home: "Timmins Lizards", away: "North Bay Battalion", score: "4 : 3", type: "past" },
    { date: "2026-02-22", home: "Thunder Bay Sailors", away: "Timmins Lizards", score: "2 : 5", type: "past" },
    { date: "2026-02-25", home: "Timmins Lizards", away: "Vancouver Giants", score: "3 : 3", type: "past" },
    { date: "2026-03-01", home: "Whitehorse Stallions", away: "Timmins Lizards", score: "1 : 4", type: "past" },
    { date: "2026-03-05", home: "Timmins Lizards", away: "Yellowknife Killers", score: "6 : 2", type: "past" },
    { date: "2026-03-10", home: "Sudbury Wolves", away: "Timmins Lizards", score: "2 : 2", type: "past" },
    { date: "2026-03-14", home: "Timmins Lizards", away: "Sydney Iron Stars", score: "5 : 1", type: "past" },
    { date: "2026-03-18", home: "Kelowna Vikings", away: "Timmins Lizards", score: "0 : 3", type: "past" },
    { date: "2026-03-25", home: "Timmins Lizards", away: "Regina Pats", score: null, type: "future" },
    { date: "2026-03-29", home: "Montreal Capitals", away: "Timmins Lizards", score: null, type: "future" },
    { date: "2026-04-02", home: "Timmins Lizards", away: "Halifax Fire Aeros", score: null, type: "future" },
    { date: "2026-04-08", home: "Brandon Wheat Kings", away: "Timmins Lizards", score: null, type: "future" },
  ],

  news: [
    {
      title: "Lizards drží tempo",
      date: "2026-03-18",
      excerpt: "Vyrovnané výkony před play-off — body z posledních kol.",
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
      { pos: "SU", first: "Johan", last: "Be", num: 40, state: "ABA" },
      { pos: "LK", first: "Ryan", last: "Efendi", num: 76, state: "BOL" },
      { pos: "LK", first: "Branden", last: "Camelot", num: 68, state: "ABA" },
      { pos: "SU", first: "Tan", last: "Kuv", num: 14, state: "BOL" },
      { pos: "PK", first: "Henry", last: "Grolgolt", num: 42, state: "BOL" },
      { pos: "LK", first: "Peter", last: "Kurrisberg", num: 19, state: "ABA" },
      { pos: "LK", first: "Nuna", last: "Yeert", num: 18, state: "ABA" },
      { pos: "SU", first: "Jan", last: "Major", num: 70, state: "CZE" },
      { pos: "LK", first: "Eric", last: "Flaneire", num: 74, state: "ABA" },
      { pos: "SU", first: "Ruslan", last: "Karipofenko", num: 44, state: "BEL" },
      { pos: "PK", first: "Niklas", last: "Borgermeier", num: 69, state: "SWE" },
      { pos: "LK", first: "Peter", last: "Švabinsky", num: 11, state: "SK" },
      { pos: "SU", first: "Dan", last: "Afoot", num: 91, state: "ABA" },
      { pos: "LK", first: "Lam", last: "Koldwiner", num: 21, state: "ABA" },
      { pos: "SU", first: "Harold", last: "Roberts", num: 12, state: "GB" },
      { pos: "PK", first: "Ken", last: "Yfrooman", num: 25, state: "ABA" },
      { pos: "PK", first: "Juraj", last: "Maryk", num: 15, state: "UKR" },
      { pos: "PK", first: "Phillippe", last: "Vitol", num: 23, state: "FRA" },
    ],
    defense: [
      { pos: "OO", first: "George", last: "Frenc", num: 77, state: "ABA" },
      { pos: "OO", first: "Frank", last: "London", num: 60, state: "ABA" },
      { pos: "DO", first: "Tony", last: "Falminen", num: 24, state: "FIN" },
      { pos: "DO", first: "Steve", last: "Booc", num: 75, state: "ABA" },
      { pos: "OO", first: "Andrew", last: "McSaltz", num: 54, state: "ABA" },
      { pos: "OO", first: "Sam", last: "Gora", num: 45, state: "ABA" },
      { pos: "DO", first: "Mads", last: "Lundenberg", num: 10, state: "DEN" },
      { pos: "DO", first: "Jean-Claude", last: "Sawyer", num: 27, state: "ABA" },
      { pos: "OO", first: "Alexei", last: "Bargorovič", num: 84, state: "RUS" },
      { pos: "DO", first: "Marcus", last: "Adwerdson", num: 41, state: "SWE" },
    ],
    goalies: [
      { pos: "G", first: "Andreas", last: "Sucht", num: 30, state: "AUS" },
      { pos: "G", first: "Joe", last: "Luis", num: 1, state: "ABA" },
      { pos: "G", first: "Peter", last: "Camström", num: 47, state: "SWE" },
    ],
  },
};
