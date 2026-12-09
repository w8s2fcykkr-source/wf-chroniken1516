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
                   text: "Für jede gemeinsame Wanderung." }
  },

  AUSFLUEGE: [
    {
      nr: 1,
      von: "2023-06-30", bis: "2023-07-02",
      ort: "Augsburg",
      organisator: "",
      teilnehmende: ["Frank", "Ferdinand", "Bernhard"],
      aktivitaeten: ["Stadtfest Augsburg"],
      sprueche: [],
      fotos: ""
    },
    {
      nr: 2,
      von: "2023-12-01", bis: "2023-12-03",
      ort: "Loßburg",
      organisator: "",
      teilnehmende: ["Frank", "Ferdinand", "Bernhard", "Armin", "Manuel", "Patrick"],
        aktivitaeten: [name: "Brauereibesichtigung Alpirsbacher Klosterbräu"
                      kronkorken: "brauerei"
      ],
      sprueche: [],
      fotos: ""
    },
    {
      nr: 3,
      von: "", bis: "",
      ort: "ORT",
      organisator: "",
      teilnehmende: [],
      aktivitaeten: [],
      sprueche: [],
      fotos: ""
    },
    {
      nr: 4,
      von: "", bis: "",
      ort: "ORT",
      organisator: "",
      teilnehmende: [],
      aktivitaeten: [],
      sprueche: [],
      fotos: ""
    },
    {
      nr: 5,
      von: "2026-12-11", bis: "2026-12-13",
      start: "",          // optional Abfahrt, z. B. "17:00" (leer = 00:00)
      ende: "",           // optional Rückkehr, z. B. "15:00" (leer = 23:59)
      ort: "ORT",
      organisator: "Frank",
      teilnehmende: [],

      // Aktivitäten: einfacher Text oder mit Kronkorken.
      //   "Grillen"
      //   { name: "Therme", kronkorken: "sauna" }                              -> alle Teilnehmenden
      //   { name: "Wanderung", kronkorken: "wanderung", an: ["Thomas", "Max"] } -> nur diese
      aktivitaeten: [],

      // Teams (optional, werden jedes Mal neu gemischt). Mitglieder zählen als Teilnehmende.
      teams: [
        { name: "Team A", mitglieder: [] },
        { name: "Team B", mitglieder: [] }
      ],

      // Spiele: gewinner = Namen oder Teamname ("Team A") -> jedes Teammitglied bekommt den Kronkorken.
      spiele: [
        { name: "Quiz", kronkorken: "quizmeister", gewinner: [] }
      ],

      // Spezial-Kronkorken ohne Spiel/Aktivität: { art: "xyz", an: ["Thomas"] }
      kronkorken: [],

      // Sprüche: { text: "…", von: "Thomas" }
      sprueche: [],

      fotos: ""
    }
  ]
};
