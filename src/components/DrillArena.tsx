import { useState, useEffect, useMemo } from 'react';
import {
  Trophy,
  CheckCircle2,
  XCircle,
  Sparkles,
  RotateCcw,
  ArrowRight,
  ArrowLeft,
  Flame,
  Lightbulb,
  Shuffle,
  TerminalSquare,
} from 'lucide-react';
import type { DrillFillSegment, DrillLevel } from '../types/curriculum';
import { readStorage, writeStorage } from '../utils/storage';
import {
  normalizeAnswer,
  withMcqOptions,
  serializeQuestionRef,
  type HydratedDrillVariant,
  type QuestionRef,
} from '../utils/quizState';
import PythonCodeBlock from './PythonCodeBlock';
import PythonPlayground from './PythonPlayground';

const DRILL_STORAGE_KEY = 'codeprep_python_drill_exam_v1';

interface SavedDrillState {
  attemptNumber: number;
  currentLevelNum: number;
  variantRefs: Record<number, QuestionRef>;
  fillInputs: Record<number, Record<string, string>>;
  mcqSelections: Record<number, string | null>;
  checkedMap: Record<number, boolean>;
}

function prepareVariant(
  levelObj: DrillLevel,
  prevVariantId: string | null = null
): HydratedDrillVariant {
  const pool = levelObj.variants || [];
  const candidates =
    prevVariantId && pool.length > 1
      ? pool.filter((v) => v.id !== prevVariantId)
      : pool;
  const picked = candidates[Math.floor(Math.random() * candidates.length)] || pool[0];
  return withMcqOptions(picked);
}

function buildInitialExamMap(
  levels: DrillLevel[],
  prevMap: Record<number, HydratedDrillVariant> | null = null
): Record<number, HydratedDrillVariant> {
  const map: Record<number, HydratedDrillVariant> = {};
  levels.forEach((lvl) => {
    const prevId = prevMap?.[lvl.level]?.id || null;
    map[lvl.level] = prepareVariant(lvl, prevId);
  });
  return map;
}

function loadInitialDrillState(levels: DrillLevel[]) {
  const saved = readStorage<Partial<SavedDrillState> | null>(DRILL_STORAGE_KEY, null);
  if (saved && saved.variantRefs && typeof saved.variantRefs === 'object') {
    const hydratedMap: Record<number, HydratedDrillVariant> = {};
    levels.forEach((lvl) => {
      const ref = saved.variantRefs?.[lvl.level];
      const match = ref ? lvl.variants.find((v) => v.id === ref.id) : null;
      hydratedMap[lvl.level] = match
        ? withMcqOptions(match, ref?.optionOrder || null)
        : prepareVariant(lvl);
    });

    const validLevel = levels.some((l) => l.level === saved.currentLevelNum)
      ? (saved.currentLevelNum as number)
      : 1;

    return {
      attemptNumber: typeof saved.attemptNumber === 'number' ? saved.attemptNumber : 1,
      currentLevelNum: validLevel,
      activeVariants: hydratedMap,
      fillInputs:
        saved.fillInputs && typeof saved.fillInputs === 'object' ? saved.fillInputs : {},
      mcqSelections:
        saved.mcqSelections && typeof saved.mcqSelections === 'object'
          ? saved.mcqSelections
          : {},
      checkedMap:
        saved.checkedMap && typeof saved.checkedMap === 'object' ? saved.checkedMap : {},
    };
  }

  return {
    attemptNumber: 1,
    currentLevelNum: 1,
    activeVariants: buildInitialExamMap(levels),
    fillInputs: {} as Record<number, Record<string, string>>,
    mcqSelections: {} as Record<number, string | null>,
    checkedMap: {} as Record<number, boolean>,
  };
}

