import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export const LockScreenSimulatorModal: React.FC = () => {
  const { isLockScreenModalOpen, setIsLockScreenModalOpen, setSelectedStudentForDossier, students } = useApp();
  const [dismissed, setDismissed] = useState<Record<string, boolean>>({});

  if (!isLockScreenModalOpen) return null;

  const handleDismiss = (id: string) => {
    setDismissed(prev => ({ ...prev, [id]: true }));
  };

  const handleViewDetails = () => {
    setIsLockScreenModalOpen(false);
    const leo = students.find(s => s.name.includes('Leo')) || students[0];
    setSelectedStudentForDossier(leo);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      {/* Container simulating a phone screen */}
      <div className="relative w-full max-w-[380px] h-[780px] rounded-[3rem] border-[8px] border-[#1e1a13] shadow-2xl overflow-hidden bg-cover bg-center flex flex-col justify-between p-6 select-none animate-in zoom-in-95 duration-200"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=800&auto=format&fit=crop&q=80')`
        }}
      >
        {/* Dark overlay for contrast */}
        <div className="absolute inset-0 bg-black/30 pointer-events-none"></div>

        {/* Dynamic Island / Top Notch */}
        <div className="relative z-10 flex items-center justify-between text-white text-xs font-semibold px-2 pt-1">
          <span>09:41</span>
          <div className="w-24 h-5 bg-black rounded-full mx-auto"></div>
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[15px]">signal_cellular_4_bar</span>
            <span className="material-symbols-outlined text-[15px]">wifi</span>
            <span className="material-symbols-outlined text-[15px]">battery_full</span>
          </div>
        </div>

        {/* Close Button top floating */}
        <button
          onClick={() => setIsLockScreenModalOpen(false)}
          className="absolute top-10 right-4 z-30 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/80 transition-colors"
        >
          <span className="material-symbols-outlined text-[18px]">close</span>
        </button>

        {/* Big Clock Header */}
        <div className="relative z-10 text-center text-white mt-8 drop-shadow-lg">
          <p className="text-6xl font-headline font-bold tracking-tight">09:41</p>
          <p className="text-sm font-medium opacity-90 mt-1">Miércoles, 24 de Octubre</p>
        </div>

        {/* Stack of Push Notifications */}
        <div className="relative z-10 space-y-3 my-auto max-h-[420px] overflow-y-auto no-scrollbar py-2">
          {/* Notification 1: Real-time Attendance */}
          {!dismissed['notif-1'] && (
            <div className="bg-[#faf6f0]/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-[#c4c8bc]/40 space-y-2.5 text-[#2e3230] animate-in slide-in-from-top duration-300">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 font-bold text-[#4a7c59]">
                  <div className="w-5 h-5 rounded-md bg-[#4a7c59] text-white flex items-center justify-center">
                    <span className="material-symbols-outlined text-[13px] icon-fill">school</span>
                  </div>
                  <span className="font-headline tracking-wide uppercase text-[10px]">Katedra Padres</span>
                </div>
                <span className="text-[10px] text-[#6b6358]">Hace 12 min</span>
              </div>

              <div>
                <h4 className="font-headline font-bold text-sm text-[#2e3230]">Alerta de Asistencia en Tiempo Real</h4>
                <p className="text-xs text-[#4a4e4a] leading-relaxed mt-0.5">
                  <strong>Leo Martinez</strong> registró ingreso en el Campus Norte a las <strong>08:05 AM</strong> con credencial QR. En clase de Ciencias.
                </p>
              </div>

              <div className="flex gap-2 pt-1">
                <button
                  onClick={() => handleDismiss('notif-1')}
                  className="flex-1 py-1.5 rounded-xl bg-[#e4e0d8]/70 hover:bg-[#e4e0d8] text-xs font-bold text-[#4a4e4a] transition-all"
                >
                  Descartar
                </button>
                <button
                  onClick={handleViewDetails}
                  className="flex-1 py-1.5 rounded-xl bg-[#4a7c59] hover:bg-[#3d664a] text-white text-xs font-bold shadow-sm transition-all text-center"
                >
                  Ver Expediente
                </button>
              </div>
            </div>
          )}

          {/* Notification 2: Academic Milestone */}
          {!dismissed['notif-2'] && (
            <div className="bg-[#faf6f0]/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-[#c4c8bc]/40 flex items-start gap-3 text-[#2e3230] animate-in slide-in-from-top duration-300">
              <div className="w-10 h-10 rounded-xl bg-[#c4a66a] text-[#554020] flex items-center justify-center flex-shrink-0 font-headline font-bold text-base shadow-sm">
                8.5
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-[#705c30] text-[10px] uppercase">Calificación Nueva</span>
                  <span className="text-[10px] text-[#6b6358]">Hace 1h</span>
                </div>
                <h4 className="font-headline font-bold text-sm text-[#2e3230] truncate">Matemáticas Parcial</h4>
                <p className="text-xs text-[#4a4e4a] line-clamp-2 mt-0.5">
                  Se subió la nota del examen parcial de Matemáticas para Leo Martinez. ¡Excelente desempeño!
                </p>
              </div>
            </div>
          )}

          {/* Notification 3: General Event */}
          {!dismissed['notif-3'] && (
            <div className="bg-[#faf6f0]/90 backdrop-blur-md rounded-2xl p-3.5 shadow-xl border border-[#c4c8bc]/40 flex items-start gap-3 text-[#2e3230]">
              <div className="w-9 h-9 rounded-xl bg-[#78a886]/30 text-[#4a7c59] flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-[18px]">celebration</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-[#4a7c59] text-[10px] uppercase">Evento Escolar</span>
                  <span className="text-[10px] text-[#6b6358]">Ayer</span>
                </div>
                <h4 className="font-headline font-bold text-xs text-[#2e3230]">Festival de Otoño</h4>
                <p className="text-[11px] text-[#6b6358]">Viernes 20 Oct a las 3:00 PM en el patio principal.</p>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Lock Screen Bar */}
        <div className="relative z-10 flex flex-col items-center gap-2 pb-2">
          <div className="flex justify-between w-full px-8 text-white/80">
            <div className="w-10 h-10 rounded-full bg-black/40 flex items-center justify-center backdrop-blur-sm">
              <span className="material-symbols-outlined text-[20px]">flashlight_on</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-black/40 flex items-center justify-center backdrop-blur-sm">
              <span className="material-symbols-outlined text-[20px]">photo_camera</span>
            </div>
          </div>
          <div className="w-32 h-1 bg-white/70 rounded-full mt-1"></div>
        </div>
      </div>
    </div>
  );
};
