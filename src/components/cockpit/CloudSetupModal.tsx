import { X } from 'lucide-react';
import { useState } from 'react';
import appsScriptCode from '../../../google-apps-script/Code.gs?raw';
import { useAppStore } from '../../store/useAppStore';

export function CloudSetupModal({ onClose }: { onClose: () => void }) {
  const cloudEndpoint = useAppStore((s) => s.cloudEndpoint);
  const setCloudEndpoint = useAppStore((s) => s.setCloudEndpoint);
  const loadFromCloud = useAppStore((s) => s.loadFromCloud);
  const syncRosterNow = useAppStore((s) => s.syncRosterNow);
  const syncSettingsNow = useAppStore((s) => s.syncSettingsNow);
  const addToast = useAppStore((s) => s.addToast);

  const [urlInput, setUrlInput] = useState(cloudEndpoint || '');
  const [connecting, setConnecting] = useState(false);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(appsScriptCode);
    } catch {
      // fallback
    }
    addToast('Code.gs (v2) kopiert!', 'success');
  };

  const handleConnect = async () => {
    const trimmed = urlInput.trim();
    if (!trimmed.startsWith('https://')) {
      addToast('Bitte gültige https:// URL eingeben.', 'error');
      return;
    }
    setConnecting(true);
    setCloudEndpoint(trimmed);
    const loaded = await loadFromCloud(trimmed, false);
    if (loaded) {
      await syncRosterNow();
      await syncSettingsNow();
    }
    setConnecting(false);
    onClose();
  };

  const handleDisconnect = () => {
    setCloudEndpoint('');
    addToast('Wieder im Lokal-Modus.', 'info');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-6 space-y-4 pop-in max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-extrabold text-slate-900">
            ☁️ Gratis Cloud-Speicher (Google Sheets &amp; Drive)
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs sm:text-sm text-slate-600">
          Jedes Kind bekommt im Google Sheet eine eigene Zeile (konfliktfreier Einzel-Sync mit{' '}
          <code>LockService</code>), Klassen-Einstellungen landen in{' '}
          <code>Klassen_Einstellungen</code> und alle Datei-Abgaben (.docx, .pptx, .xlsx, .sb3,
          .mp4) werden im Drive-Ordner <code>MI_Abgaben_5Kl</code> gespeichert.
        </p>

        <div className="p-4 rounded-xl bg-slate-50 border space-y-2">
          <label className="block text-xs font-bold">Google Apps Script Web-App URL:</label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="https://script.google.com/macros/s/.../exec"
              className="flex-1 px-3 py-2 text-xs rounded-xl border bg-white outline-none"
            />
            <button
              type="button"
              disabled={connecting}
              onClick={handleConnect}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer shrink-0"
            >
              {connecting ? 'Verbinde...' : 'Verbinden & abgleichen'}
            </button>
          </div>
          {cloudEndpoint && (
            <button
              type="button"
              onClick={handleDisconnect}
              className="text-[11px] text-rose-600 hover:underline cursor-pointer"
            >
              Trennen (wieder lokal)
            </button>
          )}
          <div className="text-[11px] text-slate-500 pt-1">
            💡 <strong>Profi-Tipp für alle 21 Schul-Laptops:</strong> Trage diese URL auf Vercel
            oder Netlify als <code>VITE_CLOUD_ENDPOINT</code> ein – dann sind alle Geräte sofort
            automatisch verbunden, ohne etwas eintippen zu müssen!
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold">Fertiges Google Apps Script v2 (Code.gs):</span>
            <button
              type="button"
              onClick={handleCopyCode}
              className="px-3 py-1 rounded-lg bg-slate-900 hover:bg-indigo-600 text-white text-xs font-bold cursor-pointer"
            >
              Code kopieren
            </button>
          </div>
          <pre className="p-3 rounded-xl bg-slate-900 text-emerald-300 font-mono text-[11px] max-h-56 overflow-auto">
            {appsScriptCode}
          </pre>
        </div>
      </div>
    </div>
  );
}
