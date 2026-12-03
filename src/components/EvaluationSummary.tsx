import React from 'react';
import { Award, CheckCircle2, XCircle, MinusCircle } from 'lucide-react';
import { EvaluationResult, StudentProfile } from '../types/quiz';

interface EvaluationSummaryProps {
  student: StudentProfile;
  evaluation: EvaluationResult;
}

export const EvaluationSummary: React.FC<EvaluationSummaryProps> = ({
  student,
  evaluation,
}) => {
  const formattedScore = evaluation.finalScore.toLocaleString('id-ID', {
    minimumFractionDigits: evaluation.finalScore % 1 === 0 ? 0 : 1,
    maximumFractionDigits: 2,
  });

  return (
    <section
      aria-label="Hasil Evaluasi Sumatif Akhir Semester"
      className="rounded-2xl bg-white border border-slate-200 shadow-sm p-5 sm:p-6 space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-200">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-teal-700 font-bold text-xs tracking-wider uppercase">
            <Award className="w-4 h-4" aria-hidden="true" />
            <span>Hasil Evaluasi Resmi</span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900">
            {student.fullName} · Kelas {student.className}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Penilaian otomatis berdasarkan 40 soal (bobot 2,5 poin per soal). Gunakan nomor soal di atas untuk meninjau pembahasan tiap nomor.
          </p>
        </div>

        <div className="rounded-xl bg-teal-50 border border-teal-200 px-5 py-3.5 text-left sm:text-right shrink-0">
          <p className="text-xs font-semibold text-teal-800">
            Nilai Akhir (Skala 0–100)
          </p>
          <p className="text-3xl font-bold text-teal-700 tabular-nums mt-0.5">
            {formattedScore}
          </p>
          <p className="text-xs text-teal-800 tabular-nums">
            Keberhasilan: {formattedScore}%
          </p>
        </div>
      </div>

      {/* Answer breakdown stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 sm:p-4">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Benar</span>
          </div>
          <p className="mt-1 text-xl sm:text-2xl font-bold text-emerald-900 tabular-nums">
            {evaluation.correctCount}
          </p>
        </div>

        <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-3 sm:p-4">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-800">
            <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Salah</span>
          </div>
          <p className="mt-1 text-xl sm:text-2xl font-bold text-rose-900 tabular-nums">
            {evaluation.wrongCount}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 sm:p-4">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
            <MinusCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Kosong</span>
          </div>
          <p className="mt-1 text-xl sm:text-2xl font-bold text-slate-800 tabular-nums">
            {evaluation.blankCount}
          </p>
        </div>
      </div>

      {/* Category summary */}
      <div className="space-y-3 pt-1">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
          Ringkasan Capaian Per Kelompok Materi
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {evaluation.categorySummaries.map((cat) => (
            <div
              key={cat.group}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-xs sm:text-sm font-bold text-slate-900">
                  {cat.group}
                </p>
                <span className="text-xs sm:text-sm font-bold text-teal-700 tabular-nums whitespace-nowrap shrink-0">
                  {cat.correct}/{cat.total} ({cat.percentage}%)
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                <div
                  className="h-full bg-teal-600 rounded-full transition-all"
                  style={{ width: `${cat.percentage}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-600 tabular-nums">
                Benar: {cat.correct} · Salah: {cat.wrong} · Kosong: {cat.blank}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
