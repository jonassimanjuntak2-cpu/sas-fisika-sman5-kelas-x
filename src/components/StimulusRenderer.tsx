import React, { useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { StimulusSpec } from '../types/quiz';
import { MathText } from './MathText';
import { VernierCaliperSvg } from './stimuli/VernierCaliperSvg';
import { MicrometerSvg } from './stimuli/MicrometerSvg';
import { RulerBlockSvg } from './stimuli/RulerBlockSvg';
import { KinematicsDiagramSvg } from './stimuli/KinematicsDiagramSvg';

interface StimulusRendererProps {
  stimulus: StimulusSpec;
}

export const StimulusRenderer: React.FC<StimulusRendererProps> = ({ stimulus }) => {
  const [zoomOpen, setZoomOpen] = useState(false);

  if (stimulus.kind === 'case-text') {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 sm:p-5">
        <p className="text-xs font-semibold tracking-wide text-teal-700 mb-1.5">
          {stimulus.title}
        </p>
        <div className="text-sm sm:text-[15px] leading-relaxed text-slate-700 whitespace-pre-line">
          <MathText text={stimulus.body} />
        </div>
      </div>
    );
  }

  if (stimulus.kind === 'table') {
    return (
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200">
          <p className="text-xs font-semibold text-slate-700">{stimulus.caption}</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-teal-50/60">
                {stimulus.headers.map((header, i) => (
                  <th
                    key={i}
                    className="px-4 py-2.5 font-semibold text-slate-800 whitespace-nowrap"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {stimulus.rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-slate-50/60">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-4 py-2.5 text-slate-700 ${
                        cIdx === 0 ? 'font-medium text-slate-900 whitespace-nowrap' : ''
                      }`}
                    >
                      <MathText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  const renderDiagram = () => {
    switch (stimulus.kind) {
      case 'vernier':
        return (
          <VernierCaliperSvg
            mainCm={stimulus.mainCm}
            vernierIndex={stimulus.vernierIndex}
            objectLabel={stimulus.objectLabel}
          />
        );
      case 'micrometer':
        return <MicrometerSvg readings={stimulus.readings} />;
      case 'ruler':
        return (
          <RulerBlockSvg
            startCm={stimulus.startCm}
            endCm={stimulus.endCm}
            objectLabel={stimulus.objectLabel}
          />
        );
      case 'kinematics':
        return <KinematicsDiagramSvg stimulus={stimulus} />;
    }
  };

  return (
    <>
      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <p className="text-xs sm:text-sm font-semibold text-slate-800">
            {stimulus.title}
          </p>
          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-teal-200 bg-white px-3 py-1.5 text-xs font-semibold text-teal-700 hover:bg-teal-50 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-teal-600"
          >
            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Perbesar Gambar</span>
          </button>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-2 overflow-hidden">
          {renderDiagram()}
        </div>

        <p className="mt-2.5 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
          {stimulus.caption}
        </p>
      </div>

      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-[2px] flex items-start justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={`Perbesaran gambar: ${stimulus.title}`}
        >
          <div className="w-full max-w-4xl rounded-2xl bg-white border border-slate-200 shadow-xl p-4 sm:p-6 mt-2">
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-200">
              <div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900">
                  {stimulus.title}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">{stimulus.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                aria-label="Tutup perbesaran gambar"
                className="inline-flex items-center gap-1.5 rounded-lg bg-teal-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-700 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-teal-600"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span>Tutup</span>
              </button>
            </div>
            <div className="mt-4 overflow-x-auto">{renderDiagram()}</div>
          </div>
        </div>
      )}
    </>
  );
};
