import { X } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export function AlltagsKompassModal() {
  const setHouseModal = useAppStore((s) => s.setHouseModal);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-xl w-full p-6 space-y-4 pop-in">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-black text-slate-900">
            🛡️ Mein Alltags-Kompass: Sicher &amp; schlau im Netz
          </h3>
          <button
            type="button"
            onClick={() => setHouseModal(null)}
            className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs sm:text-sm text-slate-600">
          Diese 5 Regeln helfen dir jeden Tag am Handy, Tablet und Computer – in der Schule und
          zuhause:
        </p>

        <div className="space-y-2.5 text-xs sm:text-sm">
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
            <strong>1. 🔍 Erst prüfen, dann glauben:</strong> Steht «Gesponsert» davor? Klingt es
            zu verrückt? Prüfe wichtige Infos immer auf einer 2. seriösen Seite!
          </div>
          <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-200">
            <strong>2. 📷 Respekt bei Bildern:</strong> Kopiere keine fremden Google-Fotos (nutze
            Pixabay + Quelle) und poste niemals Fotos von anderen Kindern ohne Erlaubnis!
          </div>
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200">
            <strong>3. 🔒 Bahnhof-Plakatwand-Probe:</strong> Wohnadresse, Handynummer, Schule und
            Passwörter bleiben immer geheim (Rot!).
          </div>
          <div className="p-3.5 rounded-xl bg-indigo-50 border border-indigo-200">
            <strong>4. 💬 Fair im Chat:</strong> Keine GROSSBUCHSTABEN (= Schreien), freundlich
            bleiben, und bei Streit persönlich reden statt schreiben.
          </div>
          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200">
            <strong>5. ⏰ Bildschirm-Balance:</strong> Autoplay ausschalten, rechtzeitig Pause machen
            und Schlaf, Sport &amp; Freunde nicht vergessen!
          </div>
        </div>
      </div>
    </div>
  );
}
