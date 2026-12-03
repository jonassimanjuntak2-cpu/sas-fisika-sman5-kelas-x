import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS } from '../data/questions';
import {
  calculateEvaluation,
  countAnswered,
  validateQuestionBank,
} from './scoring';
import { OptionKey } from '../types/quiz';
import {
  buildDiscussionNarration,
  buildQuestionNarration,
  latexToSpokenIndonesian,
} from './speech';

test('question bank has exact 40 sequential questions with valid structure', () => {
  const errors = validateQuestionBank(QUESTIONS);
  assert.deepEqual(errors, []);
  assert.equal(QUESTIONS.length, 40);

  // Verify no duplicate question numbers or topics mismatch
  const numbers = new Set(QUESTIONS.map((q) => q.number));
  assert.equal(numbers.size, 40);

  // Verify Groups A (1..24) and B (25..40)
  for (let i = 0; i < 24; i++) {
    assert.equal(
      QUESTIONS[i].group,
      'Kelompok A – Besaran, Satuan, dan Pengukuran'
    );
  }
  for (let i = 24; i < 40; i++) {
    assert.equal(QUESTIONS[i].group, 'Kelompok B – Kinematika');
  }
});

test('scoring engine computes exact 2.5 pts per question and group summaries', () => {
  const allCorrect: Record<number, OptionKey> = {};
  for (const q of QUESTIONS) {
    allCorrect[q.number] = q.correctAnswer;
  }
  const perfect = calculateEvaluation(QUESTIONS, allCorrect);
  assert.equal(perfect.correctCount, 40);
  assert.equal(perfect.wrongCount, 0);
  assert.equal(perfect.blankCount, 0);
  assert.equal(perfect.finalScore, 100);
  assert.equal(perfect.categorySummaries[0].percentage, 100);
  assert.equal(perfect.categorySummaries[1].percentage, 100);

  // Partial 18 correct = 45.0 score
  const partial: Record<number, OptionKey> = {};
  for (let i = 1; i <= 18; i++) {
    partial[i] = QUESTIONS[i - 1].correctAnswer;
  }
  // Add 2 wrong answers
  const wrongKey19: OptionKey =
    QUESTIONS[18].correctAnswer === 'A' ? 'B' : 'A';
  const wrongKey20: OptionKey =
    QUESTIONS[19].correctAnswer === 'A' ? 'B' : 'A';
  partial[19] = wrongKey19;
  partial[20] = wrongKey20;

  assert.equal(countAnswered(QUESTIONS, partial), 20);
  const evalPartial = calculateEvaluation(QUESTIONS, partial);
  assert.equal(evalPartial.correctCount, 18);
  assert.equal(evalPartial.wrongCount, 2);
  assert.equal(evalPartial.blankCount, 20);
  assert.equal(evalPartial.finalScore, 45);
});

