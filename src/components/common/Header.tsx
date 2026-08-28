import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';

export const Header: React.FC = () => {
  const {
    currentRole,
    setCurrentRole,
    institution,
    isOfflineMode,
    setIsOfflineMode,
    pendingSyncCount,
    syncOfflineData,
    setIsLockScreenModalOpen,
    setIsSidebarOpenMobile
  } = useApp();

  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);

  const getRoleInfo = (role: UserRole) => {
    switch (role) {
      case 'teacher':
        return {
          title: 'Katedra Escolar',
          subtitle: 'Panel Docente',
          userName: 'Prof. Alejandro',
          userRole: 'Docente de Ciencias & Matemáticas',
          avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=240&auto=format&fit=crop&q=80'
        };
      case 'counselor':
        return {
          title: 'Katedra Orientación',
          subtitle: 'Semáforo de Riesgo',
          userName: 'Elena Vance',
          userRole: 'Orientadora Principal (Senior Cohort)',
          avatar: 'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?w=240&auto=format&fit=crop&q=80'
        };
      case 'student':
        return {
          title: 'Katedra Student',
          subtitle: 'Credencial & Calificaciones',
          userName: 'Leo Martinez',
          userRole: '10º Grado - Grupo B',
          avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=240&auto=format&fit=crop&q=80'
        };
      case 'admin':
        return {
          title: 'Katedra Institucional',
          subtitle: 'Gestión & Reportes',
          userName: 'Dirección General',
          userRole: 'Administrador del Sistema',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=240&auto=format&fit=crop&q=80'
        };
      case 'parent':
        return {
          title: 'Katedra Padres',
          subtitle: 'Seguimiento en Tiempo Real',
          userName: 'Sarah Martinez (Tutora)',
          userRole: 'Tutor de Leo Martinez (10ºB)',
          avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=240&auto=format&fit=crop&q=80'
        };
    }
  };

  const roleInfo = getRoleInfo(currentRole);

  return (
    <header className="w-full top-0 sticky bg-[#faf6f0] border-b border-[#e4e0d8]/60 shadow-[0_4px_20px_rgba(46,50,48,0.04)] z-40 px-4 sm:px-6 py-3 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left Side: Mobile Menu Button & Brand */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsSidebarOpenMobile(true)}
            aria-label="Abrir menú"
            className="md:hidden p-2 rounded-full text-[#4a4e4a] hover:bg-[#f0ece4] transition-colors active:scale-95 duration-150"
          >
            <span className="material-symbols-outlined text-[24px]">menu</span>
          </button>

          {/* Logo / Brand Name */}
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#78a886]/30 text-[#4a7c59] flex items-center justify-center border border-[#78a886]/40 shadow-sm">
              <span className="material-symbols-outlined text-[22px] icon-fill">school</span>
            </div>
            <div>
              <h1 className="font-headline font-bold text-xl text-[#4a7c59] tracking-tight leading-none">
                Katedra
              </h1>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#705c30] hidden sm:inline">
                {institution.name}
              </span>
            </div>
          </div>
        </div>

        {/* Center / Right: Interactive Role Selector Switcher */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Offline Mode Toggle Button */}
          <button
            onClick={() => {
              if (isOfflineMode) {
                syncOfflineData();
                setIsOfflineMode(false);
              } else {
                setIsOfflineMode(true);
              }
            }}
            title={isOfflineMode ? 'Modo sin conexión activo (clic para sincronizar)' : 'Conectado a la nube'}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all border ${
              isOfflineMode
                ? 'bg-[#f8e0a8] text-[#554020] border-[#c4a66a] animate-pulse'
                : 'bg-[#f0ece4] text-[#4a4e4a] border-[#c4c8bc]/40 hover:bg-[#eae6de]'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">
              {isOfflineMode ? 'cloud_off' : 'cloud_done'}
            </span>
            <span className="hidden sm:inline">
              {isOfflineMode ? `Offline (${pendingSyncCount} pend.)` : 'En línea'}
            </span>
          </button>

          {/* Role Switcher Pill Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
              className="flex items-center gap-2 bg-[#f0e8db] hover:bg-[#eae6de] text-[#2e3230] px-3 py-1.5 rounded-xl border border-[#c4c8bc]/30 text-xs font-bold transition-all shadow-sm active:scale-95"
            >
              <span className="w-2 h-2 rounded-full bg-[#4a7c59]"></span>
              <span className="capitalize">{currentRole === 'teacher' ? 'Docente' : currentRole === 'counselor' ? 'Orientador' : currentRole === 'student' ? 'Alumno' : currentRole === 'admin' ? 'Admin' : 'Padre'}</span>
              <span className="material-symbols-outlined text-[16px] text-[#705c30]">expand_more</span>
            </button>

            {isRoleDropdownOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setIsRoleDropdownOpen(false)}
                ></div>
                <div className="absolute right-0 mt-2 w-56 bg-[#ffffff] rounded-2xl shadow-xl border border-[#c4c8bc]/30 py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-4 py-2 border-b border-[#f0ece4]">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#705c30]">Cambiar Rol de Usuario</p>
                    <p className="text-xs text-[#6b6358]">Navega en modo multi-perfil</p>
                  </div>

                  <button
                    onClick={() => { setCurrentRole('teacher'); setIsRoleDropdownOpen(false); }}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-xs text-left hover:bg-[#f0ece4] transition-colors ${currentRole === 'teacher' ? 'bg-[#78a886]/20 font-bold text-[#4a7c59]' : 'text-[#2e3230]'}`}
                  >
                    <span className="material-symbols-outlined text-lg">local_library</span>
                    <div>
                      <p className="font-semibold">Prof. Alejandro (Docente)</p>
                      <p className="text-[10px] text-[#6b6358]">Escáner QR, asistencia y grupos</p>
                    </div>
                  </button>

                  <button
                    onClick={() => { setCurrentRole('counselor'); setIsRoleDropdownOpen(false); }}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-xs text-left hover:bg-[#f0ece4] transition-colors ${currentRole === 'counselor' ? 'bg-[#78a886]/20 font-bold text-[#4a7c59]' : 'text-[#2e3230]'}`}
                  >
                    <span className="material-symbols-outlined text-lg">psychology</span>
                    <div>
                      <p className="font-semibold">Elena Vance (Orientadora)</p>
                      <p className="text-[10px] text-[#6b6358]">Semáforo de riesgo y bitácora</p>
                    </div>
                  </button>

                  <button
                    onClick={() => { setCurrentRole('student'); setIsRoleDropdownOpen(false); }}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-xs text-left hover:bg-[#f0ece4] transition-colors ${currentRole === 'student' ? 'bg-[#78a886]/20 font-bold text-[#4a7c59]' : 'text-[#2e3230]'}`}
                  >
                    <span className="material-symbols-outlined text-lg">school</span>
                    <div>
                      <p className="font-semibold">Leo Martinez (Alumno)</p>
                      <p className="text-[10px] text-[#6b6358]">Credencial digital QR y notas</p>
                    </div>
                  </button>

                  <button
                    onClick={() => { setCurrentRole('parent'); setIsRoleDropdownOpen(false); }}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-xs text-left hover:bg-[#f0ece4] transition-colors ${currentRole === 'parent' ? 'bg-[#78a886]/20 font-bold text-[#4a7c59]' : 'text-[#2e3230]'}`}
                  >
                    <span className="material-symbols-outlined text-lg">family_restroom</span>
                    <div>
                      <p className="font-semibold">Sarah Martinez (Tutor/Padre)</p>
                      <p className="text-[10px] text-[#6b6358]">Alertas en tiempo real y status</p>
                    </div>
                  </button>

                  <button
                    onClick={() => { setCurrentRole('admin'); setIsRoleDropdownOpen(false); }}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-xs text-left hover:bg-[#f0ece4] transition-colors ${currentRole === 'admin' ? 'bg-[#78a886]/20 font-bold text-[#4a7c59]' : 'text-[#2e3230]'}`}
                  >
                    <span className="material-symbols-outlined text-lg">admin_panel_settings</span>
                    <div>
                      <p className="font-semibold">Dirección (Admin)</p>
                      <p className="text-[10px] text-[#6b6358]">Métricas globales y usuarios</p>
                    </div>
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Lock screen push notification preview trigger */}
          <button
            onClick={() => setIsLockScreenModalOpen(true)}
            title="Simular Notificaciones Push en Pantalla de Bloqueo"
            className="p-2 rounded-full text-[#4a7c59] hover:bg-[#f0ece4] transition-all active:scale-95 duration-150 relative"
          >
            <span className="material-symbols-outlined text-[22px]">notifications_active</span>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#b83230] rounded-full ring-2 ring-[#faf6f0]"></span>
          </button>

          {/* User Avatar */}
          <div
            title={`${roleInfo.userName} - ${roleInfo.userRole}`}
            className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#4a7c59] shadow-sm flex-shrink-0 cursor-pointer hover:ring-2 hover:ring-[#78a886] transition-all"
          >
            <img
              src={roleInfo.avatar}
              alt={roleInfo.userName}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </header>
  );
};
