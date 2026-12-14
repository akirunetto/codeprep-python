import { useState, useEffect } from 'react';
import {
  FlaskConical,
  CheckCircle2,
  Circle,
  Lightbulb,
  Eye,
  EyeOff,
  Sparkles,
  FileEdit,
  Play,
  ChevronDown,
  ChevronUp,
  Trophy,
} from 'lucide-react';
import type { LabCategory, LabExercise } from '../types/curriculum';
import PythonPlayground from './PythonPlayground';
import PythonCodeBlock from './PythonCodeBlock';
import { readStorage, writeStorage } from '../utils/storage';

const STORAGE_LAB_CODES_KEY = 'codeprep_python_lab_codes_v1';
const STORAGE_CUSTOM_BRIEF_KEY = 'codeprep_python_custom_brief_v1';

interface PracticeLabViewProps {
  exercises: LabExercise[];
  completedLabIds: string[];
  onToggleLabComplete: (labId: string) => void;
  initialModuleFilter?: number | 'all';
}

export default function PracticeLabView({
  exercises,
  completedLabIds,
  onToggleLabComplete,
  initialModuleFilter = 'all',
}: PracticeLabViewProps) {
  const [moduleFilter, setModuleFilter] = useState<number | 'all'>(initialModuleFilter);
  const [categoryFilter, setCategoryFilter] = useState<'all' | LabCategory | 'capstone'>('all');

  useEffect(() => {
    setModuleFilter(initialModuleFilter);
  }, [initialModuleFilter]);

  const [savedCodes, setSavedCodes] = useState<Record<string, string>>(() =>
    readStorage<Record<string, string>>(STORAGE_LAB_CODES_KEY, {})
  );
  const [revealedHints, setRevealedHints] = useState<Record<string, number>>({});
  const [visibleSolutions, setVisibleSolutions] = useState<Record<string, boolean>>({});

  const [showCustomBrief, setShowCustomBrief] = useState(false);
  const [customBrief, setCustomBrief] = useState<string>(() =>
    readStorage<string>(
      STORAGE_CUSTOM_BRIEF_KEY,
      'Tempelkan spesifikasi Final Project tambahan di sini (misal aturan kelas tambahan, format output khusus, atau rubrik penilaian dosen).'
    )
  );

  useEffect(() => {
    writeStorage(STORAGE_LAB_CODES_KEY, savedCodes);
  }, [savedCodes]);

  useEffect(() => {
    writeStorage(STORAGE_CUSTOM_BRIEF_KEY, customBrief);
  }, [customBrief]);

  const filteredExercises = exercises.filter((ex) => {
    if (moduleFilter !== 'all' && ex.moduleNumber !== moduleFilter) return false;
    if (categoryFilter === 'capstone') return !!ex.isCapstone;
    if (categoryFilter !== 'all' && ex.category !== categoryFilter) return false;
    return true;
  });

  const handleCodeChange = (labId: string, code: string) => {
    setSavedCodes((prev) => ({ ...prev, [labId]: code }));
  };

  const handleRevealNextHint = (labId: string, maxHints: number) => {
    setRevealedHints((prev) => {
      const current = prev[labId] || 0;
      return { ...prev, [labId]: Math.min(maxHints, current + 1) };
    });
  };

  const handleToggleSolution = (labId: string) => {
    setVisibleSolutions((prev) => ({ ...prev, [labId]: !prev[labId] }));
  };

  const handleLoadSolutionIntoPlayground = (ex: LabExercise) => {
    setSavedCodes((prev) => ({ ...prev, [ex.id]: ex.solutionCode }));
  };

  const completedCount = completedLabIds.length;

  return (
    <div className="animate-tab-enter space-y-6">
      {/* Header & Filters */}
      <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs sm:p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-zinc-950 text-emerald-400 shadow-xs dark:bg-emerald-950">
              <FlaskConical className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[11px] font-bold text-zinc-700 uppercase dark:bg-zinc-800 dark:text-zinc-300">
                  12 Studi Kasus · Materi 9–14
                </span>
                <span className="rounded-md bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                  {completedCount}/{exercises.length} Selesai
                </span>
              </div>
              <h2 className="mt-1 text-xl font-extrabold tracking-tight text-zinc-950 sm:text-2xl dark:text-white">
                Lab Latihan &amp; Capstone OOP
              </h2>
              <p className="mt-0.5 text-xs text-zinc-600 sm:text-sm dark:text-zinc-400">
                6 In-Class Exercises &amp; 6 Homework Assignments lengkap dengan starter code interaktif, petunjuk bertahap, dan referensi solusi.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowCustomBrief((v) => !v)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
          >
            <FileEdit className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Custom Project Brief</span>
            {showCustomBrief ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Modular Custom Final Project Brief Slot (PRD 3.3) */}
        {showCustomBrief && (
          <div className="mt-4 rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950/60">
            <div className="mb-2 flex items-center justify-between gap-2">
              <label
                htmlFor="custom-project-brief"
                className="text-xs font-bold text-zinc-900 dark:text-zinc-100"
              >
                Catatan / Custom Final Project Brief (Tersimpan Lokal)
              </label>
              <span className="text-[11px] text-zinc-500">
                Untuk tempelan brief tambahan saat live tutoring
              </span>
            </div>
            <textarea
              id="custom-project-brief"
              rows={4}
              value={customBrief}
              onChange={(e) => setCustomBrief(e.target.value)}
              className="w-full rounded-xl border border-zinc-300 bg-white p-3 text-xs leading-relaxed text-zinc-800 focus:border-zinc-950 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
            />
          </div>
        )}

        {/* Filter Bars */}
        <div className="mt-5 space-y-3 border-t border-zinc-100 pt-4 dark:border-zinc-800">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-bold text-zinc-500 dark:text-zinc-400">
              Bab:
            </span>
            {(['all', 9, 10, 11, 12, 13, 14] as const).map((mod) => (
              <button
                key={String(mod)}
                type="button"
                onClick={() => setModuleFilter(mod)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                  moduleFilter === mod
                    ? 'bg-zinc-950 text-white dark:bg-emerald-600'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700'
                }`}
              >
                {mod === 'all' ? 'Semua Bab' : `Modul ${mod}`}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-bold text-zinc-500 dark:text-zinc-400">
              Kategori:
            </span>
            {(
              [
                { id: 'all', label: 'Semua (12)' },
                { id: 'in-class', label: 'In-Class (6)' },
                { id: 'homework', label: 'Homework (6)' },
                { id: 'capstone', label: 'Capstone OOP (2)' },
              ] as const
            ).map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoryFilter(cat.id)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                  categoryFilter === cat.id
                    ? 'bg-zinc-950 text-white dark:bg-zinc-100 dark:text-zinc-950'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Capstone Highlight Banner when viewing all or Modul 14 */}
      {(moduleFilter === 'all' || moduleFilter === 14) && categoryFilter !== 'in-class' && (
        <section className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 sm:p-5 dark:border-emerald-900/60 dark:bg-emerald-950/25">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <Trophy className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-emerald-950 sm:text-base dark:text-emerald-100">
                  Highlight Capstone OOP: University Student Simulator &amp; Vehicle Management System
                </h3>
                <p className="mt-0.5 text-xs text-emerald-900 dark:text-emerald-200/80">
                  Dua proyek OOP lengkap dari Modul 14 yang menguji perancangan class, atribut, method state-change, while-loop menu interaktif, serta Inheritance dengan <code className="font-mono">super()</code>.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setModuleFilter(14);
                setCategoryFilter('capstone');
              }}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-emerald-800"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Fokus Capstone OOP
            </button>
          </div>
        </section>
      )}

      {/* Exercise Cards */}
      <div className="space-y-6">
        {filteredExercises.length === 0 ? (
          <div className="rounded-2xl border border-zinc-200 bg-white p-8 text-center text-sm text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
            Tidak ada studi kasus yang sesuai dengan filter saat ini.
          </div>
        ) : (
          filteredExercises.map((ex) => {
            const isDone = completedLabIds.includes(ex.id);
            const currentCode = savedCodes[ex.id] ?? ex.starterCode;
            const hintCount = revealedHints[ex.id] || 0;
            const isSolutionOpen = !!visibleSolutions[ex.id];

            return (
              <article
                key={ex.id}
                className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs sm:p-6 dark:border-zinc-800 dark:bg-zinc-900"
              >
                {/* Card Header */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-zinc-950 px-2 py-0.5 font-mono text-[11px] font-bold text-white dark:bg-zinc-800">
                        MODUL {ex.moduleNumber}
                      </span>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[11px] font-bold uppercase ${
                          ex.category === 'in-class'
                            ? 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300'
                            : 'bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-300'
                        }`}
                      >
                        {ex.category === 'in-class' ? 'In-Class Exercise' : 'Homework'}
                      </span>
                      {ex.isCapstone && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                          <Trophy className="h-3 w-3" aria-hidden="true" />
                          Capstone OOP
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 text-lg font-bold text-zinc-950 dark:text-white">
                      {ex.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {ex.summary}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleLabComplete(ex.id)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                      isDone
                        ? 'border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        : 'border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700'
                    }`}
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                        Selesai
                      </>
                    ) : (
                      <>
                        <Circle className="h-4 w-4" aria-hidden="true" />
                        Tandai Selesai
                      </>
                    )}
                  </button>
                </div>

                {/* Requirements Checklist */}
                <div className="mt-4 rounded-xl border border-zinc-200 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-950/50">
                  <div className="mb-2 text-xs font-bold tracking-wide text-zinc-700 uppercase dark:text-zinc-300">
                    Spesifikasi &amp; Requirement
                  </div>
                  <ul className="space-y-1.5 text-xs leading-relaxed text-zinc-700 sm:text-sm dark:text-zinc-300">
                    {ex.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Interactive Playground */}
                <div className="mt-4">
                  <PythonPlayground
                    title={`Playground: ${ex.title}`}
                    initialCode={ex.starterCode}
                    code={currentCode}
                    onCodeChange={(next) => handleCodeChange(ex.id, next)}
                    sampleInputs={ex.sampleInputs}
                    minHeightClass="min-h-[240px]"
                  />
                </div>

                {/* Progressive Hints + Reference Solution Controls */}
                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleRevealNextHint(ex.id, ex.hints.length)}
                    disabled={hintCount >= ex.hints.length}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-900 transition-colors hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200 dark:hover:bg-amber-900/50"
                  >
                    <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                    {hintCount === 0
                      ? `Buka Petunjuk (${ex.hints.length})`
                      : hintCount < ex.hints.length
                        ? `Petunjuk Berikutnya (${hintCount}/${ex.hints.length})`
                        : `Semua Petunjuk Terbuka (${ex.hints.length}/${ex.hints.length})`}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleSolution(ex.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-3.5 py-2 text-xs font-bold text-zinc-800 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
                  >
                    {isSolutionOpen ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                        Sembunyikan Referensi Solusi
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        Tampilkan Referensi Solusi
                      </>
                    )}
                  </button>
                </div>

                {/* Hints List */}
                {hintCount > 0 && (
                  <div className="mt-3 space-y-2 rounded-xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/50 dark:bg-amber-950/20">
                    <div className="text-xs font-bold text-amber-950 dark:text-amber-200">
                      Petunjuk Bertahap:
                    </div>
                    {ex.hints.slice(0, hintCount).map((hint, hIdx) => (
                      <div
                        key={hIdx}
                        className="flex items-start gap-2 text-xs leading-relaxed text-amber-900 dark:text-amber-100"
                      >
                        <span className="rounded bg-amber-200/80 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber-950 dark:bg-amber-900 dark:text-amber-100">
                          #{hIdx + 1}
                        </span>
                        <span>{hint}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Collapsible Reference Solution */}
                {isSolutionOpen && (
                  <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/20">
                    <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-emerald-950 dark:text-emerald-200">
                        Referensi Solusi Lengkap
                      </span>
                      <button
                        type="button"
                        onClick={() => handleLoadSolutionIntoPlayground(ex)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-emerald-800"
                      >
                        <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                        Muat Solusi ke Playground
                      </button>
                    </div>
                    <PythonCodeBlock code={ex.solutionCode} showLineNumbers showCopy />
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
