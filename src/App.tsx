import { useEffect } from 'react';
import { LoginScreen } from './components/auth/LoginScreen';
import { TeacherCockpit } from './components/cockpit/TeacherCockpit';
import { AlltagsKompassModal } from './components/houses/AlltagsKompassModal';
import { AvatarStudioModal } from './components/houses/AvatarStudioModal';
import { QuickMenuModal } from './components/houses/QuickMenuModal';
import { ShopStatsModal } from './components/houses/ShopStatsModal';
import { SyncCodeModal } from './components/houses/SyncCodeModal';
import { ToastContainer } from './components/hud/ToastContainer';
import { WorldHud } from './components/hud/WorldHud';
import { ModuleOverlay } from './components/learning/ModuleOverlay';
import { useAppStore } from './store/useAppStore';
import { WorldScene } from './world/WorldScene';

export function App() {
  const session = useAppStore((s) => s.session);
  const students = useAppStore((s) => s.students);
  const activeHouseModal = useAppStore((s) => s.ui.activeHouseModal);
  const cloudEndpoint = useAppStore((s) => s.cloudEndpoint);
  const loadFromCloud = useAppStore((s) => s.loadFromCloud);
  const flushPendingSync = useAppStore((s) => s.flushPendingSync);
  const logout = useAppStore((s) => s.logout);

  // Sofortiger Initial-Abgleich + automatisches Hintergrund-Polling alle 15 Sekunden + Offline-Nachsync
  useEffect(() => {
    if (!cloudEndpoint || !cloudEndpoint.startsWith('https://')) return;

    void loadFromCloud(cloudEndpoint, true);

    const timer = setInterval(() => {
      if (document.visibilityState === 'visible') {
        void loadFromCloud(cloudEndpoint, true);
      }
    }, 15000);

    const onOnline = () => {
      void flushPendingSync();
    };
    window.addEventListener('online', onOnline);

    return () => {
      clearInterval(timer);
      window.removeEventListener('online', onOnline);
    };
  }, [cloudEndpoint, flushPendingSync, loadFromCloud]);

  const activeStudent =
    session?.role === 'student'
      ? students.find((s) => s.id === session.studentId) || null
      : null;

  // Falls gespeichertes Kind inzwischen gelöscht wurde -> zurück zum Login
  useEffect(() => {
    if (session?.role === 'student' && !activeStudent) {
      logout();
    }
  }, [activeStudent, logout, session]);

  return (
    <>
      {!session && <LoginScreen />}

      {session?.role === 'teacher' && <TeacherCockpit />}

      {session?.role === 'student' && activeStudent && (
        <div className="relative w-screen h-screen overflow-hidden">
          <WorldScene student={activeStudent} />
          <WorldHud student={activeStudent} />

          {activeHouseModal === 'avatar' && <AvatarStudioModal student={activeStudent} />}
          {activeHouseModal === 'shop' && <ShopStatsModal student={activeStudent} />}
          {activeHouseModal === 'menu' && <QuickMenuModal student={activeStudent} />}
          {activeHouseModal === 'kompass' && <AlltagsKompassModal />}
          {activeHouseModal === 'sync' && <SyncCodeModal student={activeStudent} />}
          {activeHouseModal === 'module' && <ModuleOverlay student={activeStudent} />}
        </div>
      )}

      <ToastContainer />
    </>
  );
}

export default App;
