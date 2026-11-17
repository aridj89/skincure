import React from 'react';
import { AdminProvider, useAdmin } from './context/AdminContext';
import { LiquidBackground } from './components/layout/LiquidBackground';

// Visitor Portal Components
import { VisitorNavbar } from './components/visitor/VisitorNavbar';
import { VisitorHome } from './components/visitor/VisitorHome';
import { VisitorAbout } from './components/visitor/VisitorAbout';
import { VisitorLevels } from './components/visitor/VisitorLevels';
import { VisitorContact } from './components/visitor/VisitorContact';
import { VisitorPlacementTest } from './components/visitor/VisitorPlacementTest';
import { VisitorFooter } from './components/visitor/VisitorFooter';

// Admin Components
import { GlassNavbar } from './components/layout/GlassNavbar';
import { GlassSidebar } from './components/layout/GlassSidebar';
import { DashboardOverview } from './components/admin/DashboardOverview';
import { CurriculumManager } from './components/admin/CurriculumManager';
import { PlacementTestManager } from './components/admin/PlacementTestManager';
import { StudentsManager } from './components/admin/StudentsManager';
import { AnalyticsView } from './components/admin/AnalyticsView';
import { PlatformSettings } from './components/admin/PlatformSettings';

// Modals
import { LevelModal } from './components/admin/modals/LevelModal';
import { ChapterModal } from './components/admin/modals/ChapterModal';
import { LessonModal } from './components/admin/modals/LessonModal';
import { ChapterQuizModal } from './components/admin/modals/ChapterQuizModal';
import { LoginModal } from './components/auth/LoginModal';

import { CheckCircle2, AlertCircle, Info } from 'lucide-react';

const MainContent = () => {
  const { viewMode, visitorTab, activeTab, toast } = useAdmin();

  return (
    <div className="relative min-h-screen flex flex-col pb-6">
      {/* Background with user's animated liquid video (v1.mp4) - permanently active */}
      <LiquidBackground />

      {viewMode === 'visitor' ? (
        <>
          {/* Public Visitor Header */}
          <VisitorNavbar />

          {/* Public Visitor Views */}
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 mt-4">
            {visitorTab === 'home' && <VisitorHome />}
            {visitorTab === 'about' && <VisitorAbout />}
            {visitorTab === 'levels' && <VisitorLevels />}
            {visitorTab === 'contact' && <VisitorContact />}
            {visitorTab === 'placement-test' && <VisitorPlacementTest />}
          </main>

          {/* Public Visitor Footer */}
          <VisitorFooter />
        </>
      ) : (
        <>
          {/* Admin Header Bar */}
          <GlassNavbar />

          {/* Admin Main Workspace */}
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 mt-6">
            <div className="flex flex-col md:flex-row gap-6 items-start">
              
              {/* Glass Sidebar */}
              <GlassSidebar />

              {/* Dynamic Admin Screen View */}
              <section className="flex-1 w-full min-w-0 transition-all duration-300">
                {activeTab === 'dashboard' && <DashboardOverview />}
                {activeTab === 'levels' && <CurriculumManager />}
                {activeTab === 'placement-test' && <PlacementTestManager />}
                {activeTab === 'students' && <StudentsManager />}
                {activeTab === 'analytics' && <AnalyticsView />}
                {activeTab === 'settings' && <PlatformSettings />}
              </section>

            </div>
          </main>

          <footer className="mt-auto pt-10 text-center text-[11px] font-semibold text-slate-600">
            SkinCure Administration • Direction Pédagogique • Dinar Algérien (DA)
          </footer>
        </>
      )}

      {/* Global Modals for Levels, Chapters, Lessons, Chapter QCM, Auth */}
      <LevelModal />
      <ChapterModal />
      <LessonModal />
      <ChapterQuizModal />
      <LoginModal />

      {/* Liquid Glass Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5 fade-in duration-300">
          <div className="liquid-glass-modal px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-white/90">
            {toast.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
            {toast.type === 'error' && <AlertCircle className="w-5 h-5 text-rose-600" />}
            {toast.type === 'info' && <Info className="w-5 h-5 text-cyan-700" />}
            <span className="text-xs font-bold text-slate-800">
              {toast.message}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export function App() {
  return (
    <AdminProvider>
      <MainContent />
    </AdminProvider>
  );
}

export default App;
