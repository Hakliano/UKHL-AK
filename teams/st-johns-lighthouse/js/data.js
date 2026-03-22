/**
 * St. John’s Lighthouse — klubová data
 */
window.CLUB_SITE_DATA = {
  logo: "https://haklweb.b-cdn.net/UKHL/stJohns.png",

  club: {
    name: "St. John\u2019s Lighthouse",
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
    footerName: "St. John\u2019s Lighthouse",
    footerClubLine: "Klub MHL · oficiální stránky v rámci UKHL-AK.",
    sponsorName: "—",
    sponsorDetail: "Hlavní partner klubu",
  },

  merch: [],
  gallery: [],

  matches: [
    { date: "2026-02-18", home: "St. John\u2019s Lighthouse", away: "Sudbury Wolves", score: "4 : 3", type: "past" },
    { date: "2026-02-22", home: "Thunder Bay Sailors", away: "St. John\u2019s Lighthouse", score: "2 : 5", type: "past" },
    { date: "2026-02-25", home: "St. John\u2019s Lighthouse", away: "Sydney Iron Stars", score: "3 : 3", type: "past" },
    { date: "2026-03-01", home: "Timmins Lizards", away: "St. John\u2019s Lighthouse", score: "1 : 4", type: "past" },
    { date: "2026-03-05", home: "St. John\u2019s Lighthouse", away: "Yellowknife Killers", score: "6 : 2", type: "past" },
    { date: "2026-03-10", home: "Vancouver Giants", away: "St. John\u2019s Lighthouse", score: "2 : 2", type: "past" },
    { date: "2026-03-14", home: "St. John\u2019s Lighthouse", away: "Whitehorse Stallions", score: "5 : 1", type: "past" },
    { date: "2026-03-18", home: "Kelowna Vikings", away: "St. John\u2019s Lighthouse", score: "0 : 3", type: "past" },
    { date: "2026-03-25", home: "St. John\u2019s Lighthouse", away: "Regina Pats", score: null, type: "future" },
    { date: "2026-03-29", home: "Montreal Capitals", away: "St. John\u2019s Lighthouse", score: null, type: "future" },
    { date: "2026-04-02", home: "St. John\u2019s Lighthouse", away: "Halifax Fire Aeros", score: null, type: "future" },
    { date: "2026-04-08", home: "Brandon Wheat Kings", away: "St. John\u2019s Lighthouse", score: null, type: "future" },
  ],

  news: [
    {
      title: "Bodový večer na domácím ledu",
      date: "2026-03-18",
      excerpt: "Lighthouse potvrdili formu před play-off — tři body z posledního týdne.",
    },
    {
      title: "Příprava arény",
      date: "2026-03-12",
      excerpt: "Šatna i servis ledu jedou naplno. Vstupenky na další kolo v prodeji.",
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
      { pos: "PK", first: "George", last: "Ory", num: 52, state: "ABA" },
      { pos: "SU", first: "Jiří", last: "Korf", num: 91, state: "BOL" },
      { pos: "PK", first: "Scott", last: "Matew", num: 98, state: "ABA" },
      { pos: "LK", first: "Sergej", last: "Veršovský", num: 55, state: "RUS" },
      { pos: "SU", first: "Pavel", last: "Vašek", num: 32, state: "CZE" },
      { pos: "LK", first: "Stewe", last: "Duck", num: 43, state: "USA" },
      { pos: "SU", first: "Lev", last: "Krasnijčič", num: 64, state: "RUS" },
      { pos: "LK", first: "Francis", last: "Obit", num: 50, state: "ABA" },
      { pos: "SU", first: "Darek", last: "Ill", num: 25, state: "ABA" },
      { pos: "PK", first: "Tony", last: "Salimö", num: 3, state: "SWE" },
      { pos: "PK", first: "Ed", last: "Lucky", num: 69, state: "ABA" },
      { pos: "PK", first: "Mikka", last: "Vaanonsen", num: 60, state: "FIN" },
      { pos: "LK", first: "Martin", last: "Dulscher", num: 9, state: "SWI" },
      { pos: "PK", first: "Ryan", last: "Russell", num: 16, state: "USA" },
      { pos: "LK", first: "Paul", last: "Kartur", num: 18, state: "ABA" },
      { pos: "PK", first: "Umberto", last: "Balmini", num: 17, state: "ITA" },
      { pos: "PK", first: "Nikita", last: "Salerin", num: 5, state: "UKR" },
    ],
    defense: [
      { pos: "OO", first: "Matt", last: "Mett", num: 77, state: "ABA" },
      { pos: "DO", first: "Alexej", last: "Nikolskov", num: 8, state: "RUS" },
      { pos: "OO", first: "Bobby", last: "Abbe", num: 83, state: "ABA" },
      { pos: "OO", first: "Vren", last: "Goltzky", num: 61, state: "BOL" },
      { pos: "DO", first: "Florent", last: "Orgon", num: 27, state: "FRA" },
      { pos: "DO", first: "Hannu", last: "Ericsoon", num: 33, state: "NOR" },
      { pos: "DO", first: "Igor", last: "Vražisky", num: 29, state: "BEL" },
      { pos: "OO", first: "Petr", last: "Simír", num: 80, state: "CZE" },
      { pos: "DO", first: "Alan", last: "Naset", num: 56, state: "ABA" },
      { pos: "DO", first: "Jan", last: "Mogič", num: 44, state: "CZE" },
    ],
    goalies: [
      { pos: "G", first: "Sam", last: "Maniga", num: 30, state: "ABA" },
      { pos: "G", first: "Weid", last: "Simer", num: 46, state: "ABA" },
      { pos: "G", first: "Michael", last: "Wall", num: 31, state: "ABA" },
    ],
  },
};