test('numerical physics computations match answer keys across Kelompok A & B', () => {
  // Q6: 0.85 g/cm3 = 850 kg/m3 and 54 km/h = 15 m/s
  assert.equal(0.85 * 1000, 850);
  assert.equal(54 / 3.6, 15);
  assert.equal(QUESTIONS[5].correctAnswer, 'A');

  // Q9: Vernier 2.4 + 6*0.01 = 2.460 +- 0.005 cm
  const q9Stim = QUESTIONS[8].stimulus;
  assert.equal(q9Stim?.kind, 'vernier');
  if (q9Stim?.kind === 'vernier') {
    const val = +(q9Stim.mainCm + q9Stim.vernierIndex * q9Stim.precisionCm).toFixed(2);
    assert.equal(val, 2.46);
  }
  assert.equal(QUESTIONS[8].correctAnswer, 'B');

  // Q14: 14.68 + 5.7 = 20.38 -> 20.4 (1 decimal)
  assert.equal(+(14.68 + 5.7).toFixed(1), 20.4);
  assert.equal(QUESTIONS[13].correctAnswer, 'C');

  // Q15: 48.62 - 15.3 = 33.32 -> 33.3 (1 decimal)
  assert.equal(+(48.62 - 15.3).toFixed(1), 33.3);
  assert.equal(QUESTIONS[14].correctAnswer, 'B');

  // Q16: 64.8 / 52 = 1.246... -> 1.2 (2 SF)
  assert.equal(Number((64.8 / 52).toPrecision(2)), 1.2);
  assert.equal(QUESTIONS[15].correctAnswer, 'A');

  // Q17: 12.4 * 4.2 = 52.08 -> 52 (2 SF)
  assert.equal(Number((12.4 * 4.2).toPrecision(2)), 52);
  assert.equal(QUESTIONS[16].correctAnswer, 'D');

  // Q18: 24.5 * 8.4 = 205.8 -> 2.1e2 (2 SF)
  assert.equal(Number((24.5 * 8.4).toPrecision(2)), 210);
  assert.equal(QUESTIONS[17].correctAnswer, 'D');

  // Q19: Micrometer 4.73 mm +- 0.005 mm
  const q19Stim = QUESTIONS[18].stimulus;
  assert.equal(q19Stim?.kind, 'micrometer');
  if (q19Stim?.kind === 'micrometer') {
    assert.equal(q19Stim.readings[0].valueMm, 4.73);
  }
  assert.equal(QUESTIONS[18].correctAnswer, 'C');

  // Q20: Capsule volume with d=6.20 mm, L=14.55 mm, pi=3.14 -> 377 mm^3 (3 SF)
  const d = 6.2;
  const L = 14.55;
  const r = d / 2;
  const hSil = L - d;
  const vTotal = 3.14 * r * r * hSil + (4 / 3) * 3.14 * r * r * r;
  assert.equal(Number(vTotal.toPrecision(3)), 377);
  assert.equal(QUESTIONS[19].correctAnswer, 'B');

  // Q21: Ruler 8.7 - 2.4 = 6.3 cm
  assert.equal(+(8.7 - 2.4).toFixed(1), 6.3);
  assert.equal(QUESTIONS[20].correctAnswer, 'C');

  // Q22: Vernier 3.1 + 8*0.01 = 3.18 cm
  assert.equal(+(3.1 + 0.08).toFixed(2), 3.18);
  assert.equal(QUESTIONS[21].correctAnswer, 'D');

  // Q24: (7.20e6) / (2.4e-2) = 3.0e8
  assert.equal(7.2e6 / 2.4e-2, 3e8);
  assert.equal(QUESTIONS[23].correctAnswer, 'A');

  // Q25: 120m E, 45m W -> distance 165m, displacement 75m E
  assert.equal(120 + 45, 165);
  assert.equal(120 - 45, 75);
  assert.equal(QUESTIONS[24].correctAnswer, 'C');

  // Q26: 3 full laps R=7m -> distance 3*2*(22/7)*7 = 132m, displacement 0m
  assert.equal(3 * 2 * (22 / 7) * 7, 132);
  assert.equal(QUESTIONS[25].correctAnswer, 'E');

  // Q27: N 60, E 80, S 120, W 160 -> dx=-80, dy=-60 -> R=100m SW
  const dx = 80 - 160;
  const dy = 60 - 120;
  assert.equal(Math.hypot(dx, dy), 100);
  assert.equal(QUESTIONS[26].correctAnswer, 'B');

  // Q28: Square side 30m, 40s -> v = 120/40 = 3.0 m/s
  assert.equal((4 * 30) / 40, 3);
  assert.equal(QUESTIONS[27].correctAnswer, 'C');

  // Q29: 72 km/h * 15 min = 18 km
  assert.equal(72 * (15 / 60), 18);
  assert.equal(QUESTIONS[28].correctAnswer, 'D');

  // Q30: d=500m, vA=54 km/h (15 m/s), vB=36 km/h (10 m/s) -> t = 20 s
  assert.equal(500 / (54 / 3.6 + 36 / 3.6), 20);
  assert.equal(QUESTIONS[29].correctAnswer, 'B');

  // Q31: 120 km @ 60 km/h + 120 km @ 40 km/h -> 240 / 5 = 48 km/h
  assert.equal(240 / (120 / 60 + 120 / 40), 48);
  assert.equal(QUESTIONS[30].correctAnswer, 'C');

  // Q32: Horse 1.2 km @ 54 km/h -> 1200 / 15 = 80 s
  assert.equal(1200 / (54 / 3.6), 80);
  assert.equal(QUESTIONS[31].correctAnswer, 'D');

  // Q33: Train 90 km/h * 20 min = 30 km
  assert.equal(90 * (20 / 60), 30);
  assert.equal(QUESTIONS[32].correctAnswer, 'A');

  // Q34: Plane a=4 m/s2, s=800 m -> vt = sqrt(2*4*800) = 80 m/s
  assert.equal(Math.sqrt(2 * 4 * 800), 80);
  assert.equal(QUESTIONS[33].correctAnswer, 'B');

  // Q35: Braking v0=72 km/h (20 m/s), decel=4 m/s2 -> t = 5 s
  assert.equal(20 / 4, 5);
  assert.equal(QUESTIONS[34].correctAnswer, 'C');

  // Q36: Car from rest a=3 m/s2, t=8s -> s = 0.5*3*64 = 96 m
  assert.equal(0.5 * 3 * 8 * 8, 96);
  assert.equal(QUESTIONS[35].correctAnswer, 'E');

  // Q37: Vertical up v0=20 m/s, g=10 -> h_max = 400/20 = 20 m
  assert.equal((20 * 20) / (2 * 10), 20);
  assert.equal(QUESTIONS[36].correctAnswer, 'B');

  // Q38: Vertical up v0=30 m/s, g=10 -> t_top = 3 s
  assert.equal(30 / 10, 3);
  assert.equal(QUESTIONS[37].correctAnswer, 'D');

  // Q39: Vertical down h=40m, v0=10 m/s, g=10 -> vt = sqrt(100+800) = 30 m/s
  assert.equal(Math.sqrt(10 * 10 + 2 * 10 * 40), 30);
  assert.equal(QUESTIONS[38].correctAnswer, 'C');

  // Q40: Vertical down h=60m, v0=5 m/s, g=10 -> 5*3 + 5*9 = 60 m -> t = 3 s
  assert.equal(5 * 3 + 0.5 * 10 * 3 * 3, 60);
  assert.equal(QUESTIONS[39].correctAnswer, 'A');
});

test('speech normalizer produces clean Indonesian narration without LaTeX artifacts', () => {
  const spoken = latexToSpokenIndonesian('$v_t^2 = v_0^2 + 2as$ dalam $\\text{m/s}^2$');
  assert.ok(!spoken.includes('$'));
  assert.ok(!spoken.includes('\\text'));
  assert.ok(spoken.includes('kuadrat'));

  const qSpeech = buildQuestionNarration(QUESTIONS[0]);
  assert.ok(qSpeech.includes('Mr Jo'));
  assert.ok(qSpeech.includes('Pilihan A'));

  const dSpeech = buildDiscussionNarration(QUESTIONS[0]);
  assert.ok(dSpeech.includes('Konsep fisika'));
  assert.ok(dSpeech.includes('Kesimpulan'));
});
