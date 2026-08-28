import React from 'react';
import { useApp } from '../../context/AppContext';

export const StudentPortalView: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    students,
    studentInbox,
    markInboxAsRead,
    setSelectedStudentForPdf,
    recordStudentAttendance,
    institution
  } = useApp();

  // Find the primary student Leo Martinez or first student
  const student = students.find(s => s.name.includes('Leo')) || students[0];

  const handleSimulateSelfCheckin = () => {
    recordStudentAttendance(student.id, 'present', student.group, 'qr');
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e4e0d8] pb-4">
        <div>
          <h2 className="font-headline font-bold text-2xl sm:text-3xl text-[#2e3230]">
            {activeTab === 'dashboard' && 'Portal del Estudiante'}
            {activeTab === 'idcard' && 'Mi Credencial Digital QR'}
            {activeTab === 'academics' && 'Mis Calificaciones & Desempeño'}
            {activeTab === 'inbox' && 'Buzón de Notificaciones Escolares'}
          </h2>
          <p className="text-xs sm:text-sm text-[#6b6358] mt-0.5">
            ¡Hola, {student.name}! Consulta tu credencial, asistencia y avisos escolares.
          </p>
        </div>

        <div className="flex items-center gap-1.5 bg-[#f0ece4] p-1 rounded-2xl overflow-x-auto no-scrollbar max-w-full">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'dashboard' ? 'bg-[#4a7c59] text-white shadow-sm' : 'text-[#4a4e4a] hover:bg-[#eae6de]'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">dashboard</span>
            <span>Inicio</span>
          </button>
          <button
            onClick={() => setActiveTab('idcard')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'idcard' ? 'bg-[#4a7c59] text-white shadow-sm' : 'text-[#4a4e4a] hover:bg-[#eae6de]'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">qr_code_2</span>
            <span>Credencial QR</span>
          </button>
          <button
            onClick={() => setActiveTab('academics')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'academics' ? 'bg-[#4a7c59] text-white shadow-sm' : 'text-[#4a4e4a] hover:bg-[#eae6de]'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">menu_book</span>
            <span>Calificaciones</span>
          </button>
          <button
            onClick={() => setActiveTab('inbox')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'inbox' ? 'bg-[#4a7c59] text-white shadow-sm' : 'text-[#4a4e4a] hover:bg-[#eae6de]'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">notifications</span>
            <span>Buzón</span>
          </button>
        </div>
      </div>

      {/* TAB 1: STUDENT DASHBOARD */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          {/* Hero Welcome Card */}
          <div className="bg-[#4a7c59] text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden">
            <div className="space-y-2 text-center sm:text-left z-10">
              <span className="bg-white/20 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                {institution.name} • {student.grade} - {student.group}
              </span>
              <h3 className="font-headline font-bold text-3xl sm:text-4xl text-white">
                {student.name}
              </h3>
              <p className="text-white/80 text-xs sm:text-sm font-mono">
                Matrícula: {student.studentId} • Ciclo 2023-2024
              </p>

              <div className="pt-3 flex flex-wrap gap-2 justify-center sm:justify-start">
                <button
                  onClick={() => setActiveTab('idcard')}
                  className="bg-white text-[#4a7c59] hover:bg-[#faf6f0] px-5 py-2.5 rounded-xl font-bold text-xs shadow-md flex items-center gap-1.5 transition-all active:scale-95"
                >
                  <span className="material-symbols-outlined text-[18px]">qr_code_2</span>
                  <span>Mostrar Credencial QR</span>
                </button>
                <button
                  onClick={() => setSelectedStudentForPdf(student)}
                  className="bg-white/10 hover:bg-white/20 border border-white/30 text-white px-4 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-[18px]">download</span>
                  <span>Descargar Boleta Oficial</span>
                </button>
              </div>
            </div>

            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden border-4 border-white/60 shadow-lg flex-shrink-0 z-10">
              <img src={student.avatar} alt={student.name} className="w-full h-full object-cover" />
            </div>

            {/* Decorative background shapes */}
            <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-[#ffffff] p-5 rounded-2xl border border-[#c4c8bc]/30 shadow-sm text-center">
              <span className="material-symbols-outlined text-[#4a7c59] text-3xl mb-1">how_to_reg</span>
              <p className="text-3xl font-headline font-bold text-[#2e3230]">{student.monthlyAttendance}%</p>
              <p className="text-xs font-bold uppercase tracking-wider text-[#6b6358] mt-0.5">Asistencia del Mes</p>
            </div>
            <div className="bg-[#ffffff] p-5 rounded-2xl border border-[#c4c8bc]/30 shadow-sm text-center">
              <span className="material-symbols-outlined text-[#705c30] text-3xl mb-1">school</span>
              <p className="text-3xl font-headline font-bold text-[#2e3230]">{student.gpa.toFixed(1)}</p>
              <p className="text-xs font-bold uppercase tracking-wider text-[#6b6358] mt-0.5">Promedio General</p>
            </div>
            <div className="bg-[#ffffff] p-5 rounded-2xl border border-[#c4c8bc]/30 shadow-sm text-center">
              <span className="material-symbols-outlined text-[#b83230] text-3xl mb-1">alarm</span>
              <p className="text-3xl font-headline font-bold text-[#b83230]">{student.consecutiveAbsences}</p>
              <p className="text-xs font-bold uppercase tracking-wider text-[#6b6358] mt-0.5">Inasistencias</p>
            </div>
            <div className="bg-[#ffffff] p-5 rounded-2xl border border-[#c4c8bc]/30 shadow-sm text-center">
              <span className="material-symbols-outlined text-[#4a7c59] text-3xl mb-1">task_alt</span>
              <p className="text-3xl font-headline font-bold text-[#4a7c59]">6</p>
              <p className="text-xs font-bold uppercase tracking-wider text-[#6b6358] mt-0.5">Materias Activas</p>
            </div>
          </div>

          {/* Schedule for Today */}
          <div className="bg-[#ffffff] rounded-2xl p-6 border border-[#c4c8bc]/30 shadow-sm space-y-4">
            <h3 className="font-headline font-bold text-lg text-[#2e3230] flex items-center gap-2">
              <span className="material-symbols-outlined text-[#4a7c59]">schedule</span>
              Horario de Clases de Hoy
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-4 rounded-xl border border-[#78a886]/40 bg-[#78a886]/10 space-y-1">
                <span className="text-[10px] font-bold uppercase text-[#4a7c59]">08:00 - 09:30 AM • Aula 204</span>
                <h4 className="font-bold text-sm text-[#2e3230]">Matemáticas Avanzadas</h4>
                <p className="text-xs text-[#6b6358]">Docente: Prof. Alejandro</p>
                <span className="inline-block mt-2 text-[10px] font-bold text-[#4a7c59] bg-white px-2 py-0.5 rounded shadow-xs">
                  ✓ Asistencia Registrada
                </span>
              </div>

              <div className="p-4 rounded-xl border border-[#c4c8bc]/30 bg-[#faf6f0] space-y-1">
                <span className="text-[10px] font-bold uppercase text-[#705c30]">10:00 - 11:30 AM • Lab 2</span>
                <h4 className="font-bold text-sm text-[#2e3230]">Ciencias & Física</h4>
                <p className="text-xs text-[#6b6358]">Docente: Dra. Carmen Morales</p>
                <span className="inline-block mt-2 text-[10px] font-bold text-[#6b6358] bg-[#e4e0d8] px-2 py-0.5 rounded">
                  Siguiente Clase
                </span>
              </div>

              <div className="p-4 rounded-xl border border-[#c4c8bc]/30 bg-[#faf6f0] space-y-1">
                <span className="text-[10px] font-bold uppercase text-[#6b6358]">12:00 - 01:30 PM • Aula 102</span>
                <h4 className="font-bold text-sm text-[#2e3230]">Historia Universal</h4>
                <p className="text-xs text-[#6b6358]">Docente: Mtro. Ricardo Silva</p>
                <span className="inline-block mt-2 text-[10px] font-bold text-[#6b6358] bg-[#e4e0d8] px-2 py-0.5 rounded">
                  Por Iniciar
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: DIGITAL QR CREDENTIAL */}
      {activeTab === 'idcard' && (
        <div className="max-w-md mx-auto space-y-6">
          <div className="bg-[#ffffff] rounded-3xl p-6 sm:p-8 border border-[#c4c8bc]/40 shadow-2xl space-y-5 text-center relative overflow-hidden">
            {/* Top School Bar */}
            <div className="flex items-center justify-between border-b border-[#e4e0d8] pb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#4a7c59] text-white flex items-center justify-center font-bold">
                  K
                </div>
                <div className="text-left">
                  <h4 className="font-headline font-bold text-sm text-[#2e3230] leading-none">{institution.name}</h4>
                  <p className="text-[10px] text-[#6b6358]">Credencial Escolar Oficial</p>
                </div>
              </div>
              <span className="text-[10px] font-bold font-mono bg-[#f0e8db] text-[#554020] px-2 py-1 rounded">
                2023-2024
              </span>
            </div>

            {/* Student Photo */}
            <div className="w-28 h-28 rounded-full overflow-hidden mx-auto border-4 border-[#78a886] shadow-md">
              <img src={student.avatar} alt={student.name} className="w-full h-full object-cover" />
            </div>

            <div>
              <h3 className="font-headline font-bold text-2xl text-[#2e3230]">{student.name}</h3>
              <p className="text-xs font-mono font-bold text-[#4a7c59] mt-0.5">{student.studentId}</p>
              <p className="text-xs text-[#6b6358] mt-1 font-semibold">{student.grade} - {student.group}</p>
            </div>

            {/* QR Code Container */}
            <div className="bg-[#faf6f0] p-5 rounded-2xl border-2 border-dashed border-[#78a886]/60 shadow-inner flex flex-col items-center justify-center">
              <div className="w-44 h-44 bg-white p-2 rounded-xl shadow-sm border border-[#c4c8bc]/40">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=KATEDRA_STUDENT_${student.studentId}`}
                  alt="QR Code"
                  className="w-full h-full object-contain"
                />
              </div>
              <p className="text-[10px] font-mono text-[#74796e] mt-3">
                PRESENTA ESTE CÓDIGO EN EL PORTÓN O AULA
              </p>
            </div>

            <button
              onClick={handleSimulateSelfCheckin}
              className="w-full bg-[#4a7c59] hover:bg-[#3d664a] text-white py-3 rounded-xl font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <span className="material-symbols-outlined text-[18px]">check_circle</span>
              <span>Simular Pase de Lista con mi QR</span>
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: ACADEMICS & GRADES */}
      {activeTab === 'academics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {student.subjectGrades.map((sub, idx) => (
              <div
                key={idx}
                className="bg-[#ffffff] rounded-2xl p-5 border border-[#c4c8bc]/30 shadow-sm space-y-3"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-headline font-bold text-base text-[#2e3230]">{sub.subject}</h4>
                    <p className="text-xs text-[#6b6358]">Docente: {sub.teacher}</p>
                  </div>
                  <span className="font-mono font-bold text-2xl text-[#4a7c59]">
                    {sub.grade.toFixed(1)}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-[#6b6358]">Progreso</span>
                    <span className="text-[#4a7c59]">{Math.round((sub.grade / 10) * 100)}%</span>
                  </div>
                  <div className="w-full bg-[#f0ece4] rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-[#4a7c59] h-2 rounded-full"
                      style={{ width: `${(sub.grade / 10) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex justify-between text-[11px] text-[#74796e] pt-1">
                  <span>Asistencia en materia: <strong>{sub.attendance}%</strong></span>
                  <span className="text-[#4a7c59] font-bold">Aprobado</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: STUDENT INBOX */}
      {activeTab === 'inbox' && (
        <div className="space-y-4">
          {studentInbox.map((msg) => (
            <div
              key={msg.id}
              onClick={() => markInboxAsRead(msg.id)}
              className={`p-5 rounded-2xl border transition-all cursor-pointer space-y-2 ${
                msg.isUnread
                  ? 'bg-[#ffffff] border-[#78a886] shadow-md border-l-4 border-l-[#4a7c59]'
                  : 'bg-[#faf6f0] border-[#c4c8bc]/30'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#4a7c59] text-xl">
                    {msg.type === 'attendance' ? 'fact_check' : msg.type === 'grade' ? 'grade' : 'mail'}
                  </span>
                  <h4 className="font-headline font-bold text-base text-[#2e3230]">{msg.title}</h4>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#74796e]">{msg.timestamp}</span>
                  {msg.isUnread && (
                    <span className="w-2.5 h-2.5 rounded-full bg-[#b83230]"></span>
                  )}
                </div>
              </div>

              <p className="text-xs text-[#4a4e4a] leading-relaxed">{msg.body}</p>
              <p className="text-[11px] text-[#705c30] font-semibold">Emisor: {msg.sender}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
