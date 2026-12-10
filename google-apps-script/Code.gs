// Google Apps Script v2 (Code.gs) — Konfliktfreier Cloud-Sync für 21 Schul-Laptops / iPads
// 100 % kostenlos im Google-Konto (15 GB Speicherplatz, keine Kreditkarte nötig).
//
// EINRICHTUNG IN 3 MINUTEN:
// 1. Neues Google Sheet erstellen (z. B. «MI_Plattform_5Kl_Plaenke»)
// 2. Menü: Erweiterungen -> Apps Script -> diesen gesamten Code einfügen & speichern
// 3. Oben rechts: Bereitstellen -> Neue Bereitstellung
//    - Typ: Web-App
//    - Ausführen als: «Ich»
//    - Zugriff: «Jeder»
// 4. Web-App-URL kopieren und in Vercel/Netlify als VITE_CLOUD_ENDPOINT eintragen
//    (oder direkt im LP-Cockpit unter «Cloud-Sync» hinterlegen).

var SPREADSHEET_ID = '1if34vaIvX4aX42qsgIaVpSgsfDsWCohzmB6MlTyWZDE';
var ABGABEN_FOLDER_ID = '1saWn8CJjkgNJ5ZR9KLKmKByOXfPniNnR';
var FOLDER_NAME = 'MI_Abgaben_5Kl';
var SHEET_STUDENTS = 'SuS_Fortschritt';
var SHEET_SETTINGS = 'Klassen_Einstellungen';
var MAX_UPLOAD_BYTES = 25 * 1024 * 1024; // 25 MB (Apps Script Limit bei Base64-Payload)

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function getTargetSpreadsheet() {
  return SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.openById(SPREADSHEET_ID);
}

function getOrCreateFolder(subName) {
  var root = null;
  if (ABGABEN_FOLDER_ID) {
    try {
      root = DriveApp.getFolderById(ABGABEN_FOLDER_ID);
    } catch (err) {
      root = null;
    }
  }
  if (!root) {
    var rootIt = DriveApp.getFoldersByName(FOLDER_NAME);
    root = rootIt.hasNext() ? rootIt.next() : DriveApp.createFolder(FOLDER_NAME);
  }
  if (!subName) return root;
  var safeName = String(subName).replace(/[^a-zA-Z0-9_-]/g, '_') || 'Allgemein';
  var subIt = root.getFoldersByName(safeName);
  return subIt.hasNext() ? subIt.next() : root.createFolder(safeName);
}

function getOrCreateStudentsSheet() {
  var ss = getTargetSpreadsheet();
  var sh = ss.getSheetByName(SHEET_STUDENTS);
  if (!sh) {
    sh = ss.insertSheet(SHEET_STUDENTS);
    sh.appendRow(['StudentId', 'Name', 'Halbklasse', 'JsonData', 'UpdatedAt']);
    sh.setFrozenRows(1);
  }
  return sh;
}

function getOrCreateSettingsSheet() {
  var ss = getTargetSpreadsheet();
  var sh = ss.getSheetByName(SHEET_SETTINGS);
  if (!sh) {
    sh = ss.insertSheet(SHEET_SETTINGS);
    sh.appendRow(['Key', 'JsonData', 'UpdatedAt']);
    sh.setFrozenRows(1);
  }
  return sh;
}

function readAllStudents() {
  var sh = getOrCreateStudentsSheet();
  var rows = sh.getDataRange().getValues();
  var students = [];
  for (var i = 1; i < rows.length; i++) {
    if (rows[i][3]) {
      try {
        students.push(JSON.parse(rows[i][3]));
      } catch (err) {}
    }
  }
  return students;
}

function readSettings() {
  var sh = getOrCreateSettingsSheet();
  var rows = sh.getDataRange().getValues();
  var settings = {};
  for (var i = 1; i < rows.length; i++) {
    var key = rows[i][0];
    var raw = rows[i][1];
    if (key && raw) {
      try {
        settings[key] = JSON.parse(raw);
      } catch (err) {}
    }
  }
  return settings;
}

function upsertStudentRow(sh, st, nowIso) {
  var rows = sh.getDataRange().getValues();
  var targetRow = -1;
  for (var i = 1; i < rows.length; i++) {
    if (rows[i][0] === st.id) {
      targetRow = i + 1;
      break;
    }
  }
  st.updatedAt = nowIso;
  var jsonStr = JSON.stringify(st);
  if (targetRow > 0) {
    sh.getRange(targetRow, 2, 1, 4).setValues([[st.name, st.group, jsonStr, nowIso]]);
  } else {
    sh.appendRow([st.id, st.name, st.group, jsonStr, nowIso]);
  }
}

