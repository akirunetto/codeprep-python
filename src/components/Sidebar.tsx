import React from 'react';
import {
  Terminal,
  GitFork,
  Database,
  Repeat,
  Boxes,
  Cpu,
  CheckCircle2,
  Circle,
  Check,
  GraduationCap,
  X,
  RotateCcw,
  PanelLeftClose,
  PanelLeftOpen,
  Trophy,
  FlaskConical,
  LayoutDashboard,
} from 'lucide-react';
import type { ModuleIconName, PythonModule, ViewMode } from '../types/curriculum';

const ICON_MAP: Record<ModuleIconName, React.ComponentType<{ className?: string }>> = {
  Terminal,
  GitFork,
  Database,
  Repeat,
  Boxes,
  Cpu,
};

interface SidebarProps {
  modules: PythonModule[];
  activeView: ViewMode;
  activeModuleId: string;
  onSelectDashboard: () => void;
  onSelectModule: (id: string) => void;
  onSelectLab: () => void;
  onSelectCbt: () => void;
  completedIds: string[];
  completedLabsCount: number;
  totalLabsCount: number;
  solvedDrillCount: number;
  totalDrillCount: number;
  cbtBestScore: number | null;
  totalCbtCount: number;
  onResetProgress: () => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export default function Sidebar({
  modules,
  activeView,
  activeModuleId,
  onSelectDashboard,
  onSelectModule,
  onSelectLab,
  onSelectCbt,
  completedIds,
  completedLabsCount,
  totalLabsCount,
  solvedDrillCount,
  totalDrillCount,
  cbtBestScore,
  totalCbtCount,
  onResetProgress,
  isCollapsed,
  onToggleCollapse,
  isOpenMobile,
  onCloseMobile,
}: SidebarProps) {
  const completedCount = completedIds.length;
  const totalCount = modules.length;
  const progressPercent = Math.round((completedCount / totalCount) * 100);

  return (
    <>
      {isOpenMobile && (
        <div
          className="fixed inset-0 z-30 bg-zinc-950/50 backdrop-blur-xs transition-opacity lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Navigasi Modul Pembelajaran"
        className={`fixed inset-y-0 left-0 z-40 flex shrink-0 flex-col border-r border-zinc-200 bg-white shadow-sm transition-[width,transform] duration-200 ease-out motion-reduce:transition-none lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 lg:shadow-none dark:border-zinc-800 dark:bg-zinc-900 ${
          isCollapsed ? 'lg:w-[78px]' : 'lg:w-[276px]'
        } w-[276px] ${isOpenMobile ? 'translate-x-0' : '-translate-x-full'}`}
      >
        {/* Brand Header + Desktop Collapse Toggle */}
        <div
          className={`flex h-16 shrink-0 items-center border-b border-zinc-200 px-4 dark:border-zinc-800 ${
            isCollapsed ? 'lg:justify-center lg:px-2' : 'justify-between'
          }`}
        >
          {!isCollapsed ? (
            <button
              type="button"
              onClick={() => {
                onSelectDashboard();
                onCloseMobile();
              }}
              className="flex min-w-0 items-center gap-2.5 text-left"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-zinc-950 text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-950">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h1 className="truncate text-base font-bold tracking-tight text-zinc-950 dark:text-white">
                  CodePrep - Python
                </h1>
                <p className="truncate text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                  Python &amp; CT Interaktif
                </p>
              </div>
            </button>
          ) : (
            <button
              type="button"
              onClick={onToggleCollapse}
              className="hidden h-10 w-10 items-center justify-center rounded-xl bg-zinc-100 text-zinc-900 transition-colors hover:bg-zinc-200 focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:outline-none lg:flex dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
              aria-label="Perluas sidebar"
              aria-expanded={!isCollapsed}
              title="Perluas sidebar (Ctrl+B)"
            >
              <PanelLeftOpen className="h-5 w-5" aria-hidden="true" />
            </button>
          )}

          <div className="flex items-center gap-1">
            {!isCollapsed && (
              <button
                type="button"
                onClick={onToggleCollapse}
                className="hidden rounded-lg p-1.5 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:outline-none lg:inline-flex dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
                aria-label="Ciutkan sidebar"
                aria-expanded={!isCollapsed}
                title="Ciutkan sidebar (Ctrl+B)"
              >
                <PanelLeftClose className="h-4.5 w-4.5" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={onCloseMobile}
              className="rounded-lg p-1.5 text-zinc-500 transition-colors hover:bg-zinc-100 lg:hidden dark:text-zinc-400 dark:hover:bg-zinc-800"
              aria-label="Tutup menu navigasi"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Overall Progress Card */}
        {!isCollapsed ? (
          <div className="border-b border-zinc-100 bg-zinc-50/80 px-4 py-3.5 dark:border-zinc-800 dark:bg-zinc-950/40">
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                Progres Modul
              </span>
              <span className="font-mono font-bold text-zinc-950 dark:text-white">
                {completedCount}/{totalCount} ({progressPercent}%)
              </span>
            </div>
            <div
              className="h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800"
              role="progressbar"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Persentase modul selesai"
            >
              <div
                className="h-full rounded-full bg-zinc-950 transition-all duration-300 motion-reduce:transition-none dark:bg-emerald-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
              {completedCount === totalCount
                ? 'Semua 6 modul selesai! Coba UAS CBT.'
                : 'Pelajari berurutan dari Modul 09 hingga 14.'}
            </p>
          </div>
        ) : (
          <div
            className="hidden flex-col items-center border-b border-zinc-100 bg-zinc-50/80 py-3 lg:flex dark:border-zinc-800 dark:bg-zinc-950/40"
            title={`Progres Modul: ${completedCount} dari ${totalCount} (${progressPercent}%)`}
          >
            <span className="font-mono text-xs font-bold text-zinc-950 dark:text-white">
              {completedCount}/{totalCount}
            </span>
            <div className="mt-1.5 h-1.5 w-10 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              <div
                className="h-full rounded-full bg-zinc-950 transition-all duration-300 dark:bg-emerald-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}

        {/* Navigation List */}
        <nav
          className="flex-1 space-y-1.5 overflow-y-auto px-2.5 py-3"
          aria-label="Daftar Modul dan Simulasi UAS"
        >
          {!isCollapsed && (
            <div className="px-2 pb-1 text-[11px] font-bold tracking-wider text-zinc-400 uppercase dark:text-zinc-500">
              Kurikulum UAS
            </div>
          )}

          {modules.map((mod) => {
            const Icon = ICON_MAP[mod.iconName] || Terminal;
            const isActive = activeView === 'module' && mod.id === activeModuleId;
            const isDone = completedIds.includes(mod.id);
            const numLabel = mod.number < 10 ? `0${mod.number}` : `${mod.number}`;

            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => {
                  onSelectModule(mod.id);
                  onCloseMobile();
                }}
                title={
                  isCollapsed
                    ? `${numLabel}. ${mod.title}${isDone ? ' (Selesai)' : ''}`
                    : undefined
                }
                aria-current={isActive ? 'page' : undefined}
                className={`group relative flex w-full items-center rounded-xl transition-all duration-150 focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:outline-none motion-reduce:transition-none ${
                  isCollapsed
                    ? 'gap-3 px-3 py-2.5 lg:justify-center lg:px-0 lg:py-2.5'
                    : 'gap-3 px-3 py-2.5 text-left'
                } ${
                  isActive
                    ? 'bg-zinc-950 font-semibold text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-950'
                    : 'font-medium text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white'
                }`}
              >
                <div
                  className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                    isActive
                      ? 'bg-zinc-800 text-white dark:bg-zinc-900 dark:text-white'
                      : isDone
                        ? 'bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200/80 dark:bg-emerald-950/60 dark:text-emerald-400 dark:ring-emerald-800'
                        : 'bg-zinc-100 text-zinc-600 group-hover:bg-zinc-200 group-hover:text-zinc-900 dark:bg-zinc-800 dark:text-zinc-300 dark:group-hover:bg-zinc-700'
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  {isCollapsed && (
                    <span
                      className={`absolute -top-1 -right-1 hidden h-4 w-4 items-center justify-center rounded-full font-mono text-[9px] font-bold ring-2 ring-white lg:flex dark:ring-zinc-900 ${
                        isDone
                          ? 'bg-emerald-500 text-white'
                          : isActive
                            ? 'bg-zinc-950 text-white dark:bg-emerald-500'
                            : 'bg-zinc-200 text-zinc-800 dark:bg-zinc-700 dark:text-zinc-200'
                      }`}
                    >
                      {isDone ? <Check className="h-2.5 w-2.5" aria-hidden="true" /> : mod.number}
                    </span>
                  )}
                </div>

                <div className={`min-w-0 flex-1 ${isCollapsed ? 'lg:hidden' : ''}`}>
                  <div className="flex items-center gap-1.5 text-sm">
                    <span
                      className={`font-mono text-xs ${
                        isActive ? 'text-zinc-400 dark:text-zinc-600' : 'text-zinc-400 dark:text-zinc-500'
                      }`}
                    >
                      {numLabel}
                    </span>
                    <span className="truncate">{mod.shortTitle}</span>
                  </div>
                  <div
                    className={`truncate text-[11px] font-normal ${
                      isActive ? 'text-zinc-300 dark:text-zinc-600' : 'text-zinc-500 dark:text-zinc-400'
                    }`}
                  >
                    {mod.estimatedTime}
                  </div>
                </div>

                <div className={isCollapsed ? 'lg:hidden' : 'shrink-0'}>
                  {isDone ? (
                    <CheckCircle2
                      className={`h-4.5 w-4.5 ${
                        isActive ? 'text-emerald-400 dark:text-emerald-600' : 'text-emerald-500'
                      }`}
                      aria-label="Modul selesai"
                    />
                  ) : (
                    <Circle
                      className={`h-4 w-4 ${
                        isActive
                          ? 'text-zinc-600 dark:text-zinc-400'
                          : 'text-zinc-300 group-hover:text-zinc-400 dark:text-zinc-700'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </div>
              </button>
            );
          })}

          {/* Separator + Simulasi & Lab Praktik (Exact CodePrep C Bottom Cards) */}
          <div className="my-2 border-t border-zinc-200 pt-2 dark:border-zinc-800">
            {!isCollapsed && (
              <div className="px-2 pb-1 text-[11px] font-bold tracking-wider text-zinc-400 uppercase dark:text-zinc-500">
                Ujian &amp; Lab Praktik
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                onSelectCbt();
                onCloseMobile();
              }}
              title={
                isCollapsed
                  ? `Drill Exam & CBT (${solvedDrillCount}/${totalDrillCount})`
                  : undefined
              }
              aria-current={activeView === 'cbt' ? 'page' : undefined}
              className={`group relative flex w-full items-center rounded-xl transition-all duration-150 focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:outline-none ${
                isCollapsed
                  ? 'gap-3 px-3 py-2.5 lg:justify-center lg:px-0 lg:py-2.5'
                  : 'gap-3 px-3 py-2.5 text-left'
              } ${
                activeView === 'cbt'
                  ? 'bg-zinc-950 font-semibold text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-950'
                  : 'border border-zinc-200 bg-zinc-50 font-semibold text-zinc-900 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-800/60 dark:text-zinc-100 dark:hover:bg-zinc-800'
              }`}
            >
              <div
                className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                  activeView === 'cbt'
                    ? 'bg-zinc-800 text-amber-400 dark:bg-zinc-900'
                    : 'bg-zinc-900 text-white dark:bg-zinc-700'
                }`}
              >
                <Trophy className="h-4.5 w-4.5" aria-hidden="true" />
                {isCollapsed && (
                  <span className="absolute -top-1 -right-1 hidden h-4 w-4 items-center justify-center rounded-full bg-zinc-950 font-mono text-[9px] font-bold text-white ring-2 ring-white lg:flex dark:bg-amber-500 dark:text-zinc-950 dark:ring-zinc-900">
                    {totalDrillCount}
                  </span>
                )}
              </div>

              <div className={`min-w-0 flex-1 ${isCollapsed ? 'lg:hidden' : ''}`}>
                <div className="truncate text-sm">Drill Exam &amp; CBT</div>
                <div
                  className={`truncate font-mono text-[11px] font-normal ${
                    activeView === 'cbt'
                      ? 'text-zinc-300 dark:text-zinc-600'
                      : 'text-zinc-500 dark:text-zinc-400'
                  }`}
                >
                  {solvedDrillCount}/{totalDrillCount} level
                  {cbtBestScore !== null ? ` · CBT ${cbtBestScore}/${totalCbtCount}` : ''}
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                onSelectLab();
                onCloseMobile();
              }}
              title={
                isCollapsed
                  ? `Lab & Capstone OOP (${completedLabsCount}/${totalLabsCount})`
                  : undefined
              }
              aria-current={activeView === 'lab' ? 'page' : undefined}
              className={`group relative mt-2 flex w-full items-center rounded-xl transition-all duration-150 focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:outline-none ${
                isCollapsed
                  ? 'gap-3 px-3 py-2.5 lg:justify-center lg:px-0 lg:py-2.5'
                  : 'gap-3 px-3 py-2.5 text-left'
              } ${
                activeView === 'lab'
                  ? 'bg-zinc-950 font-semibold text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-950'
                  : 'border border-zinc-200 bg-zinc-50 font-semibold text-zinc-900 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-800/60 dark:text-zinc-100 dark:hover:bg-zinc-800'
              }`}
            >
              <div
                className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                  activeView === 'lab'
                    ? 'bg-zinc-800 text-amber-400 dark:bg-zinc-900'
                    : 'bg-zinc-900 text-white dark:bg-zinc-700'
                }`}
              >
                <FlaskConical className="h-4.5 w-4.5" aria-hidden="true" />
              </div>

              <div className={`min-w-0 flex-1 ${isCollapsed ? 'lg:hidden' : ''}`}>
                <div className="truncate text-sm">Lab &amp; Capstone OOP</div>
                <div
                  className={`truncate font-mono text-[11px] font-normal ${
                    activeView === 'lab'
                      ? 'text-zinc-300 dark:text-zinc-600'
                      : 'text-zinc-500 dark:text-zinc-400'
                  }`}
                >
                  {completedLabsCount}/{totalLabsCount} studi kasus
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                onSelectDashboard();
                onCloseMobile();
              }}
              title={isCollapsed ? 'Overview & Peta Topik UAS' : undefined}
              aria-current={activeView === 'dashboard' ? 'page' : undefined}
              className={`group relative mt-2 flex w-full items-center rounded-xl transition-all duration-150 focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:outline-none ${
                isCollapsed
                  ? 'gap-3 px-3 py-2.5 lg:justify-center lg:px-0 lg:py-2.5'
                  : 'gap-3 px-3 py-2.5 text-left'
              } ${
                activeView === 'dashboard'
                  ? 'bg-zinc-950 font-semibold text-white shadow-xs dark:bg-zinc-100 dark:text-zinc-950'
                  : 'border border-zinc-200 bg-zinc-50 font-semibold text-zinc-900 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-800/60 dark:text-zinc-100 dark:hover:bg-zinc-800'
              }`}
            >
              <div
                className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                  activeView === 'dashboard'
                    ? 'bg-zinc-800 text-emerald-400 dark:bg-zinc-900'
                    : 'bg-zinc-900 text-white dark:bg-zinc-700'
                }`}
              >
                <LayoutDashboard className="h-4.5 w-4.5" aria-hidden="true" />
              </div>

              <div className={`min-w-0 flex-1 ${isCollapsed ? 'lg:hidden' : ''}`}>
                <div className="truncate text-sm">Overview &amp; Peta UAS</div>
                <div
                  className={`truncate font-mono text-[11px] font-normal ${
                    activeView === 'dashboard'
                      ? 'text-zinc-300 dark:text-zinc-600'
                      : 'text-zinc-500 dark:text-zinc-400'
                  }`}
                >
                  Readiness &amp; Kisi-kisi
                </div>
              </div>
            </button>
          </div>
        </nav>

        {/* Footer Info & Reset */}
        <div
          className={`border-t border-zinc-200 px-4 py-3 dark:border-zinc-800 ${
            isCollapsed ? 'lg:flex lg:justify-center lg:px-2' : ''
          }`}
        >
          {!isCollapsed ? (
            <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
              <span>Progres tersimpan lokal</span>
              {(completedCount > 0 || completedLabsCount > 0 || cbtBestScore !== null) && (
                <button
                  type="button"
                  onClick={onResetProgress}
                  className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-zinc-500 transition-colors hover:bg-rose-50 hover:text-rose-600 focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:outline-none dark:text-zinc-400 dark:hover:bg-rose-950/60 dark:hover:text-rose-400"
                  title="Reset semua progres modul"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset
                </button>
              )}
            </div>
          ) : (
            (completedCount > 0 || completedLabsCount > 0 || cbtBestScore !== null) && (
              <button
                type="button"
                onClick={onResetProgress}
                className="hidden rounded-lg p-2 text-zinc-500 transition-colors hover:bg-rose-50 hover:text-rose-600 focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:outline-none lg:inline-flex dark:text-zinc-400 dark:hover:bg-rose-950/60 dark:hover:text-rose-400"
                title="Reset semua progres modul"
                aria-label="Reset semua progres modul"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
            )
          )}
        </div>
      </aside>
    </>
  );
}
