import type { AppSettings, Student } from '../../types/state';
import type { CloudSnapshot, CloudUploadResult, SyncAdapter } from './types';

function isValidHttpsUrl(url: string): boolean {
  return typeof url === 'string' && url.trim().startsWith('https://');
}

async function postAppsScript<T = { ok: boolean }>(
  endpoint: string,
  payload: Record<string, unknown>
): Promise<T | null> {
  if (!isValidHttpsUrl(endpoint)) return null;
  const res = await fetch(endpoint.trim(), {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.json()) as T;
}

export const appsScriptAdapter: SyncAdapter = {
  id: 'apps_script',

  async loadAll(endpoint: string): Promise<CloudSnapshot> {
    if (!isValidHttpsUrl(endpoint)) {
      return { ok: false, students: [] };
    }
    const sep = endpoint.includes('?') ? '&' : '?';
    const res = await fetch(`${endpoint.trim()}${sep}_ts=${Date.now()}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as CloudSnapshot;
    return {
      ok: Boolean(data?.ok),
      students: Array.isArray(data?.students) ? data.students : [],
      settings: data?.settings,
      serverTime: data?.serverTime
    };
  },

  async saveStudent(endpoint: string, student: Student): Promise<boolean> {
    const res = await postAppsScript<{ ok?: boolean }>(endpoint, {
      action: 'saveStudent',
      student
    });
    return Boolean(res?.ok);
  },

  async saveRoster(endpoint: string, students: Student[]): Promise<boolean> {
    const res = await postAppsScript<{ ok?: boolean }>(endpoint, {
      action: 'saveRoster',
      students
    });
    return Boolean(res?.ok);
  },

  async deleteStudent(endpoint: string, studentId: string): Promise<boolean> {
    const res = await postAppsScript<{ ok?: boolean }>(endpoint, {
      action: 'deleteStudent',
      studentId
    });
    return Boolean(res?.ok);
  },

  async saveSettings(endpoint: string, settings: Partial<AppSettings>): Promise<boolean> {
    const res = await postAppsScript<{ ok?: boolean }>(endpoint, {
      action: 'saveSettings',
      settings
    });
    return Boolean(res?.ok);
  },

  async uploadFile(
    endpoint: string,
    studentLogin: string,
    fileName: string,
    mimeType: string,
    dataUrl: string
  ): Promise<CloudUploadResult | null> {
    if (!isValidHttpsUrl(endpoint)) return null;
    try {
      const res = await postAppsScript<CloudUploadResult>(endpoint, {
        action: 'upload',
        studentLogin,
        fileName,
        mimeType,
        fileData: dataUrl
      });
      return res;
    } catch {
      return null;
    }
  }
};