function doGet(e) {
  var students = readAllStudents();
  var settings = readSettings();
  return jsonOut({
    ok: true,
    version: 2,
    students: students,
    settings: settings,
    serverTime: new Date().toISOString()
  });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  var locked = false;
  try {
    var body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var now = new Date().toISOString();

    // 1. Datei-Upload (ohne langes Sheet-Lock möglich)
    if (body.action === 'upload' && body.fileData && body.fileName) {
      var rawBase64 = String(body.fileData).split(',').pop();
      var approxBytes = Math.floor((rawBase64.length * 3) / 4);
      if (approxBytes > MAX_UPLOAD_BYTES) {
        return jsonOut({
          ok: false,
          error: 'Datei ist grösser als 25 MB. Bitte Video/Datei kürzer exportieren oder komprimieren.'
        });
      }
      var folder = getOrCreateFolder(body.studentLogin || 'Allgemein');
      var bytes = Utilities.base64Decode(rawBase64);
      var blob = Utilities.newBlob(
        bytes,
        body.mimeType || 'application/octet-stream',
        body.fileName
      );
      var file = folder.createFile(blob);
      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      return jsonOut({
        ok: true,
        fileId: file.getId(),
        fileUrl: file.getUrl(),
        thumbUrl: 'https://drive.google.com/thumbnail?id=' + file.getId() + '&sz=w600',
        fileName: file.getName()
      });
    }

    locked = lock.tryLock(15000);
    if (!locked) {
      return jsonOut({ ok: false, error: 'Server beschäftigt, bitte kurz erneut versuchen.' });
    }

    // 2. Atomares Speichern genau EINES Kindes (verhindert Überschreibungen zwischen 21 Geräten!)
    if (body.action === 'saveStudent' && body.student && body.student.id) {
      var shOne = getOrCreateStudentsSheet();
      upsertStudentRow(shOne, body.student, now);
      return jsonOut({ ok: true, updatedAt: now, studentId: body.student.id });
    }

    // 3. Klassenliste / Sammel-Speicherung (z. B. Roster-Import im LP-Cockpit)
    if ((body.action === 'saveRoster' || body.action === 'save') && Array.isArray(body.students)) {
      var shMany = getOrCreateStudentsSheet();
      body.students.forEach(function (st) {
        if (st && st.id) upsertStudentRow(shMany, st, now);
      });
      return jsonOut({ ok: true, updatedAt: now, count: body.students.length });
    }

    // 4. Kind aus Sheet entfernen (wenn LP Schülerin/Schüler löscht)
    if (body.action === 'deleteStudent' && body.studentId) {
      var shDel = getOrCreateStudentsSheet();
      var delRows = shDel.getDataRange().getValues();
      for (var d = delRows.length - 1; d >= 1; d--) {
        if (delRows[d][0] === body.studentId) {
          shDel.deleteRow(d + 1);
        }
      }
      return jsonOut({ ok: true, deletedId: body.studentId, updatedAt: now });
    }

    // 5. Klassen-Einstellungen speichern (Halbklassen-Freischaltung, LP-Baukasten, Shop-Belohnungen)
    if (body.action === 'saveSettings' && body.settings) {
      var shSet = getOrCreateSettingsSheet();
      var setRows = shSet.getDataRange().getValues();
      var keyMap = {};
      for (var r = 1; r < setRows.length; r++) {
        keyMap[setRows[r][0]] = r + 1;
      }
      var keys = Object.keys(body.settings);
      for (var k = 0; k < keys.length; k++) {
        var key = keys[k];
        var valStr = JSON.stringify(body.settings[key]);
        if (keyMap[key]) {
          shSet.getRange(keyMap[key], 2, 1, 2).setValues([[valStr, now]]);
        } else {
          shSet.appendRow([key, valStr, now]);
        }
      }
      return jsonOut({ ok: true, updatedAt: now });
    }

    return jsonOut({ ok: false, error: 'Unbekannte Aktion' });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err && err.message ? err.message : err) });
  } finally {
    if (locked) {
      try {
        lock.releaseLock();
      } catch (e2) {}
    }
  }
}
