import React from 'react';
import { useApp } from '../../context/AppContext';

export const BottomNav: React.FC = () => {
  const { currentRole, activeTab, setActiveTab, studentInbox, incidents } = useApp();

  const unreadInboxCount = studentInbox.filter(i => i.isUnread).length;
  const highRiskCount = incidents.filter(i => i.riskLevel === 'high' && i.status !== 'Closed').length;

  const getNavItems = () => {
    switch (currentRole) {
      case 'teacher':
        return [
          { id: 'scanner', label: 'Escáner QR', icon: 'qr_code_scanner' },
          { id: 'groups', label: 'Grupos', icon: 'group' },
          { id: 'attendance_report', label: 'Asistencia', icon: 'fact_check' },
          { id: 'credentials', label: 'Credenciales', icon: 'badge' }
        ];
      case 'counselor':
        return [
          { id: 'semaphore', label: 'Semáforo', icon: 'traffic' },
          { id: 'students', label: 'Alumnos', icon: 'group' },
          { id: 'records', label: 'Bitácora', icon: 'gavel', badge: highRiskCount > 0 ? highRiskCount : undefined },
          { id: 'chat', label: 'Chat', icon: 'forum', badge: 2 }
        ];
      case 'student':
        return [
          { id: 'dashboard', label: 'Inicio', icon: 'dashboard' },
          { id: 'idcard', label: 'Credencial', icon: 'qr_code_2' },
          { id: 'academics', label: 'Notas', icon: 'menu_book' },
          { id: 'inbox', label: 'Buzón', icon: 'notifications', badge: unreadInboxCount > 0 ? unreadInboxCount : undefined }
        ];
      case 'parent':
        return [
          { id: 'activity', label: 'Actividad', icon: 'dashboard' },
          { id: 'alerts', label: 'Alertas', icon: 'warning', badge: 1 },
          { id: 'calendar', label: 'Calendario', icon: 'calendar_today' },
          { id: 'settings', label: 'Ajustes', icon: 'settings' }
        ];
      case 'admin':
        return [
          { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
          { id: 'users', label: 'Usuarios', icon: 'group' },
          { id: 'reports', label: 'Reportes', icon: 'assessment' },
          { id: 'settings', label: 'Ajustes', icon: 'settings' }
        ];
    }
  };

  const navItems = getNavItems();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full z-40 bg-[#f0ece4] border-t border-[#c4c8bc]/30 shadow-[0_-4px_20px_rgba(46,50,48,0.08)] rounded-t-2xl pb-safe pt-2 px-2">
      <div className="flex justify-around items-center h-14">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center transition-all duration-200 active:scale-90 px-3 py-1 rounded-xl relative ${
                isActive
                  ? 'bg-[#78a886] text-[#ffffff] font-bold shadow-sm scale-105'
                  : 'text-[#4a4e4a] hover:bg-[#eae6de]/50'
              }`}
            >
              <div className="relative">
                <span
                  className={`material-symbols-outlined text-[22px] ${
                    isActive ? 'icon-fill' : ''
                  }`}
                >
                  {item.icon}
                </span>

                {item.badge !== undefined && (
                  <span className="absolute -top-1.5 -right-2 bg-[#b83230] text-[#ffffff] text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center border-2 border-[#f0ece4]">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className={`text-[11px] leading-tight mt-0.5 ${isActive ? 'font-bold' : 'font-medium'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
