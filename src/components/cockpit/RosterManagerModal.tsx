import { Printer, Trash2, UserPlus, Users, X } from 'lucide-react';
import { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import type { HalfClassGroup } from '../../types/state';

export function RosterManagerModal({ onClose }: { onClose: () => void }) {
  const students = useAppStore((s) => s.students);
  const addStudent = useAppStore((s) => s.addStudent);
  const bulkImportStudents = useAppStore((s) => s.bulkImportStudents);
  const updateStudentInfo = useAppStore((s) => s.updateStudentInfo);
  const deleteStudent = useAppStore((s) => s.deleteStudent);

  const [mode, setMode] = useState<'single' | 'bulk' | 'list'>('list');
  const [name, setName] = useState('');
  const [login, setLogin] = useState('');
  const [pass, setPass] = useState('');
  const [group, setGroup] = useState<HalfClassGroup>('HK A');
  const [bulkText, setBulkText] = useState('');
  const [bulkGroup, setBulkGroup] = useState<HalfClassGroup>('HK A');

  const handleSingleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !login.trim() || !pass.trim()) return;
    if (addStudent(name, login, pass, group)) {
      setName('');
      setLogin('');
      setPass('');
      setMode('list');
    }
  };

  const handleBulkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const count = bulkImportStudents(bulkText, bulkGroup);
    if (count > 0) {
      setBulkText('');
      setMode('list');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full p-6 space-y-4 pop-in max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-black text-slate-900">
              👥 Klassenliste verwalten ({students.length} Kinder · HK A &amp; HK B)
            </h3>
            <p className="text-xs text-slate-500">
              Datenschutzfreundlich: nur Vornamen/Kürzel + einfacher Klassen-Code, ohne E-Mail.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modus-Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setMode('list')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1.5 ${
                mode === 'list' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'
              }`}
            >
              <Users className="w-3.5 h-3.5" /> Liste ({students.length})
            </button>
            <button
              type="button"
              onClick={() => setMode('single')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1.5 ${
                mode === 'single' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'
              }`}
            >
              <UserPlus className="w-3.5 h-3.5" /> Einzeln hinzufügen
            </button>
            <button
              type="button"
              onClick={() => setMode('bulk')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                mode === 'bulk' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'
              }`}
            >
              ⚡ Schnell-Import (21 SuS)
            </button>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer flex items-center gap-1"
          >
            <Printer className="w-3.5 h-3.5" /> Drucken
          </button>
        </div>

        {mode === 'single' && (
          <form onSubmit={handleSingleSubmit} className="space-y-3 bg-slate-50 p-4 rounded-2xl border">
            <div>
              <label className="block text-xs font-semibold mb-1">Vorname (Kürzel)</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="z. B. Leonie B."
                className="w-full px-3 py-2 text-sm rounded-xl border bg-white outline-none"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Login (Vorname)</label>
                <input
                  type="text"
                  required
                  value={login}
                  onChange={(e) => setLogin(e.target.value)}
                  placeholder="leonie"
                  className="w-full px-3 py-2 text-sm rounded-xl border bg-white outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Klassen-Code</label>
                <input
                  type="text"
                  required
                  value={pass}
                  onChange={(e) => setPass(e.target.value)}
                  placeholder="biel7"
                  className="w-full px-3 py-2 text-sm rounded-xl border bg-white outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Halbklasse</label>
                <select
                  value={group}
                  onChange={(e) => setGroup(e.target.value as HalfClassGroup)}
                  className="w-full px-3 py-2 text-sm rounded-xl border bg-white"
                >
                  <option value="HK A">HK A</option>
                  <option value="HK B">HK B</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setMode('list')}
                className="px-4 py-2 rounded-xl bg-slate-200 text-xs font-bold cursor-pointer"
              >
                Abbrechen
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold cursor-pointer"
              >
                Anlegen
              </button>
            </div>
          </form>
        )}

        {mode === 'bulk' && (
          <form onSubmit={handleBulkSubmit} className="space-y-3 bg-emerald-50/50 p-4 rounded-2xl border border-emerald-200">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-bold text-emerald-950">
                Mehrere Kinder auf einmal anlegen (1 Kind pro Zeile, optional mit <code>;Code</code>):
              </div>
              <select
                value={bulkGroup}
                onChange={(e) => setBulkGroup(e.target.value as HalfClassGroup)}
                className="px-3 py-1.5 text-xs font-bold rounded-xl border bg-white"
              >
                <option value="HK A">In Halbklasse A (HK A)</option>
                <option value="HK B">In Halbklasse B (HK B)</option>
              </select>
            </div>
            <textarea
              rows={7}
              value={bulkText}
              onChange={(e) => setBulkText(e.target.value)}
              placeholder={'Beispiel:\nLeonie B.\nJonas M.;4821\nAmina K.'}
              className="w-full px-3 py-2 text-xs font-mono rounded-xl border bg-white outline-none"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setMode('list')}
                className="px-4 py-2 rounded-xl bg-slate-200 text-xs font-bold cursor-pointer"
              >
                Abbrechen
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer"
              >
                ⚡ Alle in {bulkGroup} anlegen
              </button>
            </div>
          </form>
        )}

        {mode === 'list' && (
          <div className="space-y-2 max-h-[55vh] overflow-y-auto pr-1">
            {students.map((st) => (
              <div
                key={st.id}
                className="p-2.5 rounded-xl bg-slate-50 border flex flex-wrap items-center justify-between gap-2 text-xs"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={st.name}
                    onChange={(e) => updateStudentInfo(st.id, { name: e.target.value })}
                    className="w-32 px-2 py-1 rounded-lg border bg-white font-bold"
                  />
                  <select
                    value={st.group}
                    onChange={(e) =>
                      updateStudentInfo(st.id, { group: e.target.value as HalfClassGroup })
                    }
                    className="px-2 py-1 rounded-lg border bg-white font-bold text-indigo-700"
                  >
                    <option value="HK A">HK A</option>
                    <option value="HK B">HK B</option>
                  </select>
                  <span className="text-slate-500">
                    Login: <code>{st.login}</code> · Code:{' '}
                    <input
                      type="text"
                      value={st.pass}
                      onChange={(e) => updateStudentInfo(st.id, { pass: e.target.value })}
                      className="w-20 px-1.5 py-0.5 rounded border bg-white font-mono"
                    />
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => deleteStudent(st.id)}
                  title="Kind entfernen"
                  className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
