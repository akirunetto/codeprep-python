export type ThemeMode = 'light' | 'dark';

export type ViewMode = 'dashboard' | 'module' | 'lab' | 'cbt';

export type ModuleTabId = 'konsep' | 'tracing' | 'latihan';

export interface TraceVariable {
  name: string;
  value: string;
  type: string;
  address?: string;
  changed?: boolean;
}

export interface TraceStep {
  line: number;
  variables: TraceVariable[];
  output: string[];
  note: string;
}

export interface TracingCase {
  id: string;
  title: string;
  description: string;
  question: string;
  expectedOutput: string;
  logicSummary: string;
  isExamPattern?: boolean;
  lines: string[];
  steps: TraceStep[];
}

export type ModuleIconName =
  | 'Terminal'
  | 'GitFork'
  | 'Database'
  | 'Repeat'
  | 'Boxes'
  | 'Cpu';

export interface ComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface AnalogyCard {
  title: string;
  concept: string;
  description: string;
}

export interface CodeExample {
  id: string;
  title: string;
  description: string;
  code: string;
  expectedOutput: string;
  usesInput?: boolean;
  sampleInputs?: string[];
}

export interface ExamPitfall {
  id: string;
  title: string;
  wrongCode: string;
  rightCode: string;
  explanation: string;
}

export interface ConceptSection {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: { label?: string; text: string }[];
  orderedList?: { label?: string; text: string }[];
  table?: ComparisonTable;
  analogy?: AnalogyCard;
}

export interface QuickSummaryItem {
  label: string;
  detail: string;
  code?: string;
}

export interface PythonModule {
  id: string;
  number: number;
  shortTitle: string;
  title: string;
  subtitle: string;
  estimatedTime: string;
  iconName: ModuleIconName;
  quickSummary: QuickSummaryItem[];
  sections: ConceptSection[];
  examples: CodeExample[];
  pitfalls: ExamPitfall[];
  tracingCases: TracingCase[];
}

export type LabCategory = 'in-class' | 'homework';

export interface LabExercise {
  id: string;
  moduleNumber: number;
  moduleTitle: string;
  category: LabCategory;
  isCapstone?: boolean;
  title: string;
  summary: string;
  requirements: string[];
  starterCode: string;
  hints: string[];
  solutionCode: string;
  sampleInputs?: string[];
}

export type ExamTopic =
  | 'Flowchart & Pseudocode'
  | 'Python Basics & Operators'
  | 'Conditional Selection'
  | 'Collections (List, Tuple, Dict)'
  | 'Looping & Iteration'
  | 'Functions & Lambda'
  | 'Object-Oriented Programming';

export interface ExamOption {
  letter: 'A' | 'B' | 'C' | 'D' | 'E';
  text: string;
}

export interface ExamQuestion {
  number: number;
  topicTag: string;
  topic: ExamTopic;
  prompt: string;
  code?: string;
  codeLanguage?: 'python' | 'text';
  promptAfterCode?: string;
  options: ExamOption[];
  correctLetter: 'A' | 'B' | 'C' | 'D' | 'E';
  explanation: string;
  testableCode?: string;
}

export interface UasTopicMapItem {
  id: string;
  title: string;
  summary: string;
  targetView: 'module' | 'cbt';
  moduleId?: string;
  cbtTopic?: ExamTopic;
}

export interface DrillMcqOption {
  text: string;
  isCorrect: boolean;
}

export interface DrillMcqVariant {
  id: string;
  type: 'mcq';
  title: string;
  question: string;
  code?: string;
  codeLanguage?: 'python' | 'text';
  questionAfterCode?: string;
  options: DrillMcqOption[];
  explanation: string;
  testableCode?: string;
}

export type DrillFillSegment =
  | { type: 'code'; text: string }
  | {
      type: 'blank';
      id: string;
      answers: string[];
      placeholder: string;
      widthCh?: number;
      hint: string;
      explanation: string;
    };

export interface DrillFillVariant {
  id: string;
  type: 'fill';
  title: string;
  instruction: string;
  segments: DrillFillSegment[];
  testableCode?: string;
}

export type DrillVariant = DrillMcqVariant | DrillFillVariant;

export interface DrillLevel {
  level: number;
  difficulty: 'Pemula' | 'Dasar' | 'Menengah' | 'Sulit' | 'Sangat Sulit' | 'BOSS UAS';
  topic: string;
  variants: DrillVariant[];
}

export interface PackageQuestion {
  id: string;
  packageId: 1 | 2 | 3 | 4 | 5;
  level: number;
  difficulty: DrillLevel['difficulty'];
  topicTag: string;
  examTopic: ExamTopic;
  title: string;
  prompt: string;
  code?: string;
  codeLanguage?: 'python' | 'text';
  promptAfterCode?: string;
  options: DrillMcqOption[];
  explanation: string;
  testableCode?: string;
}

export interface QuestionPackage {
  id: 1 | 2 | 3 | 4 | 5;
  name: string;
  subtitle: string;
  questions: PackageQuestion[];
}
