/**
 * Whitehorse Stallions — klubová data (C mapováno na SU)
 */
window.CLUB_SITE_DATA = {
  logo: "https://haklweb.b-cdn.net/UKHL/whitehorse.png",

  club: {
    name: "Whitehorse Stallions",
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
    footerName: "Whitehorse Stallions",
    footerClubLine: "Klub MHL · oficiální stránky v rámci UKHL-AK.",
    sponsorName: "—",
    sponsorDetail: "Hlavní partner klubu",
  },

  merch: [],
  gallery: [],

  matches: [
    { date: "2026-02-18", home: "Whitehorse Stallions", away: "Yellowknife Killers", score: "4 : 3", type: "past" },
    { date: "2026-02-22", home: "Vancouver Giants", away: "Whitehorse Stallions", score: "2 : 5", type: "past" },
    { date: "2026-02-25", home: "Whitehorse Stallions", away: "Timmins Lizards", score: "3 : 3", type: "past" },
    { date: "2026-03-01", home: "Thunder Bay Sailors", away: "Whitehorse Stallions", score: "1 : 4", type: "past" },
    { date: "2026-03-05", home: "Whitehorse Stallions", away: "Sudbury Wolves", score: "6 : 2", type: "past" },
    { date: "2026-03-10", home: "Sydney Iron Stars", away: "Whitehorse Stallions", score: "2 : 2", type: "past" },
    { date: "2026-03-14", home: "Whitehorse Stallions", away: "St. John\u2019s Lighthouse", score: "5 : 1", type: "past" },
    { date: "2026-03-18", home: "Kelowna Vikings", away: "Whitehorse Stallions", score: "0 : 3", type: "past" },
    { date: "2026-03-25", home: "Whitehorse Stallions", away: "Regina Pats", score: null, type: "future" },
    { date: "2026-03-29", home: "Montreal Capitals", away: "Whitehorse Stallions", score: null, type: "future" },
    { date: "2026-04-02", home: "Whitehorse Stallions", away: "Halifax Fire Aeros", score: null, type: "future" },
    { date: "2026-04-08", home: "Brandon Wheat Kings", away: "Whitehorse Stallions", score: null, type: "future" },
  ],

  news: [
    {
      title: "Stallions v laufu",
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
      { pos: "PK", first: "SanJohn", last: "Kapp", num: 24, state: "ABA" },
      { pos: "SU", first: "Vincent", last: "Pa\u2019lo", num: 11, state: "ABA" },
      { pos: "LK", first: "Frederik", last: "Kölersberg", num: 19, state: "DEN" },
      { pos: "SU", first: "Alexander", last: "Slush", num: 68, state: "UKR" },
      { pos: "PK", first: "Tibor", last: "Tomečko", num: 8, state: "SK" },
      { pos: "LK", first: "Hans", last: "Filbergr", num: 41, state: "GER" },
      { pos: "LK", first: "Nuna", last: "Patric", num: 12, state: "ABA" },
      { pos: "SU", first: "Alfons", last: "Jeffers", num: 17, state: "USA" },
      { pos: "PK", first: "Václav", last: "Kolbert", num: 30, state: "CZE" },
      { pos: "SU", first: "Kurt", last: "Singf", num: 83, state: "BOL" },
      { pos: "LK", first: "Jussi", last: "Hamlö", num: 15, state: "FIN" },
      { pos: "LK", first: "Filipe", last: "Vitt", num: 31, state: "ABA" },
      { pos: "LK", first: "Mark", last: "Dirmlen", num: 79, state: "SWI" },
      { pos: "PK", first: "Kristian", last: "Söl", num: 16, state: "NOR" },
      { pos: "PK", first: "Kari", last: "Hulstii", num: 43, state: "FIN" },
      { pos: "SU", first: "Waldemar", last: "Hurtowski", num: 10, state: "POL" },
      { pos: "PK", first: "Jiri", last: "Lister", num: 18, state: "CZE" },
      { pos: "PK", first: "Hart", last: "Kitt", num: 69, state: "ABA" },
    ],
    defense: [
      { pos: "OO", first: "Luciano", last: "Sija", num: 14, state: "ITA" },
      { pos: "DO", first: "Alexei", last: "Fistov", num: 36, state: "RUS" },
      { pos: "OO", first: "Lev", last: "Fistov", num: 28, state: "RUS" },
      { pos: "OO", first: "Gulo", last: "Dahmun", num: 2, state: "BOL" },
      { pos: "DO", first: "Lor", last: "Dimet", num: 34, state: "BOL" },
      { pos: "OO", first: "Aron", last: "Bleed", num: 39, state: "ABA" },
      { pos: "OO", first: "Lucas", last: "Vinst", num: 20, state: "ABA" },
      { pos: "DO", first: "Kent", last: "Papirakov", num: 71, state: "BOL" },
      { pos: "DO", first: "Hans", last: "Lubek", num: 9, state: "AUS" },
    ],
    goalies: [
      { pos: "G", first: "Luko", last: "Mortit", num: 35, state: "ABA" },
      { pos: "G", first: "Karol", last: "Jeff", num: 32, state: "ABA" },
      { pos: "G", first: "Mikko", last: "Portesson", num: 33, state: "FIN" },
    ],
  },
};
