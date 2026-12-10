import type { AppSettings, Student } from '../../types/state';

export interface CloudSnapshot {
  ok: boolean;
  students: Student[];
  settings?: Partial<AppSettings>;
  serverTime?: string;
}

export interface CloudUploadResult {
  ok: boolean;
  fileId?: string;
  fileUrl?: string;
  thumbUrl?: string;
  fileName?: string;
  error?: string;
}

export interface SyncAdapter {
  readonly id: 'apps_script' | 'firebase';
  loadAll(endpoint: string): Promise<CloudSnapshot>;
  saveStudent(endpoint: string, student: Student): Promise<boolean>;
  saveRoster(endpoint: string, students: Student[]): Promise<boolean>;
  deleteStudent(endpoint: string, studentId: string): Promise<boolean>;
  saveSettings(endpoint: string, settings: Partial<AppSettings>): Promise<boolean>;
  uploadFile(
    endpoint: string,
    studentLogin: string,
    fileName: string,
    mimeType: string,
    dataUrl: string
  ): Promise<CloudUploadResult | null>;
}
