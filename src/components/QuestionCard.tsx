import React from 'react';
import { Check, X } from 'lucide-react';
import { OptionKey, Question } from '../types/quiz';
import { MathText } from './MathText';
import { StimulusRenderer } from './StimulusRenderer';
import { MrJoNarrator } from './MrJoNarrator';
import { DiscussionAccordion } from './DiscussionAccordion';

interface QuestionCardProps {
  question: Question;
  selectedOption?: OptionKey;
  isSubmitted: boolean;
  isDiscussionOpen: boolean;
  onSelectOption: (option: OptionKey) => void;
  onToggleDiscussion: () => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedOption,
  isSubmitted,
  isDiscussionOpen,
  onSelectOption,
  onToggleDiscussion,
}) => {
  return (
    <article
      aria-label={`Soal nomor ${question.number}`}
      className="rounded-2xl bg-white border border-slate-200 shadow-sm p-4 sm:p-7 space-y-5"
    >
      {/* Question Header Metadata (Clean unboxed typography, zero pill clutter) */}
      <div className="space-y-1.5 border-b border-slate-100 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-bold text-teal-700">
              Soal No. {question.number}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-slate-700">{question.group}</span>
            <span aria-hidden="true">·</span>
            <span>{question.topic}</span>
          </div>
          <span className="font-mono text-[11px] text-slate-500 tabular-nums">
            {question.cognitiveLevel}
          </span>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed">
          <span className="font-semibold text-slate-700">Indikator: </span>
          {question.indicator}
        </p>
      </div>

      {/* Narator Suara Bimbingan Mr Jo (Placed at top of question area) */}
      <MrJoNarrator question={question} canReadDiscussion={isSubmitted} />

      {/* Stimulus (Text / Table / Precision SVG Instrument or Diagram) */}
      {question.stimulus && <StimulusRenderer stimulus={question.stimulus} />}

      {/* Question Stem */}
      <div className="fluid-question text-slate-900 font-medium leading-relaxed">
        <MathText text={question.prompt} />
      </div>

      {/* 5 Options A-E */}
      <div
        role="radiogroup"
        aria-label={`Pilihan jawaban soal nomor ${question.number}`}
        className="space-y-2.5"
      >
        {question.options.map((opt) => {
          const isSelected = selectedOption === opt.key;
          const isCorrectKey = opt.key === question.correctAnswer;

          let containerStyle =
            'border-slate-200 bg-white text-slate-800 hover:border-teal-400 hover:bg-teal-50/40';
          let badgeStyle = 'bg-slate-100 text-slate-700 border-slate-200';

          if (!isSubmitted) {
            if (isSelected) {
              containerStyle =
                'border-teal-600 bg-teal-50/80 text-slate-900 ring-1 ring-teal-600';
              badgeStyle = 'bg-teal-600 text-white border-teal-600';
            }
          } else {
            if (isCorrectKey) {
              containerStyle =
                'border-emerald-500 bg-emerald-50/70 text-emerald-950 ring-1 ring-emerald-500';
              badgeStyle = 'bg-emerald-600 text-white border-emerald-600';
            } else if (isSelected && !isCorrectKey) {
              containerStyle =
                'border-rose-400 bg-rose-50/70 text-rose-950';
              badgeStyle = 'bg-rose-600 text-white border-rose-600';
            } else {
              containerStyle = 'border-slate-200 bg-slate-50/40 text-slate-600';
            }
          }

          return (
            <button
              key={opt.key}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={isSubmitted}
              onClick={() => onSelectOption(opt.key)}
              className={`w-full text-left rounded-xl border px-3.5 py-3 sm:px-4 sm:py-3.5 flex items-start gap-3 transition-colors ${
                isSubmitted ? 'cursor-default' : 'cursor-pointer'
              } focus-visible:outline-2 focus-visible:outline-teal-600 ${containerStyle}`}
            >
              <span
                className={`w-7 h-7 rounded-lg border text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${badgeStyle}`}
              >
                {opt.key}
              </span>
              <span className="flex-1 text-sm sm:text-[15px] leading-relaxed pt-0.5 min-w-0 break-words">
                <MathText text={opt.text} />
              </span>

              {isSubmitted && isCorrectKey && (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 shrink-0 mt-1">
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Kunci</span>
                </span>
              )}
              {isSubmitted && isSelected && !isCorrectKey && (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 shrink-0 mt-1">
                  <X className="w-4 h-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Pilihan Anda</span>
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Collapsible Pembahasan (Only available after submission) */}
      {isSubmitted && (
        <DiscussionAccordion
          question={question}
          studentAnswer={selectedOption}
          isOpen={isDiscussionOpen}
          onToggle={onToggleDiscussion}
        />
      )}
    </article>
  );
};
