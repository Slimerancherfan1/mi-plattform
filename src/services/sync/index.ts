import { appsScriptAdapter } from './appsScriptAdapter';
import { firebaseAdapter } from './firebaseAdapter';
import type { SyncAdapter } from './types';

export function getSyncAdapter(): SyncAdapter {
  const provider = import.meta.env.VITE_SYNC_PROVIDER;
  if (provider === 'firebase') return firebaseAdapter;
  return appsScriptAdapter;
}

export { appsScriptAdapter, firebaseAdapter };
export type { CloudSnapshot, CloudUploadResult, SyncAdapter } from './types';
