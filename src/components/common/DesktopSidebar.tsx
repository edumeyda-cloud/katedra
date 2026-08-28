import React from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';

export const DesktopSidebar: React.FC = () => {
  const {
    currentRole,
    setCurrentRole,
    activeTab,
    setActiveTab,
    institution,
    isOfflineMode,
    setIsOfflineMode,
    pendingSyncCount,
    syncOfflineData,
    isSidebarOpenMobile,
    setIsSidebarOpenMobile,
    studentInbox,
    incidents
  } = useApp();

  const unreadInboxCount = studentInbox.filter(i => i.isUnread).length;
  const highRiskCount = incidents.filter(i => i.riskLevel === 'high' && i.status !== 'Closed').length;

  const getRoleNav = () => {
    switch (currentRole) {
      case 'teacher':
        return [
          { id: 'scanner', label: 'Escáner QR Asistencia', icon: 'qr_code_scanner' },
          { id: 'groups', label: 'Grupos Activos', icon: 'group' },
          { id: 'attendance_report', label: 'Reporte de Asistencia', icon: 'fact_check' },
          { id: 'credentials', label: 'Generación de Credenciales', icon: 'badge' },
          { id: 'offline', label: 'Sincronización Offline', icon: 'cloud_sync', badge: pendingSyncCount > 0 ? pendingSyncCount : undefined }
        ];
      case 'counselor':
        return [
          { id: 'semaphore', label: 'Semáforo de Riesgo', icon: 'traffic' },
          { id: 'students', label: 'Expedientes de Alumnos', icon: 'folder_shared' },
          { id: 'records', label: 'Bitácora Disciplinaria', icon: 'gavel', badge: highRiskCount > 0 ? highRiskCount : undefined },
          { id: 'chat', label: 'Chat de Docentes', icon: 'forum', badge: 2 },
          { id: 'insights', label: 'Insights Académicos', icon: 'insights' }
        ];
      case 'student':
        return [
          { id: 'dashboard', label: 'Mi Panel General', icon: 'dashboard' },
          { id: 'idcard', label: 'Mi Credencial Digital QR', icon: 'qr_code_2' },
          { id: 'academics', label: 'Historial Académico', icon: 'menu_book' },
          { id: 'inbox', label: 'Buzón Institucional', icon: 'notifications', badge: unreadInboxCount > 0 ? unreadInboxCount : undefined },
          { id: 'calendar', label: 'Calendario Escolar', icon: 'calendar_today' },
          { id: 'profile', label: 'Perfil y Documentos', icon: 'person' }
        ];
      case 'parent':
        return [
          { id: 'activity', label: 'Resumen de Actividad', icon: 'dashboard' },
          { id: 'alerts', label: 'Alertas de Asistencia', icon: 'warning', badge: 1 },
          { id: 'calendar', label: 'Calendario de Eventos', icon: 'calendar_today' },
          { id: 'settings', label: 'Configuración de Alertas', icon: 'tune' }
        ];
      case 'admin':
        return [
          { id: 'dashboard', label: 'Dashboard Institucional', icon: 'dashboard' },
          { id: 'users', label: 'Gestión de Usuarios', icon: 'group' },
          { id: 'reports', label: 'Reportes y Analíticas', icon: 'assessment' },
          { id: 'settings', label: 'Configuración de la Escuela', icon: 'settings' }
        ];
    }
  };

  const navItems = getRoleNav();

  const getRoleBadge = (role: UserRole) => {
    switch (role) {
      case 'teacher':
        return { name: 'Prof. Alejandro', title: 'Docente Titular', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=240&auto=format&fit=crop&q=80' };
      case 'counselor':
        return { name: 'Elena Vance', title: 'Orientadora Principal', avatar: 'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?w=240&auto=format&fit=crop&q=80' };
      case 'student':
        return { name: 'Leo Martinez', title: '10º Grado - Grupo B', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=240&auto=format&fit=crop&q=80' };
      case 'parent':
        return { name: 'Sarah Martinez', title: 'Tutor Principal', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=240&auto=format&fit=crop&q=80' };
      case 'admin':
        return { name: 'Dirección General', title: 'Administrador', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=240&auto=format&fit=crop&q=80' };
    }
  };

  const roleUser = getRoleBadge(currentRole);

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#fbf8f3] text-[#2e3230] p-4 sm:p-5 select-none border-r border-[#e4e0d8]">
      {/* Header with User Avatar */}
      <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-[#f0ece4] border border-[#c4c8bc]/30 shadow-sm mb-6">
        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#4a7c59] flex-shrink-0 shadow-sm">
          <img
            src={roleUser.avatar}
            alt={roleUser.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="font-headline font-bold text-[#4a7c59] text-base leading-tight truncate">
            {roleUser.name}
          </h2>
          <p className="text-xs text-[#6b6358] truncate mt-0.5">{roleUser.title}</p>
          <p className="text-[11px] font-bold text-[#705c30] flex items-center gap-1 mt-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4a7c59]"></span>
            {institution.name}
          </p>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="text-[11px] font-bold uppercase tracking-wider text-[#705c30] px-3 mb-2">
        Módulos Principales
      </div>
      <nav className="flex-1 space-y-1.5 overflow-y-auto no-scrollbar pr-1">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsSidebarOpenMobile(false);
              }}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-medium transition-all text-left ${
                isActive
                  ? 'bg-[#78a886] text-[#ffffff] font-bold shadow-sm translate-x-1'
                  : 'text-[#2e3230] hover:bg-[#f0ece4] hover:text-[#4a7c59]'
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`material-symbols-outlined text-[20px] ${
                    isActive ? 'icon-fill text-[#ffffff]' : 'text-[#705c30]'
                  }`}
                >
                  {item.icon}
                </span>
                <span className="truncate">{item.label}</span>
              </div>

              {item.badge !== undefined && (
                <span
                  className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    isActive ? 'bg-[#ffffff] text-[#4a7c59]' : 'bg-[#ffdad8] text-[#b83230]'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Offline Sync Status Card */}
      <div className="mt-4 p-3.5 rounded-2xl bg-[#f0e8db] border border-[#c4c8bc]/40 space-y-2">
        <div className="flex items-center justify-between text-xs font-bold text-[#554020]">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[18px] text-[#705c30]">
              {isOfflineMode ? 'cloud_off' : 'cloud_sync'}
            </span>
            <span>{isOfflineMode ? 'Modo Offline Activo' : 'Sincronización Cloud'}</span>
          </div>
          {pendingSyncCount > 0 && (
            <span className="bg-[#b83230] text-[#ffffff] px-2 py-0.2 rounded-full text-[10px]">
              {pendingSyncCount}
            </span>
          )}
        </div>
        <p className="text-[11px] text-[#6b6358] leading-tight">
          {pendingSyncCount > 0
            ? `${pendingSyncCount} registros guardados localmente para sincronizar.`
            : 'Todos los registros están sincronizados con el servidor escolar.'}
        </p>
        <button
          onClick={syncOfflineData}
          disabled={pendingSyncCount === 0}
          className={`w-full py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
            pendingSyncCount > 0
              ? 'bg-[#4a7c59] text-white hover:bg-[#3d664a] shadow-sm'
              : 'bg-[#faf6f0] text-[#74796e] cursor-default'
          }`}
        >
          <span className="material-symbols-outlined text-[16px]">sync</span>
          {pendingSyncCount > 0 ? 'Forzar Sincronización' : 'Actualizado'}
        </button>
      </div>

      {/* Quick Role Switcher Footer */}
      <div className="mt-4 pt-4 border-t border-[#e4e0d8] space-y-1.5">
        <p className="text-[10px] font-bold uppercase tracking-wider text-[#705c30] px-2">Cambio Rápido de Rol</p>
        <div className="grid grid-cols-5 gap-1 text-center">
          <button
            onClick={() => setCurrentRole('teacher')}
            title="Docente"
            className={`p-2 rounded-xl flex flex-col items-center justify-center transition-all ${
              currentRole === 'teacher' ? 'bg-[#78a886] text-white font-bold' : 'bg-[#f0ece4] text-[#4a4e4a] hover:bg-[#eae6de]'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">school</span>
          </button>
          <button
            onClick={() => setCurrentRole('counselor')}
            title="Orientadora"
            className={`p-2 rounded-xl flex flex-col items-center justify-center transition-all ${
              currentRole === 'counselor' ? 'bg-[#78a886] text-white font-bold' : 'bg-[#f0ece4] text-[#4a4e4a] hover:bg-[#eae6de]'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">psychology</span>
          </button>
          <button
            onClick={() => setCurrentRole('student')}
            title="Alumno"
            className={`p-2 rounded-xl flex flex-col items-center justify-center transition-all ${
              currentRole === 'student' ? 'bg-[#78a886] text-white font-bold' : 'bg-[#f0ece4] text-[#4a4e4a] hover:bg-[#eae6de]'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">person</span>
          </button>
          <button
            onClick={() => setCurrentRole('parent')}
            title="Padres"
            className={`p-2 rounded-xl flex flex-col items-center justify-center transition-all ${
              currentRole === 'parent' ? 'bg-[#78a886] text-white font-bold' : 'bg-[#f0ece4] text-[#4a4e4a] hover:bg-[#eae6de]'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">family_restroom</span>
          </button>
          <button
            onClick={() => setCurrentRole('admin')}
            title="Admin"
            className={`p-2 rounded-xl flex flex-col items-center justify-center transition-all ${
              currentRole === 'admin' ? 'bg-[#78a886] text-white font-bold' : 'bg-[#f0ece4] text-[#4a4e4a] hover:bg-[#eae6de]'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">admin_panel_settings</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (visible on md screens and up) */}
      <aside className="hidden md:block w-72 lg:w-80 h-[calc(100vh-61px)] sticky top-[61px] flex-shrink-0 z-30 shadow-sm">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer (visible when burger menu clicked) */}
      {isSidebarOpenMobile && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
            onClick={() => setIsSidebarOpenMobile(false)}
          ></div>
          <div className="relative w-4/5 max-w-xs h-full bg-[#faf6f0] shadow-2xl z-50 animate-in slide-in-from-left duration-200">
            <div className="absolute top-3 right-3 z-50">
              <button
                onClick={() => setIsSidebarOpenMobile(false)}
                className="p-2 rounded-full text-[#4a4e4a] hover:bg-[#f0ece4]"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};
