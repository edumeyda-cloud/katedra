import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { RiskLevel, Student } from '../../types';

export const CounselorDashboardView: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    students,
    incidents,
    facultyChats,
    sendChatMessage,
    setSelectedStudentForDossier,
    setIsNewIncidentModalOpen
  } = useApp();

  const [riskFilter, setRiskFilter] = useState<'all' | RiskLevel>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedChatId, setSelectedChatId] = useState(facultyChats[0]?.id || 'chat-1');
  const [newChatMessage, setNewChatMessage] = useState('');

  const highRiskStudents = students.filter(s => s.riskLevel === 'high');
  const mediumRiskStudents = students.filter(s => s.riskLevel === 'medium');
  const stableStudents = students.filter(s => s.riskLevel === 'none');

  const filteredStudents = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.studentId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRisk = riskFilter === 'all' ? true : s.riskLevel === riskFilter;
    return matchesSearch && matchesRisk;
  });

  const activeChat = facultyChats.find(c => c.id === selectedChatId) || facultyChats[0];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChatMessage.trim()) return;
    sendChatMessage(selectedChatId, newChatMessage);
    setNewChatMessage('');
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Top Title & Sub-tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e4e0d8] pb-4">
        <div>
          <h2 className="font-headline font-bold text-2xl sm:text-3xl text-[#2e3230]">
            {activeTab === 'semaphore' && 'Semáforo de Riesgo y Alertas Tempranas'}
            {activeTab === 'students' && 'Expedientes de Alumnos'}
            {activeTab === 'records' && 'Bitácora Disciplinaria & Reportes'}
            {activeTab === 'chat' && 'Chat de Coordinación y Docentes'}
            {activeTab === 'insights' && 'Insights y Analíticas Académicas'}
          </h2>
          <p className="text-xs sm:text-sm text-[#6b6358] mt-0.5">
            Orientación vocacional, acompañamiento psicopedagógico y prevención de deserción escolar.
          </p>
        </div>

        <div className="flex items-center gap-1.5 bg-[#f0ece4] p-1 rounded-2xl overflow-x-auto no-scrollbar max-w-full">
          <button
            onClick={() => setActiveTab('semaphore')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'semaphore' ? 'bg-[#4a7c59] text-white shadow-sm' : 'text-[#4a4e4a] hover:bg-[#eae6de]'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">traffic</span>
            <span>Semáforo</span>
          </button>
          <button
            onClick={() => setActiveTab('students')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'students' ? 'bg-[#4a7c59] text-white shadow-sm' : 'text-[#4a4e4a] hover:bg-[#eae6de]'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">folder_shared</span>
            <span>Expedientes</span>
          </button>
          <button
            onClick={() => setActiveTab('records')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'records' ? 'bg-[#4a7c59] text-white shadow-sm' : 'text-[#4a4e4a] hover:bg-[#eae6de]'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">gavel</span>
            <span>Bitácora</span>
          </button>
          <button
            onClick={() => setActiveTab('chat')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'chat' ? 'bg-[#4a7c59] text-white shadow-sm' : 'text-[#4a4e4a] hover:bg-[#eae6de]'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">forum</span>
            <span>Chat Docente</span>
          </button>
        </div>
      </div>

      {/* TAB 1: SEMÁFORO DE RIESGO */}
      {activeTab === 'semaphore' && (
        <div className="space-y-6">
          {/* 3 Risk Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <button
              onClick={() => setRiskFilter('high')}
              className={`p-5 rounded-2xl border text-left transition-all relative overflow-hidden ${
                riskFilter === 'high'
                  ? 'bg-[#ffdad8] border-[#b83230] shadow-md ring-2 ring-[#b83230]'
                  : 'bg-[#faf6f0] border-[#b83230]/30 hover:bg-[#ffdad8]/40'
              }`}
            >
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold uppercase tracking-wider text-[#b83230]">Alto Riesgo</span>
                <span className="material-symbols-outlined text-[#b83230] text-2xl icon-fill">warning</span>
              </div>
              <p className="font-headline font-bold text-4xl text-[#b83230] mt-2">{highRiskStudents.length}</p>
              <p className="text-xs text-[#6b6358] mt-1">4+ inasistencias o reporte de deserción</p>
            </button>

            <button
              onClick={() => setRiskFilter('medium')}
              className={`p-5 rounded-2xl border text-left transition-all relative overflow-hidden ${
                riskFilter === 'medium'
                  ? 'bg-[#f8e0a8] border-[#c4a66a] shadow-md ring-2 ring-[#c4a66a]'
                  : 'bg-[#faf6f0] border-[#c4a66a]/40 hover:bg-[#f8e0a8]/40'
              }`}
            >
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold uppercase tracking-wider text-[#705c30]">Precaución</span>
                <span className="material-symbols-outlined text-[#705c30] text-2xl icon-fill">pending</span>
              </div>
              <p className="font-headline font-bold text-4xl text-[#705c30] mt-2">{mediumRiskStudents.length}</p>
              <p className="text-xs text-[#6b6358] mt-1">2-3 inasistencias o bajas calificaciones</p>
            </button>

            <button
              onClick={() => setRiskFilter('none')}
              className={`p-5 rounded-2xl border text-left transition-all relative overflow-hidden ${
                riskFilter === 'none'
                  ? 'bg-[#c8e8d0] border-[#4a7c59] shadow-md ring-2 ring-[#4a7c59]'
                  : 'bg-[#faf6f0] border-[#78a886]/40 hover:bg-[#c8e8d0]/40'
              }`}
            >
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold uppercase tracking-wider text-[#4a7c59]">Estables</span>
                <span className="material-symbols-outlined text-[#4a7c59] text-2xl icon-fill">verified</span>
              </div>
              <p className="font-headline font-bold text-4xl text-[#4a7c59] mt-2">{stableStudents.length}</p>
              <p className="text-xs text-[#6b6358] mt-1">Asistencia &gt;90% y promedio &gt;8.0</p>
            </button>
          </div>

          {/* Quick Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#ffffff] p-4 rounded-2xl border border-[#c4c8bc]/30 shadow-sm">
            <div className="flex gap-2">
              <button
                onClick={() => setRiskFilter('all')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  riskFilter === 'all' ? 'bg-[#4a7c59] text-white' : 'bg-[#f0ece4] text-[#4a4e4a]'
                }`}
              >
                Todos ({students.length})
              </button>
              <button
                onClick={() => setRiskFilter('high')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  riskFilter === 'high' ? 'bg-[#b83230] text-white' : 'bg-[#f0ece4] text-[#b83230]'
                }`}
              >
                Solo Alto Riesgo ({highRiskStudents.length})
              </button>
            </div>

            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#74796e] text-sm">search</span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar por nombre o matrícula..."
                className="bg-[#faf6f0] border border-[#c4c8bc]/50 rounded-full py-1.5 pl-9 pr-4 text-xs text-[#2e3230] focus:ring-2 focus:ring-[#4a7c59]"
              />
            </div>
          </div>

          {/* Students List in Semaphore */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredStudents.map((stu) => (
              <div
                key={stu.id}
                className={`bg-[#ffffff] rounded-2xl p-5 border shadow-sm flex flex-col justify-between gap-4 transition-all hover:shadow-md ${
                  stu.riskLevel === 'high'
                    ? 'border-l-4 border-l-[#b83230] border-[#b83230]/30'
                    : stu.riskLevel === 'medium'
                    ? 'border-l-4 border-l-[#c4a66a] border-[#c4a66a]/40'
                    : 'border-l-4 border-l-[#4a7c59] border-[#c4c8bc]/30'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <img
                    src={stu.avatar}
                    alt={stu.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm flex-shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-headline font-bold text-base text-[#2e3230] truncate">{stu.name}</h3>
                      <span className="text-xs font-mono font-bold text-[#6b6358]">{stu.studentId}</span>
                    </div>
                    <p className="text-xs text-[#6b6358]">{stu.grade} - {stu.group} • Tutor: {stu.tutorName}</p>

                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
                          stu.riskLevel === 'high'
                            ? 'bg-[#ffdad8] text-[#b83230]'
                            : stu.riskLevel === 'medium'
                            ? 'bg-[#f8e0a8] text-[#705c30]'
                            : 'bg-[#c8e8d0] text-[#4a7c59]'
                        }`}
                      >
                        {stu.riskReason || `${stu.consecutiveAbsences} inasistencias`}
                      </span>
                      <span className="text-[11px] font-semibold bg-[#f0ece4] text-[#4a4e4a] px-2 py-0.5 rounded-md">
                        Asistencia: {stu.monthlyAttendance}%
                      </span>
                      <span className="text-[11px] font-semibold bg-[#f0ece4] text-[#4a4e4a] px-2 py-0.5 rounded-md">
                        Promedio: {stu.gpa.toFixed(1)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#f0ece4]">
                  <a
                    href={`tel:${stu.tutorPhone}`}
                    className="p-2 rounded-xl border border-[#c4c8bc] text-[#4a4e4a] hover:bg-[#f0ece4] transition-colors"
                    title="Llamar al tutor"
                  >
                    <span className="material-symbols-outlined text-[18px]">call</span>
                  </a>
                  <button
                    onClick={() => setSelectedStudentForDossier(stu)}
                    className="bg-[#4a7c59] hover:bg-[#3d664a] text-white px-4 py-2 rounded-xl text-xs font-bold shadow-sm transition-all flex items-center gap-1.5"
                  >
                    <span className="material-symbols-outlined text-[16px]">visibility</span>
                    <span>Ver Expediente Completo</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: STUDENTS DIRECTORY */}
      {activeTab === 'students' && (
        <div className="space-y-6">
          <div className="bg-[#ffffff] rounded-2xl p-4 border border-[#c4c8bc]/30 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[240px]">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#74796e] text-sm">search</span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar alumno por nombre, matrícula o grupo..."
                className="w-full bg-[#faf6f0] border border-[#c4c8bc]/50 rounded-full py-2 pl-9 pr-4 text-xs text-[#2e3230] focus:ring-2 focus:ring-[#4a7c59]"
              />
            </div>
            <span className="text-xs text-[#6b6358] font-bold">
              Mostrando {filteredStudents.length} estudiantes matriculados
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredStudents.map((stu) => (
              <div
                key={stu.id}
                onClick={() => setSelectedStudentForDossier(stu)}
                className="bg-[#ffffff] rounded-2xl p-5 border border-[#c4c8bc]/30 shadow-sm hover:shadow-md transition-all cursor-pointer space-y-3 group"
              >
                <div className="flex items-center gap-3">
                  <img src={stu.avatar} alt={stu.name} className="w-12 h-12 rounded-full object-cover" />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-headline font-bold text-base text-[#2e3230] group-hover:text-[#4a7c59] transition-colors truncate">
                      {stu.name}
                    </h3>
                    <p className="text-xs text-[#6b6358]">{stu.grade} - {stu.group} • {stu.studentId}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-center text-xs">
                  <div className="bg-[#faf6f0] p-2 rounded-xl">
                    <span className="text-[#6b6358] block text-[10px] uppercase font-bold">Asistencia</span>
                    <span className="font-bold text-[#2e3230]">{stu.monthlyAttendance}%</span>
                  </div>
                  <div className="bg-[#faf6f0] p-2 rounded-xl">
                    <span className="text-[#6b6358] block text-[10px] uppercase font-bold">Promedio</span>
                    <span className="font-bold text-[#2e3230]">{stu.gpa.toFixed(1)}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center text-xs pt-1">
                  <span
                    className={`font-bold px-2 py-0.5 rounded ${
                      stu.riskLevel === 'high' ? 'bg-[#ffdad8] text-[#b83230]' : 'bg-[#c8e8d0] text-[#4a7c59]'
                    }`}
                  >
                    {stu.riskLevel === 'high' ? 'En Riesgo' : 'Estable'}
                  </span>
                  <span className="text-[#4a7c59] font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Expediente <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: BITÁCORA DISCIPLINARIA */}
      {activeTab === 'records' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#ffffff] p-5 rounded-2xl border border-[#c4c8bc]/30 shadow-sm">
            <div>
              <h3 className="font-headline font-bold text-xl text-[#2e3230]">Registro de Incidencias & Minutas</h3>
              <p className="text-xs text-[#6b6358]">Seguimiento formal de casos conductuales y citas con tutores.</p>
            </div>
            <button
              onClick={() => setIsNewIncidentModalOpen(true)}
              className="bg-[#b83230] hover:bg-[#8f201e] text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-sm flex items-center gap-2 transition-all active:scale-95"
            >
              <span className="material-symbols-outlined text-[18px]">add</span>
              <span>Registrar Nuevo Incidente</span>
            </button>
          </div>

          <div className="space-y-4">
            {incidents.map((inc) => (
              <div
                key={inc.id}
                className="bg-[#ffffff] rounded-2xl p-5 border border-[#c4c8bc]/30 shadow-sm space-y-3 relative overflow-hidden"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#f0ece4] pb-3">
                  <div className="flex items-center gap-3">
                    <img src={inc.studentAvatar} alt={inc.studentName} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <h4 className="font-headline font-bold text-base text-[#2e3230]">{inc.title}</h4>
                      <p className="text-xs text-[#6b6358]">Alumno: <strong>{inc.studentName}</strong> • {inc.date}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-full ${
                        inc.riskLevel === 'high'
                          ? 'bg-[#ffdad8] text-[#b83230]'
                          : inc.riskLevel === 'medium'
                          ? 'bg-[#f8e0a8] text-[#705c30]'
                          : 'bg-[#c8e8d0] text-[#4a7c59]'
                      }`}
                    >
                      {inc.riskLevel === 'high' ? 'Alto Riesgo' : 'Precaución'}
                    </span>
                    <span className="bg-[#f0ece4] text-[#4a4e4a] text-xs font-bold px-3 py-1 rounded-full">
                      {inc.status}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-[#4a4e4a] leading-relaxed">{inc.description}</p>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs text-[#6b6358]">
                  <span>Registrado por: <strong>{inc.reportedBy}</strong></span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        const target = students.find(s => s.id === inc.studentId || s.name === inc.studentName);
                        if (target) setSelectedStudentForDossier(target);
                      }}
                      className="text-[#4a7c59] hover:underline font-bold"
                    >
                      Ver Historial del Alumno →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: FACULTY CHAT */}
      {activeTab === 'chat' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-[#ffffff] rounded-2xl border border-[#c4c8bc]/30 shadow-sm overflow-hidden h-[600px]">
          {/* Chat List Left (4 cols) */}
          <div className="md:col-span-4 border-r border-[#e4e0d8] flex flex-col h-full bg-[#faf6f0]">
            <div className="p-4 border-b border-[#e4e0d8]">
              <h3 className="font-headline font-bold text-base text-[#2e3230]">Canales de Coordinación</h3>
              <p className="text-[11px] text-[#6b6358]">Comunícate directamente con la planta docente.</p>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-[#f0ece4]">
              {facultyChats.map((chat) => (
                <button
                  key={chat.id}
                  onClick={() => setSelectedChatId(chat.id)}
                  className={`w-full p-3.5 flex items-start gap-3 text-left transition-colors ${
                    selectedChatId === chat.id ? 'bg-[#ffffff] border-l-4 border-l-[#4a7c59]' : 'hover:bg-[#f0ece4]'
                  }`}
                >
                  <img src={chat.avatar} alt={chat.name} className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between items-center">
                      <h4 className="font-bold text-xs text-[#2e3230] truncate">{chat.name}</h4>
                      <span className="text-[10px] text-[#74796e]">{chat.timestamp}</span>
                    </div>
                    <p className="text-xs text-[#6b6358] truncate mt-0.5">{chat.preview}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Active Conversation Right (8 cols) */}
          <div className="md:col-span-8 flex flex-col h-full">
            {/* Header */}
            <div className="p-4 border-b border-[#e4e0d8] flex items-center justify-between bg-[#faf6f0]/50">
              <div className="flex items-center gap-3">
                <img src={activeChat.avatar} alt={activeChat.name} className="w-9 h-9 rounded-full object-cover" />
                <div>
                  <h4 className="font-headline font-bold text-sm text-[#2e3230]">{activeChat.name}</h4>
                  <p className="text-[11px] text-[#4a7c59] font-semibold">{activeChat.role}</p>
                </div>
              </div>
            </div>

            {/* Messages Thread */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#faf6f0]/20">
              {activeChat.conversation.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col max-w-[80%] ${msg.isMe ? 'ml-auto items-end' : 'mr-auto items-start'}`}
                >
                  <span className="text-[10px] text-[#74796e] mb-1 font-semibold">{msg.sender} • {msg.time}</span>
                  <div
                    className={`p-3 rounded-2xl text-xs leading-relaxed ${
                      msg.isMe
                        ? 'bg-[#4a7c59] text-white rounded-br-none shadow-sm'
                        : 'bg-[#f0ece4] text-[#2e3230] rounded-bl-none border border-[#c4c8bc]/30'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input Form */}
            <form onSubmit={handleSendMessage} className="p-3 border-t border-[#e4e0d8] bg-[#faf6f0] flex gap-2">
              <input
                type="text"
                value={newChatMessage}
                onChange={(e) => setNewChatMessage(e.target.value)}
                placeholder="Escribe un mensaje para coordinación..."
                className="flex-1 bg-white border border-[#c4c8bc] rounded-xl px-4 py-2 text-xs text-[#2e3230] focus:ring-2 focus:ring-[#4a7c59] focus:outline-none"
              />
              <button
                type="submit"
                className="bg-[#4a7c59] hover:bg-[#3d664a] text-white px-4 py-2 rounded-xl text-xs font-bold shadow-sm transition-all flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[16px]">send</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
