import type { ModuleDef } from '../types/curriculum';
import type { ModuleAccessMap, Student, StudentAvatar, StudentProgress } from '../types/state';
import { DEFAULT_MODULES } from './modules';

export function createEmptyProgress(modules: ModuleDef[] = DEFAULT_MODULES): StudentProgress {
  const stages: StudentProgress['stages'] = {};
  const moduleChecks: StudentProgress['moduleChecks'] = {};
  modules.forEach((m) => {
    moduleChecks[m.id] = { status: 'open', requestedAt: null, reviewedAt: null, feedback: '' };
    m.stages.forEach((s) => {
      stages[s.id] = { done: false, thumb: '', eaText: '', tryOuts: {}, data: {} };
    });
  });
  return { stages, moduleChecks };
}

export function createDefaultAvatar(name: string): StudentAvatar {
  const defaults: Omit<StudentAvatar, 'name' | 'customized'>[] = [
    { shirt: '#4f46e5', pants: '#1e293b', hat: 'cap', skin: '#f5cba7' },
    { shirt: '#ec4899', pants: '#312e81', hat: 'headphones', skin: '#f0b27a' },
    { shirt: '#10b981', pants: '#334155', hat: 'visor', skin: '#e59866' },
    { shirt: '#f59e0b', pants: '#1e3a8a', hat: 'crown', skin: '#f5cba7' }
  ];
  const idx = Math.abs((name || 'A').charCodeAt(0)) % defaults.length;
  return {
    name: (name || 'Spieler').split(' ')[0] + '_Hero',
    ...defaults[idx],
    customized: false
  };
}

export function createDefaultModuleAccess(modules: ModuleDef[] = DEFAULT_MODULES): ModuleAccessMap {
  const map: ModuleAccessMap = {};
  modules.forEach((m, idx) => {
    map[m.id] = {
      'HK A': idx === 0 ? 'open' : 'sequential',
      'HK B': idx === 0 ? 'open' : 'sequential'
    };
  });
  return map;
}

