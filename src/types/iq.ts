export type Language = 'en' | 'hi';

export type CognitiveDomain =
  | 'pattern'
  | 'numerical'
  | 'spatial'
  | 'verbal'
  | 'analytical';

export interface BilingualText {
  en: string;
  hi: string;
}

export type VisualSpec =
  | { kind: 'matrix-shape-dots' }
  | { kind: 'matrix-arrow-rot' }
  | { kind: 'matrix-xor-grid' }
  | { kind: 'seq-polygon-sides' }
  | { kind: 'matrix-bars' }
  | { kind: 'analogy-nested' }
  | { kind: 'number-triads' }
  | { kind: 'cube-net' }
  | { kind: 'mirror-flag' }
  | { kind: 'rotate-l-shape' }
  | { kind: 'iso-blocks' }
  | { kind: 'paper-fold' }
  | { kind: 'count-triangles' }
  | {
      kind: 'option-shape-dots';
      shape: 'circle' | 'triangle' | 'square';
      dots: number;
    }
  | {
      kind: 'option-arrow';
      angle: number;
    }
  | {
      kind: 'option-xor-cell';
      cells: [boolean, boolean, boolean, boolean]; // TL, TR, BL, BR
    }
  | {
      kind: 'option-polygon';
      sides: number;
      filled: boolean;
    }
  | {
      kind: 'option-bars';
      v: number;
      h: number;
    }
  | {
      kind: 'option-nested';
      outer: 'triangle' | 'diamond' | 'square';
      outerFilled: boolean;
      inner: 'diamond' | 'triangle' | 'circle';
      innerFilled: boolean;
    }
  | {
      kind: 'option-mirror-flag';
      flipX: boolean;
      flipY: boolean;
      dotPos: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
    }
  | {
      kind: 'option-rotate-l';
      angle: number;
      mirrored?: boolean;
    }
  | {
      kind: 'option-paper-holes';
      holes: [boolean, boolean, boolean, boolean]; // TL, TR, BL, BR
      countPerCorner?: number;
      pattern: 'four-center' | 'two-top' | 'two-left' | 'one-center';
    };

export interface QuestionOption {
  id: 'A' | 'B' | 'C' | 'D';
  label: BilingualText;
  visual?: VisualSpec;
}

export interface IQQuestion {
  id: number;
  domain: CognitiveDomain;
  marks: number;
  prompt: BilingualText;
  visual?: VisualSpec;
  options: [QuestionOption, QuestionOption, QuestionOption, QuestionOption];
  correctOptionId: 'A' | 'B' | 'C' | 'D';
  explanation: BilingualText;
}

export type TestMode = 'timed' | 'untimed';

export interface DomainStat {
  domain: CognitiveDomain;
  correct: number;
  total: number;
  earnedMarks: number;
  maxMarks: number;
}

export interface AttemptRecord {
  id: string;
  completedAt: string;
  mode: TestMode;
  totalMarks: number;
  maxMarks: number;
  correctCount: number;
  wrongCount: number;
  skippedCount: number;
  estimatedIQ: number;
  durationSeconds: number;
  answers: Record<number, 'A' | 'B' | 'C' | 'D'>;
  domainStats: DomainStat[];
}
