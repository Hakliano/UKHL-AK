/**
 * Arcadie-Bathurst Titan — klubová data (zápasy, fanshop, galerie, soupiska)
 */
window.CLUB_SITE_DATA = {
  logo: "https://haklweb.b-cdn.net/UKHL/Acadie.png",

  club: {
    name: "Arcadie-Bathurst Titan",
    brandSub: "Hokejový klub",
    heroEyebrow: "Hokejový klub · sezóna v plném proudu",
    tagline:
      "Novinky ze šatny, výsledky a nadcházející zápasy — v barvách, které na ledě poznáš na první pohled.",
    pills: [
      { label: "Generální manažer", value: "Rémi Leblanc" },
      { label: "Hlavní sponzor", value: "Acadie Sports Group" },
    ],
    fanshopLead:
      "Fanshop a fotografie výhradně tohoto klubu zatím připravujeme — produkty a snímky doplníte v souboru js/data.js.",
    galleryLead:
      "Fotogalerie je zatím prázdná; vlastní fotky klubu doplníte v poli gallery v js/data.js (nepoužívejte materiály jiných týmů).",
    footerName: "Arcadie-Bathurst Titan",
    footerClubLine: "Klub MHL · oficiální stránky v rámci UKHL-AK.",
    sponsorName: "Acadie Sports Group",
    sponsorDetail: "Hlavní partner klubu",
  },

  merch: [],

  gallery: [],

  matches: [
    { date: "2026-02-18", home: "Arcadie-Bathurst Titan", away: "Moncton Wildcats", score: "4 : 3", type: "past" },
    { date: "2026-02-22", home: "Halifax Fire Aeros", away: "Arcadie-Bathurst Titan", score: "2 : 5", type: "past" },
    { date: "2026-02-25", home: "Arcadie-Bathurst Titan", away: "Sherbrooke Phoenix", score: "3 : 3", type: "past" },
    { date: "2026-03-01", home: "Brandon Wheat Kings", away: "Arcadie-Bathurst Titan", score: "1 : 4", type: "past" },
    { date: "2026-03-05", home: "Arcadie-Bathurst Titan", away: "Fredericton First Eagles", score: "6 : 2", type: "past" },
    { date: "2026-03-10", home: "Hamilton Bulldogs", away: "Arcadie-Bathurst Titan", score: "2 : 2", type: "past" },
    { date: "2026-03-14", home: "Arcadie-Bathurst Titan", away: "Kelowna Vikings", score: "5 : 1", type: "past" },
    { date: "2026-03-18", home: "London Knights", away: "Arcadie-Bathurst Titan", score: "0 : 3", type: "past" },
    { date: "2026-03-25", home: "Arcadie-Bathurst Titan", away: "Red Deer Rebels", score: null, type: "future" },
    { date: "2026-03-29", home: "Vancouver Giants", away: "Arcadie-Bathurst Titan", score: null, type: "future" },
    { date: "2026-04-02", home: "Arcadie-Bathurst Titan", away: "Regina Pats", score: null, type: "future" },
    { date: "2026-04-08", home: "Montreal Capitals", away: "Arcadie-Bathurst Titan", score: null, type: "future" },
  ],

  news: [
    {
      title: "Domácí výhra v prodloužení",
      date: "2026-03-18",
      excerpt: "Titan potvrdili formu před play-off — rozhodující trefa v čase 61:12.",
    },
    {
      title: "Příprava arény na vyřazovací boje",
      date: "2026-03-12",
      excerpt: "Šatna i servis ledu jedou naplno. Vstupenky na první kolo jdou do prodeje tento týden.",
    },
    {
      title: "Novinky ve fanshopu",
      date: "2026-03-08",
      excerpt: "Chystáme domácí sortiment — až bude hotový, objeví se ve fanshopu na těchto stránkách.",
    },
  ],

  roster: {
    forwardLabel: "Útočníci / křídla",
    defenseLabel: "Obránci (OO / DO)",
    goalieLabel: "Brankáři",
    forwards: [
      { pos: "PK", first: "Frederik", last: "Päterson", num: 13, state: "SWE" },
      { pos: "SU", first: "Michael", last: "Calle", num: 33, state: "ABA" },
      { pos: "LK", first: "Brian", last: "Treel", num: 17, state: "USA" },
      { pos: "LK", first: "Andrew", last: "Slowly", num: 48, state: "USA" },
      { pos: "SU", first: "Wade", last: "Trublle", num: 87, state: "ABA" },
      { pos: "PK", first: "Andreas", last: "Krik", num: 21, state: "NOR" },
      { pos: "SU", first: "Magnus", last: "Alter", num: 11, state: "SWE" },
      { pos: "PK", first: "Jan", last: "Segeč", num: 19, state: "CZE" },
      { pos: "PK", first: "Andrew", last: "Spiener", num: 39, state: "ABA" },
      { pos: "LK", first: "Magnus", last: "Kahnberg", num: 10, state: "SWE" },
      { pos: "LK", first: "Tie", last: "Gigiff", num: 37, state: "BOL" },
      { pos: "PK", first: "Eric", last: "Meinlam", num: 12, state: "ABA" },
      { pos: "SU", first: "Petr", last: "Kuč", num: 52, state: "GER" },
      { pos: "SU", first: "Simon", last: "Retz", num: 81, state: "ABA" },
      { pos: "PK", first: "Lev", last: "Tubokov", num: 7, state: "UKR" },
      { pos: "LK", first: "Markus", last: "Belönsen", num: 27, state: "NOR" },
      { pos: "LK", first: "Pat", last: "Cableroy", num: 23, state: "USA" },
      { pos: "LK", first: "Sami", last: "Juri", num: 14, state: "FIN" },
    ],
    defense: [
      { pos: "OO", first: "Jindřich", last: "Oborník", num: 44, state: "CZE" },
      { pos: "OO", first: "Henry", last: "Caliberty", num: 77, state: "USA" },
      { pos: "DO", first: "Alexander", last: "Vicigin", num: 5, state: "RUS" },
      { pos: "DO", first: "Mikko", last: "Hökönnen", num: 25, state: "FIN" },
      { pos: "OO", first: "Tie", last: "Rofokos", num: 88, state: "BOL" },
      { pos: "DO", first: "Zac", last: "Burtine", num: 36, state: "GB" },
      { pos: "OO", first: "Brad", last: "Cole", num: 4, state: "USA" },
      { pos: "DO", first: "Artus", last: "Dernalis", num: 45, state: "LAT" },
      { pos: "OO", first: "Robie", last: "Keany", num: 8, state: "USA" },
      { pos: "DO", first: "Marian", last: "Frič", num: 63, state: "SK" },
    ],
    goalies: [
      { pos: "G", first: "Jiří", last: "Stern (Štern)", num: 1, state: "CZE" },
      { pos: "G", first: "Marcus", last: "Epsinor", num: 30, state: "ABA" },
      { pos: "G", first: "Christian", last: "Detts", num: 38, state: "GER" },
    ],
  },
};
