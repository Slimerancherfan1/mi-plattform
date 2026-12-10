import { X } from 'lucide-react';
import { MODULE_BADGES, SHOP_OUTFITS } from '../../data/shop';
import { useAppStore } from '../../store/useAppStore';
import type { Student } from '../../types/state';
import { getStudentXpAndRank } from '../../utils/progress';

export function ShopStatsModal({ student }: { student: Student }) {
  const getModules = useAppStore((s) => s.getModules);
  const customModules = useAppStore((s) => s.customModules);
  const customRewards = useAppStore((s) => s.customRewards);
  const setHouseModal = useAppStore((s) => s.setHouseModal);
  const buyOutfit = useAppStore((s) => s.buyOutfit);
  const equipOutfit = useAppStore((s) => s.equipOutfit);
  const redeemReward = useAppStore((s) => s.redeemReward);

  const modules = customModules || getModules();
  const { xp, rank, coins, badges } = getStudentXpAndRank(student, modules);
  const shop = student.shop || { owned: [], equipped: '', redeemed: [] };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-6 space-y-5 pop-in max-h-[88vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-xs font-extrabold text-amber-600 uppercase">
              🎁 Haus «Shop &amp; Stats» · Deine Verdienste &amp; Belohnungen
            </div>
            <h3 className="text-xl font-black text-slate-900">
              🪙 {coins} Münzen · ⭐ {xp} XP ({rank})
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setHouseModal(null)}
            className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Abzeichen */}
        <div className="space-y-2">
          <div className="text-xs font-extrabold uppercase text-slate-500">
            🏅 Deine {modules.length} Medien-Führerschein-Abzeichen ({badges.length}/{modules.length})
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {modules.map((m) => {
              const b = MODULE_BADGES[m.id] || {
                icon: '🏅',
                name: m.title,
                desc: 'Modul gemeistert'
              };
              const unlocked = student.progress.moduleChecks[m.id]?.status === 'approved';
              return (
                <div
                  key={m.id}
                  className={`p-3 rounded-xl border text-center ${
                    unlocked
                      ? 'bg-emerald-50 border-emerald-300'
                      : 'bg-slate-50 border-slate-200 opacity-55'
                  }`}
                >
                  <div className="text-2xl">{b.icon}</div>
                  <div className="text-xs font-extrabold text-slate-900 mt-1">{b.name}</div>
                  <div className="text-[10px] text-slate-500">
                    {unlocked ? '✅ Verdient!' : `🔒 LP-Check M${m.number}`}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Outfits für Nathin & Avatar */}
        <div className="space-y-2">
          <div className="text-xs font-extrabold uppercase text-slate-500">
            🦝 Outfits für Nathin freischalten
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {SHOP_OUTFITS.map((item) => {
              const owned = shop.owned.includes(item.id);
              const eq = shop.equipped === item.id;
              const canBuy = coins >= item.cost;
              return (
                <div
                  key={item.id}
                  className="p-3 rounded-xl border bg-white flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <div className="text-xs font-bold text-slate-900">{item.name}</div>
                      <div className="text-[10px] text-slate-500">{item.desc}</div>
                    </div>
                  </div>
                  {owned ? (
                    <button
                      type="button"
                      onClick={() => equipOutfit(student.id, item.id)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                        eq ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {eq ? 'Aktiv ✅' : 'Anziehen'}
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={!canBuy}
                      onClick={() => buyOutfit(student.id, item.id, item.cost, item.name)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-bold ${
                        canBuy
                          ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 cursor-pointer'
                          : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      🪙 {item.cost}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Echte Schul-Gutscheine */}
        <div className="space-y-2">
          <div className="text-xs font-extrabold uppercase text-slate-500">
            🎟️ Echte Klassen-Gutscheine bei Herrn Elsässer einlösen
          </div>
          <div className="space-y-2">
            {customRewards.map((r) => {
              const redeemed = (shop.redeemed || []).includes(r.id);
              const canBuy = coins >= r.cost;
              return (
                <div
                  key={r.id}
                  className="p-3 rounded-xl border bg-indigo-50/40 border-indigo-200 flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-xl">{r.icon}</span>
                    <div>
                      <div className="text-xs font-bold text-slate-900">{r.name}</div>
                      <div className="text-[11px] text-slate-500">{r.desc}</div>
                    </div>
                  </div>
                  {redeemed ? (
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold">
                      ✅ Eingelöst!
                    </span>
                  ) : (
                    <button
                      type="button"
                      disabled={!canBuy}
                      onClick={() => redeemReward(student.id, r.id, r.cost, r.name)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                        canBuy
                          ? 'bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer'
                          : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      🪙 {r.cost}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
