import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { RiskLevel } from '../../types';

export const NewIncidentModal: React.FC = () => {
  const {
    isNewIncidentModalOpen,
    setIsNewIncidentModalOpen,
    students,
    addDisciplinaryIncident
  } = useApp();

  const [studentId, setStudentId] = useState(students[0]?.id || '');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [riskLevel, setRiskLevel] = useState<RiskLevel>('high');
  const [reportedBy, setReportedBy] = useState('Elena Vance (Orientación)');
  const [status, setStatus] = useState<'Pending Parent Meeting' | 'Review Concluded' | 'Closed' | 'Under Review'>('Pending Parent Meeting');

  if (!isNewIncidentModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedStudent = students.find(s => s.id === studentId) || students[0];
    
    addDisciplinaryIncident({
      studentId: selectedStudent.id,
      studentName: selectedStudent.name,
      studentAvatar: selectedStudent.avatar,
      title,
      description,
      riskLevel,
      status,
      reportedBy,
      notes: 'Incidente registrado en la plataforma institucional Katedra.'
    });

    setIsNewIncidentModalOpen(false);
    setTitle('');
    setDescription('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-[#faf6f0] w-full max-w-lg mx-auto rounded-3xl shadow-2xl overflow-hidden border border-[#c4c8bc]/30 my-8">
        <div className="bg-[#faf6f0] px-6 py-4 border-b border-[#e4e0d8] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#b83230] text-2xl icon-fill">gavel</span>
            <h3 className="font-headline font-bold text-xl text-[#2e3230]">
              Nuevo Reporte Disciplinario
            </h3>
          </div>
          <button
            onClick={() => setIsNewIncidentModalOpen(false)}
            className="p-1.5 rounded-full hover:bg-[#f0ece4] text-[#74796e]"
          >
            <span className="material-symbols-outlined text-[22px]">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Student selection */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#6b6358] mb-1.5">
              Alumno Involucrado
            </label>
            <select
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              className="w-full bg-[#ffffff] border border-[#c4c8bc] rounded-xl px-4 py-2.5 text-sm font-medium text-[#2e3230] focus:ring-2 focus:ring-[#4a7c59] focus:outline-none"
            >
              {students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.grade} - {s.group}) • {s.studentId}
                </option>
              ))}
            </select>
          </div>

          {/* Risk Level Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#6b6358] mb-1.5">
              Nivel de Riesgo (Semáforo)
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setRiskLevel('high')}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition-all ${
                  riskLevel === 'high'
                    ? 'bg-[#ffdad8] text-[#b83230] border-[#b83230] shadow-sm'
                    : 'bg-[#ffffff] text-[#6b6358] border-[#c4c8bc]/40 hover:bg-[#faf6f0]'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#b83230]"></span>
                <span>Alto Riesgo</span>
              </button>

              <button
                type="button"
                onClick={() => setRiskLevel('medium')}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition-all ${
                  riskLevel === 'medium'
                    ? 'bg-[#f8e0a8] text-[#705c30] border-[#c4a66a] shadow-sm'
                    : 'bg-[#ffffff] text-[#6b6358] border-[#c4c8bc]/40 hover:bg-[#faf6f0]'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#c4a66a]"></span>
                <span>Precaución</span>
              </button>

              <button
                type="button"
                onClick={() => setRiskLevel('low')}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition-all ${
                  riskLevel === 'low'
                    ? 'bg-[#c8e8d0] text-[#4a7c59] border-[#4a7c59] shadow-sm'
                    : 'bg-[#ffffff] text-[#6b6358] border-[#c4c8bc]/40 hover:bg-[#faf6f0]'
                }`}
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#4a7c59]"></span>
                <span>Bajo Riesgo</span>
              </button>
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#6b6358] mb-1.5">
              Título del Incidente / Motivo
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ej. Altercado en receso, Inasistencias consecutivas..."
              className="w-full bg-[#ffffff] border border-[#c4c8bc] rounded-xl px-4 py-2.5 text-sm text-[#2e3230] placeholder-[#74796e]/60 focus:ring-2 focus:ring-[#4a7c59] focus:outline-none"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#6b6358] mb-1.5">
              Descripción Detallada
            </label>
            <textarea
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describa el hecho ocurrido, lugares, personas involucradas y medidas inmediatas tomadas..."
              className="w-full bg-[#ffffff] border border-[#c4c8bc] rounded-xl px-4 py-2.5 text-sm text-[#2e3230] placeholder-[#74796e]/60 focus:ring-2 focus:ring-[#4a7c59] focus:outline-none resize-none"
            ></textarea>
          </div>

          {/* Status & Reported By */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#6b6358] mb-1.5">
                Estado del Reporte
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full bg-[#ffffff] border border-[#c4c8bc] rounded-xl px-3 py-2.5 text-xs font-medium text-[#2e3230] focus:ring-2 focus:ring-[#4a7c59]"
              >
                <option value="Pending Parent Meeting">Cita con Padres Pendiente</option>
                <option value="Under Review">En Revisión Departamental</option>
                <option value="Review Concluded">Revisión Concluida</option>
                <option value="Closed">Cerrado / Concluido</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#6b6358] mb-1.5">
                Reportado Por
              </label>
              <input
                type="text"
                value={reportedBy}
                onChange={(e) => setReportedBy(e.target.value)}
                className="w-full bg-[#ffffff] border border-[#c4c8bc] rounded-xl px-3 py-2.5 text-xs text-[#2e3230] focus:ring-2 focus:ring-[#4a7c59]"
              />
            </div>
          </div>

          {/* Submit Actions */}
          <div className="pt-4 flex justify-end gap-2 border-t border-[#e4e0d8]">
            <button
              type="button"
              onClick={() => setIsNewIncidentModalOpen(false)}
              className="px-4 py-2.5 rounded-xl border border-[#c4c8bc] text-[#4a4e4a] text-xs font-bold hover:bg-[#f0ece4]"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="bg-[#4a7c59] hover:bg-[#3d664a] text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-sm flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[16px]">save</span>
              <span>Guardar e Integrar a Expediente</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
