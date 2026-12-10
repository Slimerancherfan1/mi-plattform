import type { AppSettings, Student } from '../../types/state';
import type { CloudSnapshot, CloudUploadResult, SyncAdapter } from './types';

// Optionaler alternativer Adapter für Firebase Firestore (REST API ohne zusätzliches SDK-Bundle).
// Standardmässig ist Google Apps Script v2 aktiv (100 % kostenlos inkl. Drive-Dateiablage ohne Kreditkarte).
export const firebaseAdapter: SyncAdapter = {
  id: 'firebase',

  async loadAll(_endpoint: string): Promise<CloudSnapshot> {
    const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID;
    const apiKey = import.meta.env.VITE_FIREBASE_API_KEY;
    if (!projectId || !apiKey) {
      return { ok: false, students: [] };
    }
    const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/students?key=${apiKey}&pageSize=100`;
    const res = await fetch(url);
    if (!res.ok) return { ok: false, students: [] };
    const json = await res.json();
    const students: Student[] = (json.documents || [])
      .map((doc: { fields?: { jsonData?: { stringValue?: string } } }) => {
        try {
          return JSON.parse(doc.fields?.jsonData?.stringValue || 'null');
        } catch {
          return null;
        }
      })
      .filter(Boolean);
    return { ok: true, students };
  },

  async saveStudent(_endpoint: string, student: Student): Promise<boolean> {
    const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID;
    const apiKey = import.meta.env.VITE_FIREBASE_API_KEY;
    if (!projectId || !apiKey) return false;
    const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/students/${encodeURIComponent(
      student.id
    )}?key=${apiKey}`;
    const res = await fetch(url, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fields: {
          jsonData: { stringValue: JSON.stringify(student) },
          updatedAt: { stringValue: new Date().toISOString() }
        }
      })
    });
    return res.ok;
  },

  async saveRoster(endpoint: string, students: Student[]): Promise<boolean> {
    const results = await Promise.all(students.map((st) => this.saveStudent(endpoint, st)));
    return results.every(Boolean);
  },

  async deleteStudent(_endpoint: string, studentId: string): Promise<boolean> {
    const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID;
    const apiKey = import.meta.env.VITE_FIREBASE_API_KEY;
    if (!projectId || !apiKey) return false;
    const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/students/${encodeURIComponent(
      studentId
    )}?key=${apiKey}`;
    const res = await fetch(url, { method: 'DELETE' });
    return res.ok;
  },

  async saveSettings(_endpoint: string, settings: Partial<AppSettings>): Promise<boolean> {
    const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID;
    const apiKey = import.meta.env.VITE_FIREBASE_API_KEY;
    if (!projectId || !apiKey) return false;
    const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/meta/settings?key=${apiKey}`;
    const res = await fetch(url, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fields: {
          jsonData: { stringValue: JSON.stringify(settings) },
          updatedAt: { stringValue: new Date().toISOString() }
        }
      })
    });
    return res.ok;
  },

  async uploadFile(): Promise<CloudUploadResult | null> {
    // Firebase Storage benötigt i. d. R. den Blaze-Plan; für kostenlose Datei-Uploads Apps Script verwenden.
    return {
      ok: false,
      error: 'Für kostenlose Datei-Abgaben bitte Google Apps Script als Sync-Backend nutzen.'
    };
  }
};