function renderInlineCodeText(text: string, isInverted = false) {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return (
        <code
          key={idx}
          className={`mx-0.5 rounded px-1.5 py-0.5 font-mono text-[0.88em] ${
            isInverted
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

interface DrillArenaProps {
  levels: DrillLevel[];
  solvedLevels: number[];
  onMarkLevelSolved: (level: number) => void;
  onResetLevels: () => void;
}

export default function DrillArena({
  levels,
  solvedLevels,
  onMarkLevelSolved,
  onResetLevels,
}: DrillArenaProps) {
  const initialState = useMemo(
    () => loadInitialDrillState(levels),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const [attemptNumber, setAttemptNumber] = useState(initialState.attemptNumber);
  const [currentLevelNum, setCurrentLevelNum] = useState(initialState.currentLevelNum);
  const [activeVariants, setActiveVariants] = useState(initialState.activeVariants);
  const [fillInputs, setFillInputs] = useState(initialState.fillInputs);
  const [mcqSelections, setMcqSelections] = useState(initialState.mcqSelections);
  const [checkedMap, setCheckedMap] = useState(initialState.checkedMap);
  const [showHint, setShowHint] = useState(false);
  const [showPyodideTest, setShowPyodideTest] = useState(false);

  useEffect(() => {
    const variantRefs: Record<number, QuestionRef> = {};
    Object.entries(activeVariants).forEach(([lvlKey, variant]) => {
      if (variant) {
        variantRefs[Number(lvlKey)] = serializeQuestionRef(variant);
      }
    });

    writeStorage<SavedDrillState>(DRILL_STORAGE_KEY, {
      attemptNumber,
      currentLevelNum,
      variantRefs,
      fillInputs,
      mcqSelections,
      checkedMap,
    });
  }, [attemptNumber, currentLevelNum, activeVariants, fillInputs, mcqSelections, checkedMap]);

  const activeLevelMeta =
    levels.find((l) => l.level === currentLevelNum) || levels[0];
  const activeChallenge =
    activeVariants[activeLevelMeta.level] || withMcqOptions(activeLevelMeta.variants[0]);

  const isSolved = solvedLevels.includes(activeLevelMeta.level);
  const isChecked = !!checkedMap[activeLevelMeta.level];
  const solvedCount = solvedLevels.length;
  const progressPct = Math.round((solvedCount / levels.length) * 100);
  const isBossLevel = activeLevelMeta.level === levels.length;

  const selectLevel = (lvl: number) => {
    setCurrentLevelNum(lvl);
    setShowHint(false);
    setShowPyodideTest(false);
  };

  const isBlankCorrect = (
    levelNum: number,
    seg: Extract<DrillFillSegment, { type: 'blank' }>
  ) => {
    const raw = fillInputs[levelNum]?.[seg.id] || '';
    const norm = normalizeAnswer(raw);
    if (!norm) return false;
    return seg.answers.some((ans) => normalizeAnswer(ans) === norm);
  };

  const handleCheck = () => {
    const lvl = activeLevelMeta.level;
    setCheckedMap((prev) => ({ ...prev, [lvl]: true }));

    if (activeChallenge.type === 'mcq') {
      const selectedUid = mcqSelections[lvl];
      const chosen = activeChallenge.options.find((o) => o.uid === selectedUid);
      if (chosen?.isCorrect) {
        onMarkLevelSolved(lvl);
      }
    } else {
      const blanks = activeChallenge.segments.filter(
        (s): s is Extract<DrillFillSegment, { type: 'blank' }> => s.type === 'blank'
      );
      const allOk = blanks.every((b) => isBlankCorrect(lvl, b));
      if (allOk) {
        onMarkLevelSolved(lvl);
      }
    }
  };

  const handleResetCurrent = () => {
    const lvl = activeLevelMeta.level;
    setCheckedMap((prev) => ({ ...prev, [lvl]: false }));
    setFillInputs((prev) => ({ ...prev, [lvl]: {} }));
    setMcqSelections((prev) => ({ ...prev, [lvl]: null }));
    setShowHint(false);
    setShowPyodideTest(false);
  };

  const handleReattemptSingleLevel = () => {
    const lvl = activeLevelMeta.level;
    const prevId = activeChallenge.id;
    setActiveVariants((prev) => ({
      ...prev,
      [lvl]: prepareVariant(activeLevelMeta, prevId),
    }));
    setCheckedMap((prev) => ({ ...prev, [lvl]: false }));
    setFillInputs((prev) => ({ ...prev, [lvl]: {} }));
    setMcqSelections((prev) => ({ ...prev, [lvl]: null }));
    setShowHint(false);
    setShowPyodideTest(false);
  };

  const handleReattemptFullExam = () => {
    setActiveVariants((prev) => buildInitialExamMap(levels, prev));
    setAttemptNumber((n) => n + 1);
    setFillInputs({});
    setMcqSelections({});
    setCheckedMap({});
    setShowHint(false);
    setShowPyodideTest(false);
    setCurrentLevelNum(1);
    onResetLevels();
  };

  const getDifficultyStyle = (diff: string) => {
    if (diff.includes('BOSS')) return 'bg-zinc-950 text-white border border-zinc-800';
    if (diff.includes('Sangat Sulit'))
      return 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300';
    if (diff.includes('Sulit'))
      return 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300';
    if (diff.includes('Menengah'))
      return 'bg-zinc-200 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200';
    return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300';
  };

  const blanks =
    activeChallenge.type === 'fill'
      ? activeChallenge.segments.filter(
          (s): s is Extract<DrillFillSegment, { type: 'blank' }> => s.type === 'blank'
        )
      : [];
  const correctBlankCount = blanks.filter((b) =>
    isBlankCorrect(activeLevelMeta.level, b)
  ).length;

  const selectedMcqUid = mcqSelections[activeLevelMeta.level];
  const selectedMcqOption =
    activeChallenge.type === 'mcq'
      ? activeChallenge.options.find((o) => o.uid === selectedMcqUid)
      : null;

  const isCurrentAnswerCorrect =
    isChecked &&
    (activeChallenge.type === 'mcq'
      ? !!selectedMcqOption?.isCorrect
      : correctBlankCount === blanks.length);

  return (
    <div className="space-y-6">
      {/* Drill / Mock Exam Header & Level 1-15 Map — Persis CodePrep C */}
      <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs sm:p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-zinc-950 text-white shadow-xs dark:bg-zinc-800">
              <Trophy className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-block rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[11px] font-bold tracking-wide text-zinc-700 uppercase dark:bg-zinc-800 dark:text-zinc-300">
                  Mock Exam · Level 1 s/d Level {levels.length}
                </span>
                <span className="inline-block rounded-md bg-zinc-950 px-2 py-0.5 font-mono text-[11px] font-bold text-white dark:bg-emerald-600">
                  Attempt #{attemptNumber}
                </span>
              </div>
              <h2 className="mt-1 text-xl font-extrabold tracking-tight text-zinc-950 sm:text-2xl dark:text-white">
                Drill Exam Python (Level 1–{levels.length})
              </h2>
              <p className="mt-0.5 text-xs text-zinc-600 sm:text-sm dark:text-zinc-400">
                Disusun dari 15 kisi-kisi resmi UAS CT 05-2026. Soal &amp; urutan pilihan ganda diacak otomatis di setiap re-attempt hingga Level 15 Boss UAS.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-2 sm:items-end">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-zinc-900 dark:text-zinc-100">
              <span>
                {solvedCount}/{levels.length} Level Selesai ({progressPct}%)
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200 sm:w-48 dark:bg-zinc-800">
              <div
                className="h-full rounded-full bg-zinc-950 transition-all duration-300 dark:bg-emerald-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <button
              type="button"
              onClick={handleReattemptFullExam}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-zinc-50 px-3 py-1.5 text-xs font-bold text-zinc-900 transition-colors hover:bg-zinc-200 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
            >
              <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
              Re-attempt Mock Exam Baru
            </button>
          </div>
        </div>

        {/* 15-Level Selector Grid */}
        <div className="mt-5 grid grid-cols-5 gap-2 sm:grid-cols-8 lg:grid-cols-[repeat(15,minmax(0,1fr))]">
          {levels.map((lvl) => {
            const active = lvl.level === currentLevelNum;
            const done = solvedLevels.includes(lvl.level);
            const isBoss = lvl.level === levels.length;

            return (
              <button
                key={lvl.level}
                type="button"
                onClick={() => selectLevel(lvl.level)}
                title={`Level ${lvl.level}: ${lvl.topic}`}
                className={`relative flex flex-col items-center justify-center rounded-xl border py-2 font-mono transition-all focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:outline-none ${
                  active
                    ? 'border-zinc-950 bg-zinc-950 text-white shadow-sm dark:border-emerald-500 dark:bg-emerald-600'
                    : done
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : isBoss
                        ? 'border-zinc-400 bg-zinc-100 text-zinc-900 hover:border-zinc-900 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100'
                        : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-600'
                }`}
              >
                <span className="text-[9px] opacity-75">
                  {isBoss ? 'BOSS' : 'LVL'}
                </span>
                <span className="text-sm font-extrabold">{lvl.level}</span>
                {done && (
                  <CheckCircle2
                    className={`absolute -top-1.5 -right-1.5 h-4 w-4 rounded-full bg-white dark:bg-zinc-900 ${
                      active ? 'text-emerald-500' : 'text-emerald-600 dark:text-emerald-400'
                    }`}
                    aria-label="Selesai"
                  />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Banner Saat Semua 15 Level Selesai */}
      {solvedCount === levels.length && (
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-emerald-300 bg-emerald-50 p-5 sm:flex-row sm:items-center dark:border-emerald-800 dark:bg-emerald-950/40">
          <div>
            <div className="flex items-center gap-2 text-base font-extrabold text-emerald-950 dark:text-emerald-100">
              <Trophy className="h-5 w-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span>Selamat! Semua {levels.length} Level Mock Exam Tertaklukkan!</span>
            </div>
            <p className="mt-1 text-xs text-emerald-900 sm:text-sm dark:text-emerald-200">
              Siap uji ulang dengan paket soal baru dan urutan pilihan ganda yang diacak ulang?
            </p>
          </div>
          <button
            type="button"
            onClick={handleReattemptFullExam}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-zinc-800 dark:bg-emerald-600"
          >
            <Shuffle className="h-4 w-4" aria-hidden="true" />
            Mulai Re-attempt #{attemptNumber + 1}
          </button>
        </div>
      )}

      {/* Active Level Question Card */}
      <section className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
        <div
          className={`border-b px-5 py-4 sm:px-6 ${
            isBossLevel
              ? 'border-zinc-800 bg-zinc-950 text-white'
              : 'border-zinc-100 bg-zinc-50/80 text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-white'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-mono text-xs font-bold ${getDifficultyStyle(
                  activeLevelMeta.difficulty
                )}`}
              >
                {isBossLevel && (
                  <Flame className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                )}
                Level {activeLevelMeta.level} · {activeLevelMeta.difficulty}
              </span>
              <span
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                  isBossLevel
                    ? 'bg-zinc-800 text-zinc-200'
                    : 'bg-zinc-200/70 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                }`}
              >
                Topik: {activeLevelMeta.topic}
              </span>
              <span
                className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold ${
                  isBossLevel
                    ? 'bg-zinc-800 text-zinc-300'
                    : 'border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
                }`}
              >
                {activeChallenge.type === 'mcq'
                  ? 'Pilihan Ganda (Acak)'
                  : 'Lengkapi Kode'}
              </span>
            </div>

            {isSolved && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-600 ring-1 ring-emerald-500/40 dark:text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Tertaklukkan
              </span>
            )}
          </div>

          <h3 className="mt-3 text-lg font-extrabold sm:text-xl">
            {activeChallenge.title}
          </h3>
          <p
            className={`mt-1 text-sm leading-relaxed ${
              isBossLevel ? 'text-zinc-300' : 'text-zinc-600 dark:text-zinc-400'
            }`}
          >
            {activeChallenge.type === 'mcq'
              ? renderInlineCodeText(activeChallenge.question, isBossLevel)
              : renderInlineCodeText(activeChallenge.instruction, isBossLevel)}
          </p>
        </div>

        {/* Question Body */}
        <div className="space-y-5 p-5 sm:p-6">
          {activeChallenge.type === 'mcq' ? (
            <>
              {activeChallenge.code && (
                <PythonCodeBlock
                  code={activeChallenge.code}
                  language={activeChallenge.codeLanguage || 'python'}
                  showLineNumbers
                  showCopy
                />
              )}

              <div className="grid grid-cols-1 gap-2.5">
                {activeChallenge.options.map((opt) => {
                  const selected = selectedMcqUid === opt.uid;
                  let style =
                    'border-zinc-200 bg-white text-zinc-800 hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950/50 dark:text-zinc-200 dark:hover:border-zinc-600';
                  if (selected && !isChecked) {
                    style =
                      'border-zinc-950 bg-zinc-950 text-white shadow-xs dark:border-emerald-500 dark:bg-emerald-600';
                  } else if (isChecked && opt.isCorrect) {
                    style =
                      'border-emerald-500 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-300 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-100';
                  } else if (isChecked && selected && !opt.isCorrect) {
                    style =
                      'border-rose-400 bg-rose-50 text-rose-950 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-100';
                  }

                  return (
                    <button
                      key={opt.uid}
                      type="button"
                      onClick={() => {
                        setMcqSelections((prev) => ({
                          ...prev,
                          [activeLevelMeta.level]: opt.uid,
                        }));
                        if (isChecked) {
                          setCheckedMap((prev) => ({
                            ...prev,
                            [activeLevelMeta.level]: false,
                          }));
                        }
                      }}
                      className={`flex items-start gap-3 rounded-xl border-2 px-4 py-3 text-left text-sm font-medium transition-all focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:outline-none ${style}`}
                    >
                      <span
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold ${
                          selected && !isChecked
                            ? 'bg-zinc-800 text-white'
                            : 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200'
                        }`}
                      >
                        {opt.letter}
                      </span>
                      <span className="flex-1 leading-relaxed">
                        {renderInlineCodeText(opt.text, selected && !isChecked)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              <div className="overflow-x-auto rounded-xl bg-zinc-950 p-4 font-mono text-[13.5px] leading-8 text-zinc-100 sm:p-5 sm:text-[14px]">
                <div className="min-w-max whitespace-pre">
                  {activeChallenge.segments.map((seg, idx) => {
                    if (seg.type === 'code') {
                      return <span key={idx}>{seg.text}</span>;
                    }
                    const val = fillInputs[activeLevelMeta.level]?.[seg.id] || '';
                    const ok = isBlankCorrect(activeLevelMeta.level, seg);
                    let border =
                      'border-zinc-600 bg-zinc-900 text-amber-200 focus:border-white focus:ring-2 focus:ring-zinc-500';
                    if (isChecked) {
                      border = ok
                        ? 'border-emerald-400 bg-emerald-950 text-emerald-200'
                        : 'border-rose-400 bg-rose-950 text-rose-200';
                    }

                    return (
                      <input
                        key={seg.id}
                        type="text"
                        value={val}
                        onChange={(e) => {
                          setFillInputs((prev) => ({
                            ...prev,
                            [activeLevelMeta.level]: {
                              ...(prev[activeLevelMeta.level] || {}),
                              [seg.id]: e.target.value,
                            },
                          }));
                          if (isChecked) {
                            setCheckedMap((prev) => ({
                              ...prev,
                              [activeLevelMeta.level]: false,
                            }));
                          }
                        }}
                        placeholder={seg.placeholder}
                        style={{
                          width: `${Math.max(seg.widthCh || 12, val.length + 2)}ch`,
                        }}
                        className={`mx-1 inline-block rounded-md border-2 px-2 py-0.5 font-mono text-[16px] leading-tight placeholder:text-xs placeholder:text-zinc-500 focus:outline-none sm:text-[14px] ${border}`}
                        spellCheck={false}
                        autoComplete="off"
                      />
                    );
                  })}
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setShowHint((h) => !h)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                >
                  <Lightbulb className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                  {showHint ? 'Sembunyikan Petunjuk' : 'Butuh Petunjuk?'}
                </button>
                {showHint && (
                  <div className="mt-2 space-y-1 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
                    {blanks.map((b, idx) => (
                      <div key={b.id}>
                        <span className="font-bold">Isian #{idx + 1}:</span> {b.hint}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-4 dark:border-zinc-800">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCheck}
                disabled={activeChallenge.type === 'mcq' && !selectedMcqUid}
                className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-emerald-600 dark:hover:bg-emerald-500"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Periksa Jawaban
              </button>
              <button
                type="button"
                onClick={handleResetCurrent}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Ulangi
              </button>
              <button
                type="button"
                onClick={handleReattemptSingleLevel}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-900 bg-zinc-100 px-3.5 py-2.5 text-xs font-bold text-zinc-950 transition-colors hover:bg-zinc-200 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
              >
                <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                Soal Baru di Level {activeLevelMeta.level}
              </button>
              {activeChallenge.testableCode && (
                <button
                  type="button"
                  onClick={() => setShowPyodideTest((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                >
                  <TerminalSquare className="h-3.5 w-3.5" aria-hidden="true" />
                  {showPyodideTest ? 'Tutup Pyodide' : 'Uji di Pyodide'}
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => selectLevel(Math.max(1, currentLevelNum - 1))}
                disabled={currentLevelNum <= 1}
                className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 px-3 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 disabled:opacity-40 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Lvl {Math.max(1, currentLevelNum - 1)}
              </button>
              <button
                type="button"
                onClick={() =>
                  selectLevel(Math.min(levels.length, currentLevelNum + 1))
                }
                disabled={currentLevelNum >= levels.length}
                className="inline-flex items-center gap-1 rounded-xl border border-zinc-900 bg-zinc-900 px-3 py-2 text-xs font-semibold text-white hover:bg-zinc-800 disabled:border-zinc-200 disabled:bg-zinc-100 disabled:text-zinc-400 dark:border-zinc-700 dark:bg-zinc-100 dark:text-zinc-950"
              >
                Lvl {Math.min(levels.length, currentLevelNum + 1)}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Feedback Section */}
          {isChecked && (
            <div className="space-y-3">
              {activeChallenge.type === 'mcq' ? (
                <div
                  className={`rounded-xl border p-4 text-sm leading-relaxed ${
                    isCurrentAnswerCorrect
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-100'
                      : 'border-rose-200 bg-rose-50 text-rose-950 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-100'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold">
                    {isCurrentAnswerCorrect ? (
                      <>
                        <CheckCircle2
                          className="h-5 w-5 text-emerald-600 dark:text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>
                          Jawaban Benar! Level {activeLevelMeta.level} Tertaklukkan.
                        </span>
                      </>
                    ) : (
                      <>
                        <XCircle
                          className="h-5 w-5 text-rose-600 dark:text-rose-400"
                          aria-hidden="true"
                        />
                        <span>Kurang Tepat — Coba periksa kembali logikanya!</span>
                      </>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm">
                    {renderInlineCodeText(activeChallenge.explanation)}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {blanks.map((b, i) => {
                    const ok = isBlankCorrect(activeLevelMeta.level, b);
                    return (
                      <div
                        key={b.id}
                        className={`rounded-xl border p-3 text-xs leading-relaxed ${
                          ok
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-100'
                            : 'border-rose-200 bg-rose-50 text-rose-950 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-100'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 font-bold">
                          {ok ? (
                            <CheckCircle2
                              className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                              aria-hidden="true"
                            />
                          ) : (
                            <XCircle
                              className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400"
                              aria-hidden="true"
                            />
                          )}
                          <span>
                            Isian #{i + 1}: {ok ? 'Tepat!' : 'Belum tepat'}
                          </span>
                        </div>
                        <p className="mt-1">
                          {ok ? (
                            renderInlineCodeText(b.explanation)
                          ) : (
                            <>
                              <span>{b.hint}</span>
                              <span className="mt-1 block">
                                Kunci:{' '}
                                <code className="rounded bg-white px-1.5 py-0.5 font-mono font-bold text-zinc-900">
                                  {b.answers[0]}
                                </code>{' '}
                                — {renderInlineCodeText(b.explanation)}
                              </span>
                            </>
                          )}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {showPyodideTest && activeChallenge.testableCode && (
            <PythonPlayground
              key={`drill-pyodide-${activeChallenge.id}`}
              title={`Uji Kode Level ${activeLevelMeta.level}: ${activeChallenge.title}`}
              initialCode={activeChallenge.testableCode}
              minHeightClass="min-h-[140px]"
            />
          )}
        </div>
      </section>
    </div>
  );
}
