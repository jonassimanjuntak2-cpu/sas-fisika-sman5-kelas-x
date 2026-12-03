import { useEffect, useMemo, useState } from 'react';
import { QUESTIONS } from './data/questions';
import { OptionKey, QuizProgress, StudentProfile } from './types/quiz';
import { calculateEvaluation, countAnswered, TOTAL_QUESTIONS } from './utils/scoring';
import {
  clearProgress,
  createInitialProgress,
  loadProgress,
  saveProgress,
} from './utils/storage';
import { LoginView } from './components/LoginView';
import { TopControlPanel } from './components/TopControlPanel';
import { QuestionCard } from './components/QuestionCard';
import { EvaluationSummary } from './components/EvaluationSummary';
import { TopConfirmModal } from './components/TopConfirmModal';

function getInitialAppState(): QuizProgress {
  const stored = loadProgress();
  if (stored.student !== null) {
    return stored;
  }

  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      return {
        student: { fullName: 'Peserta Uji SAS', className: 'X-1' },
        status: 'in_progress',
        currentQuestionNumber: 1,
        answers: {},
        updatedAt: new Date().toISOString(),
      };
    }
  }

  return stored;
}

export default function App() {
  const [progress, setProgress] = useState<QuizProgress>(() => getInitialAppState());
  const [openDiscussionMap, setOpenDiscussionMap] = useState<Record<number, boolean>>({});
  const [modalMode, setModalMode] = useState<'submit' | 'reset' | null>(null);

  useEffect(() => {
    if (progress.student !== null) {
      saveProgress(progress);
    }
  }, [progress]);

  const activeQuestion = useMemo(() => {
    const idx = Math.min(
      Math.max(progress.currentQuestionNumber - 1, 0),
      QUESTIONS.length - 1
    );
    return QUESTIONS[idx];
  }, [progress.currentQuestionNumber]);

  const answeredCount = useMemo(
    () => countAnswered(QUESTIONS, progress.answers),
    [progress.answers]
  );

  const unansweredCount = TOTAL_QUESTIONS - answeredCount;

  const evaluation = useMemo(() => {
    if (progress.status !== 'submitted') return null;
    return calculateEvaluation(QUESTIONS, progress.answers);
  }, [progress.status, progress.answers]);

  const handleStartQuiz = (profile: StudentProfile) => {
    const fresh: QuizProgress = {
      student: profile,
      status: 'in_progress',
      currentQuestionNumber: 1,
      answers: {},
      updatedAt: new Date().toISOString(),
    };
    setOpenDiscussionMap({});
    setProgress(fresh);
    saveProgress(fresh);
  };

  const handleSelectOption = (option: OptionKey) => {
    if (progress.status === 'submitted') return;
    setProgress((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [activeQuestion.number]: option,
      },
    }));
  };

  const handleSelectQuestion = (num: number) => {
    const clamped = Math.min(Math.max(num, 1), TOTAL_QUESTIONS);
    setProgress((prev) => ({
      ...prev,
      currentQuestionNumber: clamped,
    }));
  };

  const handlePrev = () => {
    handleSelectQuestion(progress.currentQuestionNumber - 1);
  };

  const handleNext = () => {
    handleSelectQuestion(progress.currentQuestionNumber + 1);
  };

  const handleConfirmSubmit = () => {
    setModalMode(null);
    setProgress((prev) => ({
      ...prev,
      status: 'submitted',
    }));
  };

  const handleConfirmReset = () => {
    setModalMode(null);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    clearProgress();
    setOpenDiscussionMap({});
    setProgress(createInitialProgress());
  };

  const handleToggleDiscussion = () => {
    const qNum = activeQuestion.number;
    setOpenDiscussionMap((prev) => ({
      ...prev,
      [qNum]: !prev[qNum],
    }));
  };

  if (progress.status === 'login' || !progress.student) {
    return <LoginView onStart={handleStartQuiz} />;
  }

  return (
    <div
      className="min-h-screen bg-slate-50 flex flex-col"
      data-quiz-status={progress.status}
    >
      {/* Top-anchored Confirmation Modals (Submit / Reset) */}
      <TopConfirmModal
        isOpen={modalMode === 'submit'}
        title="APAKAH ANDA YAKIN INGIN MENGUMPULKAN JAWABAN?"
        message={`Terdapat ${answeredCount} soal yang sudah dijawab dan ${unansweredCount} soal yang belum dijawab. Setelah dikumpulkan, jawaban tidak dapat diubah kembali dan nilai akhir akan langsung ditampilkan.`}
        cancelLabel="KEMBALI MENGERJAKAN"
        confirmLabel="YA, KUMPULKAN SEKARANG"
        confirmTone="tosca"
        onCancel={() => setModalMode(null)}
        onConfirm={handleConfirmSubmit}
      />

      <TopConfirmModal
        isOpen={modalMode === 'reset'}
        title="RESET PROGRESS LATIHAN?"
        message="Seluruh data identitas siswa dan jawaban pada 40 soal akan dihapus secara permanen dari perangkat ini, lalu Anda akan kembali ke halaman awal."
        cancelLabel="BATAL"
        confirmLabel="YA, RESET PROGRESS"
        confirmTone="danger"
        onCancel={() => setModalMode(null)}
        onConfirm={handleConfirmReset}
      />

      {/* ALL navigation & action controls strictly at the TOP of the page */}
      <TopControlPanel
        student={progress.student}
        status={progress.status}
        questions={QUESTIONS}
        currentNumber={activeQuestion.number}
        answers={progress.answers}
        answeredCount={answeredCount}
        onSelectQuestion={handleSelectQuestion}
        onPrev={handlePrev}
        onNext={handleNext}
        onRequestSubmit={() => setModalMode('submit')}
        onRequestReset={() => setModalMode('reset')}
      />

      <main className="flex-1 max-w-5xl w-full mx-auto px-3.5 sm:px-6 py-5 sm:py-7 space-y-6">
        {progress.status === 'submitted' && evaluation && (
          <EvaluationSummary student={progress.student} evaluation={evaluation} />
        )}

        <QuestionCard
          question={activeQuestion}
          selectedOption={progress.answers[activeQuestion.number]}
          isSubmitted={progress.status === 'submitted'}
          isDiscussionOpen={Boolean(openDiscussionMap[activeQuestion.number])}
          onSelectOption={handleSelectOption}
          onToggleDiscussion={handleToggleDiscussion}
        />

        {/* Mandatory blank safety buffer at bottom (zero text, zero buttons, zero interactive elements) */}
        <div
          aria-hidden="true"
          data-testid="bottom-safety-buffer"
          className="h-72 sm:h-96 w-full pointer-events-none select-none"
        />
      </main>
    </div>
  );
}
