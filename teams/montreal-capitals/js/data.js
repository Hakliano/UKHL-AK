window.CLUB_SITE_DATA = {
  logo: "https://haklweb.b-cdn.net/UKHL/montreal%202.png",

  club: {
    name: "Montreal Capitals",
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
    footerName: "Montreal Capitals",
    footerClubLine: "Klub MHL · oficiální stránky v rámci UKHL-AK.",
    sponsorName: "—",
    sponsorDetail: "Hlavní partner klubu",
  },

  merch: [],
  gallery: [],

  matches: [
    { date: "2026-02-18", home: "Montreal Capitals", away: "Ottawa 67's", score: "4 : 3", type: "past" },
    { date: "2026-02-22", home: "Montreal Capitals", away: "Belfast Ironmen", score: "3 : 3", type: "past" },
    { date: "2026-02-25", home: "Montreal Capitals", away: "Medicine Hat Tigers", score: "3 : 3", type: "past" },
    { date: "2026-03-01", home: "London Knights", away: "Montreal Capitals", score: "1 : 4", type: "past" },
    { date: "2026-03-05", home: "Montreal Capitals", away: "Sherbrooke Phoenix", score: "6 : 2", type: "past" },
    { date: "2026-03-10", home: "Halifax Fire Aeros", away: "Montreal Capitals", score: "2 : 2", type: "past" },
    { date: "2026-03-14", home: "Montreal Capitals", away: "Kelowna Vikings", score: "5 : 1", type: "past" },
    { date: "2026-03-18", home: "London Knights", away: "Montreal Capitals", score: "0 : 3", type: "past" },
    { date: "2026-03-25", home: "Montreal Capitals", away: "Red Deer Rebels", score: null, type: "future" },
    { date: "2026-03-29", home: "Vancouver Giants", away: "Montreal Capitals", score: null, type: "future" },
    { date: "2026-04-02", home: "Montreal Capitals", away: "Regina Pats", score: null, type: "future" },
    { date: "2026-04-08", home: "Montreal Capitals", away: "Itsokitna Lions", score: null, type: "future" },
  ],

  news: [
    {
      title: "Capitals doma potvrzují formu",
      date: "2026-03-18",
      excerpt: "Skvělá kulisa v aréně — děkujeme fanouškům za podporu.",
    },
    {
      title: "Příprava na play-off",
      date: "2026-03-12",
      excerpt: "Tým ladí detaily před vyřazovacími boji.",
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
      { pos: "PK", first: "Michal", last: "Zelenka", num: 39, state: "CZE" },
      { pos: "SU", first: "Luke", last: "Strips", num: 17, state: "USA" },
      { pos: "LK", first: "Patrik", last: "Ondovik", num: 33, state: "SK" },
      { pos: "SU", first: "A.J.", last: "Johnson", num: 37, state: "USA" },
      { pos: "LK", first: "Sukki", last: "Hertullo", num: 57, state: "FIN" },
      { pos: "PK", first: "Tomáš", last: "Čirkovský", num: 47, state: "CZE" },
      { pos: "PK", first: "Alexej", last: "Debizdov", num: 36, state: "RUS" },
      { pos: "SU", first: "Jan", last: "Blahák", num: 86, state: "CZE" },
      { pos: "SU", first: "Matew", last: "Hills", num: 51, state: "ABA" },
      { pos: "PK", first: "Wayne", last: "Try", num: 25, state: "ABA" },
      { pos: "PK", first: "Xevier", last: "Wertug", num: 72, state: "BLG" },
      { pos: "LK", first: "Ville", last: "Reliton", num: 82, state: "FIN" },
      { pos: "LK", first: "Igor", last: "Darsakov", num: 28, state: "UKR" },
      { pos: "PK", first: "Hartmut", last: "Erdesen", num: 15, state: "AUS" },
      { pos: "SU", first: "Alexej", last: "Kukov", num: 62, state: "RUS" },
      { pos: "LK", first: "Jukko", last: "Nuteli", num: 66, state: "FIN" },
      { pos: "PK", first: "Tomi", last: "Lütvöm", num: 43, state: "SWE" },
      { pos: "LK", first: "Viktor", last: "Gukozov", num: 23, state: "RUS" },
      { pos: "SU", first: "Marian", last: "Racid", num: 44, state: "SK" },
    ],
    defense: [
      { pos: "OO", first: "Jay", last: "McAschler", num: 46, state: "USA" },
      { pos: "OO", first: "Murto", last: "Jarodon", num: 6, state: "USA" },
      { pos: "DO", first: "Philip", last: "Sunders", num: 5, state: "ABA" },
      { pos: "OO", first: "Simon", last: "Garden", num: 12, state: "USA" },
      { pos: "DO", first: "Danny", last: "Wiq", num: 14, state: "ABA" },
      { pos: "DO", first: "Gregory", last: "Brissen", num: 84, state: "USA" },
      { pos: "DO", first: "Vasil", last: "Persla", num: 20, state: "RUS" },
      { pos: "DO", first: "Tie", last: "Soknt", num: 16, state: "BOL" },
      { pos: "OO", first: "Alexander", last: "Soknt", num: 53, state: "BOL" },
      { pos: "DO", first: "Piter", last: "Zirer", num: 10, state: "GB" },
    ],
    goalies: [
      { pos: "G", first: "Glan", last: "Emirrates", num: 88, state: "USA" },
      { pos: "G", first: "Jarko", last: "Strabinelli", num: 30, state: "FIN" },
      { pos: "G", first: "Monty", last: "Ward", num: 1, state: "USA" },
    ],
  },
};
