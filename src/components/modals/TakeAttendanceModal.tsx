import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AttendanceStatus } from '../../types';

export const TakeAttendanceModal: React.FC = () => {
  const {
    isTakingAttendanceForGroup,
    setIsTakingAttendanceForGroup,
    students,
    saveGroupAttendance
  } = useApp();

  if (!isTakingAttendanceForGroup) return null;

  const group = isTakingAttendanceForGroup;
  // Get students matching this group or default to 5ºB students
  const groupStudents = students.filter(s => s.group.includes(group.code) || group.code === '5ºB');

  const [attendanceMap, setAttendanceMap] = useState<Record<string, AttendanceStatus>>(() => {
    const initial: Record<string, AttendanceStatus> = {};
    groupStudents.forEach(s => {
      initial[s.id] = s.riskLevel === 'high' && s.consecutiveAbsences > 3 ? 'absent' : 'present';
    });
    return initial;
  });

  const handleStatusChange = (studentId: string, status: AttendanceStatus) => {
    setAttendanceMap(prev => ({ ...prev, [studentId]: status }));
  };

  const handleMarkAll = (status: AttendanceStatus) => {
    const updated: Record<string, AttendanceStatus> = {};
    groupStudents.forEach(s => {
      updated[s.id] = status;
    });
    setAttendanceMap(updated);
  };

  const presentCount = Object.values(attendanceMap).filter(s => s === 'present').length;
  const absentCount = Object.values(attendanceMap).filter(s => s === 'absent').length;
  const lateCount = Object.values(attendanceMap).filter(s => s === 'late').length;
  const justifiedCount = Object.values(attendanceMap).filter(s => s === 'justified').length;

  const handleSave = () => {
    saveGroupAttendance(group.id, attendanceMap);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-[#faf6f0] w-full max-w-2xl mx-auto rounded-3xl shadow-2xl overflow-hidden border border-[#c4c8bc]/30 my-8 flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="bg-[#faf6f0] px-6 py-4 border-b border-[#e4e0d8] flex items-center justify-between z-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-[#78a886]/20 text-[#4a7c59] font-bold text-xs px-2.5 py-0.5 rounded-md">
                {group.code}
              </span>
              <h3 className="font-headline font-bold text-xl text-[#2e3230]">
                Pase de Lista: {group.name}
              </h3>
            </div>
            <p className="text-xs text-[#6b6358] mt-0.5">
              Horario: {group.schedule} • Aula: {group.room}
            </p>
          </div>

          <button
            onClick={() => setIsTakingAttendanceForGroup(null)}
            className="p-1.5 rounded-full hover:bg-[#f0ece4] text-[#74796e]"
          >
            <span className="material-symbols-outlined text-[22px]">close</span>
          </button>
        </div>

        {/* Live Metrics Bar & Quick Filters */}
        <div className="bg-[#f0ece4] px-6 py-3 border-b border-[#e4e0d8] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3 font-semibold">
            <span className="flex items-center gap-1 text-[#4a7c59]">
              <span className="w-2 h-2 rounded-full bg-[#4a7c59]"></span>
              Presentes: <strong>{presentCount}</strong>
            </span>
            <span className="flex items-center gap-1 text-[#b83230]">
              <span className="w-2 h-2 rounded-full bg-[#b83230]"></span>
              Ausentes: <strong>{absentCount}</strong>
            </span>
            <span className="flex items-center gap-1 text-[#705c30]">
              <span className="w-2 h-2 rounded-full bg-[#c4a66a]"></span>
              Retardos: <strong>{lateCount}</strong>
            </span>
            <span className="flex items-center gap-1 text-[#5e5548]">
              <span className="w-2 h-2 rounded-full bg-[#8ecf9e]"></span>
              Justificados: <strong>{justifiedCount}</strong>
            </span>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => handleMarkAll('present')}
              className="bg-[#faf6f0] hover:bg-[#ffffff] text-[#4a7c59] border border-[#78a886]/40 px-2.5 py-1 rounded-lg font-bold text-[11px] transition-all"
            >
              Todos Presentes
            </button>
            <button
              onClick={() => handleMarkAll('absent')}
              className="bg-[#faf6f0] hover:bg-[#ffffff] text-[#b83230] border border-[#b83230]/30 px-2.5 py-1 rounded-lg font-bold text-[11px] transition-all"
            >
              Limpiar
            </button>
          </div>
        </div>

        {/* Student Roster List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-2.5">
          {groupStudents.map((student) => {
            const currentStatus = attendanceMap[student.id] || 'present';
            return (
              <div
                key={student.id}
                className="bg-[#ffffff] rounded-2xl p-3.5 border border-[#c4c8bc]/30 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-[#78a886]/60 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={student.avatar}
                    alt={student.name}
                    className="w-10 h-10 rounded-full object-cover border border-[#c4c8bc]/40"
                  />
                  <div>
                    <h4 className="font-headline font-bold text-sm text-[#2e3230]">{student.name}</h4>
                    <p className="text-xs text-[#6b6358]">{student.studentId}</p>
                  </div>
                </div>

                {/* 4-State Toggle Switcher */}
                <div className="grid grid-cols-4 gap-1.5 bg-[#f0ece4] p-1 rounded-xl">
                  <button
                    onClick={() => handleStatusChange(student.id, 'present')}
                    className={`py-1.5 px-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1 ${
                      currentStatus === 'present'
                        ? 'bg-[#4a7c59] text-white shadow-sm'
                        : 'text-[#4a4e4a] hover:bg-[#eae6de]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[14px]">check</span>
                    <span>Presente</span>
                  </button>
                  <button
                    onClick={() => handleStatusChange(student.id, 'absent')}
                    className={`py-1.5 px-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1 ${
                      currentStatus === 'absent'
                        ? 'bg-[#b83230] text-white shadow-sm'
                        : 'text-[#4a4e4a] hover:bg-[#eae6de]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[14px]">close</span>
                    <span>Falta</span>
                  </button>
                  <button
                    onClick={() => handleStatusChange(student.id, 'late')}
                    className={`py-1.5 px-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1 ${
                      currentStatus === 'late'
                        ? 'bg-[#c4a66a] text-[#221a05] shadow-sm'
                        : 'text-[#4a4e4a] hover:bg-[#eae6de]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[14px]">schedule</span>
                    <span>Retardo</span>
                  </button>
                  <button
                    onClick={() => handleStatusChange(student.id, 'justified')}
                    className={`py-1.5 px-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1 ${
                      currentStatus === 'justified'
                        ? 'bg-[#705c30] text-white shadow-sm'
                        : 'text-[#4a4e4a] hover:bg-[#eae6de]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[14px]">info</span>
                    <span>Justif.</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal Footer */}
        <div className="bg-[#faf6f0] px-6 py-4 border-t border-[#e4e0d8] flex justify-end gap-3 z-10">
          <button
            onClick={() => setIsTakingAttendanceForGroup(null)}
            className="px-4 py-2.5 rounded-xl border border-[#c4c8bc] text-[#4a4e4a] text-xs font-bold hover:bg-[#f0ece4] transition-all"
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            className="bg-[#4a7c59] hover:bg-[#3d664a] text-white px-6 py-2.5 rounded-xl text-xs font-bold shadow-sm transition-all flex items-center gap-1.5 active:scale-95"
          >
            <span className="material-symbols-outlined text-[18px]">save</span>
            <span>Guardar Pase de Lista ({presentCount}/{groupStudents.length})</span>
          </button>
        </div>
      </div>
    </div>
  );
};
