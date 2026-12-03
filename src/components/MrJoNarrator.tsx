import React, { useEffect, useRef, useState } from 'react';
import { Volume2, Pause, Play, Square, BookOpen } from 'lucide-react';
import { Question } from '../types/quiz';
import {
  buildDiscussionNarration,
  buildQuestionNarration,
  pickPreferredIndonesianMaleVoice,
} from '../utils/speech';

interface MrJoNarratorProps {
  question: Question;
  canReadDiscussion: boolean;
}

type AudioMode = 'idle' | 'speaking' | 'paused';
type AudioTarget = 'question' | 'discussion' | null;

export const MrJoNarrator: React.FC<MrJoNarratorProps> = ({
  question,
  canReadDiscussion,
}) => {
  const [audioMode, setAudioMode] = useState<AudioMode>('idle');
  const [audioTarget, setAudioTarget] = useState<AudioTarget>(null);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>('');
  const [speechSupported, setSpeechSupported] = useState<boolean>(true);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSpeechSupported(false);
      return;
    }

    const loadVoices = () => {
      const available = window.speechSynthesis.getVoices();
      if (available.length > 0) {
        setVoices(available);
        setSelectedVoiceURI((prev) => {
          if (prev && available.some((v) => v.voiceURI === prev)) return prev;
          const preferred = pickPreferredIndonesianMaleVoice(available);
          return preferred ? preferred.voiceURI : available[0].voiceURI;
        });
      }
    };

    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
    };
  }, []);

  const stopNarration = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    utteranceRef.current = null;
    setAudioMode('idle');
    setAudioTarget(null);
  };

  // Stop narration immediately whenever the active question changes
  useEffect(() => {
    stopNarration();
  }, [question.number]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const speakText = (text: string, target: 'question' | 'discussion') => {
    if (!speechSupported || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'id-ID';
    utterance.rate = 0.94; // Calm, clear teacher pacing
    utterance.pitch = 0.92; // Slightly deeper, adult male tone

    const chosenVoice = voices.find((v) => v.voiceURI === selectedVoiceURI);
    if (chosenVoice) {
      utterance.voice = chosenVoice;
      utterance.lang = chosenVoice.lang || 'id-ID';
    }

    utterance.onend = () => {
      setAudioMode('idle');
      setAudioTarget(null);
      utteranceRef.current = null;
    };

    utterance.onerror = () => {
      setAudioMode('idle');
      setAudioTarget(null);
      utteranceRef.current = null;
    };

    utteranceRef.current = utterance;
    setAudioTarget(target);
    setAudioMode('speaking');
    window.speechSynthesis.speak(utterance);
  };

  const handlePause = () => {
    if (!speechSupported) return;
    window.speechSynthesis.pause();
    setAudioMode('paused');
  };

  const handleResume = () => {
    if (!speechSupported) return;
    window.speechSynthesis.resume();
    setAudioMode('speaking');
  };

  // Prioritize Indonesian voices at the top of the selector
  const sortedVoices = [...voices].sort((a, b) => {
    const aId = a.lang.toLowerCase().startsWith('id') ? 0 : 1;
    const bId = b.lang.toLowerCase().startsWith('id') ? 0 : 1;
    return aId - bId;
  });

  return (
    <div
      className="rounded-xl border border-teal-200/80 bg-teal-50/50 px-3.5 py-3 sm:px-4"
      aria-label="Narator Suara Bimbingan Mr Jo"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-teal-600 text-white flex items-center justify-center shrink-0">
            <Volume2 className="w-4 h-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold tracking-wide text-teal-800 truncate">
              BIMBINGAN MR JO
            </p>
            <p className="text-[11px] text-slate-600 truncate">
              MR JO – FISIKA LEARNING ASSISTANT (Narator Virtual)
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => speakText(buildQuestionNarration(question), 'question')}
            disabled={!speechSupported}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-teal-600 ${
              audioTarget === 'question' && audioMode !== 'idle'
                ? 'bg-teal-700 text-white'
                : 'bg-teal-600 text-white hover:bg-teal-700 disabled:bg-slate-300'
            }`}
          >
            <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>BACA SOAL</span>
          </button>

          {canReadDiscussion && (
            <button
              type="button"
              onClick={() =>
                speakText(buildDiscussionNarration(question), 'discussion')
              }
              disabled={!speechSupported}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-teal-600 ${
                audioTarget === 'discussion' && audioMode !== 'idle'
                  ? 'bg-teal-700 text-white'
                  : 'bg-white border border-teal-300 text-teal-800 hover:bg-teal-50 disabled:opacity-50'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>BACA PEMBAHASAN</span>
            </button>
          )}

          {audioMode === 'speaking' && (
            <button
              type="button"
              onClick={handlePause}
              className="inline-flex items-center gap-1 rounded-lg bg-white border border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              <span>JEDA</span>
            </button>
          )}

          {audioMode === 'paused' && (
            <button
              type="button"
              onClick={handleResume}
              className="inline-flex items-center gap-1 rounded-lg bg-teal-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-teal-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span>LANJUTKAN</span>
            </button>
          )}

          {audioMode !== 'idle' && (
            <button
              type="button"
              onClick={stopNarration}
              className="inline-flex items-center gap-1 rounded-lg bg-white border border-rose-200 px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Square className="w-3.5 h-3.5" aria-hidden="true" />
              <span>HENTIKAN</span>
            </button>
          )}
        </div>
      </div>

      {sortedVoices.length > 0 && (
        <div className="mt-2.5 pt-2.5 border-t border-teal-200/60 flex flex-wrap items-center gap-2">
          <label
            htmlFor="mr-jo-voice-select"
            className="text-[11px] font-medium text-slate-600 whitespace-nowrap"
          >
            Pilihan Suara Perangkat:
          </label>
          <select
            id="mr-jo-voice-select"
            value={selectedVoiceURI}
            onChange={(e) => setSelectedVoiceURI(e.target.value)}
            className="max-w-xs truncate rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-700 focus:border-teal-500 focus:outline-none"
          >
            {sortedVoices.map((v) => (
              <option key={v.voiceURI} value={v.voiceURI}>
                {v.name} ({v.lang})
              </option>
            ))}
          </select>
        </div>
      )}

      {!speechSupported && (
        <p className="mt-2 text-xs text-slate-600">
          Browser pada perangkat ini tidak mendukung Web Speech API untuk pembacaan suara otomatis.
        </p>
      )}
    </div>
  );
};
