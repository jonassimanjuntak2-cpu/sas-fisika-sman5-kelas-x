import React from 'react';
import { AlertTriangle } from 'lucide-react';

interface TopConfirmModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  cancelLabel: string;
  confirmLabel: string;
  confirmTone?: 'tosca' | 'danger';
  onCancel: () => void;
  onConfirm: () => void;
}

export const TopConfirmModal: React.FC<TopConfirmModalProps> = ({
  isOpen,
  title,
  message,
  cancelLabel,
  confirmLabel,
  confirmTone = 'tosca',
  onCancel,
  onConfirm,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[2px] flex items-start justify-center pt-4 sm:pt-8 px-3 sm:px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="top-modal-title"
    >
      <div className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 shadow-xl p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
              confirmTone === 'danger'
                ? 'bg-rose-50 text-rose-600'
                : 'bg-teal-50 text-teal-700'
            }`}
          >
            <AlertTriangle className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <h2
              id="top-modal-title"
              className="text-sm sm:text-base font-bold text-slate-900"
            >
              {title}
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
              {message}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-teal-600"
          >
            {cancelLabel}
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className={`rounded-xl px-4 py-2.5 text-xs sm:text-sm font-bold text-white transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-teal-600 ${
              confirmTone === 'danger'
                ? 'bg-rose-600 hover:bg-rose-700'
                : 'bg-teal-600 hover:bg-teal-700'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
