/**
 * Sydney Iron Stars — klubová data
 */
window.CLUB_SITE_DATA = {
  logo: "https://haklweb.b-cdn.net/UKHL/sydney.png",

  club: {
    name: "Sydney Iron Stars",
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
    footerName: "Sydney Iron Stars",
    footerClubLine: "Klub MHL · oficiální stránky v rámci UKHL-AK.",
    sponsorName: "—",
    sponsorDetail: "Hlavní partner klubu",
  },

  merch: [],
  gallery: [],

  matches: [
    { date: "2026-02-18", home: "Sydney Iron Stars", away: "Melbourne Mustangs", score: "4 : 3", type: "past" },
    { date: "2026-02-22", home: "Thunder Bay Sailors", away: "Sydney Iron Stars", score: "2 : 5", type: "past" },
    { date: "2026-02-25", home: "Sydney Iron Stars", away: "Sudbury Wolves", score: "3 : 3", type: "past" },
    { date: "2026-03-01", home: "Timmins Lizards", away: "Sydney Iron Stars", score: "1 : 4", type: "past" },
    { date: "2026-03-05", home: "Sydney Iron Stars", away: "Vancouver Giants", score: "6 : 2", type: "past" },
    { date: "2026-03-10", home: "Whitehorse Stallions", away: "Sydney Iron Stars", score: "2 : 2", type: "past" },
    { date: "2026-03-14", home: "Sydney Iron Stars", away: "Yellowknife Killers", score: "5 : 1", type: "past" },
    { date: "2026-03-18", home: "Kelowna Vikings", away: "Sydney Iron Stars", score: "0 : 3", type: "past" },
    { date: "2026-03-25", home: "Sydney Iron Stars", away: "Regina Pats", score: null, type: "future" },
    { date: "2026-03-29", home: "Montreal Capitals", away: "Sydney Iron Stars", score: null, type: "future" },
    { date: "2026-04-02", home: "Sydney Iron Stars", away: "Halifax Fire Aeros", score: null, type: "future" },
    { date: "2026-04-08", home: "Brandon Wheat Kings", away: "Sydney Iron Stars", score: null, type: "future" },
  ],

  news: [
    {
      title: "Iron Stars v laufu",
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
      excerpt: "Chystáme domácí sortiment na těchto stránkách.",
    },
  ],

  roster: {
    forwardLabel: "Útočníci / křídla",
    defenseLabel: "Obránci (OO / DO)",
    goalieLabel: "Brankáři",
    forwards: [
      { pos: "LK", first: "Petr", last: "Rathhaus", num: 47, state: "CZE" },
      { pos: "PK", first: "Pedro", last: "Allison", num: 28, state: "ABA" },
      { pos: "LK", first: "Henry", last: "Gerbert", num: 88, state: "GER" },
      { pos: "SU", first: "Artem", last: "Melnikov", num: 55, state: "RUS" },
      { pos: "LK", first: "Sean", last: "Hoolmann", num: 80, state: "USA" },
      { pos: "SU", first: "Aaron", last: "vanLoosen", num: 17, state: "ABA" },
      { pos: "PK", first: "Allan", last: "Zitr", num: 26, state: "USA" },
      { pos: "PK", first: "Ben", last: "Karter", num: 62, state: "USA" },
      { pos: "PK", first: "Aaron", last: "Ritto", num: 15, state: "ABA" },
      { pos: "LK", first: "Luis", last: "Renno", num: 29, state: "ABA" },
      { pos: "SU", first: "Peter", last: "Čermák", num: 81, state: "CZE" },
      { pos: "SU", first: "Biron", last: "Ritchie", num: 19, state: "USA" },
      { pos: "SU", first: "Andreas", last: "Bokol", num: 27, state: "USA" },
      { pos: "SU", first: "Christophe", last: "Trophy", num: 77, state: "FRA" },
      { pos: "PK", first: "Martin", last: "Lima", num: 18, state: "GER" },
      { pos: "PK", first: "Roger", last: "Ritto", num: 49, state: "ABA" },
      { pos: "LK", first: "Brandon", last: "Reid", num: 53, state: "ABA" },
      { pos: "LK", first: "Brian", last: "Driver", num: 16, state: "GB" },
    ],
    defense: [
      { pos: "OO", first: "Niclas", last: "Böhersberg", num: 3, state: "SWE" },
      { pos: "DO", first: "Colby", last: "Nikov", num: 36, state: "USA" },
      { pos: "OO", first: "Jaroslav", last: "Spálený", num: 32, state: "CZE" },
      { pos: "DO", first: "Bob", last: "Terrg", num: 39, state: "ABA" },
      { pos: "DO", first: "Tukko", last: "Bärdii", num: 52, state: "FIN" },
      { pos: "OO", first: "Kim Ians", last: "Super", num: 38, state: "DEN" },
      { pos: "OO", first: "Nathan", last: "Juk", num: 34, state: "USA" },
      { pos: "OO", first: "Darius", last: "Daděrev", num: 12, state: "UKR" },
      { pos: "OO", first: "Boris", last: "Gozonsky", num: 33, state: "RUS" },
      { pos: "DO", first: "John", last: "Bidde", num: 37, state: "USA" },
    ],
    goalies: [
      { pos: "G", first: "Branden", last: "Dymo", num: 30, state: "ABA" },
      { pos: "G", first: "Kurt", last: "Sin", num: 50, state: "ABA" },
      { pos: "G", first: "Jemie", last: "Storr", num: 7, state: "USA" },
    ],
  },
};
