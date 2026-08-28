import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export const StudentDossierModal: React.FC = () => {
  const {
    selectedStudentForDossier,
    setSelectedStudentForDossier,
    setSelectedStudentForPdf,
    recordStudentAttendance
  } = useApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'grades' | 'disciplinary' | 'qr'>('overview');
  const [alertSuccessToast, setAlertSuccessToast] = useState<string | null>(null);

  if (!selectedStudentForDossier) return null;

  const student = selectedStudentForDossier;

  const handleAttendAlert = () => {
    setAlertSuccessToast('¡Alerta atendida! Se envió citatorio digital al tutor y se notificó a Dirección.');
    setTimeout(() => setAlertSuccessToast(null), 4000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-[#faf6f0] w-full max-w-2xl mx-auto rounded-3xl shadow-2xl overflow-hidden border border-[#c4c8bc]/30 my-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Top App Bar inside modal */}
        <div className="sticky top-0 bg-[#faf6f0]/95 backdrop-blur-md px-6 py-4 border-b border-[#e4e0d8] flex items-center justify-between z-20">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSelectedStudentForDossier(null)}
              aria-label="Cerrar"
              className="p-1.5 rounded-full hover:bg-[#f0ece4] text-[#4a4e4a] transition-colors"
            >
              <span className="material-symbols-outlined text-[24px]">arrow_back</span>
            </button>
            <h2 className="font-headline font-bold text-lg text-[#4a7c59]">
              Expediente del Alumno
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setSelectedStudentForPdf(student);
              }}
              className="px-3 py-1.5 rounded-xl border border-[#4a7c59]/40 text-[#4a7c59] hover:bg-[#4a7c59]/10 text-xs font-bold flex items-center gap-1 transition-all"
            >
              <span className="material-symbols-outlined text-[16px]">picture_as_pdf</span>
              <span className="hidden sm:inline">PDF</span>
            </button>
            <button
              onClick={() => setSelectedStudentForDossier(null)}
              className="p-1.5 rounded-full hover:bg-[#f0ece4] text-[#74796e]"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>
        </div>

        {alertSuccessToast && (
          <div className="bg-[#4a7c59] text-white px-6 py-2.5 text-xs font-bold flex items-center gap-2 justify-center animate-in slide-in-from-top">
            <span className="material-symbols-outlined text-[18px]">check_circle</span>
            <span>{alertSuccessToast}</span>
          </div>
        )}

        {/* Scrollable Modal Body */}
        <div className="p-4 sm:p-6 space-y-6 max-h-[80vh] overflow-y-auto no-scrollbar">
          {/* Header Profile Section */}
          <div className="bg-[#ffffff] rounded-2xl p-5 shadow-[0_4px_20px_rgba(46,50,48,0.04)] flex flex-col sm:flex-row items-center sm:items-start gap-5 border border-[#c4c8bc]/30">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden flex-shrink-0 border-4 border-[#faf6f0] shadow-md">
              <img
                src={student.avatar}
                alt={student.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 text-center sm:text-left space-y-1">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <h3 className="text-2xl font-headline font-bold text-[#2e3230]">
                  {student.name}
                </h3>
                <span className="text-xs font-mono font-bold text-[#4a7c59] bg-[#78a886]/20 px-2 py-0.5 rounded-md">
                  {student.studentId}
                </span>
              </div>
              <p className="text-sm text-[#6b6358]">{student.grade} - {student.group}</p>
              <p className="text-xs text-[#74796e]">Tutor: {student.tutorName} • {student.tutorPhone}</p>

              <div className="pt-3 flex flex-wrap justify-center sm:justify-start gap-2">
                <a
                  href={`tel:${student.tutorPhone}`}
                  className="bg-[#4a7c59] text-[#ffffff] px-4 py-2 rounded-xl text-xs font-bold hover:bg-[#3d664a] transition-all shadow-sm flex items-center gap-1.5 active:scale-95"
                >
                  <span className="material-symbols-outlined text-[16px]">call</span>
                  <span>Contactar Tutor</span>
                </a>
                <button
                  onClick={() => setSelectedStudentForPdf(student)}
                  className="bg-[#faf6f0] text-[#4a7c59] border border-[#4a7c59]/30 px-4 py-2 rounded-xl text-xs font-bold hover:bg-[#f0ece4] transition-all flex items-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-[16px]">picture_as_pdf</span>
                  <span>Generar Reporte PDF</span>
                </button>
                <button
                  onClick={() => recordStudentAttendance(student.id, 'present', student.group, 'manual')}
                  className="bg-[#f0e8db] text-[#554020] px-4 py-2 rounded-xl text-xs font-bold hover:bg-[#eae6de] transition-all flex items-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-[16px]">check_circle</span>
                  <span>Pase de Lista Manual</span>
                </button>
              </div>
            </div>
          </div>

          {/* Risk Semaphore Banner */}
          <div
            className={`rounded-2xl p-5 shadow-[0_4px_20px_rgba(46,50,48,0.04)] border-l-4 relative overflow-hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 ${
              student.riskLevel === 'high'
                ? 'bg-[#faf6f0] border-l-[#b83230] border border-[#b83230]/20'
                : student.riskLevel === 'medium'
                ? 'bg-[#faf6f0] border-l-[#705c30] border border-[#c4a66a]/30'
                : 'bg-[#faf6f0] border-l-[#4a7c59] border border-[#78a886]/30'
            }`}
          >
            <div className="flex items-start gap-3.5">
              <div
                className={`p-2.5 rounded-full flex-shrink-0 mt-0.5 ${
                  student.riskLevel === 'high'
                    ? 'bg-[#ffdad8] text-[#b83230]'
                    : student.riskLevel === 'medium'
                    ? 'bg-[#f8e0a8] text-[#705c30]'
                    : 'bg-[#c8e8d0] text-[#4a7c59]'
                }`}
              >
                <span className="material-symbols-outlined text-[20px] icon-fill">
                  {student.riskLevel === 'high' ? 'warning' : student.riskLevel === 'medium' ? 'pending' : 'verified'}
                </span>
              </div>
              <div>
                <h4
                  className={`font-headline font-bold text-base ${
                    student.riskLevel === 'high'
                      ? 'text-[#b83230]'
                      : student.riskLevel === 'medium'
                      ? 'text-[#705c30]'
                      : 'text-[#4a7c59]'
                  }`}
                >
                  Semáforo de Riesgo:{' '}
                  {student.riskLevel === 'high'
                    ? 'Alto Riesgo'
                    : student.riskLevel === 'medium'
                    ? 'Precaución'
                    : 'Estable (On Track)'}
                </h4>
                <p className="text-xs text-[#4a4e4a] mt-0.5">
                  {student.riskReason || `${student.consecutiveAbsences} inasistencias registradas y ${student.reportCount} reportes.`}
                </p>
              </div>
            </div>

            {student.riskLevel !== 'none' && (
              <button
                onClick={handleAttendAlert}
                className="bg-[#b83230] text-[#ffffff] px-4 py-2 rounded-xl text-xs font-bold shadow-sm hover:bg-[#8f201e] transition-all w-full sm:w-auto text-center flex-shrink-0"
              >
                Atender Alerta
              </button>
            )}
          </div>

          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-[#ffffff] p-4 rounded-2xl border border-[#c4c8bc]/30 text-center shadow-sm">
              <span className="material-symbols-outlined text-[#705c30] text-2xl mb-1">event_available</span>
              <p className="text-2xl font-headline font-bold text-[#2e3230]">{student.monthlyAttendance}%</p>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#6b6358]">Asistencia</p>
            </div>
            <div className="bg-[#ffffff] p-4 rounded-2xl border border-[#c4c8bc]/30 text-center shadow-sm">
              <span className="material-symbols-outlined text-[#4a7c59] text-2xl mb-1">school</span>
              <p className="text-2xl font-headline font-bold text-[#2e3230]">{student.gpa.toFixed(1)}</p>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#6b6358]">Promedio</p>
            </div>
            <div className="bg-[#ffffff] p-4 rounded-2xl border border-[#c4c8bc]/30 text-center shadow-sm">
              <span className="material-symbols-outlined text-[#b83230] text-2xl mb-1">warning</span>
              <p className="text-2xl font-headline font-bold text-[#b83230]">{student.consecutiveAbsences}</p>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#6b6358]">Faltas Seguidas</p>
            </div>
            <div className="bg-[#ffffff] p-4 rounded-2xl border border-[#c4c8bc]/30 text-center shadow-sm">
              <span className="material-symbols-outlined text-[#705c30] text-2xl mb-1">gavel</span>
              <p className="text-2xl font-headline font-bold text-[#705c30]">{student.reportCount}</p>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#6b6358]">Reportes</p>
            </div>
          </div>

          {/* Tab Navigation inside Dossier */}
          <div className="flex gap-2 border-b border-[#e4e0d8] pb-1 overflow-x-auto no-scrollbar">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === 'overview'
                  ? 'bg-[#4a7c59] text-white shadow-sm'
                  : 'bg-[#f0ece4] text-[#4a4e4a] hover:bg-[#eae6de]'
              }`}
            >
              Historial y Materias
            </button>
            <button
              onClick={() => setActiveTab('disciplinary')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === 'disciplinary'
                  ? 'bg-[#4a7c59] text-white shadow-sm'
                  : 'bg-[#f0ece4] text-[#4a4e4a] hover:bg-[#eae6de]'
              }`}
            >
              Registro Disciplinario
            </button>
            <button
              onClick={() => setActiveTab('qr')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === 'qr'
                  ? 'bg-[#4a7c59] text-white shadow-sm'
                  : 'bg-[#f0ece4] text-[#4a4e4a] hover:bg-[#eae6de]'
              }`}
            >
              Credencial Digital QR
            </button>
          </div>

          {/* Tab 1: Overview (Historical Chart + Subject Grades) */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Academic History Bar Chart */}
              <div className="bg-[#ffffff] rounded-2xl p-5 border border-[#c4c8bc]/30 shadow-sm">
                <h4 className="font-headline font-bold text-base text-[#2e3230] mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#4a7c59]">trending_up</span>
                  Historial Académico (Últimos 5 Meses)
                </h4>
                <div className="h-40 flex items-end justify-between gap-3 px-2 pb-2">
                  {[
                    { month: 'Sep', val: 8.5, height: '75%' },
                    { month: 'Oct', val: 8.8, height: '85%' },
                    { month: 'Nov', val: 7.2, height: '50%' },
                    { month: 'Dic', val: 6.5, height: '45%' },
                    { month: 'Ene', val: 7.8, height: '60%' }
                  ].map((bar, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
                      <span className="text-[10px] font-bold text-[#4a7c59] opacity-0 group-hover:opacity-100 transition-opacity">
                        {bar.val}
                      </span>
                      <div className="w-full bg-[#f0ece4] rounded-t-lg h-32 flex items-end overflow-hidden p-0.5">
                        <div
                          className="w-full bg-[#78a886] group-hover:bg-[#4a7c59] rounded-t-md transition-all duration-500"
                          style={{ height: bar.height }}
                        ></div>
                      </div>
                      <span className="text-xs font-semibold text-[#6b6358]">{bar.month}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Subject Breakdown */}
              <div className="bg-[#ffffff] rounded-2xl p-5 border border-[#c4c8bc]/30 shadow-sm">
                <h4 className="font-headline font-bold text-base text-[#2e3230] mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#4a7c59]">auto_stories</span>
                  Calificaciones por Materia
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {student.subjectGrades.map((sub, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl border border-[#c4c8bc]/30 bg-[#faf6f0]/50 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-sm text-[#2e3230]">{sub.subject}</span>
                        <span className="font-bold font-mono text-[#4a7c59] text-base">{sub.grade.toFixed(1)}</span>
                      </div>
                      <div className="w-full bg-[#e4e0d8] rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-[#4a7c59] h-2 rounded-full"
                          style={{ width: `${(sub.grade / 10) * 100}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-[11px] text-[#6b6358]">
                        <span>Docente: {sub.teacher}</span>
                        <span>Asistencia: {sub.attendance}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Disciplinary */}
          {activeTab === 'disciplinary' && (
            <div className="bg-[#ffffff] rounded-2xl p-5 border border-[#c4c8bc]/30 shadow-sm space-y-4">
              <h4 className="font-headline font-bold text-base text-[#2e3230] flex items-center gap-2">
                <span className="material-symbols-outlined text-[#705c30]">history_edu</span>
                Bitácora de Incidentes Registrados
              </h4>
              <div className="space-y-3">
                <div className="p-4 rounded-xl border border-[#c4c8bc]/30 bg-[#faf6f0] flex items-start gap-3">
                  <div className="p-2 rounded-full bg-[#ffdad8] text-[#b83230] mt-0.5">
                    <span className="material-symbols-outlined text-sm">assignment_late</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h5 className="font-bold text-sm text-[#2e3230]">Reporte de Faltas Reiteradas</h5>
                      <span className="text-[11px] text-[#74796e]">12 Octubre, 2023</span>
                    </div>
                    <p className="text-xs text-[#6b6358] mt-1">
                      Acumulación de 4 inasistencias en el primer bloque. Se envió notificación al tutor.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-[#c4c8bc]/30 bg-[#faf6f0] flex items-start gap-3">
                  <div className="p-2 rounded-full bg-[#f0e8db] text-[#705c30] mt-0.5">
                    <span className="material-symbols-outlined text-sm">groups</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h5 className="font-bold text-sm text-[#2e3230]">Entrevista con Padres de Familia</h5>
                      <span className="text-[11px] font-bold text-[#705c30]">Programada</span>
                    </div>
                    <p className="text-xs text-[#6b6358] mt-1">
                      Cita acordada con la tutora Maria Martinez para el viernes a las 11:00 AM.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Digital QR Credential */}
          {activeTab === 'qr' && (
            <div className="bg-[#ffffff] rounded-2xl p-6 border border-[#c4c8bc]/30 shadow-sm flex flex-col items-center text-center space-y-4">
              <div className="w-full max-w-xs bg-[#faf6f0] p-6 rounded-3xl border border-[#78a886]/40 shadow-md relative overflow-hidden">
                <div className="h-2.5 w-full bg-[#4a7c59] rounded-full mb-4"></div>
                <div className="w-20 h-20 rounded-2xl overflow-hidden mx-auto shadow-sm border-2 border-white mb-3">
                  <img src={student.avatar} alt={student.name} className="w-full h-full object-cover" />
                </div>
                <h4 className="font-headline font-bold text-lg text-[#2e3230]">{student.name}</h4>
                <p className="text-xs font-mono font-bold text-[#4a7c59]">{student.studentId}</p>
                <p className="text-xs text-[#6b6358] mt-0.5">{student.grade} - {student.group}</p>

                <div className="my-4 bg-white p-4 rounded-2xl border border-[#c4c8bc]/30 shadow-inner flex flex-col items-center justify-center">
                  <div className="w-36 h-36 border-2 border-[#4a7c59] rounded-xl flex items-center justify-center p-2 bg-[#ffffff]">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=KATEDRA_STUDENT_${student.studentId}`}
                      alt="Código QR"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <p className="text-[10px] text-[#74796e] mt-2 font-mono">ASISTENCIA SEGURA • KATEDRA</p>
                </div>
              </div>

              <button
                onClick={() => recordStudentAttendance(student.id, 'present', student.group, 'qr')}
                className="bg-[#4a7c59] text-white px-6 py-2.5 rounded-xl font-bold text-xs shadow-sm hover:bg-[#3d664a] transition-all flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">qr_code_scanner</span>
                <span>Simular Escaneo de Asistencia</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
