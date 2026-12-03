import {
  CategorySummary,
  EvaluationResult,
  MaterialGroup,
  OptionKey,
  Question,
} from '../types/quiz';

export const TOTAL_QUESTIONS = 40;
export const POINTS_PER_QUESTION = 2.5;

const ALL_GROUPS: MaterialGroup[] = [
  'Kelompok A – Besaran, Satuan, dan Pengukuran',
  'Kelompok B – Kinematika',
];

export function calculateEvaluation(
  questions: Question[],
  answers: Record<number, OptionKey>
): EvaluationResult {
  let correctCount = 0;
  let wrongCount = 0;
  let blankCount = 0;

  const groupCounts: Record<
    MaterialGroup,
    { total: number; correct: number; wrong: number; blank: number }
  > = {
    'Kelompok A – Besaran, Satuan, dan Pengukuran': {
      total: 0,
      correct: 0,
      wrong: 0,
      blank: 0,
    },
    'Kelompok B – Kinematika': {
      total: 0,
      correct: 0,
      wrong: 0,
      blank: 0,
    },
  };

  for (const q of questions) {
    const groupBucket = groupCounts[q.group];
    groupBucket.total += 1;
    const chosen = answers[q.number];
    if (!chosen) {
      blankCount += 1;
      groupBucket.blank += 1;
    } else if (chosen === q.correctAnswer) {
      correctCount += 1;
      groupBucket.correct += 1;
    } else {
      wrongCount += 1;
      groupBucket.wrong += 1;
    }
  }

  const total = questions.length || TOTAL_QUESTIONS;
  const rawScore = (correctCount / total) * 100;
  const finalScore = Math.round(rawScore * 100) / 100;

  const categorySummaries: CategorySummary[] = ALL_GROUPS.map((group) => {
    const c = groupCounts[group];
    const pct = c.total > 0 ? Math.round((c.correct / c.total) * 1000) / 10 : 0;
    return {
      group,
      total: c.total,
      correct: c.correct,
      wrong: c.wrong,
      blank: c.blank,
      percentage: pct,
    };
  });

  return {
    totalQuestions: total,
    correctCount,
    wrongCount,
    blankCount,
    finalScore,
    successRate: finalScore,
    categorySummaries,
  };
}

export function countAnswered(
  questions: Question[],
  answers: Record<number, OptionKey>
): number {
  let count = 0;
  for (const q of questions) {
    if (answers[q.number]) {
      count += 1;
    }
  }
  return count;
}

export function validateQuestionBank(questions: Question[]): string[] {
  const errors: string[] = [];
  if (questions.length !== TOTAL_QUESTIONS) {
    errors.push(`Expected ${TOTAL_QUESTIONS} questions, found ${questions.length}`);
  }

  const expectedKeys: OptionKey[] = ['A', 'B', 'C', 'D', 'E'];

  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    const expectedNumber = i + 1;
    if (q.number !== expectedNumber) {
      errors.push(`Question at index ${i} has number ${q.number}, expected ${expectedNumber}`);
    }
    if (q.options.length !== 5) {
      errors.push(`Question ${q.number} does not have exactly 5 options`);
    }
    const keys = q.options.map((o) => o.key);
    for (const k of expectedKeys) {
      if (!keys.includes(k)) {
        errors.push(`Question ${q.number} missing option ${k}`);
      }
    }
    if (!expectedKeys.includes(q.correctAnswer)) {
      errors.push(`Question ${q.number} has invalid correctAnswer ${q.correctAnswer}`);
    }
    if (
      !q.discussion.konsepFisika ||
      !q.discussion.landasanTeoretis ||
      q.discussion.highlightsRumus.length === 0 ||
      q.discussion.diketahui.length === 0 ||
      !q.discussion.ditanyakan ||
      q.discussion.penyelesaianSistematis.length === 0 ||
      !q.discussion.kesimpulan ||
      q.discussion.catatanPenting.length === 0
    ) {
      errors.push(`Question ${q.number} has incomplete discussion sections`);
    }
  }

  return errors;
}
