/**
 * Data nadřazeného portálu UKHL-AK (MHL / BHL).
 * Seznam týmů MHL doplň podle svého zdroje — u týmů bez `url` zůstane dlaždice neaktivní.
 */
window.UKHL_DATA = {
  branding: {
    title: "UKHL-AK",
    subtitle: "Spojené královské hokejové ligy",
    lead:
      "Centrální rozcestník mezistátního hokeje: přehled utkání, novinky a odkazy na ligy MHL a BHL. Oficiální klubové stránky postupně doplňujeme.",
  },

  /** Mezistátní utkání — úvodní stránka */
  interstateMatches: [
    { date: "2026-03-22", home: "Itsokitna Lions", away: "London Knights", score: "4 : 2", note: "MHL" },
    { date: "2026-03-20", home: "Montreal Capitals", away: "Belfast Ironmen", score: "3 : 3", note: "UKHL" },
    { date: "2026-03-19", home: "Cardiff Griffins", away: "Medicine Hat Tigers", score: "2 : 5", note: "UKHL" },
    { date: "2026-03-17", home: "Sherbrooke Phoenix", away: "Glasgow Highland HC", score: "6 : 1", note: "MHL" },
    { date: "2026-03-15", home: "Halifax Fire Aeros", away: "York Wardens", score: "1 : 0", note: "UKHL" },
    { date: "2026-03-12", home: "Vancouver Giants", away: "Edinburgh North HC", score: "4 : 4", note: "UKHL" },
  ],

  /** Pět článků — úvodní stránka i MHL (lze upřesnit) */
  articles: [
    {
      title: "UKHL-AK spouští jednotný kalendář mezistátních kol",
      date: "2026-03-18",
      excerpt:
        "Fanoušci i kluby mají k dispozici přehledný rozcestník zápasů napříč ligami. Data se budou průběžně doplňovat.",
    },
    {
      title: "MHL: příprava na play-off vrcholí",
      date: "2026-03-16",
      excerpt:
        "Týmy dokončují základní část. Pozorujte živý přehled výsledků a nadcházejících kol přímo na stránkách ligy.",
    },
    {
      title: "BHL: struktura soutěže se upřesňuje",
      date: "2026-03-14",
      excerpt:
        "Sekce bratrské ligy BHL se připravuje. Po dokončení zde najdete soupis týmů, zápasů a novinek.",
    },
    {
      title: "Mezistátní přáteláky přitahují rekordní návštěvnost",
      date: "2026-03-10",
      excerpt:
        "Kombinované turnaje a exhibiční utkání mezi evropskými a zámořskými celky potvrzují zájem o UKHL formát.",
    },
    {
      title: "Klubové stránky: první kompletní prezentace Itsokitna Lions",
      date: "2026-03-08",
      excerpt:
        "Jako první má plnohodnotný web Itsokitna Lions — soupiska, fanshop, galerie a kalendář. Další týmy budou následovat.",
    },
  ],

  /** MHL — další zápasy (můžeš sjednotit s interstateMatches) */
  mhlMatches: [
    { date: "2026-03-24", home: "Itsokitna Lions", away: "Windsort Spitfires", score: null, note: "MHL · kolo" },
    { date: "2026-03-21", home: "Saskatoon Blades", away: "Itsokitna Lions", score: "2 : 4", note: "MHL" },
    { date: "2026-03-19", home: "Itsokitna Lions", away: "Kelowna Vikings", score: "5 : 1", note: "MHL" },
    { date: "2026-03-16", home: "Red Deer Rebels", away: "Rouyn-Noranda Huskies", score: "3 : 2", note: "MHL" },
    { date: "2026-03-14", home: "Regina Pats", away: "London Knights", score: "1 : 1", note: "MHL" },
  ],

  /**
   * Týmy MHL — u všech je `logo`; aktivní odkaz (`url`) mají kluby s plnými stránkami (jako Lions).
   */
  mhlTeams: [
    {
      name: "Arcadie-Bathurst Titan",
      slug: "arcadie-bathurst-titan",
      url: "teams/arcadie-bathurst-titan/index.html",
      logo: "https://haklweb.b-cdn.net/UKHL/Acadie.png",
    },
    {
      name: "Baie-Comeau Drakkar",
      slug: "baie-comeau-drakkar",
      url: "teams/baie-comeau-drakkar/index.html",
      logo: "https://haklweb.b-cdn.net/UKHL/baie%20comeau.png",
    },
    {
      name: "Brandon Wheat Kings",
      slug: "brandon-wheat-kings",
      url: "teams/brandon-wheat-kings/index.html",
      logo: "https://haklweb.b-cdn.net/UKHL/brandon.png",
    },
    {
      name: "Fredericton First Eagles",
      slug: "fredericton-first-eagles",
      url: "teams/fredericton-first-eagles/index.html",
      logo: "https://haklweb.b-cdn.net/UKHL/Frederiction%20znak.png",
    },
    {
      name: "Halifax Fire Aeros",
      slug: "halifax-fire-aeros",
      url: "teams/halifax-fire-aeros/index.html",
      logo: "https://haklweb.b-cdn.net/UKHL/halifax.png",
    },
    {
      name: "Hamilton Bulldogs",
      slug: "hamilton-bulldogs",
      url: "teams/hamilton-bulldogs/index.html",
      logo: "https://haklweb.b-cdn.net/UKHL/Hamilton%20znak.png",
    },
    {
      name: "Jonquière - Arvida - Chicoutimi Three Gates",
      slug: "jonquiere-arvida-chicoutimi-three-gates",
      url: "teams/jonquiere-arvida-chicoutimi-three-gates/index.html",
      logo: "https://haklweb.b-cdn.net/UKHL/chicoutimi.png",
    },
    {
      name: "Itsokitna Lions",
      slug: "itsokitna",
      url: "lions/index.html",
      logo: "https://haklweb.b-cdn.net/ULOV_KLIENTA/Itsokitna%20znak.png",
    },
    {
      name: "Kelowna Vikings",
      slug: "kelowna-vikings",
      url: "teams/kelowna-vikings/index.html",
      logo: "https://haklweb.b-cdn.net/UKHL/kellowna.png",
    },
    {
      name: "London Knights",
      slug: "london-knights",
      url: "teams/london-knights/index.html",
      logo: "https://haklweb.b-cdn.net/UKHL/london.png",
    },
    {
      name: "Medicine Hat Tigers",
      slug: "medicine-hat-tigers",
      url: "teams/medicine-hat-tigers/index.html",
      logo: "https://haklweb.b-cdn.net/UKHL/medicin%20hat.png",
    },
    {
      name: "Montreal Capitals",
      slug: "montreal-capitals",
      url: "teams/montreal-capitals/index.html",
      logo: "https://haklweb.b-cdn.net/UKHL/montreal%202.png",
    },
    {
      name: "Rouyn-Noranda Huskies",
      slug: "rouyn-noranda-huskies",
      url: "teams/rouyn-noranda-huskies/index.html",
      logo: "https://haklweb.b-cdn.net/UKHL/noranda.png",
    },
    {
      name: "Princ Albert Reiders",
      slug: "princ-albert-reiders",
      url: "teams/princ-albert-reiders/index.html",
      logo: "https://haklweb.b-cdn.net/UKHL/princ%20albert.png",
    },
    {
      name: "Red Deer Rebels",
      slug: "red-deer-rebels",
      url: "teams/red-deer-rebels/index.html",
      logo: "https://haklweb.b-cdn.net/UKHL/reed-dear%20rebels.png",
    },
    {
      name: "Regina Pats",
      slug: "regina-pats",
      url: "teams/regina-pats/index.html",
      logo: "https://haklweb.b-cdn.net/UKHL/Regina%20pats%20znak.png",
    },
    {
      name: "Saskatoon Blades",
      slug: "saskatoon-blades",
      url: "teams/saskatoon-blades/index.html",
      logo: "https://haklweb.b-cdn.net/UKHL/saskatoon_01.png",
    },
    {
      name: "Sherbrooke Phoenix",
      slug: "sherbrooke-phoenix",
      url: "teams/sherbrooke-phoenix/index.html",
      logo: "https://haklweb.b-cdn.net/UKHL/sherbrooke.png",
    },
    {
      name: "Schefferville Fire Pinguins",
      slug: "schefferville-fire-pinguins",
      url: "teams/schefferville-fire-pinguins/index.html",
      logo: "https://haklweb.b-cdn.net/UKHL/schefferville.png",
    },
    {
      name: "St. John’s Lighthouse",
      slug: "st-johns-lighthouse",
      url: "teams/st-johns-lighthouse/index.html",
      logo: "https://haklweb.b-cdn.net/UKHL/stJohns.png",
    },
    {
      name: "Sudbury Wolves",
      slug: "sudbury-wolves",
      url: "teams/sudbury-wolves/index.html",
      logo: "https://haklweb.b-cdn.net/UKHL/sudbury%20wolves.png",
    },
    {
      name: "Sydney Iron Stars",
      slug: "sydney-iron-stars",
      url: "teams/sydney-iron-stars/index.html",
      logo: "https://haklweb.b-cdn.net/UKHL/sydney.png",
    },
    {
      name: "Thunder Bay Sailors",
      slug: "thunder-bay-sailors",
      url: "teams/thunder-bay-sailors/index.html",
      logo: "https://haklweb.b-cdn.net/UKHL/thb.png",
    },
    {
      name: "Timmins Lizards",
      slug: "timmins-lizards",
      url: "teams/timmins-lizards/index.html",
      logo: "https://haklweb.b-cdn.net/UKHL/timmins.png",
    },
    {
      name: "Vancouver Giants",
      slug: "vancouver-giants",
      url: "teams/vancouver-giants/index.html",
      logo: "https://haklweb.b-cdn.net/UKHL/vancouver.png",
    },
    {
      name: "Victoria Royals",
      slug: "victoria-royals",
      url: "teams/victoria-royals/index.html",
      logo: "https://haklweb.b-cdn.net/UKHL/victoria%20royals.png",
    },
    {
      name: "Whitehorse Stallions",
      slug: "whitehorse-stallions",
      url: "teams/whitehorse-stallions/index.html",
      logo: "https://haklweb.b-cdn.net/UKHL/whitehorse.png",
    },
    {
      name: "Windsort Spitfires",
      slug: "windsort-spitfires",
      url: "teams/windsort-spitfires/index.html",
      logo: "https://haklweb.b-cdn.net/UKHL/windsort.png",
    },
    {
      name: "Yellowknife Killers",
      slug: "yellowknife-killers",
      url: "teams/yellowknife-killers/index.html",
      logo: "https://haklweb.b-cdn.net/UKHL/yellowknife.png",
    },
  ],
};
