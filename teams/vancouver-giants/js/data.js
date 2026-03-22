/**
 * Vancouver Giants — klubová data (LW mapováno na LK)
 */
window.CLUB_SITE_DATA = {
  logo: "https://haklweb.b-cdn.net/UKHL/vancouver.png",

  club: {
    name: "Vancouver Giants",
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
    footerName: "Vancouver Giants",
    footerClubLine: "Klub MHL · oficiální stránky v rámci UKHL-AK.",
    sponsorName: "—",
    sponsorDetail: "Hlavní partner klubu",
  },

  merch: [],
  gallery: [],

  matches: [
    { date: "2026-02-18", home: "Vancouver Giants", away: "Kelowna Vikings", score: "4 : 3", type: "past" },
    { date: "2026-02-22", home: "Edinburgh North HC", away: "Vancouver Giants", score: "4 : 4", type: "past" },
    { date: "2026-02-25", home: "Vancouver Giants", away: "Thunder Bay Sailors", score: "3 : 3", type: "past" },
    { date: "2026-03-01", home: "Timmins Lizards", away: "Vancouver Giants", score: "1 : 4", type: "past" },
    { date: "2026-03-05", home: "Vancouver Giants", away: "Whitehorse Stallions", score: "6 : 2", type: "past" },
    { date: "2026-03-10", home: "Yellowknife Killers", away: "Vancouver Giants", score: "2 : 2", type: "past" },
    { date: "2026-03-14", home: "Vancouver Giants", away: "Sudbury Wolves", score: "5 : 1", type: "past" },
    { date: "2026-03-18", home: "Sydney Iron Stars", away: "Vancouver Giants", score: "0 : 3", type: "past" },
    { date: "2026-03-25", home: "Vancouver Giants", away: "Regina Pats", score: null, type: "future" },
    { date: "2026-03-29", home: "Montreal Capitals", away: "Vancouver Giants", score: null, type: "future" },
    { date: "2026-04-02", home: "Vancouver Giants", away: "Halifax Fire Aeros", score: null, type: "future" },
    { date: "2026-04-08", home: "Brandon Wheat Kings", away: "Vancouver Giants", score: null, type: "future" },
  ],

  news: [
    {
      title: "Giants v laufu",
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
      { pos: "PK", first: "Gulo", last: "LinPun", num: 53, state: "BOL" },
      { pos: "LK", first: "Robert", last: "Declase", num: 14, state: "ABA" },
      { pos: "LK", first: "Evgenij", last: "Makanov", num: 25, state: "RUS" },
      { pos: "SU", first: "Herold", last: "Malehut", num: 19, state: "ABA" },
      { pos: "SU", first: "Jimie", last: "Holder", num: 79, state: "USA" },
      { pos: "SU", first: "Janu", last: "Ikanson", num: 44, state: "FIN" },
      { pos: "PK", first: "Andreas", last: "Enqvist", num: 21, state: "SWE" },
      { pos: "LK", first: "Greg", last: "Spint", num: 66, state: "ABA" },
      { pos: "PK", first: "J.R.", last: "Morq", num: 72, state: "ABA" },
      { pos: "SU", first: "Kevin", last: "Adams", num: 20, state: "USA" },
      { pos: "SU", first: "Christopher", last: "Givissen", num: 75, state: "GER" },
      { pos: "LK", first: "Brandon", last: "Carsin", num: 60, state: "ABA" },
      { pos: "SU", first: "Arnold", last: "Durn", num: 27, state: "DEN" },
      { pos: "PK", first: "Peter", last: "Hensen", num: 97, state: "SWE" },
      { pos: "SU", first: "Lev", last: "Lokaranov", num: 16, state: "RUS" },
      { pos: "LK", first: "James", last: "Ponk", num: 37, state: "USA" },
      { pos: "PK", first: "Dimitri", last: "Erkipov", num: 29, state: "BEL" },
      { pos: "LK", first: "Viktor", last: "Folitis", num: 24, state: "LAT" },
    ],
    defense: [
      { pos: "OO", first: "Ruprecht", last: "Doorman", num: 5, state: "GER" },
      { pos: "OO", first: "Lucas", last: "Mioi", num: 56, state: "ABA" },
      { pos: "DO", first: "Todd", last: "McTiv", num: 30, state: "ABA" },
      { pos: "DO", first: "Paolo", last: "Moristo", num: 28, state: "USA" },
      { pos: "OO", first: "Fun", last: "Lasio", num: 4, state: "BOL" },
      { pos: "OO", first: "Sebastian", last: "Geep", num: 31, state: "ABA" },
      { pos: "DO", first: "Bratt", last: "Chiseo", num: 88, state: "USA" },
      { pos: "DO", first: "Lucas", last: "Xap", num: 18, state: "ABA" },
      { pos: "DO", first: "Maurice", last: "Vévr", num: 12, state: "FRA" },
      { pos: "DO", first: "Phill", last: "Metrin", num: 15, state: "USA" },
    ],
    goalies: [
      { pos: "G", first: "George", last: "Malehut", num: 1, state: "ABA" },
      { pos: "G", first: "Sergei", last: "Tarijekov", num: 33, state: "BOL" },
      { pos: "G", first: "Raymond", last: "Tuberer", num: 41, state: "USA" },
    ],
  },
};