export const INITIAL_STUDENTS: Student[] = [
  {
    "id": "stu_1",
    "name": "Lukas M.",
    "login": "lukas",
    "pass": "biel1",
    "group": "HK A",
    "progress": {
      "stages": {
        "s0_1": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s0_2": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s0_3": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s1_1": {
          "done": true,
          "thumb": "up",
          "eaText": "Bei Helles Köpfchen gab es keine Werbung.",
          "tryOuts": {
            "0": true,
            "1": true
          },
          "data": {
            "q_a": "ja",
            "q_b": "nein",
            "q_c": "ja",
            "q_d": "nein",
            "q_e": "nein",
            "merksatz": "Oben steht oft Gesponsert – ich lese immer Titel und Beschreibung."
          }
        },
        "s1_2": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {
            "f1": "fake",
            "f2": "fakt",
            "f3": "fake"
          }
        },
        "s1_3": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {
            "0": true,
            "1": true,
            "2": true,
            "3": true
          },
          "data": {
            "googleOk": "nein",
            "cc_by": "nennung",
            "cc_nc": "nicht_kommerziell",
            "cc_nd": "nicht_veraendern",
            "cc_sa": "gleiche_lizenz",
            "citeAuthor": "Hans",
            "citePlatform": "Pixabay",
            "citeLicense": "CC0 (Frei)"
          }
        },
        "s1_4": {
          "done": true,
          "thumb": "up",
          "eaText": "Auf Klexikon gegengeprüft.",
          "tryOuts": {},
          "data": {
            "step": 4,
            "chk_wer": true,
            "chk_wie": true,
            "chk_warum": true,
            "chk_werbung": true,
            "chk_eindruck": true,
            "animal": "Rotfuchs",
            "habitat": "Wälder, Wiesen und Stadtrand von Biel",
            "food": "Mäuse, Beeren, Regenwürmer",
            "facts": "Der Rotfuchs hört Mäuse sogar unter einer dicken Schneedecke.",
            "source": "Bild: Hans / Pixabay, CC0",
            "uploadedFileName": "rotfuchs_pixabay.jpg"
          }
        },
        "s2_1": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s2_2": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s2_3": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s3_1": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s3_2": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s3_3": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_1": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_2": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_3": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_4": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_5": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_6": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_7": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_8": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s5_1": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s5_2": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s6_1": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s6_2": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        }
      },
      "moduleChecks": {
        "m0": {
          "status": "approved",
          "requestedAt": "20.11.2026",
          "reviewedAt": "20.11.2026",
          "feedback": "Super Windows-Ordnung, Lukas! Modul 1 ist frei.",
          "profiSolved": true,
          "meisterSolved": false
        },
        "m1": {
          "status": "waiting",
          "requestedAt": "Heute, 15:52",
          "reviewedAt": null,
          "feedback": ""
        },
        "m2": {
          "status": "open",
          "requestedAt": null,
          "reviewedAt": null,
          "feedback": ""
        },
        "m3": {
          "status": "open",
          "requestedAt": null,
          "reviewedAt": null,
          "feedback": ""
        },
        "m4": {
          "status": "open",
          "requestedAt": null,
          "reviewedAt": null,
          "feedback": ""
        },
        "m5": {
          "status": "open",
          "requestedAt": null,
          "reviewedAt": null,
          "feedback": ""
        },
        "m6": {
          "status": "open",
          "requestedAt": null,
          "reviewedAt": null,
          "feedback": ""
        }
      }
    }
  },
  {
    "id": "stu_2",
    "name": "Mia K.",
    "login": "mia",
    "pass": "biel2",
    "group": "HK A",
    "progress": {
      "stages": {
        "s0_1": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s0_2": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s0_3": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s1_1": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s1_2": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s1_3": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s1_4": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s2_1": {
          "done": true,
          "thumb": "up",
          "eaText": "Makro-Foto vom Bleistiftspitzer gemacht.",
          "tryOuts": {
            "0": true,
            "1": true,
            "2": true
          },
          "data": {
            "q_vogel": "kleiner",
            "q_frosch": "groesser",
            "reflection": "Unser Rucksack sah in der Froschperspektive riesig aus."
          }
        },
        "s2_2": {
          "done": false,
          "thumb": "mid",
          "eaText": "",
          "tryOuts": {},
          "data": {
            "grid": [
              0,
              1,
              1,
              0,
              0,
              1,
              1,
              0,
              1,
              1,
              1,
              1,
              1,
              1,
              1,
              1,
              1,
              1,
              1,
              1,
              1,
              1,
              1,
              1,
              1,
              1,
              1,
              1,
              1,
              1,
              1,
              1,
              0,
              1,
              1,
              1,
              1,
              1,
              1,
              0,
              0,
              0,
              1,
              1,
              1,
              1,
              0,
              0,
              0,
              0,
              0,
              1,
              1,
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              0,
              0
            ],
            "decodeAnswer": "T",
            "editDone": true
          }
        },
        "s2_3": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s3_1": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s3_2": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s3_3": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_1": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_2": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_3": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_4": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_5": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_6": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_7": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_8": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s5_1": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s5_2": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s6_1": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s6_2": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        }
      },
      "moduleChecks": {
        "m0": {
          "status": "approved",
          "requestedAt": "20.11.2026",
          "reviewedAt": "20.11.2026",
          "feedback": "Ordner sauber angelegt!"
        },
        "m1": {
          "status": "approved",
          "requestedAt": "01.12.2026",
          "reviewedAt": "01.12.2026",
          "feedback": "Toller Schneeeulen-Steckbrief!"
        },
        "m2": {
          "status": "open",
          "requestedAt": null,
          "reviewedAt": null,
          "feedback": ""
        },
        "m3": {
          "status": "open",
          "requestedAt": null,
          "reviewedAt": null,
          "feedback": ""
        },
        "m4": {
          "status": "open",
          "requestedAt": null,
          "reviewedAt": null,
          "feedback": ""
        },
        "m5": {
          "status": "open",
          "requestedAt": null,
          "reviewedAt": null,
          "feedback": ""
        },
        "m6": {
          "status": "open",
          "requestedAt": null,
          "reviewedAt": null,
          "feedback": ""
        }
      }
    }
  },
  {
    "id": "stu_3",
    "name": "Noah R.",
    "login": "noah",
    "pass": "biel3",
    "group": "HK A",
    "progress": {
      "stages": {
        "s0_1": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {
            "0": true,
            "1": true,
            "2": true
          },
          "data": {
            "files": {
              "f1": "downloads",
              "f2": "dokumente",
              "f3": "bilder",
              "f4": "papierkorb"
            }
          }
        },
        "s0_2": {
          "done": false,
          "thumb": "mid",
          "eaText": "",
          "tryOuts": {
            "0": true,
            "1": true
          },
          "data": {
            "sc_save": "ctrl_s",
            "sc_undo": "ctrl_z",
            "sc_copy": "ctrl_c",
            "goodName": "b"
          }
        },
        "s0_3": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s1_1": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s1_2": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s1_3": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s1_4": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s2_1": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s2_2": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s2_3": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s3_1": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s3_2": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s3_3": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_1": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_2": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_3": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_4": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_5": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_6": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_7": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_8": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s5_1": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s5_2": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s6_1": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s6_2": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        }
      },
      "moduleChecks": {
        "m0": {
          "status": "open",
          "requestedAt": null,
          "reviewedAt": null,
          "feedback": ""
        },
        "m1": {
          "status": "open",
          "requestedAt": null,
          "reviewedAt": null,
          "feedback": ""
        },
        "m2": {
          "status": "open",
          "requestedAt": null,
          "reviewedAt": null,
          "feedback": ""
        },
        "m3": {
          "status": "open",
          "requestedAt": null,
          "reviewedAt": null,
          "feedback": ""
        },
        "m4": {
          "status": "open",
          "requestedAt": null,
          "reviewedAt": null,
          "feedback": ""
        },
        "m5": {
          "status": "open",
          "requestedAt": null,
          "reviewedAt": null,
          "feedback": ""
        },
        "m6": {
          "status": "open",
          "requestedAt": null,
          "reviewedAt": null,
          "feedback": ""
        }
      }
    }
  },
  {
    "id": "stu_4",
    "name": "Sofia T.",
    "login": "sofia",
    "pass": "biel4",
    "group": "HK B",
    "progress": {
      "stages": {
        "s0_1": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s0_2": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s0_3": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s1_1": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s1_2": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s1_3": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s1_4": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s2_1": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s2_2": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s2_3": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s3_1": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s3_2": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s3_3": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_1": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {
            "cmds": [
              "F",
              "F",
              "F",
              "R",
              "F",
              "F",
              "F"
            ]
          }
        },
        "s4_2": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {
            "q_loop": "4x",
            "q_cond": "wenn",
            "idea": "Ein Bug ist ein Fehler im Code."
          }
        },
        "s4_3": {
          "done": false,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {
            "0": true
          },
          "data": {
            "blueprint": "game",
            "mgType": "Fangspiel / Labyrinth",
            "mgTitle": "Sternen-Fänger",
            "mgPlan": "Meine Katze fängt fallende Sterne mit den Pfeiltasten."
          }
        },
        "s4_4": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_5": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_6": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_7": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_8": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s5_1": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s5_2": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s6_1": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s6_2": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        }
      },
      "moduleChecks": {
        "m0": {
          "status": "approved",
          "requestedAt": "20.11.2026",
          "reviewedAt": "20.11.2026",
          "feedback": "Alles top!",
          "profiSolved": true,
          "meisterSolved": true
        },
        "m1": {
          "status": "approved",
          "requestedAt": "27.11.2026",
          "reviewedAt": "27.11.2026",
          "feedback": "Sehr sorgfältig!",
          "profiSolved": true,
          "meisterSolved": true
        },
        "m2": {
          "status": "approved",
          "requestedAt": "04.12.2026",
          "reviewedAt": "04.12.2026",
          "feedback": "Ruhige Kamera, klarer Ton.",
          "profiSolved": true,
          "meisterSolved": false
        },
        "m3": {
          "status": "approved",
          "requestedAt": "06.12.2026",
          "reviewedAt": "06.12.2026",
          "feedback": "Starke Netiquette-Regeln!"
        },
        "m4": {
          "status": "open",
          "requestedAt": null,
          "reviewedAt": null,
          "feedback": ""
        },
        "m5": {
          "status": "open",
          "requestedAt": null,
          "reviewedAt": null,
          "feedback": ""
        },
        "m6": {
          "status": "open",
          "requestedAt": null,
          "reviewedAt": null,
          "feedback": ""
        }
      }
    }
  },
  {
    "id": "stu_5",
    "name": "Elias B.",
    "login": "elias",
    "pass": "biel5",
    "group": "HK B",
    "progress": {
      "stages": {
        "s0_1": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s0_2": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s0_3": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s1_1": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s1_2": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s1_3": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s1_4": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s2_1": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s2_2": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s2_3": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s3_1": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s3_2": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s3_3": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_1": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_2": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_3": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_4": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_5": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_6": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_7": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_8": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s5_1": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s5_2": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s6_1": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s6_2": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        }
      },
      "moduleChecks": {
        "m0": {
          "status": "open",
          "requestedAt": null,
          "reviewedAt": null,
          "feedback": ""
        },
        "m1": {
          "status": "open",
          "requestedAt": null,
          "reviewedAt": null,
          "feedback": ""
        },
        "m2": {
          "status": "open",
          "requestedAt": null,
          "reviewedAt": null,
          "feedback": ""
        },
        "m3": {
          "status": "open",
          "requestedAt": null,
          "reviewedAt": null,
          "feedback": ""
        },
        "m4": {
          "status": "open",
          "requestedAt": null,
          "reviewedAt": null,
          "feedback": ""
        },
        "m5": {
          "status": "open",
          "requestedAt": null,
          "reviewedAt": null,
          "feedback": ""
        },
        "m6": {
          "status": "open",
          "requestedAt": null,
          "reviewedAt": null,
          "feedback": ""
        }
      }
    }
  },
  {
    "id": "stu_6",
    "name": "Leila S.",
    "login": "leila",
    "pass": "biel6",
    "group": "HK B",
    "progress": {
      "stages": {
        "s0_1": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s0_2": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s0_3": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s1_1": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s1_2": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s1_3": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s1_4": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s2_1": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s2_2": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s2_3": {
          "done": true,
          "thumb": "up",
          "eaText": "",
          "tryOuts": {},
          "data": {
            "step": 4,
            "topic": "Nomen erkennen",
            "scene1": "Titelkarte: Wie erkenne ich Nomen?",
            "cam1": "Normal (Augenhöhe)",
            "scene2": "Probe mit der/die/das am Tisch zeigen.",
            "cam2": "Vogelperspektive (von oben auf Tisch)",
            "scene3": "Merksatz: Nomen schreibt man gross!",
            "cam3": "Normal (Augenhöhe)",
            "c1": true,
            "c2": true,
            "c3": true,
            "c4": true,
            "filmFileName": "Lernfilm_Leila_Sofia.mp4",
            "filmFileSize": "8.4 MB"
          }
        },
        "s3_1": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s3_2": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s3_3": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_1": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_2": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_3": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_4": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_5": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_6": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_7": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s4_8": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s5_1": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s5_2": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s6_1": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        },
        "s6_2": {
          "done": false,
          "thumb": "",
          "eaText": "",
          "tryOuts": {},
          "data": {}
        }
      },
      "moduleChecks": {
        "m0": {
          "status": "approved",
          "requestedAt": "20.11.2026",
          "reviewedAt": "20.11.2026",
          "feedback": "Gut!"
        },
        "m1": {
          "status": "approved",
          "requestedAt": "27.11.2026",
          "reviewedAt": "27.11.2026",
          "feedback": "Gute Arbeit!"
        },
        "m2": {
          "status": "waiting",
          "requestedAt": "Heute, 07:58",
          "reviewedAt": null,
          "feedback": ""
        },
        "m3": {
          "status": "open",
          "requestedAt": null,
          "reviewedAt": null,
          "feedback": ""
        },
        "m4": {
          "status": "open",
          "requestedAt": null,
          "reviewedAt": null,
          "feedback": ""
        },
        "m5": {
          "status": "open",
          "requestedAt": null,
          "reviewedAt": null,
          "feedback": ""
        },
        "m6": {
          "status": "open",
          "requestedAt": null,
          "reviewedAt": null,
          "feedback": ""
        }
      }
    }
  }
];
