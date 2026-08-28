import React from 'react';
import { useApp } from '../../context/AppContext';

export const ParentPortalView: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    students,
    attendanceLogs,
    notificationPrefs,
    updateNotificationPrefs,
    setIsLockScreenModalOpen,
    setSelectedStudentForDossier
  } = useApp();

  const student = students.find(s => s.name.includes('Leo')) || students[0];

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e4e0d8] pb-4">
        <div>
          <h2 className="font-headline font-bold text-2xl sm:text-3xl text-[#2e3230]">
            Portal para Padres de Familia
          </h2>
          <p className="text-xs sm:text-sm text-[#6b6358] mt-0.5">
            Monitoreo en tiempo real del alumno <strong>{student.name}</strong> ({student.grade} - {student.group}).
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsLockScreenModalOpen(true)}
            className="bg-[#4a7c59] hover:bg-[#3d664a] text-white px-4 py-2 rounded-xl text-xs font-bold shadow-sm transition-all flex items-center gap-1.5 active:scale-95"
          >
            <span className="material-symbols-outlined text-[18px]">notifications_active</span>
            <span>Simulador de Notificaciones Push</span>
          </button>
        </div>
      </div>

      {/* Live Status Hero Banner */}
      <div className="bg-[#ffffff] rounded-3xl p-6 border border-[#c4c8bc]/30 shadow-md flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-[#4a7c59] shadow-sm flex-shrink-0">
            <img src={student.avatar} alt={student.name} className="w-full h-full object-cover" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-headline font-bold text-xl text-[#2e3230]">{student.name}</h3>
              <span className="bg-[#c8e8d0] text-[#002110] text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4a7c59]"></span> En Campus
              </span>
            </div>
            <p className="text-xs text-[#6b6358] mt-0.5">Entrada registrada: <strong>08:05 AM</strong> con credencial QR</p>
            <p className="text-xs text-[#74796e]">Aula actual: <strong>Ciencias (Lab 2)</strong></p>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setSelectedStudentForDossier(student)}
            className="bg-[#f0ece4] hover:bg-[#eae6de] text-[#2e3230] px-4 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[18px]">folder_shared</span>
            <span>Ver Expediente Completo</span>
          </button>
          <a
            href="tel:+525551234567"
            className="bg-[#4a7c59] hover:bg-[#3d664a] text-white px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[18px]">support_agent</span>
            <span>Contactar Escuela</span>
          </a>
        </div>
      </div>

      {/* Activity Timeline & Notifications Settings Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Real-time Checkin Log (7 cols) */}
        <div className="lg:col-span-7 bg-[#ffffff] rounded-2xl p-6 border border-[#c4c8bc]/30 shadow-sm space-y-4">
          <h3 className="font-headline font-bold text-lg text-[#2e3230] flex items-center gap-2">
            <span className="material-symbols-outlined text-[#4a7c59]">history</span>
            Bitácora de Asistencia en Tiempo Real
          </h3>

          <div className="space-y-4 relative before:absolute before:inset-0 before:left-3.5 before:w-0.5 before:bg-[#e4e0d8]">
            <div className="relative flex items-start gap-4 pl-8">
              <div className="absolute left-1.5 top-1 w-4 h-4 rounded-full bg-[#4a7c59] ring-4 ring-white"></div>
              <div>
                <span className="text-[11px] font-bold text-[#4a7c59] uppercase">08:05 AM • Hoy</span>
                <h4 className="font-bold text-sm text-[#2e3230]">Ingreso al Plantel (Torniquete / Portón A)</h4>
                <p className="text-xs text-[#6b6358]">Escaneo de credencial QR confirmado. Notificación push enviada a la app tutora.</p>
              </div>
            </div>

            <div className="relative flex items-start gap-4 pl-8">
              <div className="absolute left-1.5 top-1 w-4 h-4 rounded-full bg-[#78a886] ring-4 ring-white"></div>
              <div>
                <span className="text-[11px] font-bold text-[#705c30] uppercase">08:15 AM • Hoy</span>
                <h4 className="font-bold text-sm text-[#2e3230]">Pase de Lista en Matemáticas</h4>
                <p className="text-xs text-[#6b6358]">Prof. Alejandro confirmó asistencia en Aula 204.</p>
              </div>
            </div>

            <div className="relative flex items-start gap-4 pl-8">
              <div className="absolute left-1.5 top-1 w-4 h-4 rounded-full bg-[#b83230] ring-4 ring-white"></div>
              <div>
                <span className="text-[11px] font-bold text-[#b83230] uppercase">Ayer • 12 Octubre</span>
                <h4 className="font-bold text-sm text-[#2e3230]">Alerta por Inasistencia</h4>
                <p className="text-xs text-[#6b6358]">No se registró asistencia en el primer bloque escolar.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Instant Alert Preferences (5 cols) */}
        <div className="lg:col-span-5 bg-[#ffffff] rounded-2xl p-6 border border-[#c4c8bc]/30 shadow-sm space-y-4">
          <h3 className="font-headline font-bold text-lg text-[#2e3230] flex items-center gap-2">
            <span className="material-symbols-outlined text-[#705c30]">tune</span>
            Canales de Notificación Inmediata
          </h3>

          <div className="space-y-3">
            <label className="flex items-center justify-between p-3.5 rounded-xl border border-[#c4c8bc]/30 bg-[#faf6f0] cursor-pointer">
              <div>
                <p className="font-bold text-xs text-[#2e3230]">Ingreso y Salida en Tiempo Real</p>
                <p className="text-[11px] text-[#6b6358]">Alerta instantánea al escanear QR en el portón.</p>
              </div>
              <input
                type="checkbox"
                checked={notificationPrefs.realtimeAttendance}
                onChange={(e) => updateNotificationPrefs('realtimeAttendance', e.target.checked)}
                className="w-5 h-5 accent-[#4a7c59] rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3.5 rounded-xl border border-[#c4c8bc]/30 bg-[#faf6f0] cursor-pointer">
              <div>
                <p className="font-bold text-xs text-[#2e3230]">Calificaciones y Tareas</p>
                <p className="text-[11px] text-[#6b6358]">Aviso cuando se publiquen notas parciales.</p>
              </div>
              <input
                type="checkbox"
                checked={notificationPrefs.gradeReports}
                onChange={(e) => updateNotificationPrefs('gradeReports', e.target.checked)}
                className="w-5 h-5 accent-[#4a7c59] rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3.5 rounded-xl border border-[#c4c8bc]/30 bg-[#faf6f0] cursor-pointer">
              <div>
                <p className="font-bold text-xs text-[#2e3230]">Alertas Disciplinarias (Semáforo)</p>
                <p className="text-[11px] text-[#6b6358]">Aviso prioritario ante inasistencias o reportes.</p>
              </div>
              <input
                type="checkbox"
                checked={notificationPrefs.disciplinaryAlerts}
                onChange={(e) => updateNotificationPrefs('disciplinaryAlerts', e.target.checked)}
                className="w-5 h-5 accent-[#4a7c59] rounded cursor-pointer"
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};
