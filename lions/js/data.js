/**
 * Ukázková data — zápasy (poslední měsíc + nadcházející) a soupiska Itsokitna Lions
 */
window.ITSOKITNA_DATA = {
  assets: {
    captainPhoto:
      "https://haklweb.b-cdn.net/UKHL/ChatGPT%20Image%20Mar%2021%2C%202026%2C%2008_36_36%20PM.webp",
  },

  /** Fanshop — fotografie produktů */
  merch: [
    {
      title: "Dres domácí",
      price: 1890,
      image: "https://haklweb.b-cdn.net/UKHL/drez.webp",
    },
    {
      title: "Šála Itsokitna",
      price: 450,
      image: "https://haklweb.b-cdn.net/UKHL/sala.webp",
    },
    {
      title: "Kšiltovka",
      price: 390,
      image: "https://haklweb.b-cdn.net/UKHL/cepice.webp",
    },
    {
      title: "Tričko Lions",
      price: 590,
      image: "https://haklweb.b-cdn.net/UKHL/triko.webp",
    },
  ],

  /** Galerie — každá položka má `image` */
  gallery: [
    {
      caption: "Jiří Hakl — manažer a kapitán",
      image:
        "https://haklweb.b-cdn.net/UKHL/ChatGPT%20Image%20Mar%2021%2C%202026%2C%2008_36_36%20PM.webp",
    },
    {
      caption: "Oslavy po gólu",
      image: "https://haklweb.b-cdn.net/UKHL/oslava.webp",
    },
    {
      caption: "Trénink mužstva",
      image: "https://haklweb.b-cdn.net/UKHL/trenink.webp",
    },
    {
      caption: "Předzápasový nástup",
      image: "https://haklweb.b-cdn.net/UKHL/nastup.webp",
    },
    {
      caption: "Hala z venku",
      image: "https://haklweb.b-cdn.net/UKHL/hala1.webp",
    },
    {
      caption: "Hala uvnitř",
      image: "https://haklweb.b-cdn.net/UKHL/moderator2.webp",
    },
    {
      caption: "Hala — šatna",
      image: "https://haklweb.b-cdn.net/UKHL/satny.webp",
    },
    {
      caption: "Hala — kluziště",
      image: "https://haklweb.b-cdn.net/UKHL/moderator1.webp",
    },
    {
      caption: "Hala — chodby",
      image: "https://haklweb.b-cdn.net/UKHL/chodby.webp",
    },
  ],

  // Zápasy za poslední ~30 dní + několik budoucích (ukázková data)
  matches: [
    { date: "2026-02-18", home: "Itsokitna Lions", away: "Rouyn-Noranda Huskies", score: "4 : 3", type: "past" },
    { date: "2026-02-22", home: "London Knights", away: "Itsokitna Lions", score: "2 : 5", type: "past" },
    { date: "2026-02-25", home: "Itsokitna Lions", away: "Medicine Hat Tigers", score: "3 : 3", type: "past" },
    { date: "2026-03-01", home: "Saskatoon Blades", away: "Itsokitna Lions", score: "1 : 4", type: "past" },
    { date: "2026-03-05", home: "Itsokitna Lions", away: "Sherbrooke Phoenix", score: "6 : 2", type: "past" },
    { date: "2026-03-10", home: "Halifax Fire Aeros", away: "Itsokitna Lions", score: "2 : 2", type: "past" },
    { date: "2026-03-14", home: "Itsokitna Lions", away: "Kelowna Vikings", score: "5 : 1", type: "past" },
    { date: "2026-03-18", home: "Windsor Spitfires", away: "Itsokitna Lions", score: "0 : 3", type: "past" },
    { date: "2026-03-25", home: "Itsokitna Lions", away: "Red Deer Rebels", score: null, type: "future" },
    { date: "2026-03-29", home: "Vancouver Giants", away: "Itsokitna Lions", score: null, type: "future" },
    { date: "2026-04-02", home: "Itsokitna Lions", away: "Regina Pats", score: null, type: "future" },
    { date: "2026-04-08", home: "Montreal Capitals", away: "Itsokitna Lions", score: null, type: "future" },
  ],

  news: [
    {
      title: "Výhra na ledě Windsoru",
      date: "2026-03-18",
      excerpt: "Lvi si přivezli tři body po přesvědčivém výkonu na ledě Spitfires.",
    },
    {
      title: "Příprava na play-off",
      date: "2026-03-12",
      excerpt: "Tým dokončuje přípravu na vyřazovací boje. Fanoušci mohou sledovat tréninky na stadionu.",
    },
    {
      title: "Nové merchandisingové položky",
      date: "2026-03-08",
      excerpt: "V fanshopu jsou k dispozici nové šály a dresy v klubových barvách.",
    },
  ],

  roster: {
    forwards: [
      { pos: "SU", first: "Jiří", last: "Hakl", num: 91, state: "ABA" },
      { pos: "PK", first: "Jan", last: "Kougl", num: 9, state: "CZE" },
      { pos: "SU", first: "Jiří", last: "Kos", num: 93, state: "ABA" },
      { pos: "PK", first: "Vojtěch", last: "Coufal", num: 15, state: "CZE" },
      { pos: "SU", first: "Alan", last: "Forcia", num: 37, state: "ABA" },
      { pos: "SU", first: "Lev", last: "Kolnikov", num: 39, state: "RUS" },
      { pos: "LK", first: "Rob", last: "Strongsun", num: 44, state: "ABA" },
      { pos: "SU", first: "Lui", last: "Meligano", num: 6, state: "ABA" },
      { pos: "LK", first: "Markus", last: "Koresoon", num: 50, state: "SWE" },
      { pos: "LK", first: "Peter", last: "Wona", num: 51, state: "USA" },
      { pos: "LK", first: "Joe", last: "MacCallary", num: 63, state: "USA" },
      { pos: "SU", first: "Sam", last: "Bolier", num: 36, state: "USA" },
      { pos: "PK", first: "Radim", last: "Wern", num: 52, state: "CZE" },
      { pos: "PK", first: "Laurent", last: "Sisir", num: 32, state: "FRA" },
      { pos: "SU", first: "Yannick", last: "Fetter", num: 89, state: "SWI" },
      { pos: "PK", first: "Paul", last: "Canna", num: 77, state: "ABA" },
    ],
    defense: [
      { pos: "OO", first: "Brad", last: "Munio", num: 28, state: "ABA" },
      { pos: "DO", first: "Peter", last: "VanFoger", num: 43, state: "ABA" },
      { pos: "OO", first: "Francis", last: "Malehut", num: 95, state: "ABA" },
      { pos: "DO", first: "Filip", last: "Trousil", num: 7, state: "CZE" },
      { pos: "DO", first: "George", last: "Ranger", num: 4, state: "SK" },
      { pos: "DO", first: "Matias", last: "Örönsen", num: 12, state: "SWE" },
      { pos: "OO", first: "Renno", last: "Wughe", num: 8, state: "USA" },
      { pos: "DO", first: "Ondrej", last: "Svoboda", num: 78, state: "CZE" },
      { pos: "OO", first: "Jan", last: "Lugi", num: 40, state: "ESP" },
      { pos: "DO", first: "Eglen", last: "Pröbel", num: 34, state: "NOR" },
    ],
    goalies: [
      { pos: "G", first: "Martin", last: "Rus", num: 35, state: "BOL" },
      { pos: "G", first: "Lou", last: "Brenard", num: 30, state: "ABA" },
      { pos: "G", first: "Johnatan", last: "Acid", num: 1, state: "ABA" },
    ],
  },
};
