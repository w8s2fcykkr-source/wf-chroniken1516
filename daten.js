// ═══════════════════════════════════════════════════════════
//  DATEN — nur diese Datei bearbeiten
//
//  Datum "JJJJ-MM-TT", Uhrzeit (optional) "HH:MM".
//  Namen nur als Vorname eintragen ("Thomas").
//  Unbekanntes leer lassen ("" bzw. []).
// ═══════════════════════════════════════════════════════════

window.CHRONIK = {
  titel: "Wellnessfreunde Kronkorken",

  // ── Ränge nach Anzahl Ausflüge (m = männlich, w = weiblich). Wird beim Organisator und bei den Mitgliedern gezeigt.
  RAENGE: [
    { ab: 1, m: "Wellnessanwärter", w: "Wellnessanwärterin" },
    { ab: 2, m: "Wellnessfreund",   w: "Wellnessfreundin" }
  ],

  // ── Optional pro Person, z. B. "Anna": { form: "w" }. Ohne Eintrag = männliche Form.
  MITGLIEDER: {},

  // ── Kronkorken-Arten. Neue Art = ein Eintrag mehr.
  //    farbe:   rot | anthrazit | schwarz | grau | silber | messing
  //    symbol:  karte | gluehbirne | sauna | hopfen | museum | berg | krone | flamme
  //             pokal | stern | wuerfel | flasche | tropfen | handtuch
  //    zeichen: statt Symbol 1–2 Zeichen (z. B. "1")
  //    spezial: true = einmalige Auszeichnung, im Fenster nur Trägerliste statt Rangliste
  //    gruender und organisator werden automatisch vergeben.
  KRONKORKEN: {
    gruender:    { name: "Kronkorken der ersten Stunde", farbe: "schwarz",   zeichen: "1",          spezial: true,
                   text: "Für alle, die beim 1. Ausflug dabei waren." },
    organisator: { name: "Organisator",                  farbe: "rot",       symbol: "karte",
                   text: "Für jeden Ausflug, den man selbst organisiert hat." },
    quizmeister: { name: "Quizmeister",                  farbe: "anthrazit", symbol: "gluehbirne",
                   text: "Für den Sieg im Quiz. Bei Teamquiz bekommt ihn jedes Teammitglied." },
    sauna:       { name: "Sauna",                        farbe: "grau",      symbol: "sauna",
                   text: "Für jeden Ausflug mit Saunagang." },
    brauerei:    { name: "Brauereibesichtigung",         farbe: "messing",   symbol: "flasche",
                   text: "Für jede besichtigte Brauerei." },
    museum:      { name: "Museum",                       farbe: "silber",    symbol: "museum",
                   text: "Für jeden Museumsbesuch." },
    wanderung:   { name: "Wanderung",                    farbe: "anthrazit", symbol: "berg",
                   text: "Für jede gemeinsame Wanderung." },
    aggro:       { name: "Aggro-Kronkorken",             farbe: "rot",       symbol: "flamme",
                   text: "Für den aggressivsten Wellnessfreund des Ausflugs." },
    meckern:     { name: "Meckerpreis",                  farbe: "grau",      zeichen: "!",
                   text: "Für den, der am meisten gemeckert hat." }
  },

  AUSFLUEGE: [
    {
      nr: 1,
      von: "2023-06-30", bis: "2023-07-02",
      ort: "Augsburg",
      organisator: "",
      teilnehmende: ["Ferdinand", "Frank", "Bernhard"],
      aktivitaeten: [
        "Augsburger Stadtfest"
      ],
      sprueche: [],
      fotos: ""
    },
    {
      nr: 2,
      von: "2023-12-01", bis: "2023-12-03",
      ort: "Loßburg",
      organisator: "",
      teilnehmende: ["Ferdinand", "Frank", "Bernhard", "Armin", "Manuel", "Patrick"],
      aktivitaeten: [
        { name: "Wellnesshotel Hohenrodt", kronkorken: "sauna" },
        { name: "Brauereibesichtigung Alpirsbacher", kronkorken: "brauerei" }
      ],
      sprueche: [],
      fotos: ""
    },
    {
      nr: 3,
      von: "2024-11-01", bis: "2024-11-03",
      ort: "Kißlegg",
      organisator: "",
      teilnehmende: ["Ferdinand", "Frank", "Bernhard", "Armin", "Manuel", "Patrick", "Dominique"],
      aktivitaeten: [
        "Hotel Gasthof Ochsen",
        "Bierness-Wochenende",
        { name: "Brauereibesichtigung", kronkorken: "brauerei" }
      ],
      sprueche: [],
      fotos: ""
    },
    {
      nr: 4,
      von: "2025-12-12", bis: "2025-12-14",
      ort: "Waldachtal",
      organisator: "",
      teilnehmende: ["Ferdinand", "Frank", "Bernhard", "Armin", "Manuel", "Patrick"],
      aktivitaeten: [
        "Vital- und Wellnesshotel Albblick",
        { name: "Wanderung zur historischen Mönchhof-Sägemühle in Vesperweiler", kronkorken: "wanderung" }
      ],
      sprueche: [],
      fotos: ""
    },
    {
      nr: 5,
      von: "2026-12-11", bis: "2026-12-13",
      start: "",          // optional Abfahrt, z. B. "17:00" (leer = 00:00)
      ende: "11:00",           // optional Rückkehr, z. B. "15:00" (leer = 23:59)
      ort: "Nepomuk",
      organisator: "Frank",
      teilnehmende: ["Ferdinand", "Frank", "Bernhard", "Armin", "Manuel", "Patrick", "Dominique"],

      // Aktivitäten: einfacher Text oder mit Kronkorken.
      //   "Grillen"
      //   { name: "Therme", kronkorken: "sauna" }                              -> alle Teilnehmenden
      //   { name: "Wanderung", kronkorken: "wanderung", an: ["Thomas", "Max"] } -> nur diese
      //   { name: "Therme", kronkorken: ["sauna", "brauerei"] }               -> mehrere Kronkorken
      aktivitaeten: [],

      // Teams (optional, werden jedes Mal neu gemischt). Mitglieder zählen als Teilnehmende.
      teams: [
        { name: "Team A", mitglieder: ["Ferdinand", "Bernhard", "Patrick"] },
        { name: "Team B", mitglieder: ["Frank", "Armin", "Manuel", "Dominique"] }
      ],

      // Spiele: gewinner = Namen oder Teamname ("Team A") -> jedes Teammitglied bekommt den Kronkorken.
      spiele: [
        { name: "Quiz", kronkorken: "quizmeister", gewinner: ["Team A"] },
        { name: "Spiele", gewinner: ["Team A"] }
      ],

      // Spezial-Kronkorken ohne Spiel/Aktivität: { art: "xyz", an: ["Thomas"] }
      kronkorken: [
        { art: "aggro", an: ["Ferdinand"] },
        { art: "meckern", an: ["Frank"] }
      ],

      // Sprüche: { text: "…", von: "Thomas" }
      sprueche: [],

      fotos: ""
    },
    {
      nr: 6,
      von: "2027-11-12", bis: "2027-11-14",
      ort: "ORT",
      organisator: "Patrick",
      teilnehmende: [],
      aktivitaeten: [],
      sprueche: [],
      fotos: ""
    }
  ]
};
