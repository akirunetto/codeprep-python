import { useState } from 'react';
import {
  Eye,
  PlaySquare,
  PenTool,
  Zap,
  BookOpen,
  Lightbulb,
  AlertTriangle,
  CheckCircle2,
  Circle,
  ArrowLeft,
  ArrowRight,
  Trophy,
  TerminalSquare,
  FlaskConical,
  EyeOff,
  Play,
} from 'lucide-react';
import type { LabExercise, ModuleTabId, PythonModule } from '../types/curriculum';
import PythonCodeBlock from './PythonCodeBlock';
import PythonPlayground from './PythonPlayground';
import CodeTracer from './CodeTracer';

const MODULE_TABS: {
  id: ModuleTabId;
  label: string;
  icon: typeof Eye;
}[] = [
  { id: 'konsep', label: '1. Konsep & Playground', icon: Eye },
  { id: 'tracing', label: '2. Code Tracing', icon: PlaySquare },
  { id: 'latihan', label: '3. Latihan & Lab', icon: PenTool },
];

interface ModuleReaderProps {
  module: PythonModule;
  moduleIndex: number;
  totalModules: number;
  activeTab: ModuleTabId;
  onSetActiveTab: (tab: ModuleTabId) => void;
  isCompleted: boolean;
  prevModule: PythonModule | null;
  nextModule: PythonModule | null;
  moduleLabs: LabExercise[];
  completedLabIds: string[];
  onToggleLabComplete: (labId: string) => void;
  onSelectModule: (id: string) => void;
  onToggleComplete: () => void;
  onOpenModuleLabs: (moduleNumber: number) => void;
  onOpenCbt: () => void;
}

