/**
 * Thunder Bay Sailors — klubová data
 */
window.CLUB_SITE_DATA = {
  logo: "https://haklweb.b-cdn.net/UKHL/thb.png",

  club: {
    name: "Thunder Bay Sailors",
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
    footerName: "Thunder Bay Sailors",
    footerClubLine: "Klub MHL · oficiální stránky v rámci UKHL-AK.",
    sponsorName: "—",
    sponsorDetail: "Hlavní partner klubu",
  },

  merch: [],
  gallery: [],

  matches: [
    { date: "2026-02-18", home: "Thunder Bay Sailors", away: "Sault Ste. Marie Greyhounds", score: "4 : 3", type: "past" },
    { date: "2026-02-22", home: "Sudbury Wolves", away: "Thunder Bay Sailors", score: "2 : 5", type: "past" },
    { date: "2026-02-25", home: "Thunder Bay Sailors", away: "Timmins Lizards", score: "3 : 3", type: "past" },
    { date: "2026-03-01", home: "Vancouver Giants", away: "Thunder Bay Sailors", score: "1 : 4", type: "past" },
    { date: "2026-03-05", home: "Thunder Bay Sailors", away: "Whitehorse Stallions", score: "6 : 2", type: "past" },
    { date: "2026-03-10", home: "Yellowknife Killers", away: "Thunder Bay Sailors", score: "2 : 2", type: "past" },
    { date: "2026-03-14", home: "Thunder Bay Sailors", away: "Sydney Iron Stars", score: "5 : 1", type: "past" },
    { date: "2026-03-18", home: "Kelowna Vikings", away: "Thunder Bay Sailors", score: "0 : 3", type: "past" },
    { date: "2026-03-25", home: "Thunder Bay Sailors", away: "Regina Pats", score: null, type: "future" },
    { date: "2026-03-29", home: "Montreal Capitals", away: "Thunder Bay Sailors", score: null, type: "future" },
    { date: "2026-04-02", home: "Thunder Bay Sailors", away: "Halifax Fire Aeros", score: null, type: "future" },
    { date: "2026-04-08", home: "Brandon Wheat Kings", away: "Thunder Bay Sailors", score: null, type: "future" },
  ],

  news: [
    {
      title: "Sailors na vlně bodů",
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
      { pos: "SU", first: "Frank", last: "Justine", num: 29, state: "ABA" },
      { pos: "PK", first: "Jaroslav", last: "Kocour", num: 5, state: "ABA" },
      { pos: "PK", first: "Sergei", last: "Brusno", num: 14, state: "RUS" },
      { pos: "LK", first: "Micheal", last: "George", num: 7, state: "ABA" },
      { pos: "SU", first: "Luk", last: "Cheer", num: 55, state: "ABA" },
      { pos: "SU", first: "Shapio", last: "McSorrey", num: 9, state: "ITA" },
      { pos: "LK", first: "Sakku", last: "Villanen", num: 32, state: "FIN" },
      { pos: "PK", first: "Michael", last: "Cheer", num: 49, state: "ABA" },
      { pos: "SU", first: "Allan", last: "Sanford", num: 11, state: "ABA" },
      { pos: "SU", first: "Peter", last: "Ježur", num: 41, state: "SK" },
      { pos: "SU", first: "Nickas", last: "Ömasson", num: 60, state: "SWE" },
      { pos: "PK", first: "Petr", last: "Vlach", num: 13, state: "CZE" },
      { pos: "PK", first: "Paulo", last: "Furiniky", num: 10, state: "EST" },
      { pos: "SU", first: "Mikka", last: "Soliosin", num: 21, state: "FIN" },
      { pos: "PK", first: "Marco", last: "DI Portalo", num: 18, state: "ITA" },
      { pos: "LK", first: "Gerhard", last: "Ziegler", num: 12, state: "GER" },
      { pos: "LK", first: "Josh", last: "Olm", num: 28, state: "ABA" },
      { pos: "PK", first: "Mathias", last: "Nulson", num: 37, state: "DEN" },
      { pos: "LK", first: "Nikita", last: "Gukov", num: 77, state: "BEL" },
    ],
    defense: [
      { pos: "OO", first: "Olaf", last: "Bastihansen", num: 93, state: "NOR" },
      { pos: "OO", first: "Uli", last: "Bösenee", num: 79, state: "SWI" },
      { pos: "OO", first: "Aaron", last: "Miller", num: 3, state: "USA" },
      { pos: "DO", first: "Sebastian", last: "Bor", num: 19, state: "AUS" },
      { pos: "DO", first: "Tie", last: "Herbev", num: 15, state: "BOL" },
      { pos: "DO", first: "David", last: "Lanil", num: 23, state: "FRA" },
      { pos: "DO", first: "Kent", last: "Aren", num: 17, state: "BOL" },
      { pos: "DO", first: "Vladislav", last: "Krypnyj", num: 85, state: "POL" },
      { pos: "OO", first: "Brian", last: "Lepov", num: 20, state: "USA" },
    ],
    goalies: [
      { pos: "G", first: "Paulo", last: "Poterety", num: 1, state: "ABA" },
      { pos: "G", first: "Alexej", last: "Krulov", num: 44, state: "RUS" },
      { pos: "G", first: "Greg", last: "Hanliv", num: 88, state: "ABA" },
    ],
  },
};
