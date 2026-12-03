import { OptionKey, QuizProgress, StudentProfile } from '../types/quiz';

export const STORAGE_KEY = 'sas_fisika_x_sman5_batam_v1';

export function createInitialProgress(): QuizProgress {
  return {
    student: null,
    status: 'login',
    currentQuestionNumber: 1,
    answers: {},
    updatedAt: new Date().toISOString(),
  };
}

export function loadProgress(): QuizProgress {
  if (typeof window === 'undefined') {
    return createInitialProgress();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<QuizProgress>;

    const validAnswers: Record<number, OptionKey> = {};
    if (parsed.answers && typeof parsed.answers === 'object') {
      for (const [k, v] of Object.entries(parsed.answers)) {
        const num = Number(k);
        if (
          Number.isInteger(num) &&
          num >= 1 &&
          num <= 40 &&
          (v === 'A' || v === 'B' || v === 'C' || v === 'D' || v === 'E')
        ) {
          validAnswers[num] = v;
        }
      }
    }

    const student: StudentProfile | null =
      parsed.student &&
      typeof parsed.student.fullName === 'string' &&
      parsed.student.fullName.trim().length > 0 &&
      typeof parsed.student.className === 'string' &&
      parsed.student.className.trim().length > 0
        ? {
            fullName: parsed.student.fullName.trim(),
            className: parsed.student.className.trim(),
          }
        : null;

    const currentQ =
      typeof parsed.currentQuestionNumber === 'number' &&
      parsed.currentQuestionNumber >= 1 &&
      parsed.currentQuestionNumber <= 40
        ? parsed.currentQuestionNumber
        : 1;

    const status =
      student === null
        ? 'login'
        : parsed.status === 'submitted'
          ? 'submitted'
          : 'in_progress';

    return {
      student,
      status,
      currentQuestionNumber: currentQ,
      answers: validAnswers,
      updatedAt:
        typeof parsed.updatedAt === 'string'
          ? parsed.updatedAt
          : new Date().toISOString(),
    };
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(progress: QuizProgress): void {
  if (typeof window === 'undefined') return;
  try {
    const payload: QuizProgress = {
      ...progress,
      updatedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function clearProgress(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors cleanly
  }
}
