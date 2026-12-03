import { Question } from '../types/quiz';

/**
 * Normalizes LaTeX and physics symbols into natural spoken Indonesian
 * for Mr Jo – Fisika Learning Assistant.
 */
export function latexToSpokenIndonesian(input: string): string {
  let text = input;

  // Strip display/inline math delimiters
  text = text.replace(/\$\$/g, ' ').replace(/\$/g, ' ');

  // Common LaTeX fractions
  text = text.replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '$1 per $2');

  // Common powers and subscripts
  text = text.replace(/\^\{-1\}/g, ' pangkat minus satu');
  text = text.replace(/\^\{-2\}/g, ' pangkat minus dua');
  text = text.replace(/\^\{-3\}/g, ' pangkat minus tiga');
  text = text.replace(/\^2|\^\{2\}/g, ' kuadrat');
  text = text.replace(/\^3|\^\{3\}/g, ' pangkat tiga');
  text = text.replace(/\^\{([^}]+)\}/g, ' pangkat $1');
  text = text.replace(/_0|_\{0\}/g, ' nol');
  text = text.replace(/_t|_\{t\}/g, ' t');
  text = text.replace(/_\{([^}]+)\}/g, ' $1');

  // Common LaTeX commands & physics symbols
  const replacements: [RegExp, string][] = [
    [/\\text\{([^}]+)\}/g, '$1'],
    [/\\mathrm\{([^}]+)\}/g, '$1'],
    [/\\times/g, ' kali '],
    [/\\cdot/g, ' kali '],
    [/\\div/g, ' dibagi '],
    [/\\pm/g, ' plus minus '],
    [/\\approx/g, ' kira-kira sama dengan '],
    [/\\neq/g, ' tidak sama dengan '],
    [/\\le/g, ' kurang dari atau sama dengan '],
    [/\\ge/g, ' lebih dari atau sama dengan '],
    [/\\sqrt\{([^}]+)\}/g, 'akar kuadrat dari $1'],
    [/\\pi/g, ' pi '],
    [/\\rho/g, ' rho '],
    [/\\Delta/g, ' delta '],
    [/\\vec\{([^}]+)\}/g, 'vektor $1'],
    [/\\rightarrow|\\to/g, ' menjadi '],
    [/\\left|\\right/g, ''],
    [/[{}]/g, ''],
    [/m\/s\^2|m\/s kuadrat/gi, 'meter per sekon kuadrat'],
    [/m\/s/g, 'meter per sekon'],
    [/km\/jam/gi, 'kilometer per jam'],
    [/g\/cm\^3|g\/cm pangkat tiga/gi, 'gram per sentimeter kubik'],
    [/kg\/m\^3|kg\/m pangkat tiga/gi, 'kilogram per meter kubik'],
    [/cm\^2|cm kuadrat/gi, 'sentimeter persegi'],
    [/m\^2|m kuadrat/gi, 'meter persegi'],
    [/mm\^3|mm pangkat tiga/gi, 'milimeter kubik'],
    [/±/g, ' plus minus '],
    [/×/g, ' kali '],
    [/÷/g, ' dibagi '],
    [/−/g, ' dikurangi '],
    [/=/g, ' sama dengan '],
    [/\s+/g, ' '],
  ];

  for (const [pattern, replacement] of replacements) {
    text = text.replace(pattern, replacement);
  }

  return text.trim();
}

export function buildQuestionNarration(question: Question): string {
  const parts: string[] = [];
  parts.push(
    `Halo, bersama Mr Jo. Mari kita cermati soal nomor ${question.number}, topik ${question.topic}.`
  );

  if (question.stimulus) {
    if (question.stimulus.kind === 'case-text') {
      parts.push(
        `Perhatikan informasi berikut: ${latexToSpokenIndonesian(question.stimulus.body)}`
      );
    } else if (question.stimulus.kind === 'table') {
      parts.push(
        `Perhatikan tabel data ${latexToSpokenIndonesian(question.stimulus.caption)}.`
      );
    } else {
      parts.push(
        `Amati gambar stimulus ${latexToSpokenIndonesian(question.stimulus.title)}. ${latexToSpokenIndonesian(question.stimulus.caption)}`
      );
    }
  }

  parts.push(latexToSpokenIndonesian(question.prompt));

  parts.push('Pilihan jawabannya adalah:');
  for (const opt of question.options) {
    parts.push(`Pilihan ${opt.key}: ${latexToSpokenIndonesian(opt.text)}.`);
  }

  return parts.join(' ');
}

export function buildDiscussionNarration(question: Question): string {
  const d = question.discussion;
  const parts: string[] = [];
  parts.push(
    `Bimbingan Mr Jo untuk pembahasan soal nomor ${question.number}.`
  );
  parts.push(`Konsep fisika: ${latexToSpokenIndonesian(d.konsepFisika)}`);
  parts.push(`Landasan teoretis: ${latexToSpokenIndonesian(d.landasanTeoretis)}`);
  if (d.highlightsRumus.length > 0) {
    const formulas = d.highlightsRumus
      .map((r) => `${r.label}: ${latexToSpokenIndonesian(r.formula)}`)
      .join('. ');
    parts.push(`Rumus utama yang digunakan: ${formulas}.`);
  }
  parts.push(
    `Diketahui: ${d.diketahui.map(latexToSpokenIndonesian).join(', ')}.`
  );
  parts.push(`Ditanyakan: ${latexToSpokenIndonesian(d.ditanyakan)}.`);
  parts.push(
    `Penyelesaian sistematis: ${d.penyelesaianSistematis
      .map((s, idx) => `Langkah ${idx + 1}: ${latexToSpokenIndonesian(s)}`)
      .join(' ')}`
  );
  parts.push(`Kesimpulan: ${latexToSpokenIndonesian(d.kesimpulan)}`);
  parts.push(
    `Catatan penting: ${d.catatanPenting.map(latexToSpokenIndonesian).join(' ')}`
  );

  return parts.join(' ');
}

export function pickPreferredIndonesianMaleVoice(
  voices: SpeechSynthesisVoice[]
): SpeechSynthesisVoice | null {
  if (!voices || voices.length === 0) return null;

  const idVoices = voices.filter((v) =>
    v.lang.toLowerCase().startsWith('id')
  );
  const pool = idVoices.length > 0 ? idVoices : voices;

  const maleKeywords = [
    'ardi',
    'andika',
    'male',
    'pria',
    'laki',
    'damayanti' /* fallback check excluded below */,
    'david',
    'daniel',
    'google bahasa indonesia',
  ];

  const explicitMale = pool.find((v) => {
    const name = v.name.toLowerCase();
    if (name.includes('female') || name.includes('wanita') || name.includes('gadis') || name.includes('damayanti')) {
      return false;
    }
    return maleKeywords.some((kw) => kw !== 'damayanti' && name.includes(kw));
  });

  if (explicitMale) return explicitMale;

  // Prefer Indonesian voice even if gender isn't tagged
  if (idVoices.length > 0) {
    return idVoices[0];
  }

  return voices[0];
}
