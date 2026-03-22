/**
 * Rouyn-Noranda Huskies — klubová data
 */
window.CLUB_SITE_DATA = {
  logo: "https://haklweb.b-cdn.net/UKHL/noranda.png",

  club: {
    name: "Rouyn-Noranda Huskies",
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
    footerName: "Rouyn-Noranda Huskies",
    footerClubLine: "Klub MHL · oficiální stránky v rámci UKHL-AK.",
    sponsorName: "—",
    sponsorDetail: "Hlavní partner klubu",
  },

  merch: [],
  gallery: [],

  matches: [
    { date: "2026-02-18", home: "Rouyn-Noranda Huskies", away: "Sherbrooke Phoenix", score: "3 : 4", type: "past" },
    { date: "2026-02-22", home: "Baie-Comeau Drakkar", away: "Rouyn-Noranda Huskies", score: "2 : 5", type: "past" },
    { date: "2026-02-25", home: "Rouyn-Noranda Huskies", away: "Timmins Lizards", score: "3 : 3", type: "past" },
    { date: "2026-03-01", home: "Red Deer Rebels", away: "Rouyn-Noranda Huskies", score: "3 : 2", type: "past" },
    { date: "2026-03-05", home: "Rouyn-Noranda Huskies", away: "Halifax Fire Aeros", score: "6 : 2", type: "past" },
    { date: "2026-03-10", home: "Victoria Royals", away: "Rouyn-Noranda Huskies", score: "2 : 2", type: "past" },
    { date: "2026-03-14", home: "Rouyn-Noranda Huskies", away: "Windsort Spitfires", score: "5 : 1", type: "past" },
    { date: "2026-03-18", home: "Kelowna Vikings", away: "Rouyn-Noranda Huskies", score: "0 : 3", type: "past" },
    { date: "2026-03-25", home: "Rouyn-Noranda Huskies", away: "Regina Pats", score: null, type: "future" },
    { date: "2026-03-29", home: "Montreal Capitals", away: "Rouyn-Noranda Huskies", score: null, type: "future" },
    { date: "2026-04-02", home: "Rouyn-Noranda Huskies", away: "London Knights", score: null, type: "future" },
    { date: "2026-04-08", home: "Brandon Wheat Kings", away: "Rouyn-Noranda Huskies", score: null, type: "future" },
  ],

  news: [
    {
      title: "Huskies v laufu",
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
      { pos: "SU", first: "Alexandre", last: "Roy", num: 19, state: "ABA" },
      { pos: "LK", first: "Petr", last: "Hrdlička", num: 26, state: "CZE" },
      { pos: "PK", first: "Andrei", last: "Morozov", num: 5, state: "RUS" },
      { pos: "SU", first: "Julien", last: "Gagné", num: 77, state: "ABA" },
      { pos: "LK", first: "Marek", last: "Dostál", num: 13, state: "CZE" },
      { pos: "PK", first: "David", last: "Štěpánek", num: 8, state: "CZE" },
      { pos: "SU", first: "Vincent", last: "Lavoie", num: 91, state: "ABA" },
      { pos: "LK", first: "Anton", last: "Berglund", num: 24, state: "SWE" },
      { pos: "PK", first: "Ivan", last: "Chernov", num: 33, state: "RUS" },
      { pos: "SU", first: "Jakub", last: "Kratochvíl", num: 10, state: "CZE" },
      { pos: "LK", first: "Filip", last: "Tichý", num: 28, state: "CZE" },
      { pos: "SU", first: "Nicolas", last: "Fortin", num: 16, state: "ABA" },
      { pos: "PK", first: "Mikko", last: "Heikkilä", num: 52, state: "FIN" },
      { pos: "SU", first: "Lukáš", last: "Beneš", num: 17, state: "CZE" },
      { pos: "LK", first: "Oskar", last: "Svensson", num: 11, state: "SWE" },
      { pos: "PK", first: "Jan", last: "Růžička", num: 6, state: "CZE" },
      { pos: "SU", first: "Gabriel", last: "Simard", num: 44, state: "ABA" },
      { pos: "LK", first: "Martin", last: "Kopečný", num: 23, state: "SVK" },
    ],
    defense: [
      { pos: "OO", first: "Mathieu", last: "Bérubé", num: 30, state: "ABA" },
      { pos: "DO", first: "Tomáš", last: "Kříž", num: 12, state: "CZE" },
      { pos: "OO", first: "Sergei", last: "Belov", num: 70, state: "RUS" },
      { pos: "DO", first: "Erik", last: "Lund", num: 41, state: "SWE" },
      { pos: "OO", first: "Daniel", last: "Morin", num: 2, state: "ABA" },
      { pos: "DO", first: "Ville", last: "Lahti", num: 50, state: "FIN" },
    ],
    goalies: [
      { pos: "G", first: "Kevin", last: "Dubois", num: 1, state: "ABA" },
      { pos: "G", first: "Jan", last: "Svoboda", num: 35, state: "CZE" },
    ],
  },
};
