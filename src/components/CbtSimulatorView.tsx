import { useState, useEffect, useMemo } from 'react';
import {
  ClipboardCheck,
  Clock,
  Flag,
  CheckCircle2,
  XCircle,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Play,
  Trophy,
  BookOpen,
  Pause,
  TerminalSquare,
  Shuffle,
} from 'lucide-react';
import type { DrillLevel, ExamQuestion, ExamTopic } from '../types/curriculum';
import {
  QUESTION_PACKAGES,
  buildRandomizedQuizSet,
  type QuizPackageChoice,
} from '../data/questionPackagesData';
import { readStorage, writeStorage } from '../utils/storage';
import PythonCodeBlock from './PythonCodeBlock';
import PythonPlayground from './PythonPlayground';
import DrillArena from './DrillArena';

type CbtMode = 'drill' | 'practice' | 'exam';

const DEFAULT_EXAM_SECONDS = 25 * 60; // 25 menit untuk 15 soal UAS
const STORAGE_LAST_PRACTICE_IDS = 'codeprep_python_last_practice_ids_v1';
const STORAGE_LAST_EXAM_IDS = 'codeprep_python_last_exam_ids_v1';

function formatTimer(totalSec: number): string {
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function renderInlineCodeText(text: string, isDarkHighlight = false) {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return (
        <code
          key={idx}
          className={`mx-0.5 rounded px-1.5 py-0.5 font-mono text-[0.88em] ${
            isDarkHighlight
              ? 'bg-zinc-800 text-emerald-300'
              : 'bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-emerald-300'
          }`}
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

interface CbtSimulatorViewProps {
  topics: ExamTopic[];
  drillLevels: DrillLevel[];
  solvedDrillLevels: number[];
  onMarkDrillLevelSolved: (level: number) => void;
  onResetDrillLevels: () => void;
  bestScore: number | null;
  onSaveBestScore: (score: number) => void;
  initialTopicFilter?: ExamTopic | 'all';
}

export default function CbtSimulatorView({
  topics,
  drillLevels,
  solvedDrillLevels,
  onMarkDrillLevelSolved,
  onResetDrillLevels,
  bestScore,
  onSaveBestScore,
  initialTopicFilter = 'all',
}: CbtSimulatorViewProps) {
  const [mode, setMode] = useState<CbtMode>(
    initialTopicFilter !== 'all' ? 'practice' : 'drill'
  );
  const [topicFilter, setTopicFilter] = useState<ExamTopic | 'all'>(initialTopicFilter);

  // Practice mode randomized package state (always freshly randomized on refresh)
  const [practicePkgChoice, setPracticePkgChoice] = useState<QuizPackageChoice>('mix');
  const [practiceSet, setPracticeSet] = useState<{
    questions: ExamQuestion[];
    sourceIds: string[];
    label: string;
  }>(() => {
    const prevIds = readStorage<string[]>(STORAGE_LAST_PRACTICE_IDS, []);
    const built = buildRandomizedQuizSet('mix', prevIds, true);
    writeStorage(STORAGE_LAST_PRACTICE_IDS, built.sourceIds);
    return built;
  });

  // Exam mode randomized package state (always freshly randomized on refresh & re-attempt)
  const [examPkgChoice, setExamPkgChoice] = useState<QuizPackageChoice>('mix');
  const [examSet, setExamSet] = useState<{
    questions: ExamQuestion[];
    sourceIds: string[];
    label: string;
  }>(() => {
    const prevIds = readStorage<string[]>(STORAGE_LAST_EXAM_IDS, []);
    const built = buildRandomizedQuizSet('mix', prevIds, true);
    writeStorage(STORAGE_LAST_EXAM_IDS, built.sourceIds);
    return built;
  });

  useEffect(() => {
    setTopicFilter(initialTopicFilter);
    setCurrentIndex(0);
    if (initialTopicFilter !== 'all') {
      setMode('practice');
    }
  }, [initialTopicFilter]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [practiceAnswers, setPracticeAnswers] = useState<Record<number, string>>({});
  const [practiceChecked, setPracticeChecked] = useState<Record<number, boolean>>({});
  const [sandboxQuestionNum, setSandboxQuestionNum] = useState<number | null>(null);

  const [examStarted, setExamStarted] = useState(false);
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [examAnswers, setExamAnswers] = useState<Record<number, string>>({});
  const [examFlags, setExamFlags] = useState<Record<number, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(DEFAULT_EXAM_SECONDS);
  const [timerPaused, setTimerPaused] = useState(false);

  const activeList = useMemo(() => {
    if (mode === 'exam') return examSet.questions;
    if (topicFilter === 'all') return practiceSet.questions;
    return practiceSet.questions.filter((q) => q.topic === topicFilter);
  }, [mode, topicFilter, practiceSet.questions, examSet.questions]);

  const safeIdx = Math.min(currentIndex, Math.max(0, activeList.length - 1));
  const currentQ = activeList[safeIdx];

  // Countdown timer in Exam Mode
  useEffect(() => {
    if (mode !== 'exam' || !examStarted || examSubmitted || timerPaused) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [mode, examStarted, examSubmitted, timerPaused]);

  // Auto-submit when timer hits 0
  useEffect(() => {
    if (mode === 'exam' && examStarted && !examSubmitted && secondsLeft === 0) {
      handleSubmitExam();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, mode, examStarted, examSubmitted]);

  const handleSwitchMode = (nextMode: CbtMode) => {
    setMode(nextMode);
    setCurrentIndex(0);
    setSandboxQuestionNum(null);
  };

  const handleRandomizePracticeSet = (nextChoice: QuizPackageChoice = practicePkgChoice) => {
    setPracticePkgChoice(nextChoice);
    const built = buildRandomizedQuizSet(nextChoice, practiceSet.sourceIds, true);
    writeStorage(STORAGE_LAST_PRACTICE_IDS, built.sourceIds);
    setPracticeSet(built);
    setPracticeAnswers({});
    setPracticeChecked({});
    setCurrentIndex(0);
    setSandboxQuestionNum(null);
  };

  const handleStartExam = (nextChoice: QuizPackageChoice = examPkgChoice) => {
    setExamPkgChoice(nextChoice);
    const built = buildRandomizedQuizSet(nextChoice, examSet.sourceIds, true);
    writeStorage(STORAGE_LAST_EXAM_IDS, built.sourceIds);
    setExamSet(built);
    setExamAnswers({});
    setExamFlags({});
    setSecondsLeft(DEFAULT_EXAM_SECONDS);
    setTimerPaused(false);
    setExamSubmitted(false);
    setExamStarted(true);
    setCurrentIndex(0);
    setSandboxQuestionNum(null);
  };

  const handleSubmitExam = () => {
    setExamSubmitted(true);
    setTimerPaused(true);
    const score = examSet.questions.reduce((acc, q) => {
      return acc + (examAnswers[q.number] === q.correctLetter ? 1 : 0);
    }, 0);
    onSaveBestScore(score);
  };

  const examScore = useMemo(() => {
    return examSet.questions.reduce(
      (acc, q) => acc + (examAnswers[q.number] === q.correctLetter ? 1 : 0),
      0
    );
  }, [examSet.questions, examAnswers]);

  const examTopicBreakdown = useMemo(() => {
    return topics.map((t) => {
      const qs = examSet.questions.filter((q) => q.topic === t);
      const correct = qs.filter((q) => examAnswers[q.number] === q.correctLetter).length;
      return { topic: t, total: qs.length, correct };
    });
  }, [topics, examSet.questions, examAnswers]);

  const practiceCheckedCount = activeList.filter((q) => !!practiceChecked[q.number]).length;
  const practiceCorrectCount = activeList.filter(
    (q) => practiceChecked[q.number] && practiceAnswers[q.number] === q.correctLetter
  ).length;
  const isPracticeSetFinished =
    mode === 'practice' &&
    activeList.length > 0 &&
    practiceCheckedCount === activeList.length;

  return (
    <div className="animate-tab-enter space-y-6">
      {/* Top Header + Mode Switcher */}
      <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs sm:p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-zinc-950 text-amber-400 shadow-xs dark:bg-amber-950/60">
              <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[11px] font-bold text-zinc-700 uppercase dark:bg-zinc-800 dark:text-zinc-300">
                  5 Paket Bank Soal · 75 Soal Orisinal
                </span>
                {bestScore !== null && (
                  <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                    <Trophy className="h-3 w-3" aria-hidden="true" />
                    Best CBT: {bestScore}/15
                  </span>
                )}
              </div>
              <h2 className="mt-1 text-xl font-extrabold tracking-tight text-zinc-950 sm:text-2xl dark:text-white">
                Drill Exam &amp; UAS CBT Simulator
              </h2>
              <p className="mt-0.5 text-xs text-zinc-600 sm:text-sm dark:text-zinc-400">
                5 paket soal berbeda yang otomatis teracak setiap refresh dan selesai mengerjakan di Drill Exam, Latihan Soal, maupun Simulasi Ujian.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleSwitchMode('drill')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                mode === 'drill'
                  ? 'bg-zinc-950 text-white shadow-xs dark:bg-emerald-600'
                  : 'border border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200'
              }`}
            >
              <Shuffle className="h-4 w-4" aria-hidden="true" />
              Drill Exam Acak (15 Level)
            </button>
            <button
              type="button"
              onClick={() => handleSwitchMode('practice')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                mode === 'practice'
                  ? 'bg-zinc-950 text-white shadow-xs dark:bg-emerald-600'
                  : 'border border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200'
              }`}
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              Latihan 5 Paket
            </button>
            <button
              type="button"
              onClick={() => handleSwitchMode('exam')}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                mode === 'exam'
                  ? 'bg-zinc-950 text-white shadow-xs dark:bg-amber-500 dark:text-zinc-950'
                  : 'border border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200'
              }`}
            >
              <Clock className="h-4 w-4" aria-hidden="true" />
              Simulasi Ujian (Timer)
            </button>
          </div>
        </div>

        {/* Package Selector & Topic Filter for Practice Mode */}
        {mode === 'practice' && (
          <div className="mt-4 space-y-3 border-t border-zinc-100 pt-4 dark:border-zinc-800">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-1 text-xs font-bold text-zinc-500 dark:text-zinc-400">
                  Pilih Paket:
                </span>
                <button
                  type="button"
                  onClick={() => handleRandomizePracticeSet('mix')}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                    practicePkgChoice === 'mix'
                      ? 'bg-zinc-950 text-white dark:bg-emerald-600'
                      : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300'
                  }`}
                >
                  Mix Acak (5 Paket)
                </button>
                {QUESTION_PACKAGES.map((pkg) => (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => handleRandomizePracticeSet(pkg.id)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                      practicePkgChoice === pkg.id
                        ? 'bg-zinc-950 text-white dark:bg-emerald-600'
                        : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300'
                    }`}
                    title={pkg.name}
                  >
                    Paket {pkg.id}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => handleRandomizePracticeSet(practicePkgChoice)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-zinc-50 px-3 py-1.5 text-xs font-bold text-zinc-900 transition-colors hover:bg-zinc-200 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
              >
                <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                Acak Ulang Set Soal
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-bold text-zinc-500 dark:text-zinc-400">
                Filter Topik:
              </span>
              <button
                type="button"
                onClick={() => {
                  setTopicFilter('all');
                  setCurrentIndex(0);
                }}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                  topicFilter === 'all'
                    ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300'
                }`}
              >
                Semua ({practiceSet.questions.length})
              </button>
              {topics.map((t) => {
                const count = practiceSet.questions.filter((q) => q.topic === t).length;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      setTopicFilter(t);
                      setCurrentIndex(0);
                    }}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                      topicFilter === t
                        ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950'
                        : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300'
                    }`}
                  >
                    {t} ({count})
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* DRILL EXAM MODE (Level 1-15 Varied & Randomized) */}
      {mode === 'drill' && (
        <DrillArena
          levels={drillLevels}
          solvedLevels={solvedDrillLevels}
          onMarkLevelSolved={onMarkDrillLevelSolved}
          onResetLevels={onResetDrillLevels}
        />
      )}

      {/* PRACTICE COMPLETION BANNER */}
      {isPracticeSetFinished && (
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-emerald-300 bg-emerald-50 p-5 sm:flex-row sm:items-center dark:border-emerald-800 dark:bg-emerald-950/40">
          <div>
            <div className="flex items-center gap-2 text-base font-extrabold text-emerald-950 dark:text-emerald-100">
              <Trophy className="h-5 w-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span>
                Latihan Selesai! Skor: {practiceCorrectCount}/{activeList.length} (
                {Math.round((practiceCorrectCount / activeList.length) * 100)}%)
              </span>
            </div>
            <p className="mt-1 text-xs text-emerald-900 sm:text-sm dark:text-emerald-200">
              Siap lanjut dengan kombinasi soal dan urutan pilihan A–E yang diacak baru?
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleRandomizePracticeSet('mix')}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-zinc-800 dark:bg-emerald-600"
          >
            <Shuffle className="h-4 w-4" aria-hidden="true" />
            Acak Paket Soal Baru
          </button>
        </div>
      )}

      {/* EXAM MODE: Start Screen */}
      {mode === 'exam' && !examStarted && (
        <section className="rounded-2xl border border-zinc-200 bg-white p-6 text-center shadow-xs sm:p-10 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-950 text-amber-400 dark:bg-amber-950/60">
            <Clock className="h-7 w-7" aria-hidden="true" />
          </div>
          <h3 className="mt-4 text-xl font-extrabold text-zinc-950 dark:text-white">
            Simulasi Ujian CBT (5 Paket Acak · 25 Menit)
          </h3>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Setiap kali memulai atau mengulang simulasi, sistem mengacak <strong>15 soal pilihan ganda (A–E)</strong> beserta urutan opsi jawabannya dari 5 paket bank soal berbeda.
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => setExamPkgChoice('mix')}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                examPkgChoice === 'mix'
                  ? 'bg-zinc-950 text-white dark:bg-emerald-600'
                  : 'border border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200'
              }`}
            >
              Mix Acak (5 Paket)
            </button>
            {QUESTION_PACKAGES.map((pkg) => (
              <button
                key={pkg.id}
                type="button"
                onClick={() => setExamPkgChoice(pkg.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                  examPkgChoice === pkg.id
                    ? 'bg-zinc-950 text-white dark:bg-emerald-600'
                    : 'border border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200'
                }`}
              >
                Paket {pkg.id}
              </button>
            ))}
          </div>

          <div className="mt-6 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => handleStartExam(examPkgChoice)}
              className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-zinc-800 dark:bg-amber-500 dark:text-zinc-950 dark:hover:bg-amber-400"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              Mulai Simulasi Acak (25:00)
            </button>
          </div>
        </section>
      )}

      {/* EXAM MODE: Result & Review Page */}
      {mode === 'exam' && examStarted && examSubmitted && (
        <div className="space-y-6">
          <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="rounded-md bg-emerald-100 px-2.5 py-1 font-mono text-xs font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                  HASIL SIMULASI UAS · {examSet.label}
                </span>
                <h3 className="mt-2 text-2xl font-extrabold text-zinc-950 dark:text-white">
                  Skor Akhir: {examScore} / {examSet.questions.length} (
                  {Math.round((examScore / examSet.questions.length) * 100)}%)
                </h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  {examScore >= 13
                    ? 'Luar biasa! Penguasaan materi Python 9–14 sangat solid untuk UAS.'
                    : examScore >= 10
                      ? 'Cukup baik! Tinjau kembali pembahasan nomor yang keliru di bawah.'
                      : 'Masih perlu latihan ekstra. Pelajari kembali pembahasan tiap nomor dan coba paket acak baru.'}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleStartExam('mix')}
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-zinc-800 dark:bg-emerald-600"
                >
                  <Shuffle className="h-4 w-4" aria-hidden="true" />
                  Simulasi Baru (Acak Paket)
                </button>
                <button
                  type="button"
                  onClick={() => handleStartExam(examPkgChoice)}
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-xs font-bold text-zinc-800 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Acak Ulang Paket Ini
                </button>
              </div>
            </div>

            {/* Topic Breakdown */}
            <div className="mt-6 grid grid-cols-1 gap-3 border-t border-zinc-100 pt-5 sm:grid-cols-2 lg:grid-cols-4 dark:border-zinc-800">
              {examTopicBreakdown.map((item) => (
                <div
                  key={item.topic}
                  className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-3 dark:border-zinc-800 dark:bg-zinc-950/50"
                >
                  <div className="truncate text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                    {item.topic}
                  </div>
                  <div className="mt-1 font-mono text-base font-extrabold text-zinc-950 dark:text-white">
                    {item.correct}/{item.total} Benar
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Per-question Review */}
          <section className="space-y-4">
            <h4 className="text-lg font-bold text-zinc-950 dark:text-white">
              Review Jawaban &amp; Pembahasan Lengkap (1–{examSet.questions.length})
            </h4>
            {examSet.questions.map((q) => {
              const userAns = examAnswers[q.number];
              const isCorrect = userAns === q.correctLetter;
              return (
                <article
                  key={q.number}
                  className={`rounded-2xl border p-5 shadow-xs ${
                    isCorrect
                      ? 'border-emerald-200 bg-white dark:border-emerald-900/60 dark:bg-zinc-900'
                      : 'border-rose-200 bg-white dark:border-rose-900/60 dark:bg-zinc-900'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-zinc-950 px-2 py-0.5 font-mono text-xs font-bold text-white dark:bg-zinc-800">
                        Soal {q.number}
                      </span>
                      <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                        {q.topicTag}
                      </span>
                    </div>
                    {isCorrect ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Benar ({q.correctLetter})
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-bold text-rose-800 dark:bg-rose-950 dark:text-rose-300">
                        <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        {userAns ? `Jawabanmu: ${userAns}` : 'Tidak dijawab'} · Kunci:{' '}
                        {q.correctLetter}
                      </span>
                    )}
                  </div>

                  <p className="mt-2.5 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {renderInlineCodeText(q.prompt)}
                  </p>
                  {q.code && (
                    <div className="mt-2.5">
                      <PythonCodeBlock
                        code={q.code}
                        language={q.codeLanguage || 'python'}
                        compact
                      />
                    </div>
                  )}
                  {q.promptAfterCode && (
                    <p className="mt-2.5 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {renderInlineCodeText(q.promptAfterCode)}
                    </p>
                  )}

                  <div className="mt-3 space-y-1.5 text-xs">
                    {q.options.map((opt) => {
                      const isKey = opt.letter === q.correctLetter;
                      const isPicked = opt.letter === userAns;
                      return (
                        <div
                          key={opt.letter}
                          className={`rounded-lg border px-3 py-2 ${
                            isKey
                              ? 'border-emerald-300 bg-emerald-50 font-semibold text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200'
                              : isPicked
                                ? 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200'
                                : 'border-zinc-200 bg-zinc-50/50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950/30 dark:text-zinc-400'
                          }`}
                        >
                          <span className="mr-2 font-mono font-bold">{opt.letter}.</span>
                          <span>{renderInlineCodeText(opt.text)}</span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-3 rounded-xl bg-zinc-100 p-3 text-xs leading-relaxed text-zinc-800 dark:bg-zinc-800/80 dark:text-zinc-200">
                    <strong>Pembahasan: </strong>
                    {renderInlineCodeText(q.explanation)}
                  </div>
                </article>
              );
            })}
          </section>
        </div>
      )}

      {/* ACTIVE QUESTION RUNNER (Practice Mode OR Active Exam Mode) */}
      {(mode === 'practice' || (mode === 'exam' && examStarted && !examSubmitted)) &&
        currentQ && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Main Question Card */}
            <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs sm:p-6 lg:col-span-8 dark:border-zinc-800 dark:bg-zinc-900">
              {/* Top Question Meta */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 pb-4 dark:border-zinc-800">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-zinc-950 px-2.5 py-1 font-mono text-xs font-bold text-white dark:bg-emerald-600">
                    SOAL {currentQ.number}
                  </span>
                  <span className="rounded-lg bg-zinc-100 px-2.5 py-1 text-xs font-semibold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                    {currentQ.topicTag}
                  </span>
                  <span className="rounded-lg border border-zinc-200 px-2 py-0.5 font-mono text-[11px] font-medium text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
                    {mode === 'practice' ? practiceSet.label : examSet.label}
                  </span>
                </div>

                {mode === 'exam' ? (
                  <button
                    type="button"
                    onClick={() =>
                      setExamFlags((prev) => ({
                        ...prev,
                        [currentQ.number]: !prev[currentQ.number],
                      }))
                    }
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-colors ${
                      examFlags[currentQ.number]
                        ? 'bg-amber-100 text-amber-900 ring-1 ring-amber-300 dark:bg-amber-950 dark:text-amber-300'
                        : 'border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                    }`}
                  >
                    <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                    {examFlags[currentQ.number] ? 'Ditandai Ragu-ragu' : 'Tandai Ragu-ragu'}
                  </button>
                ) : (
                  <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    {safeIdx + 1} / {activeList.length}
                  </span>
                )}
              </div>

              {/* Prompt + Code */}
              <div className="mt-4 space-y-3">
                <p className="text-sm leading-relaxed font-medium text-zinc-900 sm:text-base dark:text-zinc-100">
                  {renderInlineCodeText(currentQ.prompt)}
                </p>

                {currentQ.code && (
                  <PythonCodeBlock
                    code={currentQ.code}
                    language={currentQ.codeLanguage || 'python'}
                    showLineNumbers
                    showCopy
                  />
                )}

                {currentQ.promptAfterCode && (
                  <p className="text-sm leading-relaxed font-medium text-zinc-900 sm:text-base dark:text-zinc-100">
                    {renderInlineCodeText(currentQ.promptAfterCode)}
                  </p>
                )}
              </div>

              {/* Options A-E */}
              <div className="mt-5 space-y-2.5">
                {currentQ.options.map((opt) => {
                  const selectedLetter =
                    mode === 'practice'
                      ? practiceAnswers[currentQ.number]
                      : examAnswers[currentQ.number];
                  const isSelected = selectedLetter === opt.letter;
                  const isCheckedPractice =
                    mode === 'practice' && !!practiceChecked[currentQ.number];
                  const isRightOption = opt.letter === currentQ.correctLetter;

                  let optionStyle =
                    'border-zinc-200 bg-white text-zinc-800 hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950/50 dark:text-zinc-200 dark:hover:border-zinc-600';

                  if (isCheckedPractice) {
                    if (isRightOption) {
                      optionStyle =
                        'border-emerald-400 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-300 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-100';
                    } else if (isSelected && !isRightOption) {
                      optionStyle =
                        'border-rose-400 bg-rose-50 text-rose-950 ring-1 ring-rose-300 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-100';
                    }
                  } else if (isSelected) {
                    optionStyle =
                      'border-zinc-950 bg-zinc-950 text-white dark:border-emerald-500 dark:bg-emerald-600';
                  }

                  return (
                    <button
                      key={opt.letter}
                      type="button"
                      onClick={() => {
                        if (mode === 'practice') {
                          setPracticeAnswers((prev) => ({
                            ...prev,
                            [currentQ.number]: opt.letter,
                          }));
                          setPracticeChecked((prev) => ({
                            ...prev,
                            [currentQ.number]: false,
                          }));
                        } else {
                          setExamAnswers((prev) => ({
                            ...prev,
                            [currentQ.number]: opt.letter,
                          }));
                        }
                      }}
                      className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition-all ${optionStyle}`}
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold ${
                          isSelected && !isCheckedPractice
                            ? 'bg-white text-zinc-950'
                            : 'bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200'
                        }`}
                      >
                        {opt.letter}
                      </span>
                      <span className="leading-relaxed">
                        {renderInlineCodeText(
                          opt.text,
                          isSelected && !isCheckedPractice
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Practice Mode Action & Step-by-Step Explanation */}
              {mode === 'practice' && (
                <div className="mt-5 space-y-4 border-t border-zinc-100 pt-4 dark:border-zinc-800">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={!practiceAnswers[currentQ.number]}
                        onClick={() =>
                          setPracticeChecked((prev) => ({
                            ...prev,
                            [currentQ.number]: true,
                          }))
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-45 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                      >
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        Periksa Jawaban
                      </button>

                      {currentQ.testableCode && (
                        <button
                          type="button"
                          onClick={() =>
                            setSandboxQuestionNum((prev) =>
                              prev === currentQ.number ? null : currentQ.number
                            )
                          }
                          className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
                        >
                          <TerminalSquare className="h-3.5 w-3.5" aria-hidden="true" />
                          {sandboxQuestionNum === currentQ.number
                            ? 'Tutup Pyodide'
                            : 'Uji Kode di Pyodide'}
                        </button>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={safeIdx === 0}
                        onClick={() => {
                          setCurrentIndex((i) => Math.max(0, i - 1));
                          setSandboxQuestionNum(null);
                        }}
                        className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 px-3 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-100 disabled:opacity-40 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        Sebelumnya
                      </button>
                      <button
                        type="button"
                        disabled={safeIdx >= activeList.length - 1}
                        onClick={() => {
                          setCurrentIndex((i) => Math.min(activeList.length - 1, i + 1));
                          setSandboxQuestionNum(null);
                        }}
                        className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 px-3 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-100 disabled:opacity-40 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
                      >
                        Berikutnya
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {practiceChecked[currentQ.number] && (
                    <div
                      className={`rounded-xl border p-4 text-sm ${
                        practiceAnswers[currentQ.number] === currentQ.correctLetter
                          ? 'border-emerald-200 bg-emerald-50/80 text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-100'
                          : 'border-rose-200 bg-rose-50/80 text-rose-950 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-100'
                      }`}
                    >
                      <div className="flex items-center gap-2 font-bold">
                        {practiceAnswers[currentQ.number] === currentQ.correctLetter ? (
                          <>
                            <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600 dark:text-emerald-400" />
                            <span>Jawaban Benar! (Kunci: {currentQ.correctLetter})</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="h-4.5 w-4.5 text-rose-600 dark:text-rose-400" />
                            <span>
                              Belum tepat. Kunci jawaban adalah {currentQ.correctLetter}.
                            </span>
                          </>
                        )}
                      </div>
                      <p className="mt-2 text-xs leading-relaxed sm:text-sm">
                        <strong>Pembahasan: </strong>
                        {renderInlineCodeText(currentQ.explanation)}
                      </p>
                    </div>
                  )}

                  {sandboxQuestionNum === currentQ.number && currentQ.testableCode && (
                    <PythonPlayground
                      key={`cbt-sandbox-${currentQ.number}-${practiceSet.sourceIds[safeIdx] || ''}`}
                      title={`Verifikasi Soal ${currentQ.number} dengan Pyodide`}
                      initialCode={currentQ.testableCode}
                      minHeightClass="min-h-[150px]"
                    />
                  )}
                </div>
              )}

              {/* Exam Mode Prev / Next */}
              {mode === 'exam' && (
                <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4 dark:border-zinc-800">
                  <button
                    type="button"
                    disabled={safeIdx === 0}
                    onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 px-3.5 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-100 disabled:opacity-40 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Nomor Sebelumnya
                  </button>
                  <button
                    type="button"
                    disabled={safeIdx >= activeList.length - 1}
                    onClick={() =>
                      setCurrentIndex((i) => Math.min(activeList.length - 1, i + 1))
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2 text-xs font-bold text-white hover:bg-zinc-800 disabled:opacity-40 dark:bg-zinc-100 dark:text-zinc-950"
                  >
                    Nomor Berikutnya
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </section>

            {/* Right Sidebar: Navigator & Timer */}
            <aside className="space-y-4 lg:col-span-4">
              {mode === 'exam' && (
                <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-wide text-zinc-500 uppercase dark:text-zinc-400">
                      Sisa Waktu Ujian
                    </span>
                    <button
                      type="button"
                      onClick={() => setTimerPaused((p) => !p)}
                      className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1 text-[11px] font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    >
                      {timerPaused ? (
                        <>
                          <Play className="h-3 w-3" aria-hidden="true" /> Lanjut
                        </>
                      ) : (
                        <>
                          <Pause className="h-3 w-3" aria-hidden="true" /> Jeda
                        </>
                      )}
                    </button>
                  </div>
                  <div
                    className={`mt-2 font-mono text-3xl font-extrabold ${
                      secondsLeft <= 180
                        ? 'text-rose-600 dark:text-rose-400'
                        : 'text-zinc-950 dark:text-white'
                    }`}
                  >
                    {formatTimer(secondsLeft)}
                  </div>
                  <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                    Terjawab: {Object.keys(examAnswers).length} / {examSet.questions.length} soal
                  </p>
                </div>
              )}

              <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
                <h4 className="text-xs font-bold tracking-wide text-zinc-500 uppercase dark:text-zinc-400">
                  Navigasi Nomor Soal
                </h4>
                <div className="mt-3 grid grid-cols-5 gap-2">
                  {activeList.map((q, idx) => {
                    const isCurrent = idx === safeIdx;
                    const isAnswered =
                      mode === 'practice'
                        ? !!practiceAnswers[q.number]
                        : !!examAnswers[q.number];
                    const isCheckedRight =
                      mode === 'practice' &&
                      practiceChecked[q.number] &&
                      practiceAnswers[q.number] === q.correctLetter;
                    const isCheckedWrong =
                      mode === 'practice' &&
                      practiceChecked[q.number] &&
                      practiceAnswers[q.number] !== q.correctLetter;
                    const isFlagged = mode === 'exam' && !!examFlags[q.number];

                    let btnClass =
                      'border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300';
                    if (isCurrent) {
                      btnClass =
                        'border-zinc-950 bg-zinc-950 text-white ring-2 ring-zinc-300 dark:border-emerald-500 dark:bg-emerald-600 dark:ring-emerald-900';
                    } else if (isFlagged) {
                      btnClass =
                        'border-amber-400 bg-amber-100 text-amber-950 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-200';
                    } else if (isCheckedRight) {
                      btnClass =
                        'border-emerald-300 bg-emerald-100 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950 dark:text-emerald-300';
                    } else if (isCheckedWrong) {
                      btnClass =
                        'border-rose-300 bg-rose-100 text-rose-900 dark:border-rose-800 dark:bg-rose-950 dark:text-rose-300';
                    } else if (isAnswered) {
                      btnClass =
                        'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300';
                    }

                    return (
                      <button
                        key={q.number}
                        type="button"
                        onClick={() => {
                          setCurrentIndex(idx);
                          setSandboxQuestionNum(null);
                        }}
                        className={`flex h-10 items-center justify-center rounded-xl border font-mono text-xs font-bold transition-all ${btnClass}`}
                      >
                        {q.number}
                      </button>
                    );
                  })}
                </div>

                {mode === 'exam' && (
                  <button
                    type="button"
                    onClick={handleSubmitExam}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-emerald-700"
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Kumpulkan &amp; Lihat Skor
                  </button>
                )}
              </div>
            </aside>
          </div>
        )}
    </div>
  );
}
