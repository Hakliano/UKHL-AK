/**
 * Sherbrooke Phoenix — klubová data
 */
window.CLUB_SITE_DATA = {
  logo: "https://haklweb.b-cdn.net/UKHL/sherbrooke.png",

  club: {
    name: "Sherbrooke Phoenix",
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
    footerName: "Sherbrooke Phoenix",
    footerClubLine: "Klub MHL · oficiální stránky v rámci UKHL-AK.",
    sponsorName: "—",
    sponsorDetail: "Hlavní partner klubu",
  },

  merch: [],
  gallery: [],

  matches: [
    { date: "2026-02-18", home: "Sherbrooke Phoenix", away: "Rouyn-Noranda Huskies", score: "4 : 3", type: "past" },
    { date: "2026-02-22", home: "Baie-Comeau Drakkar", away: "Sherbrooke Phoenix", score: "2 : 5", type: "past" },
    { date: "2026-02-25", home: "Sherbrooke Phoenix", away: "Victoria Royals", score: "3 : 3", type: "past" },
    { date: "2026-03-01", home: "Fredericton First Eagles", away: "Sherbrooke Phoenix", score: "1 : 4", type: "past" },
    { date: "2026-03-05", home: "Sherbrooke Phoenix", away: "Halifax Fire Aeros", score: "6 : 2", type: "past" },
    { date: "2026-03-10", home: "Montreal Capitals", away: "Sherbrooke Phoenix", score: "2 : 2", type: "past" },
    { date: "2026-03-14", home: "Sherbrooke Phoenix", away: "Windsort Spitfires", score: "5 : 1", type: "past" },
    { date: "2026-03-18", home: "Glasgow Highland HC", away: "Sherbrooke Phoenix", score: "1 : 6", type: "past" },
    { date: "2026-03-25", home: "Sherbrooke Phoenix", away: "Regina Pats", score: null, type: "future" },
    { date: "2026-03-29", home: "Kelowna Vikings", away: "Sherbrooke Phoenix", score: null, type: "future" },
    { date: "2026-04-02", home: "Sherbrooke Phoenix", away: "London Knights", score: null, type: "future" },
    { date: "2026-04-08", home: "Brandon Wheat Kings", away: "Sherbrooke Phoenix", score: null, type: "future" },
  ],

  news: [
    {
      title: "Phoenix na vítězné vlně",
      date: "2026-03-18",
      excerpt: "Forma před play-off — tým potvrzuje domácí ledu.",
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
      { pos: "SU", first: "Étienne", last: "Gagnon", num: 19, state: "ABA" },
      { pos: "LK", first: "Tomáš", last: "Jelínek", num: 26, state: "CZE" },
      { pos: "PK", first: "Victor", last: "Petrov", num: 4, state: "RUS" },
      { pos: "SU", first: "Olivier", last: "Tremblay", num: 71, state: "ABA" },
      { pos: "LK", first: "Marek", last: "Šimek", num: 13, state: "CZE" },
      { pos: "PK", first: "Radek", last: "Polák", num: 8, state: "CZE" },
      { pos: "SU", first: "Jean-Luc", last: "Fournier", num: 90, state: "ABA" },
      { pos: "LK", first: "Anton", last: "Karlsson", num: 22, state: "SWE" },
      { pos: "PK", first: "Ivan", last: "Karpov", num: 37, state: "RUS" },
      { pos: "SU", first: "David", last: "Krejčíř", num: 10, state: "CZE" },
      { pos: "LK", first: "Filip", last: "Beneš", num: 28, state: "CZE" },
      { pos: "SU", first: "Nathan", last: "Roy", num: 16, state: "ABA" },
      { pos: "PK", first: "Markus", last: "Heikkinen", num: 52, state: "FIN" },
      { pos: "SU", first: "Lukáš", last: "Procházka", num: 17, state: "CZE" },
      { pos: "LK", first: "Emil", last: "Andersson", num: 11, state: "SWE" },
      { pos: "PK", first: "Jakub", last: "Zeman", num: 6, state: "CZE" },
      { pos: "SU", first: "Alex", last: "Bergeron", num: 44, state: "ABA" },
      { pos: "LK", first: "Patrik", last: "Kopecký", num: 23, state: "SVK" },
    ],
    defense: [
      { pos: "OO", first: "Mathieu", last: "Lefebvre", num: 31, state: "ABA" },
      { pos: "DO", first: "Pavel", last: "Hruška", num: 12, state: "CZE" },
      { pos: "OO", first: "Igor", last: "Sokolov", num: 72, state: "RUS" },
      { pos: "DO", first: "Erik", last: "Johansson", num: 40, state: "SWE" },
      { pos: "OO", first: "Martin", last: "Bartoš", num: 2, state: "CZE" },
      { pos: "DO", first: "Ville", last: "Koskinen", num: 50, state: "FIN" },
    ],
    goalies: [
      { pos: "G", first: "Kevin", last: "Gauthier", num: 1, state: "ABA" },
      { pos: "G", first: "Tomáš", last: "Krupa", num: 39, state: "CZE" },
    ],
  },
};
