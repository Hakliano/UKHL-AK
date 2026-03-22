window.CLUB_SITE_DATA = {
  logo: "https://haklweb.b-cdn.net/UKHL/london.png",

  club: {
    name: "London Knights",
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
    footerName: "London Knights",
    footerClubLine: "Klub MHL · oficiální stránky v rámci UKHL-AK.",
    sponsorName: "—",
    sponsorDetail: "Hlavní partner klubu",
  },

  merch: [],
  gallery: [],

  matches: [
    { date: "2026-02-18", home: "London Knights", away: "Kitchener Rangers", score: "4 : 3", type: "past" },
    { date: "2026-02-22", home: "London Knights", away: "Itsokitna Lions", score: "2 : 4", type: "past" },
    { date: "2026-02-25", home: "London Knights", away: "Medicine Hat Tigers", score: "3 : 3", type: "past" },
    { date: "2026-03-01", home: "Saskatoon Blades", away: "London Knights", score: "1 : 1", type: "past" },
    { date: "2026-03-05", home: "London Knights", away: "Sherbrooke Phoenix", score: "6 : 2", type: "past" },
    { date: "2026-03-10", home: "Halifax Fire Aeros", away: "London Knights", score: "2 : 2", type: "past" },
    { date: "2026-03-14", home: "London Knights", away: "Kelowna Vikings", score: "5 : 1", type: "past" },
    { date: "2026-03-18", home: "London Knights", away: "Windsort Spitfires", score: "0 : 3", type: "past" },
    { date: "2026-03-25", home: "London Knights", away: "Red Deer Rebels", score: null, type: "future" },
    { date: "2026-03-29", home: "Vancouver Giants", away: "London Knights", score: null, type: "future" },
    { date: "2026-04-02", home: "London Knights", away: "Regina Pats", score: null, type: "future" },
    { date: "2026-04-08", home: "Montreal Capitals", away: "London Knights", score: null, type: "future" },
  ],

  news: [
    {
      title: "Knights drží tempo v tabulce",
      date: "2026-03-18",
      excerpt: "Vyrovnané výkony v obraně — tým míří do play-off.",
    },
    {
      title: "Komunitní akce",
      date: "2026-03-12",
      excerpt: "Setkání s fanoušky — termíny na webu klubu.",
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
      { pos: "LK", first: "Alexander", last: "Bormanov", num: 17, state: "RUS" },
      { pos: "SU", first: "Wander", last: "—", num: 46, state: "ABA" },
      { pos: "LK", first: "Lou", last: "Bart", num: 29, state: "ABA" },
      { pos: "SU", first: "Juan Paul", last: "van Hills", num: 12, state: "ABA" },
      { pos: "SU", first: "Martin", last: "Clay", num: 7, state: "USA" },
      { pos: "SU", first: "Bruce", last: "Windstean", num: 35, state: "ABA" },
      { pos: "LK", first: "Frank", last: "Soft", num: 79, state: "USA" },
      { pos: "SU", first: "Martin", last: "Smigg", num: 8, state: "BOL" },
      { pos: "LK", first: "Timmo", last: "Höllersberg", num: 43, state: "FIN" },
      { pos: "PK", first: "Ken", last: "Simons", num: 34, state: "USA" },
      { pos: "SU", first: "Richard", last: "Wutt", num: 88, state: "GER" },
      { pos: "PK", first: "Gustav", last: "Malchakov", num: 66, state: "ABA" },
      { pos: "SU", first: "Juris", last: "Dragonis", num: 6, state: "LAT" },
      { pos: "PK", first: "Luc", last: "Wave", num: 81, state: "ABA" },
      { pos: "LK", first: "Igor", last: "Repilakov", num: 15, state: "KAZ" },
      { pos: "LK", first: "Peter", last: "Rytak", num: 4, state: "CZE" },
    ],
    defense: [
      { pos: "OO", first: "Chad", last: "Mioi", num: 20, state: "ABA" },
      { pos: "DO", first: "Boris", last: "Krusins", num: 5, state: "KAZ" },
      { pos: "OO", first: "Mike", last: "Cito", num: 86, state: "ABA" },
      { pos: "OO", first: "Frederik", last: "Gersberg", num: 96, state: "SWE" },
      { pos: "DO", first: "Mats", last: "Olisen", num: 37, state: "SWE" },
      { pos: "DO", first: "Jan", last: "Staný", num: 60, state: "CZE" },
      { pos: "DO", first: "Martin", last: "Noter", num: 9, state: "SWI" },
      { pos: "OO", first: "Jiří", last: "Lotos", num: 41, state: "CZE" },
      { pos: "DO", first: "Steve", last: "Dreamer", num: 19, state: "ABA" },
      { pos: "DO", first: "Pavel", last: "Valentenco", num: 25, state: "RUS" },
    ],
    goalies: [
      { pos: "G", first: "Ed", last: "McShow", num: 44, state: "ABA" },
      { pos: "G", first: "Andy", last: "Parose", num: 1, state: "USA" },
      { pos: "G", first: "Mike", last: "McKeena", num: 31, state: "USA" },
      { pos: "G", first: "Josh", last: "Tordjman", num: 39, state: "USA" },
    ],
  },
};
