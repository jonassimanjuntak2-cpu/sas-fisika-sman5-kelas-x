export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export type CognitiveLevel = 'L1 (C1)' | 'L1 (C2)' | 'L2 (C3)' | 'L3 (C4)';

export type MaterialGroup =
  | 'Kelompok A – Besaran, Satuan, dan Pengukuran'
  | 'Kelompok B – Kinematika';

export type SubMaterial =
  | 'Submateri 1: Besaran dan Satuan'
  | 'Submateri 2: Pengukuran'
  | 'Submateri 3: Angka Penting'
  | 'Submateri 4: Jarak, Perpindahan, dan Gerak Lurus';

export interface TableStimulus {
  kind: 'table';
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface VernierStimulus {
  kind: 'vernier';
  title: string;
  caption: string;
  mainCm: number; // e.g., 2.4 cm (multiple of 0.1)
  vernierIndex: number; // 0..9
  precisionCm: number; // 0.01
  objectLabel?: string;
}

export interface MicrometerStimulus {
  kind: 'micrometer';
  title: string;
  caption: string;
  readings: {
    label: string;
    valueMm: number; // e.g., 4.73
    precisionMm: number; // 0.01
  }[];
}

export interface RulerStimulus {
  kind: 'ruler';
  title: string;
  caption: string;
  startCm: number;
  endCm: number;
  objectLabel: string;
}

export interface KinematicsDiagramStimulus {
  kind: 'kinematics';
  diagramType:
    | 'path-linear'
    | 'circular-3x'
    | 'compass-4-vectors'
    | 'square-track'
    | 'two-cars-meeting'
    | 'runway-takeoff'
    | 'vertical-up'
    | 'vertical-down';
  title: string;
  caption: string;
  params: Record<string, number | string>;
}

export interface CaseTextStimulus {
  kind: 'case-text';
  title: string;
  body: string;
}

export type StimulusSpec =
  | TableStimulus
  | VernierStimulus
  | MicrometerStimulus
  | RulerStimulus
  | KinematicsDiagramStimulus
  | CaseTextStimulus;

export interface OptionItem {
  key: OptionKey;
  text: string;
}

export interface DiscussionSpec {
  konsepFisika: string;
  landasanTeoretis: string;
  highlightsRumus: { label: string; formula: string }[];
  diketahui: string[];
  ditanyakan: string;
  penyelesaianSistematis: string[];
  analisisOpsi: Record<OptionKey, string>;
  kesimpulan: string;
  catatanPenting: string[];
}

export interface Question {
  number: number;
  group: MaterialGroup;
  subMaterial: SubMaterial;
  topic: string;
  indicator: string;
  cognitiveLevel: CognitiveLevel;
  stimulus?: StimulusSpec;
  prompt: string;
  options: OptionItem[];
  correctAnswer: OptionKey;
  discussion: DiscussionSpec;
}

export interface StudentProfile {
  fullName: string;
  className: string;
}

export type QuizStatus = 'login' | 'in_progress' | 'submitted';

export interface QuizProgress {
  student: StudentProfile | null;
  status: QuizStatus;
  currentQuestionNumber: number;
  answers: Record<number, OptionKey>;
  updatedAt: string;
}

export interface CategorySummary {
  group: MaterialGroup;
  total: number;
  correct: number;
  wrong: number;
  blank: number;
  percentage: number;
}

export interface EvaluationResult {
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  blankCount: number;
  finalScore: number;
  successRate: number;
  categorySummaries: CategorySummary[];
}
