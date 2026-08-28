import React from 'react';
import { useApp } from '../../context/AppContext';

export const PdfExportModal: React.FC = () => {
  const { selectedStudentForPdf, setSelectedStudentForPdf, institution } = useApp();

  if (!selectedStudentForPdf) return null;

  const student = selectedStudentForPdf;

  const handlePrintOrDownload = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      {/* Top Floating Action Bar */}
      <div className="fixed top-3 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 bg-[#ffffff] px-4 py-2 rounded-2xl shadow-xl border border-[#c4c8bc]/40">
        <button
          onClick={() => setSelectedStudentForPdf(null)}
          className="flex items-center gap-1.5 text-xs font-bold text-[#6b6358] hover:text-[#2e3230] p-1.5 rounded-lg hover:bg-[#f0ece4] transition-colors"
        >
          <span className="material-symbols-outlined text-[18px]">close</span>
          <span>Cerrar Vista Previa</span>
        </button>
        <div className="h-4 w-px bg-[#c4c8bc]/40"></div>
        <button
          onClick={handlePrintOrDownload}
          className="bg-[#4a7c59] hover:bg-[#3d664a] text-white text-xs font-bold px-4 py-2 rounded-xl shadow-sm flex items-center gap-1.5 active:scale-95 transition-all"
        >
          <span className="material-symbols-outlined text-[18px]">download</span>
          <span>Descargar / Imprimir PDF</span>
        </button>
      </div>

      {/* A4 Paper Canvas */}
      <div className="bg-[#ffffff] text-[#121c2a] w-full max-w-xl mx-auto rounded-xl shadow-2xl p-6 sm:p-8 mt-16 mb-8 border border-[#c3c5d7] select-text">
        {/* Document Header */}
        <header className="flex items-center justify-between border-b border-[#c3c5d7] pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#e6eeff] flex items-center justify-center text-[#003fb1] font-headline font-bold text-xl border border-[#c3c5d7]">
              <span className="material-symbols-outlined text-2xl icon-fill">school</span>
            </div>
            <div>
              <h1 className="font-headline font-bold text-xl text-[#121c2a] leading-tight">
                {institution.name}
              </h1>
              <p className="text-xs text-[#434654] font-medium">
                Expediente Oficial de Desempeño Estudiantil • CCT: {institution.cct}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#434654]">
              Fecha: 24 Octubre 2023
            </p>
            <span className="inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold bg-[#e6eeff] text-[#003fb1]">
              Ciclo 2023-2024
            </span>
          </div>
        </header>

        {/* Student Metadata Card */}
        <section className="mb-6">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#003fb1] mb-2">
            Información del Alumno
          </h2>
          <div className="grid grid-cols-3 gap-3 bg-[#eff3ff] p-4 rounded-xl border border-[#c3c5d7]/60">
            <div>
              <p className="text-xs text-[#434654]">Nombre Completo</p>
              <p className="font-headline font-bold text-base text-[#121c2a] mt-0.5">{student.name}</p>
            </div>
            <div>
              <p className="text-xs text-[#434654]">Matrícula / ID</p>
              <p className="font-mono font-bold text-sm text-[#003fb1] mt-0.5">{student.studentId}</p>
            </div>
            <div>
              <p className="text-xs text-[#434654]">Grado y Grupo</p>
              <p className="font-bold text-sm text-[#121c2a] mt-0.5">{student.grade} - {student.group}</p>
            </div>
          </div>
        </section>

        {/* Academic Performance Table */}
        <section className="mb-6">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#003fb1] mb-2">
            Rendimiento Académico & Calificaciones
          </h2>
          <table className="w-full mb-4 border-collapse text-left">
            <thead>
              <tr className="border-b border-[#c3c5d7] text-xs font-bold text-[#434654] uppercase tracking-wider">
                <th className="py-2.5">Materia / Asignatura</th>
                <th className="py-2.5">Docente</th>
                <th className="py-2.5 text-center">Asistencia</th>
                <th className="py-2.5 text-right">Calificación</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#dee9fd] text-sm">
              {student.subjectGrades.map((sub, idx) => (
                <tr key={idx} className="hover:bg-[#eff3ff]/50">
                  <td className="py-2.5 font-semibold text-[#121c2a]">{sub.subject}</td>
                  <td className="py-2.5 text-xs text-[#434654]">{sub.teacher}</td>
                  <td className="py-2.5 text-center font-mono text-xs">{sub.attendance}%</td>
                  <td className="py-2.5 text-right font-bold font-mono text-[#003fb1] text-base">{sub.grade.toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Attendance Gauge */}
          <div className="p-3.5 border border-[#c3c5d7] rounded-xl bg-[#faf6f0]/40">
            <div className="flex justify-between items-center mb-1 text-xs">
              <span className="text-[#434654] font-medium">Asistencia Mensual Global</span>
              <span className={`font-mono font-bold text-sm ${student.monthlyAttendance < 80 ? 'text-[#ba1a1a]' : 'text-[#4a7c59]'}`}>
                {student.monthlyAttendance}%
              </span>
            </div>
            <div className="w-full bg-[#dee9fd] rounded-full h-2 overflow-hidden">
              <div
                className={`h-2 rounded-full ${student.monthlyAttendance < 80 ? 'bg-[#ba1a1a]' : 'bg-[#4a7c59]'}`}
                style={{ width: `${student.monthlyAttendance}%` }}
              ></div>
            </div>
          </div>
        </section>

        {/* Disciplinary Record */}
        <section className="mb-8">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#003fb1] mb-2">
            Registro Disciplinario e Incidencias
          </h2>
          <div className="space-y-2">
            <div className="p-3 bg-[#f9f9ff] rounded-xl border border-[#c3c5d7] flex items-start gap-3">
              <span className="material-symbols-outlined text-[#737686] text-lg mt-0.5">gavel</span>
              <div>
                <p className="font-semibold text-sm text-[#121c2a]">
                  Reporte de Conducta e Inasistencias
                </p>
                <p className="text-xs text-[#434654] mt-0.5">
                  12 Octubre, 2023 • Registrado por Coordinación Académica
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer with Official Seal & Signature */}
        <footer className="pt-6 border-t border-[#c3c5d7] flex justify-between items-end">
          <div className="w-24 h-24 border-2 border-dashed border-[#737686] rounded-full flex flex-col items-center justify-center opacity-60 text-center p-1">
            <span className="text-[9px] font-bold uppercase tracking-wider text-[#737686] leading-tight">
              Sello Oficial<br />Katedra<br />Certificado
            </span>
          </div>
          <div className="w-1/2 text-right">
            <div className="border-b border-[#121c2a] mb-2 h-10 flex items-end justify-center">
              <span className="font-headline italic text-xs text-[#434654]">Elena Vance / Dirección</span>
            </div>
            <p className="font-bold text-xs text-[#121c2a]">Firma de Dirección Académica</p>
            <p className="text-[10px] text-[#434654]">{institution.name}</p>
          </div>
        </footer>
      </div>
    </div>
  );
};
