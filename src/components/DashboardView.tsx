import {
  BookOpen,
  FlaskConical,
  ClipboardCheck,
  ArrowRight,
  CheckCircle2,
  Compass,
  Trophy,
  Sparkles,
} from 'lucide-react';
import type { ExamTopic, PythonModule, UasTopicMapItem } from '../types/curriculum';

interface DashboardViewProps {
  modules: PythonModule[];
  topicMap: UasTopicMapItem[];
  completedModuleIds: string[];
  completedLabIds: string[];
  totalLabsCount: number;
  cbtBestScore: number | null;
  totalCbtCount: number;
  onSelectModule: (moduleId: string) => void;
  onSelectLab: () => void;
  onSelectCbt: (topicFilter?: ExamTopic) => void;
}

export default function DashboardView({
  modules,
  topicMap,
  completedModuleIds,
  completedLabIds,
  totalLabsCount,
  cbtBestScore,
  totalCbtCount,
  onSelectModule,
  onSelectLab,
  onSelectCbt,
}: DashboardViewProps) {
  const modulePct = Math.round((completedModuleIds.length / modules.length) * 100);
  const labPct = Math.round((completedLabIds.length / totalLabsCount) * 100);
  const cbtPct = cbtBestScore !== null ? Math.round((cbtBestScore / totalCbtCount) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs sm:p-7 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-3 py-1 font-mono text-[11px] font-bold text-emerald-300 dark:bg-emerald-950 dark:text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Computational Thinking · Python Edition
            </div>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
              CodePrep - Python — Persiapan Lengkap Materi 9–14
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Pelajari 6 modul inti Python, eksekusi kode langsung di browser dengan{' '}
              <span className="font-semibold text-zinc-900 dark:text-zinc-200">Pyodide</span> (termasuk{' '}
              <code className="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-xs dark:bg-zinc-800">
                input()
              </code>{' '}
              interaktif), kerjakan 12 studi kasus Lab &amp; Capstone OOP, dan uji kesiapanmu lewat CBT Simulator 15 soal resmi.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => onSelectModule(modules[0].id)}
              className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-zinc-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              Mulai Materi 9
            </button>
            <button
              type="button"
              onClick={() => onSelectCbt()}
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm font-bold text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
            >
              <ClipboardCheck className="h-4 w-4 text-amber-500" aria-hidden="true" />
              Simulasi CBT UAS
            </button>
          </div>
        </div>

        {/* 3 Progress Metrics */}
        <div className="mt-6 grid grid-cols-1 gap-4 border-t border-zinc-100 pt-5 sm:grid-cols-3 dark:border-zinc-800">
          <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-950/50">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">
                Modul Selesai
              </span>
              <BookOpen className="h-4 w-4 text-zinc-500" aria-hidden="true" />
            </div>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="font-mono text-2xl font-extrabold text-zinc-950 dark:text-white">
                {completedModuleIds.length}/{modules.length}
              </span>
              <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                {modulePct}%
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              <div
                className="h-full rounded-full bg-zinc-950 transition-all dark:bg-emerald-500"
                style={{ width: `${modulePct}%` }}
              />
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-950/50">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">
                Lab &amp; Capstone OOP
              </span>
              <FlaskConical className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            </div>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="font-mono text-2xl font-extrabold text-zinc-950 dark:text-white">
                {completedLabIds.length}/{totalLabsCount}
              </span>
              <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                {labPct}%
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              <div
                className="h-full rounded-full bg-emerald-600 transition-all"
                style={{ width: `${labPct}%` }}
              />
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-950/50">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">
                Skor Terbaik CBT UAS
              </span>
              <Trophy className="h-4 w-4 text-amber-500" aria-hidden="true" />
            </div>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="font-mono text-2xl font-extrabold text-zinc-950 dark:text-white">
                {cbtBestScore !== null ? `${cbtBestScore}/${totalCbtCount}` : `—/${totalCbtCount}`}
              </span>
              <span className="font-mono text-xs font-bold text-amber-600 dark:text-amber-400">
                {cbtBestScore !== null ? `${cbtPct}%` : 'Belum dicoba'}
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              <div
                className="h-full rounded-full bg-amber-500 transition-all"
                style={{ width: `${cbtPct}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* UAS Topic Map */}
      <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs sm:p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mb-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Compass className="h-5 w-5 text-zinc-900 dark:text-emerald-400" aria-hidden="true" />
            <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
              Peta Topik Resmi UAS (Kisi-Kisi)
            </h3>
          </div>
          <span className="rounded-lg bg-zinc-100 px-2.5 py-1 font-mono text-[11px] font-bold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
            7 Domain Ujian
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {topicMap.map((topic, idx) => (
            <button
              key={topic.id}
              type="button"
              onClick={() => {
                if (topic.targetView === 'module' && topic.moduleId) {
                  onSelectModule(topic.moduleId);
                } else {
                  onSelectCbt(topic.cbtTopic);
                }
              }}
              className="group flex flex-col justify-between rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 text-left transition-all hover:border-zinc-400 hover:bg-white dark:border-zinc-800 dark:bg-zinc-950/50 dark:hover:border-zinc-600 dark:hover:bg-zinc-800/70"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-zinc-400">
                    TOPIK 0{idx + 1}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-zinc-950 dark:group-hover:text-white"
                    aria-hidden="true"
                  />
                </div>
                <h4 className="mt-1.5 text-sm font-bold text-zinc-950 dark:text-white">
                  {topic.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {topic.summary}
                </p>
              </div>
              <div className="mt-3 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                {topic.targetView === 'module' ? 'Buka Modul Materi →' : 'Latih di CBT Simulator →'}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Module Directory + Quick Cards */}
      <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs sm:p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
            Daftar Modul Kurikulum (Materi 9 – 14)
          </h3>
          <button
            type="button"
            onClick={onSelectLab}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:underline dark:text-emerald-400"
          >
            Buka Semua 12 Studi Kasus Lab →
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((mod) => {
            const isDone = completedModuleIds.includes(mod.id);
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onSelectModule(mod.id)}
                className="group flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-4 text-left transition-all hover:border-zinc-400 hover:shadow-xs dark:border-zinc-800 dark:bg-zinc-950/50 dark:hover:border-zinc-600"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-zinc-950 px-2 py-0.5 font-mono text-[11px] font-bold text-white dark:bg-zinc-800">
                      MODUL {mod.number}
                    </span>
                    {isDone ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Selesai
                      </span>
                    ) : (
                      <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                        {mod.estimatedTime}
                      </span>
                    )}
                  </div>
                  <h4 className="mt-2.5 text-sm font-bold text-zinc-950 dark:text-white">
                    {mod.shortTitle}
                  </h4>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {mod.subtitle}
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-zinc-100 pt-2.5 text-[11px] font-semibold text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                  <span>{mod.examples.length} Playground · {mod.pitfalls.length} Jebakan</span>
                  <span className="text-zinc-950 group-hover:translate-x-0.5 dark:text-emerald-400">
                    Buka →
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
