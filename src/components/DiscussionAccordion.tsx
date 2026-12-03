import React from 'react';
import { ChevronDown, ChevronUp, BookOpenCheck, CheckCircle2, AlertCircle } from 'lucide-react';
import { OptionKey, Question } from '../types/quiz';
import { MathText } from './MathText';

interface DiscussionAccordionProps {
  question: Question;
  studentAnswer?: OptionKey;
  isOpen: boolean;
  onToggle: () => void;
}

export const DiscussionAccordion: React.FC<DiscussionAccordionProps> = ({
  question,
  studentAnswer,
  isOpen,
  onToggle,
}) => {
  const d = question.discussion;
  const isCorrect = studentAnswer === question.correctAnswer;
  const optionKeys: OptionKey[] = ['A', 'B', 'C', 'D', 'E'];

  return (
    <div className="mt-5 border-t border-slate-200 pt-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm">
          {isCorrect ? (
            <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Jawaban Anda benar ({studentAnswer})</span>
            </span>
          ) : studentAnswer ? (
            <span className="inline-flex items-center gap-1.5 font-semibold text-rose-700">
              <AlertCircle className="w-4 h-4" aria-hidden="true" />
              <span>
                Jawaban Anda: {studentAnswer} · Kunci Jawaban: {question.correctAnswer}
              </span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-semibold text-slate-600">
              <AlertCircle className="w-4 h-4" aria-hidden="true" />
              <span>Tidak dijawab · Kunci Jawaban: {question.correctAnswer}</span>
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-teal-700 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-teal-600"
        >
          <BookOpenCheck className="w-4 h-4" aria-hidden="true" />
          <span>{isOpen ? 'TUTUP PEMBAHASAN' : 'LIHAT PEMBAHASAN'}</span>
          {isOpen ? (
            <ChevronUp className="w-4 h-4" aria-hidden="true" />
          ) : (
            <ChevronDown className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {isOpen && (
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/60 p-4 sm:p-6 space-y-5 text-sm sm:text-[15px] leading-relaxed text-slate-800">
          {/* A. Konsep Fisika */}
          <section>
            <h4 className="text-xs font-bold tracking-wider uppercase text-teal-800 mb-1.5">
              A. Konsep Fisika
            </h4>
            <p className="text-slate-700">
              <MathText text={d.konsepFisika} />
            </p>
          </section>

          {/* B. Landasan Teoretis */}
          <section className="border-t border-slate-200/80 pt-4">
            <h4 className="text-xs font-bold tracking-wider uppercase text-teal-800 mb-1.5">
              B. Landasan Teoretis
            </h4>
            <p className="text-slate-700">
              <MathText text={d.landasanTeoretis} />
            </p>
          </section>

          {/* C. Highlights Rumus */}
          <section className="border-t border-slate-200/80 pt-4">
            <h4 className="text-xs font-bold tracking-wider uppercase text-teal-800 mb-2">
              C. Highlights Rumus Utama
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {d.highlightsRumus.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-teal-200 bg-white px-3.5 py-2.5 overflow-x-auto"
                >
                  <p className="text-xs font-semibold text-teal-700 mb-1">
                    {item.label}
                  </p>
                  <div className="text-slate-900">
                    <MathText text={`$$${item.formula}$$`} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* D. Diketahui & E. Ditanyakan */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-slate-200/80 pt-4">
            <section>
              <h4 className="text-xs font-bold tracking-wider uppercase text-teal-800 mb-1.5">
                D. Diketahui
              </h4>
              <ul className="list-disc pl-5 space-y-1 text-slate-700">
                {d.diketahui.map((item, idx) => (
                  <li key={idx}>
                    <MathText text={item} />
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h4 className="text-xs font-bold tracking-wider uppercase text-teal-800 mb-1.5">
                E. Ditanyakan
              </h4>
              <p className="text-slate-700">
                <MathText text={d.ditanyakan} />
              </p>
            </section>
          </div>

          {/* F. Penyelesaian Sistematis */}
          <section className="border-t border-slate-200/80 pt-4">
            <h4 className="text-xs font-bold tracking-wider uppercase text-teal-800 mb-2">
              F. Penyelesaian Sistematis
            </h4>
            <ol className="list-decimal pl-5 space-y-2 text-slate-800">
              {d.penyelesaianSistematis.map((step, idx) => (
                <li key={idx} className="pl-1">
                  <MathText text={step} />
                </li>
              ))}
            </ol>
          </section>

          {/* G. Analisis Opsi Jawaban */}
          <section className="border-t border-slate-200/80 pt-4">
            <h4 className="text-xs font-bold tracking-wider uppercase text-teal-800 mb-2">
              G. Analisis Opsi Jawaban
            </h4>
            <div className="space-y-1.5">
              {optionKeys.map((key) => {
                const isAnswerKey = key === question.correctAnswer;
                return (
                  <div
                    key={key}
                    className={`rounded-lg px-3 py-2 text-xs sm:text-sm border ${
                      isAnswerKey
                        ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                        : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    <span className="font-bold mr-1.5">{key}.</span>
                    <MathText text={d.analisisOpsi[key]} />
                  </div>
                );
              })}
            </div>
          </section>

          {/* H. Kesimpulan */}
          <section className="border-t border-slate-200/80 pt-4">
            <h4 className="text-xs font-bold tracking-wider uppercase text-teal-800 mb-1.5">
              H. Kesimpulan
            </h4>
            <div className="rounded-lg bg-teal-50 border border-teal-200 px-4 py-3 font-medium text-teal-950">
              <MathText text={d.kesimpulan} />
            </div>
          </section>

          {/* I. Catatan Penting */}
          <section className="border-t border-slate-200/80 pt-4">
            <h4 className="text-xs font-bold tracking-wider uppercase text-teal-800 mb-1.5">
              I. Catatan Penting / Quick Reminder
            </h4>
            <ul className="list-disc pl-5 space-y-1 text-slate-700">
              {d.catatanPenting.map((note, idx) => (
                <li key={idx}>
                  <MathText text={note} />
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </div>
  );
};
