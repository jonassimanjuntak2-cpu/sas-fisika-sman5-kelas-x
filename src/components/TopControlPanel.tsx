import React, { useEffect, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Send,
  User,
} from 'lucide-react';
import { OptionKey, Question, QuizStatus, StudentProfile } from '../types/quiz';

interface TopControlPanelProps {
  student: StudentProfile;
  status: QuizStatus;
  questions: Question[];
  currentNumber: number;
  answers: Record<number, OptionKey>;
  answeredCount: number;
  onSelectQuestion: (num: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onRequestSubmit: () => void;
  onRequestReset: () => void;
}

export const TopControlPanel: React.FC<TopControlPanelProps> = ({
  student,
  status,
  questions,
  currentNumber,
  answers,
  answeredCount,
  onSelectQuestion,
  onPrev,
  onNext,
  onRequestSubmit,
  onRequestReset,
}) => {
  const activeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (activeBtnRef.current) {
      activeBtnRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  }, [currentNumber]);

  const isSubmitted = status === 'submitted';
  const total = questions.length;

  return (
    <header className="bg-white border-b border-slate-200">
      {/* Slim Tosca Identity Bar */}
      <div className="bg-teal-700 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-sm sm:text-base font-bold tracking-tight truncate">
              LATIHAN SAS FISIKA KELAS X – SMAN 5 BATAM
            </h1>
          </div>

          <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-teal-50 min-w-0">
            <User className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="truncate max-w-[180px] sm:max-w-[260px]">
              {student.fullName}
            </span>
            <span aria-hidden="true">·</span>
            <span className="whitespace-nowrap shrink-0 font-semibold">
              {student.className}
            </span>
          </div>
        </div>
      </div>

      {/* Top Action & Navigation Control Deck (ALL controls strictly at TOP) */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 space-y-3">
        {/* Top Row: Progress, Active Question Indicator, Reset & Submit */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm">
            <span className="font-bold text-slate-900 tabular-nums">
              Soal {currentNumber} dari {total}
            </span>
            <span className="text-slate-300" aria-hidden="true">
              /
            </span>
            <span className="font-semibold text-teal-700 tabular-nums">
              Progress pengerjaan: {answeredCount}/{total} soal
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onRequestReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-teal-600"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>RESET PROGRESS</span>
            </button>

            {!isSubmitted && (
              <button
                type="button"
                onClick={onRequestSubmit}
                className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-teal-700 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-teal-600"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>KUMPULKAN JAWABAN</span>
              </button>
            )}
          </div>
        </div>

        {/* Navigation Row: Prev / Next + Status Legend */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-100">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onPrev}
              disabled={currentNumber <= 1}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-teal-600"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Sebelumnya</span>
            </button>

            <button
              type="button"
              onClick={onNext}
              disabled={currentNumber >= total}
              className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-teal-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-teal-600"
            >
              <span>Berikutnya</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-center gap-3 text-[11px] sm:text-xs text-slate-600">
            <span className="inline-flex items-center gap-1">
              <span className="w-3 h-3 rounded border-2 border-teal-700 bg-white inline-block" />
              <span>Dibuka</span>
            </span>
            {!isSubmitted ? (
              <>
                <span className="inline-flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-teal-600 inline-block" />
                  <span>Dijawab</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-3 h-3 rounded border border-slate-300 bg-white inline-block" />
                  <span>Belum</span>
                </span>
              </>
            ) : (
              <>
                <span className="inline-flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-emerald-600 inline-block" />
                  <span>Benar</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-rose-600 inline-block" />
                  <span>Salah</span>
                </span>
              </>
            )}
          </div>
        </div>

        {/* Horizontal Scrollable Question Number Strip (1-40) */}
        <nav
          aria-label="Navigasi Nomor Soal 1 sampai 40"
          className="w-full overflow-x-auto no-scrollbar pb-1"
        >
          <div className="flex items-center gap-1.5 w-max sm:w-full sm:flex-wrap">
            {questions.map((q) => {
              const num = q.number;
              const isActive = num === currentNumber;
              const chosen = answers[num];
              const isCorrect = isSubmitted && chosen === q.correctAnswer;
              const isWrong = isSubmitted && chosen && chosen !== q.correctAnswer;

              let stateClasses =
                'bg-white text-slate-700 border-slate-300 hover:border-teal-500';
              let statusLabel = 'Belum dijawab';

              if (isSubmitted) {
                if (isCorrect) {
                  stateClasses =
                    'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700';
                  statusLabel = 'Benar';
                } else if (isWrong) {
                  stateClasses =
                    'bg-rose-600 text-white border-rose-600 hover:bg-rose-700';
                  statusLabel = 'Salah';
                } else {
                  stateClasses =
                    'bg-slate-100 text-slate-500 border-slate-300';
                  statusLabel = 'Kosong';
                }
              } else if (chosen) {
                stateClasses =
                  'bg-teal-600 text-white border-teal-600 hover:bg-teal-700';
                statusLabel = 'Sudah dijawab';
              }

              const activeRing = isActive
                ? 'ring-2 ring-offset-1 ring-teal-700 font-bold'
                : 'font-medium';

              return (
                <button
                  key={num}
                  ref={isActive ? activeBtnRef : null}
                  type="button"
                  onClick={() => onSelectQuestion(num)}
                  aria-current={isActive ? 'step' : undefined}
                  aria-label={`Soal ${num} (${statusLabel})`}
                  className={`min-w-[36px] h-9 px-2 rounded-lg border text-xs tabular-nums transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-teal-600 ${stateClasses} ${activeRing}`}
                >
                  {num}
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </header>
  );
};
