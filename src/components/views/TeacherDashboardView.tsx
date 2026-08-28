import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Student } from '../../types';

export const TeacherDashboardView: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    students,
    groups,
    recordStudentAttendance,
    undoLastAttendance,
    lastScannedStudent,
    generateCredentialForStudent,
    generateAllCredentials,
    setSelectedStudentForDossier,
    setIsTakingAttendanceForGroup,
    isOfflineMode,
    pendingSyncCount,
    syncOfflineData
  } = useApp();

  const [selectedGroupCode, setSelectedGroupCode] = useState('5ºB');
  const [filterCredentialStatus, setFilterCredentialStatus] = useState<'all' | 'pending' | 'generated'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [manualScanInput, setManualScanInput] = useState('');
  const [scanToast, setScanToast] = useState<{ success: boolean; text: string } | null>(null);
  const [selectedDate, setSelectedDate] = useState('12 de Octubre, 2023');

  const filteredStudents = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.studentId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGroup = selectedGroupCode === 'Todos' || s.group.includes(selectedGroupCode) || selectedGroupCode === '5ºB';
    const matchesCredStatus =
      filterCredentialStatus === 'all'
        ? true
        : filterCredentialStatus === 'generated'
        ? s.qrGenerated
        : !s.qrGenerated;
    return matchesSearch && matchesGroup && matchesCredStatus;
  });

  const handleSimulatedScan = (studentId: string) => {
    const res = recordStudentAttendance(studentId, 'present', selectedGroupCode, 'qr');
    setScanToast({ success: res.success, text: res.message });
    setTimeout(() => setScanToast(null), 3500);
  };

  const handleManualScanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualScanInput.trim()) return;
    const targetStudent = students.find(
      s => s.studentId.toLowerCase() === manualScanInput.trim().toLowerCase() ||
           s.name.toLowerCase().includes(manualScanInput.trim().toLowerCase())
    );
    if (targetStudent) {
      handleSimulatedScan(targetStudent.id);
      setManualScanInput('');
    } else {
      setScanToast({ success: false, text: 'No se encontró la matrícula o nombre' });
      setTimeout(() => setScanToast(null), 3500);
    }
  };

  const currentGroup = groups.find(g => g.code === selectedGroupCode) || groups[0];

  return (
    <div className="space-y-8 pb-12">
      {/* Toast Notification */}
      {scanToast && (
        <div
          className={`fixed top-20 right-4 sm:right-8 z-50 px-5 py-3 rounded-2xl shadow-xl border flex items-center gap-2.5 text-xs font-bold animate-in slide-in-from-top duration-200 ${
            scanToast.success
              ? 'bg-[#4a7c59] text-white border-[#78a886]'
              : 'bg-[#b83230] text-white border-[#ffdad8]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">
            {scanToast.success ? 'check_circle' : 'error'}
          </span>
          <span>{scanToast.text}</span>
        </div>
      )}

      {/* View Tabs Bar for Teacher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e4e0d8] pb-4">
        <div>
          <h2 className="font-headline font-bold text-2xl sm:text-3xl text-[#2e3230]">
            {activeTab === 'scanner' && 'Escáner QR de Asistencia'}
            {activeTab === 'groups' && 'Grupos Activos & Horarios'}
            {activeTab === 'attendance_report' && 'Reporte de Asistencia'}
            {activeTab === 'credentials' && 'Generación de Credenciales QR'}
            {activeTab === 'offline' && 'Centro de Sincronización Offline'}
          </h2>
          <p className="text-xs sm:text-sm text-[#6b6358] mt-0.5">
            {activeTab === 'scanner' && 'Pase de lista automatizado con lectura de credenciales digitales.'}
            {activeTab === 'groups' && 'Control de materias asignadas y toma de asistencia manual.'}
            {activeTab === 'attendance_report' && 'Detalle histórico y porcentaje de asistencia por fecha.'}
            {activeTab === 'credentials' && 'Emisión y actualización masiva de identificaciones escolares.'}
            {activeTab === 'offline' && 'Gestión de registros almacenados localmente en el dispositivo.'}
          </p>
        </div>

        <div className="flex items-center gap-1.5 bg-[#f0ece4] p-1 rounded-2xl overflow-x-auto no-scrollbar max-w-full">
          <button
            onClick={() => setActiveTab('scanner')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'scanner' ? 'bg-[#4a7c59] text-white shadow-sm' : 'text-[#4a4e4a] hover:bg-[#eae6de]'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">qr_code_scanner</span>
            <span>Escáner</span>
          </button>
          <button
            onClick={() => setActiveTab('groups')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'groups' ? 'bg-[#4a7c59] text-white shadow-sm' : 'text-[#4a4e4a] hover:bg-[#eae6de]'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">group</span>
            <span>Grupos</span>
          </button>
          <button
            onClick={() => setActiveTab('attendance_report')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'attendance_report' ? 'bg-[#4a7c59] text-white shadow-sm' : 'text-[#4a4e4a] hover:bg-[#eae6de]'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">fact_check</span>
            <span>Reportes</span>
          </button>
          <button
            onClick={() => setActiveTab('credentials')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'credentials' ? 'bg-[#4a7c59] text-white shadow-sm' : 'text-[#4a4e4a] hover:bg-[#eae6de]'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">badge</span>
            <span>Credenciales</span>
          </button>
        </div>
      </div>

      {/* TAB 1: SCANNER VIEW (Matches mockups with live camera overlay, quick student tap, and active groups) */}
      {activeTab === 'scanner' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* QR Camera Viewport & Controls (Left 2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            {/* Sync Bar */}
            <div className="flex items-center justify-between bg-[#f0ece4] rounded-full px-4 py-2 border border-[#c4c8bc]/30 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold text-[#4a4e4a]">
                <span className="material-symbols-outlined text-[18px] text-[#705c30]">
                  {isOfflineMode ? 'cloud_off' : 'cloud_sync'}
                </span>
                <span>{isOfflineMode ? 'Modo Offline Activo' : 'Conexión Segura Cloud'}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#705c30] animate-pulse"></span>
                <span className="text-xs text-[#705c30] font-bold">
                  Sincronización: {pendingSyncCount} pendientes
                </span>
              </div>
            </div>

            {/* Scanner Viewport */}
            <div className="bg-[#2e3230] rounded-[28px] p-2 relative overflow-hidden aspect-[4/3] sm:aspect-video flex flex-col shadow-xl border-4 border-[#e4e0d8]">
              {/* Ready Status Pill */}
              <div className="absolute top-4 left-0 right-0 flex justify-center z-20">
                <div className="bg-[#4a7c59] text-[#ffffff] text-xs font-bold px-4 py-1.5 rounded-full flex items-center gap-2 shadow-lg backdrop-blur-md">
                  <span className="material-symbols-outlined text-[16px] animate-spin">sync</span>
                  <span>Listo para escanear credenciales</span>
                </div>
              </div>

              {/* Simulated Camera Feed */}
              <div className="relative w-full h-full rounded-[20px] overflow-hidden bg-[#1a1c1a] flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800&auto=format&fit=crop&q=80"
                  alt="Aula escolar"
                  className="w-full h-full object-cover opacity-45 scale-105"
                />

                {/* Scanning Frame with Green Laser Animation */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-48 h-48 sm:w-64 sm:h-64 border-2 border-dashed border-[#78a886]/40 rounded-3xl p-4 flex flex-col justify-between">
                    {/* 4 Corner Brackets */}
                    <div className="absolute -top-1 -left-1 w-8 h-8 border-t-4 border-l-4 border-[#8ecf9e] rounded-tl-xl"></div>
                    <div className="absolute -top-1 -right-1 w-8 h-8 border-t-4 border-r-4 border-[#8ecf9e] rounded-tr-xl"></div>
                    <div className="absolute -bottom-1 -left-1 w-8 h-8 border-b-4 border-l-4 border-[#8ecf9e] rounded-bl-xl"></div>
                    <div className="absolute -bottom-1 -right-1 w-8 h-8 border-b-4 border-r-4 border-[#8ecf9e] rounded-br-xl"></div>

                    {/* Animated Scanning Laser Line */}
                    <div className="absolute left-0 right-0 top-0 h-1 bg-[#8ecf9e] shadow-[0_0_15px_#8ecf9e] scan-line"></div>

                    <div className="m-auto text-center text-white/70 text-xs font-mono">
                      <span className="material-symbols-outlined text-4xl block mb-1 opacity-60">center_focus_strong</span>
                      Apunta al código QR del alumno
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Real-time Last Scan Feedback Card */}
            {lastScannedStudent && (
              <div className="bg-[#ffffff] rounded-2xl p-4 flex items-center gap-4 border border-[#c4c8bc]/30 shadow-[0_4px_20px_rgba(46,50,48,0.06)] animate-in slide-in-from-bottom duration-200">
                <div className="w-12 h-12 rounded-full bg-[#78a886] text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                  <span className="material-symbols-outlined text-2xl icon-fill">check_circle</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#705c30]">Último registro exitoso</p>
                  <h3 className="font-headline text-lg font-bold text-[#2e3230] truncate">{lastScannedStudent.name}</h3>
                  <p className="text-xs text-[#6b6358]">Grupo {lastScannedStudent.group} • {lastScannedStudent.time}</p>
                </div>
                <button
                  onClick={undoLastAttendance}
                  title="Deshacer último registro"
                  className="w-10 h-10 rounded-xl border border-[#c4c8bc] flex items-center justify-center text-[#4a4e4a] hover:bg-[#f0ece4] transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]">undo</span>
                </button>
              </div>
            )}

            {/* Quick Test / Manual Scan by Student Tap */}
            <div className="bg-[#ffffff] rounded-2xl p-5 border border-[#c4c8bc]/30 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-headline font-bold text-sm text-[#2e3230] flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#4a7c59]">touch_app</span>
                  Simular Escaneo Rápido de Alumnos (Tap)
                </h4>
                <span className="text-[11px] text-[#705c30] font-semibold">Grupo {selectedGroupCode}</span>
              </div>

              {/* Manual Input Search Bar */}
              <form onSubmit={handleManualScanSubmit} className="flex gap-2">
                <input
                  type="text"
                  value={manualScanInput}
                  onChange={(e) => setManualScanInput(e.target.value)}
                  placeholder="Ingresar matrícula (#2024-089) o nombre..."
                  className="flex-1 bg-[#f5f1ea] border border-[#c4c8bc]/50 rounded-xl px-4 py-2 text-xs text-[#2e3230] focus:ring-2 focus:ring-[#4a7c59] focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-[#4a7c59] text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-[#3d664a] shadow-sm transition-all"
                >
                  Registrar
                </button>
              </form>

              {/* Quick Students Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                {students.slice(0, 8).map((stu) => (
                  <button
                    key={stu.id}
                    onClick={() => handleSimulatedScan(stu.id)}
                    className="p-2 rounded-xl bg-[#faf6f0] hover:bg-[#78a886]/20 border border-[#c4c8bc]/30 flex items-center gap-2 text-left transition-all group"
                  >
                    <img src={stu.avatar} alt={stu.name} className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-xs text-[#2e3230] truncate group-hover:text-[#4a7c59]">{stu.name}</p>
                      <p className="text-[10px] text-[#6b6358]">{stu.studentId}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Active Groups Dashboard & Quick Actions */}
          <div className="space-y-6">
            <h3 className="font-headline text-xl font-bold text-[#2e3230]">Grupos Asignados</h3>

            {groups.map((grp) => {
              const pct = Math.round((grp.presentCount / grp.totalStudents) * 100);
              return (
                <div
                  key={grp.id}
                  className="bg-[#ffffff] rounded-2xl p-5 border border-[#c4c8bc]/30 shadow-[0_4px_20px_rgba(46,50,48,0.04)] space-y-3 relative overflow-hidden"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-headline text-lg font-bold text-[#2e3230]">{grp.name}</h4>
                      <p className="text-xs text-[#6b6358]">{grp.code} • {grp.room}</p>
                    </div>
                    <span className="bg-[#f0e8db] text-[#5e5548] text-xs font-bold px-2.5 py-1 rounded-md">
                      {grp.schedule}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-[#6b6358]">Asistencia Registrada</span>
                      <span className="font-bold text-[#4a7c59] font-mono">{grp.presentCount} / {grp.totalStudents} ({pct}%)</span>
                    </div>
                    <div className="w-full bg-[#f0ece4] rounded-full h-2.5 overflow-hidden">
                      <div
                        className="bg-[#4a7c59] h-2.5 rounded-full transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      ></div>
                    </div>
                  </div>

                  <button
                    onClick={() => setIsTakingAttendanceForGroup(grp)}
                    className="w-full mt-2 py-2.5 rounded-xl border border-[#4a7c59] text-[#4a7c59] hover:bg-[#4a7c59] hover:text-white font-bold text-xs transition-all flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <span className="material-symbols-outlined text-[16px]">how_to_reg</span>
                    <span>Abrir Pase de Lista Completo</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: GROUPS VIEW */}
      {activeTab === 'groups' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {groups.map((grp) => (
              <div
                key={grp.id}
                className="bg-[#ffffff] rounded-2xl p-6 border border-[#c4c8bc]/30 shadow-md space-y-4 hover:shadow-lg transition-all"
              >
                <div className="flex justify-between items-start">
                  <span className="bg-[#78a886]/20 text-[#4a7c59] text-xs font-bold px-2.5 py-1 rounded-lg">
                    {grp.code}
                  </span>
                  <span className="text-xs font-semibold text-[#6b6358]">{grp.schedule}</span>
                </div>

                <div>
                  <h3 className="font-headline font-bold text-xl text-[#2e3230]">{grp.name}</h3>
                  <p className="text-xs text-[#6b6358] mt-1">{grp.room} • Titular: {grp.teacherName}</p>
                </div>

                <div className="space-y-1.5 pt-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-[#6b6358]">Asistencia Hoy</span>
                    <span className="text-[#4a7c59] font-mono">{grp.presentCount}/{grp.totalStudents}</span>
                  </div>
                  <div className="w-full bg-[#f0ece4] rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-[#4a7c59] h-2 rounded-full"
                      style={{ width: `${(grp.presentCount / grp.totalStudents) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div className="pt-2 flex gap-2">
                  <button
                    onClick={() => setIsTakingAttendanceForGroup(grp)}
                    className="flex-1 bg-[#4a7c59] text-white py-2.5 rounded-xl font-bold text-xs hover:bg-[#3d664a] transition-all flex items-center justify-center gap-1 shadow-sm"
                  >
                    <span className="material-symbols-outlined text-[16px]">how_to_reg</span>
                    <span>Pase de Lista</span>
                  </button>
                  <button
                    onClick={() => {
                      setSelectedGroupCode(grp.code);
                      setActiveTab('attendance_report');
                    }}
                    className="p-2.5 rounded-xl border border-[#c4c8bc] hover:bg-[#f0ece4] text-[#4a4e4a] transition-colors"
                    title="Ver reporte"
                  >
                    <span className="material-symbols-outlined text-[18px]">assessment</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: ATTENDANCE REPORT VIEW (Matches mockups with mini calendar, date picker, class average 92%, and student roster) */}
      {activeTab === 'attendance_report' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#ffffff] p-5 rounded-2xl border border-[#c4c8bc]/30 shadow-sm">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#705c30]">Reporte de Grupo</p>
              <h3 className="font-headline font-bold text-2xl text-[#2e3230]">{currentGroup.name} - {currentGroup.code}</h3>
            </div>
            <button
              onClick={() => window.print()}
              className="bg-[#4a7c59] text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-sm hover:bg-[#3d664a] transition-all flex items-center gap-2 self-start sm:self-auto"
            >
              <span className="material-symbols-outlined text-[18px]">download</span>
              <span>Exportar Reporte Oficial</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Date Picker & Average (4 cols) */}
            <div className="lg:col-span-4 space-y-6">
              {/* Date Selector */}
              <div className="bg-[#ffffff] rounded-2xl p-5 border border-[#c4c8bc]/30 shadow-sm space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="font-headline font-bold text-base text-[#2e3230]">Fecha de Registro</h4>
                  <span className="material-symbols-outlined text-[#4a7c59]">calendar_month</span>
                </div>

                <div className="bg-[#f0ece4] rounded-xl p-3 flex items-center justify-between text-xs font-bold text-[#2e3230]">
                  <button className="p-1 hover:bg-[#eae6de] rounded-full"><span className="material-symbols-outlined text-[18px]">chevron_left</span></button>
                  <span>{selectedDate}</span>
                  <button className="p-1 hover:bg-[#eae6de] rounded-full"><span className="material-symbols-outlined text-[18px]">chevron_right</span></button>
                </div>

                {/* Mini Calendar Representation */}
                <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold">
                  {['D', 'L', 'M', 'M', 'J', 'V', 'S'].map((d, i) => (
                    <span key={i} className="text-[#74796e] py-1">{d}</span>
                  ))}
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((num) => (
                    <button
                      key={num}
                      onClick={() => setSelectedDate(`${num} de Octubre, 2023`)}
                      className={`py-1.5 rounded-full transition-all text-xs font-medium ${
                        num === 12
                          ? 'bg-[#4a7c59] text-white font-bold shadow-sm'
                          : 'text-[#4a4e4a] hover:bg-[#f0ece4]'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              {/* Class Average Metric Card */}
              <div className="bg-[#78a886]/20 rounded-2xl p-6 border border-[#78a886]/40 shadow-sm relative overflow-hidden space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#2a6038]">Promedio del Grupo</span>
                <div className="flex items-baseline gap-2">
                  <span className="font-headline font-bold text-5xl text-[#4a7c59]">92%</span>
                  <span className="text-sm font-semibold text-[#6b6358]">Presentes</span>
                </div>
                <div className="pt-2">
                  <div className="flex justify-between text-xs font-semibold text-[#4a4e4a] mb-1">
                    <span>23 Presentes</span>
                    <span>2 Ausencias</span>
                  </div>
                  <div className="w-full bg-[#e4e0d8] rounded-full h-2 overflow-hidden">
                    <div className="bg-[#4a7c59] h-2 rounded-full" style={{ width: '92%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Student Roster List (8 cols) */}
            <div className="lg:col-span-8 bg-[#ffffff] rounded-2xl border border-[#c4c8bc]/30 shadow-sm overflow-hidden flex flex-col">
              <div className="p-5 border-b border-[#e4e0d8] flex flex-wrap items-center justify-between gap-3">
                <h4 className="font-headline font-bold text-lg text-[#2e3230]">Lista de Asistencia ({selectedGroupCode})</h4>
                <div className="flex gap-1.5 text-xs font-bold">
                  <span className="inline-flex items-center gap-1 bg-[#c8e8d0] text-[#002110] px-2.5 py-1 rounded-full">
                    <span className="w-2 h-2 rounded-full bg-[#4a7c59]"></span> Presente
                  </span>
                  <span className="inline-flex items-center gap-1 bg-[#ffdad8] text-[#93000a] px-2.5 py-1 rounded-full">
                    <span className="w-2 h-2 rounded-full bg-[#b83230]"></span> Falta
                  </span>
                  <span className="inline-flex items-center gap-1 bg-[#f8e0a8] text-[#554020] px-2.5 py-1 rounded-full">
                    <span className="w-2 h-2 rounded-full bg-[#705c30]"></span> Justificada
                  </span>
                </div>
              </div>

              <div className="divide-y divide-[#f0ece4] max-h-[480px] overflow-y-auto">
                {students.map((stu) => {
                  const isAbsent = stu.riskLevel === 'high' && stu.consecutiveAbsences > 3;
                  const isJustified = stu.id === 'stu-4';
                  return (
                    <div key={stu.id} className="p-4 flex items-center justify-between gap-3 hover:bg-[#faf6f0] transition-colors">
                      <div className="flex items-center gap-3">
                        <img src={stu.avatar} alt={stu.name} className="w-10 h-10 rounded-full object-cover" />
                        <div>
                          <p className="font-bold text-sm text-[#2e3230]">{stu.name}</p>
                          <p className="text-xs text-[#6b6358] font-mono">{stu.studentId}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        {isAbsent ? (
                          <span className="px-3 py-1 bg-[#ffdad8] text-[#93000a] text-xs font-bold rounded-full flex items-center gap-1">
                            <span className="material-symbols-outlined text-[16px]">close</span> Falta
                          </span>
                        ) : isJustified ? (
                          <span className="px-3 py-1 bg-[#f8e0a8] text-[#554020] text-xs font-bold rounded-full flex items-center gap-1">
                            <span className="material-symbols-outlined text-[16px]">info</span> Justificada
                          </span>
                        ) : (
                          <span className="px-3 py-1 bg-[#c8e8d0] text-[#002110] text-xs font-bold rounded-full flex items-center gap-1">
                            <span className="material-symbols-outlined text-[16px]">check_circle</span> Presente
                          </span>
                        )}

                        <button
                          onClick={() => setSelectedStudentForDossier(stu)}
                          className="p-1.5 text-[#4a7c59] hover:bg-[#f0ece4] rounded-lg transition-colors"
                          title="Ver Expediente"
                        >
                          <span className="material-symbols-outlined text-[20px]">chevron_right</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: CREDENTIAL GENERATION (Matches mockups with Group Selection, Progress, Table, Batch PDF generation) */}
      {activeTab === 'credentials' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column: Group Selector & Info (4 cols) */}
            <div className="lg:col-span-4 space-y-6">
              {/* Group Selection Card */}
              <div className="bg-[#ffffff] rounded-2xl p-6 border border-[#c4c8bc]/30 shadow-sm space-y-4">
                <h3 className="font-headline font-bold text-lg text-[#4a7c59] flex items-center gap-2">
                  <span className="material-symbols-outlined">group</span>
                  Selección de Grupo
                </h3>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#6b6358] mb-1.5">
                    Grupo y Materia
                  </label>
                  <select
                    value={selectedGroupCode}
                    onChange={(e) => setSelectedGroupCode(e.target.value)}
                    className="w-full bg-[#faf6f0] border border-[#c4c8bc] rounded-xl py-3 px-4 text-sm font-semibold text-[#2e3230] focus:ring-2 focus:ring-[#4a7c59]"
                  >
                    <option value="5ºB">5ºB - Matemáticas</option>
                    <option value="3ºA">3ºA - Historia Universal</option>
                    <option value="6ºC">6ºC - Física Clásica</option>
                    <option value="Todos">Todos los Grupos</option>
                  </select>
                </div>

                {/* Progress summary */}
                <div className="bg-[#faf6f0] p-4 rounded-xl border border-[#c4c8bc]/30 space-y-2">
                  <div className="flex justify-between items-center text-xs font-bold">
                    <span className="text-[#6b6358]">Total Alumnos</span>
                    <span className="font-headline font-bold text-lg text-[#4a7c59]">{filteredStudents.length}</span>
                  </div>
                  <div className="w-full bg-[#e4e0d8] rounded-full h-2.5 overflow-hidden">
                    <div
                      className="bg-[#4a7c59] h-2.5 rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.round(
                          (filteredStudents.filter(s => s.qrGenerated).length / Math.max(1, filteredStudents.length)) * 100
                        )}%`
                      }}
                    ></div>
                  </div>
                  <p className="text-[11px] text-[#6b6358] text-right font-medium">
                    {filteredStudents.filter(s => s.qrGenerated).length} / {filteredStudents.length} Credenciales listas
                  </p>
                </div>

                <div className="pt-2 flex flex-col gap-2">
                  <button
                    onClick={() => generateAllCredentials(selectedGroupCode)}
                    className="w-full bg-[#4a7c59] hover:bg-[#3d664a] text-white py-3 rounded-xl font-bold text-xs shadow-sm flex items-center justify-center gap-2 active:scale-95 transition-all"
                  >
                    <span className="material-symbols-outlined text-[18px]">bolt</span>
                    <span>Generar Todas las Credenciales</span>
                  </button>
                  <button
                    onClick={() => window.print()}
                    className="w-full bg-[#faf6f0] hover:bg-[#f0ece4] text-[#4a7c59] border border-[#4a7c59]/40 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all"
                  >
                    <span className="material-symbols-outlined text-[18px]">picture_as_pdf</span>
                    <span>Exportar Lote a PDF</span>
                  </button>
                </div>
              </div>

              {/* Informational Card */}
              <div className="bg-[#f0ece4] rounded-2xl p-5 border border-[#c4c8bc]/30 space-y-2">
                <h4 className="font-headline font-bold text-sm text-[#2e3230] flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#705c30]">info</span>
                  Sobre los Códigos QR Seguros
                </h4>
                <p className="text-xs text-[#6b6358] leading-relaxed">
                  Los códigos QR generados son únicos e irrepetibles para cada ciclo escolar. Permiten el registro rápido de asistencia al escanearlos en la entrada del aula o portón.
                </p>
              </div>
            </div>

            {/* Right Column: Students Table (8 cols) */}
            <div className="lg:col-span-8 bg-[#ffffff] rounded-2xl border border-[#c4c8bc]/30 shadow-sm overflow-hidden flex flex-col h-[580px]">
              <div className="p-4 border-b border-[#e4e0d8] flex flex-wrap justify-between items-center gap-3 bg-[#faf6f0]/60">
                <div className="relative flex-1 min-w-[200px]">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#74796e] text-sm">search</span>
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Buscar alumno por nombre o matrícula..."
                    className="w-full bg-white border border-[#c4c8bc]/50 rounded-full py-1.5 pl-9 pr-4 text-xs text-[#2e3230] focus:ring-2 focus:ring-[#4a7c59]"
                  />
                </div>

                <div className="flex items-center gap-2 text-xs font-bold">
                  <span className="text-[#6b6358]">Filtro:</span>
                  <select
                    value={filterCredentialStatus}
                    onChange={(e) => setFilterCredentialStatus(e.target.value as any)}
                    className="bg-transparent border-none text-xs font-bold text-[#4a7c59] cursor-pointer focus:ring-0"
                  >
                    <option value="all">Todos</option>
                    <option value="pending">Pendientes</option>
                    <option value="generated">Generadas</option>
                  </select>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto divide-y divide-[#f0ece4]">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="text-[11px] font-bold text-[#6b6358] uppercase tracking-wider bg-[#faf6f0] border-b border-[#e4e0d8]">
                      <th className="px-4 py-3">Alumno</th>
                      <th className="px-4 py-3">Matrícula</th>
                      <th className="px-4 py-3 text-center">Estado</th>
                      <th className="px-4 py-3 text-right">Acción</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f0ece4] text-xs">
                    {filteredStudents.map((stu) => (
                      <tr key={stu.id} className="hover:bg-[#faf6f0] transition-colors">
                        <td className="px-4 py-3 flex items-center gap-3">
                          <img src={stu.avatar} alt={stu.name} className="w-8 h-8 rounded-full object-cover" />
                          <span className="font-bold text-[#2e3230]">{stu.name}</span>
                        </td>
                        <td className="px-4 py-3 font-mono text-[#6b6358]">{stu.studentId}</td>
                        <td className="px-4 py-3 text-center">
                          {stu.qrRevoked ? (
                            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#ffdad8] text-[#93000a]">
                              Revocado
                            </span>
                          ) : stu.qrGenerated ? (
                            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#c8e8d0] text-[#002110]">
                              Generada
                            </span>
                          ) : (
                            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#f8e0a8] text-[#554020]">
                              Pendiente
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            onClick={() => {
                              if (!stu.qrGenerated) {
                                generateCredentialForStudent(stu.id);
                              }
                              setSelectedStudentForDossier(stu);
                            }}
                            className="bg-[#faf6f0] hover:bg-[#4a7c59] hover:text-white text-[#4a7c59] border border-[#4a7c59]/30 px-3 py-1 rounded-lg text-xs font-bold transition-all"
                          >
                            {stu.qrGenerated ? 'Ver QR' : 'Generar'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: OFFLINE SYNC VIEW */}
      {activeTab === 'offline' && (
        <div className="max-w-2xl mx-auto bg-[#ffffff] rounded-2xl p-6 border border-[#c4c8bc]/30 shadow-md space-y-6">
          <div className="flex items-center gap-3 border-b border-[#e4e0d8] pb-4">
            <div className="w-12 h-12 rounded-xl bg-[#f0e8db] text-[#705c30] flex items-center justify-center">
              <span className="material-symbols-outlined text-2xl">cloud_sync</span>
            </div>
            <div>
              <h3 className="font-headline font-bold text-xl text-[#2e3230]">Sincronización Offline</h3>
              <p className="text-xs text-[#6b6358]">Garantiza el pase de lista sin interrupciones incluso sin internet.</p>
            </div>
          </div>

          <div className="bg-[#f0ece4] p-5 rounded-2xl space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm font-bold text-[#2e3230]">Registros Locales Pendientes:</span>
              <span className="font-headline font-bold text-2xl text-[#b83230]">{pendingSyncCount}</span>
            </div>
            <p className="text-xs text-[#6b6358]">
              Los registros de asistencia se encriptan y almacenan en la memoria segura de tu navegador / dispositivo hasta conectarse a la red.
            </p>
          </div>

          <button
            onClick={syncOfflineData}
            disabled={pendingSyncCount === 0}
            className={`w-full py-3.5 rounded-xl font-bold text-xs shadow-sm flex items-center justify-center gap-2 transition-all ${
              pendingSyncCount > 0
                ? 'bg-[#4a7c59] hover:bg-[#3d664a] text-white'
                : 'bg-[#e4e0d8] text-[#74796e] cursor-default'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">sync</span>
            <span>{pendingSyncCount > 0 ? 'Sincronizar Todo con la Nube Ahora' : 'Todo al Día'}</span>
          </button>
        </div>
      )}
    </div>
  );
};
