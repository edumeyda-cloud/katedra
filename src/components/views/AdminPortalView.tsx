import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export const AdminPortalView: React.FC = () => {
  const {
    students,
    groups,
    incidents,
    institution,
    updateInstitutionProfile,
    setSelectedStudentForPdf
  } = useApp();

  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileForm, setProfileForm] = useState(institution);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateInstitutionProfile(profileForm);
    setIsEditingProfile(false);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3500);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e4e0d8] pb-4">
        <div>
          <h2 className="font-headline font-bold text-2xl sm:text-3xl text-[#2e3230]">
            Panel de Control Institucional
          </h2>
          <p className="text-xs sm:text-sm text-[#6b6358] mt-0.5">
            Administración escolar, configuración de parámetros y métricas de desempeño global.
          </p>
        </div>

        <button
          onClick={() => window.print()}
          className="bg-[#4a7c59] hover:bg-[#3d664a] text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-sm flex items-center gap-1.5 transition-all"
        >
          <span className="material-symbols-outlined text-[18px]">picture_as_pdf</span>
          <span>Descargar Informe Ejecutivo</span>
        </button>
      </div>

      {savedSuccess && (
        <div className="bg-[#4a7c59] text-white px-5 py-3 rounded-2xl font-bold text-xs flex items-center gap-2 animate-in slide-in-from-top">
          <span className="material-symbols-outlined text-[18px]">check_circle</span>
          <span>¡Datos de la institución actualizados exitosamente!</span>
        </div>
      )}

      {/* Institutional KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-[#ffffff] p-5 rounded-2xl border border-[#c4c8bc]/30 shadow-sm">
          <span className="material-symbols-outlined text-[#4a7c59] text-3xl mb-1">groups</span>
          <p className="text-3xl font-headline font-bold text-[#2e3230]">{students.length * 3}</p>
          <p className="text-xs font-bold uppercase tracking-wider text-[#6b6358]">Matrícula Total</p>
        </div>
        <div className="bg-[#ffffff] p-5 rounded-2xl border border-[#c4c8bc]/30 shadow-sm">
          <span className="material-symbols-outlined text-[#705c30] text-3xl mb-1">domain</span>
          <p className="text-3xl font-headline font-bold text-[#2e3230]">{groups.length}</p>
          <p className="text-xs font-bold uppercase tracking-wider text-[#6b6358]">Grupos Escolares</p>
        </div>
        <div className="bg-[#ffffff] p-5 rounded-2xl border border-[#c4c8bc]/30 shadow-sm">
          <span className="material-symbols-outlined text-[#4a7c59] text-3xl mb-1">how_to_reg</span>
          <p className="text-3xl font-headline font-bold text-[#4a7c59]">93.8%</p>
          <p className="text-xs font-bold uppercase tracking-wider text-[#6b6358]">Asistencia Global</p>
        </div>
        <div className="bg-[#ffffff] p-5 rounded-2xl border border-[#c4c8bc]/30 shadow-sm">
          <span className="material-symbols-outlined text-[#b83230] text-3xl mb-1">warning</span>
          <p className="text-3xl font-headline font-bold text-[#b83230]">
            {students.filter(s => s.riskLevel === 'high').length}
          </p>
          <p className="text-xs font-bold uppercase tracking-wider text-[#6b6358]">Casos en Semáforo Rojo</p>
        </div>
      </div>

      {/* Institution Details & Configuration */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Institution Profile (6 cols) */}
        <div className="lg:col-span-6 bg-[#ffffff] rounded-2xl p-6 border border-[#c4c8bc]/30 shadow-sm space-y-4">
          <div className="flex justify-between items-center border-b border-[#e4e0d8] pb-3">
            <h3 className="font-headline font-bold text-lg text-[#2e3230] flex items-center gap-2">
              <span className="material-symbols-outlined text-[#4a7c59]">school</span>
              Identidad de la Escuela
            </h3>
            <button
              onClick={() => setIsEditingProfile(!isEditingProfile)}
              className="text-xs font-bold text-[#4a7c59] hover:underline"
            >
              {isEditingProfile ? 'Cancelar' : 'Editar Datos'}
            </button>
          </div>

          {!isEditingProfile ? (
            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <span className="text-[#6b6358] font-semibold">Nombre Institucional:</span>
                <span className="font-bold text-[#2e3230]">{institution.name}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <span className="text-[#6b6358] font-semibold">Clave de Centro de Trabajo (CCT):</span>
                <span className="font-bold font-mono text-[#2e3230]">{institution.cct}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <span className="text-[#6b6358] font-semibold">Dirección General:</span>
                <span className="font-bold text-[#2e3230]">{institution.director}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <span className="text-[#6b6358] font-semibold">Ubicación / Campus:</span>
                <span className="font-bold text-[#2e3230]">{institution.address}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <span className="text-[#6b6358] font-semibold">Ciclo Escolar:</span>
                <span className="font-bold text-[#4a7c59]">{institution.currentCycle}</span>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSaveProfile} className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-[#6b6358] mb-1">Nombre</label>
                <input
                  type="text"
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  className="w-full bg-[#faf6f0] border border-[#c4c8bc] rounded-xl px-3 py-2 text-xs font-medium text-[#2e3230]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#6b6358] mb-1">CCT</label>
                <input
                  type="text"
                  value={profileForm.cct}
                  onChange={(e) => setProfileForm({ ...profileForm, cct: e.target.value })}
                  className="w-full bg-[#faf6f0] border border-[#c4c8bc] rounded-xl px-3 py-2 text-xs font-medium text-[#2e3230]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#6b6358] mb-1">Director</label>
                <input
                  type="text"
                  value={profileForm.director}
                  onChange={(e) => setProfileForm({ ...profileForm, director: e.target.value })}
                  className="w-full bg-[#faf6f0] border border-[#c4c8bc] rounded-xl px-3 py-2 text-xs font-medium text-[#2e3230]"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#4a7c59] text-white py-2.5 rounded-xl text-xs font-bold hover:bg-[#3d664a] shadow-sm transition-all"
              >
                Guardar Cambios
              </button>
            </form>
          )}
        </div>

        {/* Right: Quick User Summary & Roles (6 cols) */}
        <div className="lg:col-span-6 bg-[#ffffff] rounded-2xl p-6 border border-[#c4c8bc]/30 shadow-sm space-y-4">
          <h3 className="font-headline font-bold text-lg text-[#2e3230] flex items-center gap-2">
            <span className="material-symbols-outlined text-[#705c30]">manage_accounts</span>
            Roles & Seguridad del Sistema
          </h3>
          <div className="space-y-3">
            <div className="p-3 bg-[#faf6f0] rounded-xl border border-[#c4c8bc]/30 flex justify-between items-center text-xs">
              <div>
                <p className="font-bold text-[#2e3230]">Docentes Registrados</p>
                <p className="text-[11px] text-[#6b6358]">Acceso a escáner QR y pase de lista</p>
              </div>
              <span className="font-bold font-mono text-sm text-[#4a7c59]">18 Activos</span>
            </div>

            <div className="p-3 bg-[#faf6f0] rounded-xl border border-[#c4c8bc]/30 flex justify-between items-center text-xs">
              <div>
                <p className="font-bold text-[#2e3230]">Orientadores & Psicopedagogía</p>
                <p className="text-[11px] text-[#6b6358]">Acceso a semáforo de riesgo y minutas</p>
              </div>
              <span className="font-bold font-mono text-sm text-[#705c30]">4 Activos</span>
            </div>

            <div className="p-3 bg-[#faf6f0] rounded-xl border border-[#c4c8bc]/30 flex justify-between items-center text-xs">
              <div>
                <p className="font-bold text-[#2e3230]">Tutores y Padres de Familia</p>
                <p className="text-[11px] text-[#6b6358]">Recepción de alertas en tiempo real</p>
              </div>
              <span className="font-bold font-mono text-sm text-[#2e3230]">115 Conectados</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
