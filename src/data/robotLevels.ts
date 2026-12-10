import type { RobotLevel } from '../types/curriculum';

export const ROBOT_LEVELS: RobotLevel[] = [
  {
    "id": 1,
    "name": "Level 1: L-Kurve (Max. 7 Blöcke)",
    "hint": "Plane zuerst alle Schritte im Kopf und drücke dann ▶ Code testen!",
    "start": [
      0,
      3,
      0
    ],
    "goal": [
      3,
      0
    ],
    "key": null,
    "maxCmds": 7,
    "walls": [
      "1,2",
      "2,1",
      "1,1",
      "2,2"
    ]
  },
  {
    "id": 2,
    "name": "Level 2: Zickzack-Treppe (Max. 12)",
    "hint": "Achtung: Der 3×-Block prallt hier gegen Wände! Schlängle dich Stufe für Stufe nach oben rechts.",
    "start": [
      0,
      3,
      1
    ],
    "goal": [
      3,
      0
    ],
    "key": null,
    "maxCmds": 12,
    "walls": [
      "0,2",
      "2,3",
      "1,1",
      "2,0",
      "3,2"
    ]
  },
  {
    "id": 3,
    "name": "Level 3: Die Sackgasse (Max. 10)",
    "hint": "Der direkte Weg ist zu – drehe nach rechts und plane einen klugen Umweg!",
    "start": [
      0,
      0,
      1
    ],
    "goal": [
      3,
      3
    ],
    "key": null,
    "maxCmds": 10,
    "walls": [
      "1,0",
      "1,1",
      "1,2",
      "3,1",
      "2,2"
    ]
  },
  {
    "id": 4,
    "name": "Level 4: Schleifen-Zwang (Max. 3 Blöcke!)",
    "hint": "Geht NUR mit dem orangen 🔁 3×-Block! 3× hoch, rechts drehen, 3× vorwärts = genau 3 Blöcke!",
    "start": [
      0,
      3,
      0
    ],
    "goal": [
      3,
      0
    ],
    "key": null,
    "maxCmds": 3,
    "walls": [
      "1,3",
      "1,2",
      "1,1",
      "2,2",
      "3,2"
    ]
  },
  {
    "id": 5,
    "name": "Level 5: Schlüssel im Zentrum (Max. 10)",
    "hint": "Hole zuerst den goldenen Schlüssel 🔑 in der Mitte ab und fahre dann zum Stern ⭐!",
    "start": [
      0,
      3,
      0
    ],
    "goal": [
      3,
      0
    ],
    "key": [
      1,
      1
    ],
    "maxCmds": 10,
    "walls": [
      "0,0",
      "1,2",
      "2,2",
      "2,0",
      "3,2"
    ]
  },
  {
    "id": 6,
    "name": "Level 6: 🏆 Grosses Meister-Labyrinth (Max. 12)",
    "hint": "Echte Kopfnuss: Starte mit 🔁 3× zum Schlüssel 🔑 unten rechts und schlängle dich zurück nach oben links zum ⭐!",
    "start": [
      0,
      3,
      1
    ],
    "goal": [
      0,
      0
    ],
    "key": [
      3,
      3
    ],
    "maxCmds": 12,
    "walls": [
      "0,2",
      "1,2",
      "1,1",
      "2,2",
      "3,0"
    ]
  }
];