export default function ModuleReader({
  module,
  moduleIndex,
  totalModules,
  activeTab,
  onSetActiveTab,
  isCompleted,
  prevModule,
  nextModule,
  moduleLabs,
  completedLabIds,
  onToggleLabComplete,
  onSelectModule,
  onToggleComplete,
  onOpenModuleLabs,
  onOpenCbt,
}: ModuleReaderProps) {
  const [testingPitfallId, setTestingPitfallId] = useState<string | null>(null);
  const [testingMode, setTestingMode] = useState<'wrong' | 'right'>('right');
  const [revealedHints, setRevealedHints] = useState<Record<string, number>>({});
  const [visibleSolutions, setVisibleSolutions] = useState<Record<string, boolean>>({});
  const [labPlaygroundCodes, setLabPlaygroundCodes] = useState<Record<string, string>>({});

  return (
    <div key={module.id}>
      {/* Module Header Card — Persis CodePrep C */}
      <section className="mb-6 rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs sm:p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-zinc-950 px-2.5 py-1 font-mono text-xs font-bold text-white dark:bg-zinc-100 dark:text-zinc-950">
              MODUL {moduleIndex + 1} DARI {totalModules} · MATERI {module.number}
            </span>
            <span className="rounded-lg bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
              Estimasi {module.estimatedTime}
            </span>
          </div>

          {isCompleted && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:ring-emerald-800">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Modul Selesai
            </span>
          )}
        </div>

        <h2 className="mt-3 text-xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
          {module.title}
        </h2>
        <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
          {module.subtitle}
        </p>

        {/* 3 Interactive Module Tabs (Responsive — Persis CodePrep C) */}
        <div
          className="mt-5 grid grid-cols-1 gap-2 border-t border-zinc-100 pt-4 sm:flex sm:flex-wrap dark:border-zinc-800"
          role="tablist"
          aria-label="Tab Pembelajaran Modul"
        >
          {MODULE_TABS.map((tab) => {
            const TabIcon = tab.icon;
            const isTabActive = activeTab === tab.id;
            const badgeText =
              tab.id === 'tracing'
                ? `${module.tracingCases.length} Kasus`
                : tab.id === 'latihan'
                  ? `${moduleLabs.length} Studi Kasus`
                  : `${module.examples.length} Sandbox`;

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isTabActive}
                onClick={() => onSetActiveTab(tab.id)}
                className={`inline-flex items-center justify-between gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-150 focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:outline-none motion-reduce:transition-none sm:justify-start ${
                  isTabActive
                    ? 'bg-zinc-950 text-white shadow-sm dark:bg-zinc-100 dark:text-zinc-950'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200/80 hover:text-zinc-950 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <TabIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{tab.label}</span>
                </span>
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                    isTabActive
                      ? 'bg-zinc-800 text-zinc-200 dark:bg-zinc-900 dark:text-zinc-100'
                      : 'bg-white text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400'
                  }`}
                >
                  {badgeText}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* TAB 1: Konsep & Playground */}
      {activeTab === 'konsep' && (
        <div key={`${module.id}-konsep`} className="animate-tab-enter space-y-6">
          {/* Quick Summary / Cheat Sheet Card (CodePrep C keyPoints grid style) */}
          <section className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs sm:p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="mb-3 flex items-center gap-2 text-zinc-950 dark:text-white">
              <Zap className="h-5 w-5 text-zinc-900 dark:text-emerald-400" aria-hidden="true" />
              <h3 className="text-lg font-bold">Quick Summary / Cheat Sheet</h3>
            </div>
            <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              Ringkasan sintaks inti siap salin untuk Modul {module.number}.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              {module.quickSummary.map((item, idx) => (
                <div
                  key={idx}
                  className="flex min-w-0 flex-col justify-between rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950/50"
                >
                  <div>
                    <h4 className="text-sm font-bold text-zinc-950 dark:text-white">
                      {item.label}
                    </h4>
                    {item.code && (
                      <div className="my-2.5">
                        <PythonCodeBlock code={item.code} showCopy compact />
                      </div>
                    )}
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Concept Sections, Tables & Analogies */}
          <section className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs sm:p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="mb-4 flex items-center gap-2 text-zinc-950 dark:text-white">
              <BookOpen className="h-5 w-5 text-zinc-900 dark:text-emerald-400" aria-hidden="true" />
              <h3 className="text-lg font-bold">Penjelasan Konsep, Tabel &amp; Analogi</h3>
            </div>

            <div className="space-y-6">
              {module.sections.map((sec, sIdx) => (
                <div
                  key={sec.id}
                  className={
                    sIdx > 0
                      ? 'border-t border-zinc-200 pt-5 dark:border-zinc-800'
                      : ''
                  }
                >
                  <h4 className="mb-2.5 text-base font-bold text-zinc-950 dark:text-white">
                    {sec.title}
                  </h4>

                  {sec.paragraphs &&
                    sec.paragraphs.map((p, idx) => (
                      <p
                        key={idx}
                        className="mb-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
                      >
                        {p}
                      </p>
                    ))}

                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="space-y-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                      {sec.bullets.map((b, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-900 dark:bg-emerald-400" />
                          <span>
                            {b.label && (
                              <strong className="font-semibold text-zinc-950 dark:text-white">
                                {b.label}:{' '}
                              </strong>
                            )}
                            {b.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.orderedList && sec.orderedList.length > 0 && (
                    <ol className="mt-3 space-y-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                      {sec.orderedList.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-zinc-100 font-mono text-xs font-bold text-zinc-900 dark:bg-zinc-800 dark:text-emerald-300">
                            {idx + 1}
                          </span>
                          <span>
                            {item.label && (
                              <strong className="font-semibold text-zinc-950 dark:text-white">
                                {item.label}:{' '}
                              </strong>
                            )}
                            {item.text}
                          </span>
                        </li>
                      ))}
                    </ol>
                  )}

                  {sec.table && (
                    <div className="mt-4 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
                      <div className="border-b border-zinc-200 bg-zinc-50 px-4 py-2.5 text-xs font-bold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
                        {sec.table.title}
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left text-xs sm:text-sm">
                          <thead>
                            <tr className="border-b border-zinc-200 bg-zinc-50/60 dark:border-zinc-800 dark:bg-zinc-950/60">
                              {sec.table.headers.map((h, hIdx) => (
                                <th
                                  key={hIdx}
                                  className="px-4 py-2.5 font-bold text-zinc-900 dark:text-zinc-100"
                                >
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                            {sec.table.rows.map((row, rIdx) => (
                              <tr
                                key={rIdx}
                                className="bg-white transition-colors hover:bg-zinc-50 dark:bg-zinc-900 dark:hover:bg-zinc-800/60"
                              >
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`px-4 py-2.5 text-zinc-700 dark:text-zinc-300 ${
                                      cIdx === 0 ? 'font-semibold text-zinc-950 dark:text-white' : ''
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Analogi Dunia Nyata Highlight Card */}
                  {sec.analogy && (
                    <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/75 p-4 dark:border-emerald-800/70 dark:bg-emerald-950/35">
                      <div className="flex items-start gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-2xs">
                          <Lightbulb className="h-4.5 w-4.5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wide text-emerald-900 uppercase dark:bg-emerald-900/80 dark:text-emerald-200">
                              Analogi Dunia Nyata
                            </span>
                            <span className="text-xs font-medium text-emerald-800 dark:text-emerald-300">
                              {sec.analogy.concept}
                            </span>
                          </div>
                          <h5 className="mt-1 text-sm font-bold text-emerald-950 dark:text-emerald-100">
                            {sec.analogy.title}
                          </h5>
                          <p className="mt-1 text-xs leading-relaxed text-emerald-900 sm:text-sm dark:text-emerald-200/90">
                            {sec.analogy.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Jebakan Umum UAS — Persis CodePrep C (SALAH vs BENAR) */}
            {module.pitfalls.length > 0 && (
              <div className="mt-6 border-t border-zinc-200 pt-5 dark:border-zinc-800">
                <div className="mb-3 flex items-center gap-2 text-amber-950 dark:text-amber-200">
                  <AlertTriangle
                    className="h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400"
                    aria-hidden="true"
                  />
                  <h4 className="text-base font-bold">
                    Jebakan Umum (Fokus Tracing &amp; UAS)
                  </h4>
                </div>
                <div className="space-y-4">
                  {module.pitfalls.map((pit) => {
                    const isTesting = testingPitfallId === pit.id;
                    return (
                      <div
                        key={pit.id}
                        className="rounded-xl border border-amber-200 bg-amber-50/80 p-4 dark:border-amber-900/50 dark:bg-amber-950/25"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="text-sm font-bold text-amber-950 dark:text-amber-200">
                            {pit.title}
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                if (isTesting && testingMode === 'wrong') {
                                  setTestingPitfallId(null);
                                } else {
                                  setTestingPitfallId(pit.id);
                                  setTestingMode('wrong');
                                }
                              }}
                              className="rounded-lg border border-rose-300 bg-white px-2.5 py-1 text-[11px] font-bold text-rose-700 transition-colors hover:bg-rose-50 dark:border-rose-800 dark:bg-zinc-900 dark:text-rose-300"
                            >
                              Uji Salah
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                if (isTesting && testingMode === 'right') {
                                  setTestingPitfallId(null);
                                } else {
                                  setTestingPitfallId(pit.id);
                                  setTestingMode('right');
                                }
                              }}
                              className="rounded-lg border border-emerald-300 bg-white px-2.5 py-1 text-[11px] font-bold text-emerald-700 transition-colors hover:bg-emerald-50 dark:border-emerald-800 dark:bg-zinc-900 dark:text-emerald-300"
                            >
                              Uji Benar
                            </button>
                          </div>
                        </div>

                        <div className="mt-2.5 grid grid-cols-1 gap-3 md:grid-cols-2">
                          <div className="min-w-0 rounded-lg border border-rose-200 bg-zinc-950 p-3">
                            <div className="mb-1 text-[11px] font-bold text-rose-400">
                              SALAH
                            </div>
                            <pre className="overflow-x-auto font-mono text-[12.5px] text-rose-200 sm:text-[13px]">
                              {pit.wrongCode}
                            </pre>
                          </div>
                          <div className="min-w-0 rounded-lg border border-emerald-200 bg-zinc-950 p-3">
                            <div className="mb-1 text-[11px] font-bold text-emerald-400">
                              BENAR
                            </div>
                            <pre className="overflow-x-auto font-mono text-[12.5px] text-emerald-200 sm:text-[13px]">
                              {pit.rightCode}
                            </pre>
                          </div>
                        </div>

                        <p className="mt-2.5 text-xs leading-relaxed text-amber-950 dark:text-amber-200">
                          {pit.explanation}
                        </p>

                        {isTesting && (
                          <div className="mt-3 border-t border-amber-200 pt-3 dark:border-amber-900/50">
                            <PythonPlayground
                              key={`${pit.id}-${testingMode}`}
                              title={
                                testingMode === 'wrong'
                                  ? `${pit.title} (Versi Salah)`
                                  : `${pit.title} (Versi Benar)`
                              }
                              initialCode={
                                testingMode === 'wrong' ? pit.wrongCode : pit.rightCode
                              }
                              minHeightClass="min-h-[140px]"
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </section>

          {/* Interactive Python Playgrounds */}
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-zinc-950 dark:text-white">
                <TerminalSquare
                  className="h-5 w-5 text-zinc-900 dark:text-emerald-400"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-lg font-bold">
                    Interactive Python Playground (Pyodide)
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Jalankan contoh kode langsung di browser. Kode yang memakai{' '}
                    <code className="font-mono">input()</code> otomatis membuka prompt interaktif.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-5">
              {module.examples.map((ex) => (
                <PythonPlayground
                  key={ex.id}
                  title={ex.title}
                  description={ex.description}
                  initialCode={ex.code}
                  expectedOutput={ex.expectedOutput}
                  sampleInputs={ex.sampleInputs}
                />
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: Code Tracing — Persis CodePrep C */}
      {activeTab === 'tracing' && (
        <div key={`${module.id}-tracing`} className="animate-tab-enter">
          <CodeTracer
            key={module.id}
            moduleId={module.id}
            tracingCases={module.tracingCases}
          />
        </div>
      )}

      {/* TAB 3: Latihan & Lab Modul */}
      {activeTab === 'latihan' && (
        <div key={`${module.id}-latihan`} className="animate-tab-enter space-y-6">
          <div className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-950 text-white dark:bg-zinc-800">
                <FlaskConical className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-bold text-zinc-950 dark:text-white">
                  Latihan In-Class &amp; Homework (Modul {module.number})
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Kerjakan langsung di playground Pyodide atau lihat seluruh 12 studi kasus pada halaman Lab.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenModuleLabs(module.number)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-zinc-950 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-zinc-800 dark:bg-emerald-600"
            >
              Buka Semua Lab ({moduleLabs.length} di Bab ini)
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {moduleLabs.map((ex) => {
            const isDone = completedLabIds.includes(ex.id);
            const hintCount = revealedHints[ex.id] || 0;
            const isSolOpen = !!visibleSolutions[ex.id];
            const currentCode = labPlaygroundCodes[ex.id] ?? ex.starterCode;

            return (
              <article
                key={ex.id}
                className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs sm:p-6 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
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
                    <h4 className="mt-2 text-lg font-bold text-zinc-950 dark:text-white">
                      {ex.title}
                    </h4>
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
                        : 'border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200'
                    }`}
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                        Selesai
                      </>
                    ) : (
                      <>
                        <Circle className="h-4 w-4" />
                        Tandai Selesai
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-4 rounded-xl border border-zinc-200 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-950/50">
                  <div className="mb-2 text-xs font-bold tracking-wide text-zinc-700 uppercase dark:text-zinc-300">
                    Checklist Spesifikasi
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

                <div className="mt-4">
                  <PythonPlayground
                    title={`Starter Code: ${ex.title}`}
                    initialCode={ex.starterCode}
                    code={currentCode}
                    onCodeChange={(next) =>
                      setLabPlaygroundCodes((prev) => ({ ...prev, [ex.id]: next }))
                    }
                    sampleInputs={ex.sampleInputs}
                    minHeightClass="min-h-[200px]"
                  />
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    disabled={hintCount >= ex.hints.length}
                    onClick={() =>
                      setRevealedHints((prev) => ({
                        ...prev,
                        [ex.id]: Math.min(ex.hints.length, (prev[ex.id] || 0) + 1),
                      }))
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-900 transition-colors hover:bg-amber-100 disabled:opacity-50 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200"
                  >
                    <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                    {hintCount === 0
                      ? `Buka Petunjuk (${ex.hints.length})`
                      : hintCount < ex.hints.length
                        ? `Petunjuk Berikutnya (${hintCount}/${ex.hints.length})`
                        : `Semua Petunjuk Terbuka`}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setVisibleSolutions((prev) => ({
                        ...prev,
                        [ex.id]: !prev[ex.id],
                      }))
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-3.5 py-2 text-xs font-bold text-zinc-800 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                  >
                    {isSolOpen ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                        Sembunyikan Referensi Solusi
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        Lihat Referensi Solusi
                      </>
                    )}
                  </button>
                </div>

                {hintCount > 0 && (
                  <div className="mt-3 space-y-2 rounded-xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/50 dark:bg-amber-950/20">
                    {ex.hints.slice(0, hintCount).map((hint, hIdx) => (
                      <div
                        key={hIdx}
                        className="flex items-start gap-2 text-xs leading-relaxed text-amber-900 dark:text-amber-100"
                      >
                        <span className="rounded bg-amber-200/80 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber-950">
                          #{hIdx + 1}
                        </span>
                        <span>{hint}</span>
                      </div>
                    ))}
                  </div>
                )}

                {isSolOpen && (
                  <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/20">
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-emerald-950 dark:text-emerald-200">
                        Referensi Solusi Lengkap
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setLabPlaygroundCodes((prev) => ({
                            ...prev,
                            [ex.id]: ex.solutionCode,
                          }))
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-emerald-800"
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
          })}
        </div>
      )}

      {/* Module Footer Controls — Persis CodePrep C */}
      <footer className="mt-8 flex flex-col items-stretch justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-center justify-between gap-2 sm:justify-start">
          <button
            type="button"
            onClick={() => prevModule && onSelectModule(prevModule.id)}
            disabled={!prevModule}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {prevModule ? prevModule.shortTitle : 'Awal'}
          </button>

          {nextModule ? (
            <button
              type="button"
              onClick={() => onSelectModule(nextModule.id)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
            >
              {nextModule.shortTitle}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenCbt}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-900 bg-zinc-900 px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 dark:border-amber-500 dark:bg-amber-500 dark:text-zinc-950"
            >
              <Trophy className="h-4 w-4 text-amber-400 dark:text-zinc-950" aria-hidden="true" />
              UAS CBT Simulator
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onToggleComplete}
          className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-all focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:outline-none ${
            isCompleted
              ? 'border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
              : 'bg-zinc-950 text-white shadow-xs hover:bg-zinc-800 dark:bg-emerald-600 dark:hover:bg-emerald-500'
          }`}
        >
          {isCompleted ? (
            <>
              <CheckCircle2 className="h-4.5 w-4.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              Modul Sudah Selesai (Klik untuk batal)
            </>
          ) : (
            <>
              <Circle className="h-4.5 w-4.5" aria-hidden="true" />
              Tandai Modul Selesai
            </>
          )}
        </button>
      </footer>
    </div>
  );
}
