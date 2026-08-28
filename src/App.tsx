import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/common/Header';
import { DesktopSidebar } from './components/common/DesktopSidebar';
import { BottomNav } from './components/common/BottomNav';
import { TeacherDashboardView } from './components/views/TeacherDashboardView';
import { CounselorDashboardView } from './components/views/CounselorDashboardView';
import { StudentPortalView } from './components/views/StudentPortalView';
import { ParentPortalView } from './components/views/ParentPortalView';
import { AdminPortalView } from './components/views/AdminPortalView';
import { PdfExportModal } from './components/modals/PdfExportModal';
import { StudentDossierModal } from './components/modals/StudentDossierModal';
import { TakeAttendanceModal } from './components/modals/TakeAttendanceModal';
import { NewIncidentModal } from './components/modals/NewIncidentModal';
import { LockScreenSimulatorModal } from './components/modals/LockScreenSimulatorModal';

const MainLayout: React.FC = () => {
  const { currentRole } = useApp();

  return (
    <div className="min-h-screen flex flex-col bg-[#faf6f0] text-[#2e3230] font-body selection:bg-[#78a886]/30 selection:text-[#4a7c59]">
      {/* Top Universal Header */}
      <Header />

      {/* Main Body with Sidebar + Main Content */}
      <div className="flex-1 flex w-full max-w-7xl mx-auto">
        <DesktopSidebar />

        {/* Dynamic Role Content */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-full overflow-x-hidden">
          {currentRole === 'teacher' && <TeacherDashboardView />}
          {currentRole === 'counselor' && <CounselorDashboardView />}
          {currentRole === 'student' && <StudentPortalView />}
          {currentRole === 'parent' && <ParentPortalView />}
          {currentRole === 'admin' && <AdminPortalView />}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <BottomNav />

      {/* Floating Overlays & Modals */}
      <PdfExportModal />
      <StudentDossierModal />
      <TakeAttendanceModal />
      <NewIncidentModal />
      <LockScreenSimulatorModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
