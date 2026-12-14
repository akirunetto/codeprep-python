import { useState, useEffect } from 'react';
import {
  Menu,
  ArrowLeft,
  GraduationCap,
  Sun,
  Moon,
  Terminal,
} from 'lucide-react';
import { PYTHON_MODULES, UAS_TOPIC_MAP } from './data/modulesData';
import { LAB_EXERCISES } from './data/labData';
import { EXAM_QUESTIONS, EXAM_TOPICS } from './data/examQuestionsData';
import { PYTHON_DRILL_LEVELS } from './data/drillLevelsData';
import Sidebar from './components/Sidebar';
import DashboardView from './components/DashboardView';
import ModuleReader from './components/ModuleReader';
import PracticeLabView from './components/PracticeLabView';
import CbtSimulatorView from './components/CbtSimulatorView';
import type { ExamTopic, ModuleTabId, ThemeMode, ViewMode } from './types/curriculum';
import { readStorage, writeStorage } from './utils/storage';
import {
  ensurePyodideLoaded,
  subscribePyodideStatus,
  type PyodideEngineStatus,
} from './utils/pyodideRunner';

const STORAGE_COMPLETED_MODULES_KEY = 'codeprep_python_completed_modules_v1';
const STORAGE_COMPLETED_LABS_KEY = 'codeprep_python_completed_labs_v1';
const STORAGE_ACTIVE_MODULE_KEY = 'codeprep_python_active_module_v1';
const STORAGE_ACTIVE_VIEW_KEY = 'codeprep_python_active_view_v1';
const STORAGE_SIDEBAR_KEY = 'codeprep_python_sidebar_collapsed_v1';
const STORAGE_TABS_KEY = 'codeprep_python_active_tabs_v1';
const STORAGE_LAB_CODES_KEY = 'codeprep_python_lab_codes_v1';
const STORAGE_DRILL_LEVELS_KEY = 'codeprep_python_solved_drill_levels_v1';
const STORAGE_CBT_BEST_KEY = 'codeprep_python_cbt_best_score_v1';
const STORAGE_THEME_KEY = 'codeprep_python_theme_v1';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = readStorage<string>(STORAGE_THEME_KEY, 'light');
    return saved === 'dark' ? 'dark' : 'light';
  });

  // Default to 'module' (Modul 09) just like CodePrep C!
  const [activeView, setActiveView] = useState<ViewMode>(() => {
    const saved = readStorage<string>(STORAGE_ACTIVE_VIEW_KEY, 'module');
    return saved === 'dashboard' || saved === 'lab' || saved === 'cbt' ? saved : 'module';
  });

  const [activeModuleId, setActiveModuleId] = useState<string>(() => {
    const saved = readStorage<string | null>(STORAGE_ACTIVE_MODULE_KEY, null);
    if (saved && PYTHON_MODULES.some((m) => m.id === saved)) {
      return saved;
    }
    return PYTHON_MODULES[0].id;
  });

  const [completedModuleIds, setCompletedModuleIds] = useState<string[]>(() => {
    const parsed = readStorage<unknown>(STORAGE_COMPLETED_MODULES_KEY, []);
    return Array.isArray(parsed) ? (parsed as string[]) : [];
  });

  const [completedLabIds, setCompletedLabIds] = useState<string[]>(() => {
    const parsed = readStorage<unknown>(STORAGE_COMPLETED_LABS_KEY, []);
    return Array.isArray(parsed) ? (parsed as string[]) : [];
  });

  const [solvedDrillLevels, setSolvedDrillLevels] = useState<number[]>(() => {
    const parsed = readStorage<unknown>(STORAGE_DRILL_LEVELS_KEY, []);
    return Array.isArray(parsed) ? (parsed as number[]) : [];
  });

  const [cbtBestScore, setCbtBestScore] = useState<number | null>(() => {
    const parsed = readStorage<unknown>(STORAGE_CBT_BEST_KEY, null);
    return typeof parsed === 'number' ? parsed : null;
  });

  const [activeTabByModule, setActiveTabByModule] = useState<Record<string, ModuleTabId>>(() => {
    const parsed = readStorage<unknown>(STORAGE_TABS_KEY, {});
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, ModuleTabId>) : {};
  });

  const [labCodes, setLabCodes] = useState<Record<string, string>>(() => {
    const parsed = readStorage<unknown>(STORAGE_LAB_CODES_KEY, {});
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, string>) : {};
  });

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(
    () => readStorage<boolean>(STORAGE_SIDEBAR_KEY, false) === true
  );
  const [isSidebarOpenMobile, setIsSidebarOpenMobile] = useState(false);

  const [labModuleFilter, setLabModuleFilter] = useState<number | 'all'>('all');
  const [cbtTopicFilter, setCbtTopicFilter] = useState<ExamTopic | 'all'>('all');
  const [pyStatus, setPyStatus] = useState<PyodideEngineStatus>('idle');

  // Theme class sync
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    writeStorage(STORAGE_THEME_KEY, theme);
  }, [theme]);

  // Storage sync
  useEffect(() => {
    writeStorage(STORAGE_COMPLETED_MODULES_KEY, completedModuleIds);
  }, [completedModuleIds]);

  useEffect(() => {
    writeStorage(STORAGE_COMPLETED_LABS_KEY, completedLabIds);
  }, [completedLabIds]);

  useEffect(() => {
    writeStorage(STORAGE_ACTIVE_MODULE_KEY, activeModuleId);
  }, [activeModuleId]);

  useEffect(() => {
    writeStorage(STORAGE_ACTIVE_VIEW_KEY, activeView);
  }, [activeView]);

  useEffect(() => {
    writeStorage(STORAGE_TABS_KEY, activeTabByModule);
  }, [activeTabByModule]);

  useEffect(() => {
    writeStorage(STORAGE_LAB_CODES_KEY, labCodes);
  }, [labCodes]);

  useEffect(() => {
    writeStorage(STORAGE_DRILL_LEVELS_KEY, solvedDrillLevels);
  }, [solvedDrillLevels]);

  useEffect(() => {
    writeStorage(STORAGE_SIDEBAR_KEY, isSidebarCollapsed);
  }, [isSidebarCollapsed]);

  useEffect(() => {
    if (cbtBestScore !== null) {
      writeStorage(STORAGE_CBT_BEST_KEY, cbtBestScore);
    }
  }, [cbtBestScore]);

  // Lazy background Pyodide warm-up
  useEffect(() => {
    const unsub = subscribePyodideStatus(setPyStatus);
    const timer = window.setTimeout(() => {
      void ensurePyodideLoaded().catch(() => {
        // Handled cleanly when user clicks Run
      });
    }, 1000);
    return () => {
      unsub();
      window.clearTimeout(timer);
    };
  }, []);

  // Keyboard shortcut Ctrl+B / Cmd+B for sidebar
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        setIsSidebarCollapsed((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const activeIndex = PYTHON_MODULES.findIndex((m) => m.id === activeModuleId);
  const activeModule = PYTHON_MODULES[activeIndex] || PYTHON_MODULES[0];
  const activeTab: ModuleTabId = activeTabByModule[activeModule.id] || 'konsep';
  const prevModule = activeIndex > 0 ? PYTHON_MODULES[activeIndex - 1] : null;
  const nextModule =
    activeIndex < PYTHON_MODULES.length - 1 ? PYTHON_MODULES[activeIndex + 1] : null;

  const handleSetActiveTab = (tabId: ModuleTabId) => {
    setActiveTabByModule((prev) => ({
      ...prev,
      [activeModule.id]: tabId,
    }));
  };

  const handleSelectDashboard = () => {
    setActiveView('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectModule = (id: string) => {
    setActiveView('module');
    setActiveModuleId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectLab = (modFilter: number | 'all' = 'all') => {
    setLabModuleFilter(modFilter);
    setActiveView('lab');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCbt = (topicFilter: ExamTopic | 'all' = 'all') => {
    setCbtTopicFilter(topicFilter);
    setActiveView('cbt');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleModuleComplete = () => {
    setCompletedModuleIds((prev) =>
      prev.includes(activeModule.id)
        ? prev.filter((id) => id !== activeModule.id)
        : [...prev, activeModule.id]
    );
  };

  const handleToggleLabComplete = (labId: string) => {
    setCompletedLabIds((prev) =>
      prev.includes(labId) ? prev.filter((id) => id !== labId) : [...prev, labId]
    );
  };

  const handleLabCodeChange = (labId: string, nextCode: string) => {
    setLabCodes((prev) => ({ ...prev, [labId]: nextCode }));
  };

  const handleMarkDrillLevelSolved = (lvl: number) => {
    setSolvedDrillLevels((prev) => (prev.includes(lvl) ? prev : [...prev, lvl]));
  };

  const handleResetDrillLevels = () => {
    setSolvedDrillLevels([]);
  };

  const handleSaveBestScore = (score: number) => {
    setCbtBestScore((prev) => (prev === null ? score : Math.max(prev, score)));
  };

  const handleResetProgress = () => {
    setCompletedModuleIds([]);
    setCompletedLabIds([]);
    setSolvedDrillLevels([]);
    setCbtBestScore(null);
    try {
      localStorage.removeItem(STORAGE_CBT_BEST_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="flex min-h-screen overflow-x-clip bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-zinc-950 focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white focus:shadow-lg"
      >
        Langsung ke konten utama
      </a>

      <Sidebar
        modules={PYTHON_MODULES}
        activeView={activeView}
        activeModuleId={activeModule.id}
        onSelectDashboard={handleSelectDashboard}
        onSelectModule={handleSelectModule}
        onSelectLab={() => handleSelectLab('all')}
        onSelectCbt={() => handleSelectCbt('all')}
        completedIds={completedModuleIds}
        completedLabsCount={completedLabIds.length}
        totalLabsCount={LAB_EXERCISES.length}
        solvedDrillCount={solvedDrillLevels.length}
        totalDrillCount={PYTHON_DRILL_LEVELS.length}
        cbtBestScore={cbtBestScore}
        totalCbtCount={EXAM_QUESTIONS.length}
        onResetProgress={handleResetProgress}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed((prev) => !prev)}
        isOpenMobile={isSidebarOpenMobile}
        onCloseMobile={() => setIsSidebarOpenMobile(false)}
      />

      {/* Area Kerja Utama */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Sticky Top Bar — Persis CodePrep C */}
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between gap-2 border-b border-zinc-200 bg-white/95 px-3 backdrop-blur-md sm:px-6 lg:px-8 dark:border-zinc-800 dark:bg-zinc-900/95">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setIsSidebarOpenMobile(true)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-zinc-800 transition-colors hover:bg-zinc-100 focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:outline-none lg:hidden dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
              aria-label="Buka menu modul"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
              <span>Menu</span>
            </button>

            <div className="flex min-w-0 items-center gap-1.5 text-xs sm:text-sm">
              <GraduationCap
                className="h-4 w-4 shrink-0 text-zinc-900 lg:hidden dark:text-emerald-400"
                aria-hidden="true"
              />
              {activeView === 'cbt' ? (
                <span className="truncate font-bold text-zinc-950 dark:text-white">
                  Drill Exam &amp; UAS CBT
                </span>
              ) : activeView === 'lab' ? (
                <span className="truncate font-bold text-zinc-950 dark:text-white">
                  Lab Latihan &amp; Capstone OOP
                </span>
              ) : activeView === 'dashboard' ? (
                <span className="truncate font-bold text-zinc-950 dark:text-white">
                  Overview &amp; Peta Topik UAS
                </span>
              ) : (
                <>
                  <span className="shrink-0 font-mono text-xs font-bold text-zinc-950 dark:text-emerald-400">
                    0{activeIndex + 1}/0{PYTHON_MODULES.length}
                  </span>
                  <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
                    /
                  </span>
                  <span className="truncate font-semibold text-zinc-800 dark:text-zinc-200">
                    {activeModule.shortTitle}
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {/* Compact Pyodide status indicator */}
            <span
              className={`hidden items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold sm:inline-flex ${
                pyStatus === 'ready'
                  ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-800'
                  : pyStatus === 'loading'
                    ? 'bg-amber-50 text-amber-800 ring-1 ring-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-800'
                    : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'
              }`}
              title="Status runtime Python WebAssembly (Pyodide)"
            >
              <Terminal className="h-3 w-3" aria-hidden="true" />
              {pyStatus === 'ready'
                ? 'Python Ready'
                : pyStatus === 'loading'
                  ? 'Loading Pyodide...'
                  : pyStatus === 'error'
                    ? 'Pyodide Offline'
                    : 'Pyodide Idle'}
            </span>

            {activeView !== 'module' ? (
              <button
                type="button"
                onClick={() => setActiveView('module')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Kembali ke Modul
              </button>
            ) : (
              <span className="font-mono text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                {completedModuleIds.length}/{PYTHON_MODULES.length} Selesai
              </span>
            )}

            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
              className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
              aria-label={theme === 'light' ? 'Aktifkan mode gelap' : 'Aktifkan mode terang'}
              title={theme === 'light' ? 'Mode Gelap' : 'Mode Terang'}
            >
              {theme === 'light' ? (
                <Moon className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
              )}
            </button>
          </div>
        </header>

        <main
          id="main-content"
          className="mx-auto w-full max-w-6xl flex-1 px-3 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-8"
        >
          {activeView === 'dashboard' && (
            <DashboardView
              modules={PYTHON_MODULES}
              topicMap={UAS_TOPIC_MAP}
              completedModuleIds={completedModuleIds}
              completedLabIds={completedLabIds}
              totalLabsCount={LAB_EXERCISES.length}
              cbtBestScore={cbtBestScore}
              totalCbtCount={EXAM_QUESTIONS.length}
              onSelectModule={handleSelectModule}
              onSelectLab={() => handleSelectLab('all')}
              onSelectCbt={(topic) => handleSelectCbt(topic ?? 'all')}
            />
          )}

          {activeView === 'module' && (
            <ModuleReader
              module={activeModule}
              moduleIndex={activeIndex}
              totalModules={PYTHON_MODULES.length}
              activeTab={activeTab}
              onSetActiveTab={handleSetActiveTab}
              isCompleted={completedModuleIds.includes(activeModule.id)}
              prevModule={prevModule}
              nextModule={nextModule}
              moduleLabs={LAB_EXERCISES.filter((ex) => ex.moduleNumber === activeModule.number)}
              completedLabIds={completedLabIds}
              labCodes={labCodes}
              onLabCodeChange={handleLabCodeChange}
              onToggleLabComplete={handleToggleLabComplete}
              onSelectModule={handleSelectModule}
              onToggleComplete={handleToggleModuleComplete}
              onOpenModuleLabs={(modNum) => handleSelectLab(modNum)}
              onOpenCbt={() => handleSelectCbt('all')}
            />
          )}

          {activeView === 'lab' && (
            <PracticeLabView
              exercises={LAB_EXERCISES}
              completedLabIds={completedLabIds}
              savedCodes={labCodes}
              onCodeChange={handleLabCodeChange}
              onToggleLabComplete={handleToggleLabComplete}
              initialModuleFilter={labModuleFilter}
            />
          )}

          {activeView === 'cbt' && (
            <CbtSimulatorView
              questions={EXAM_QUESTIONS}
              topics={EXAM_TOPICS}
              drillLevels={PYTHON_DRILL_LEVELS}
              solvedDrillLevels={solvedDrillLevels}
              onMarkDrillLevelSolved={handleMarkDrillLevelSolved}
              onResetDrillLevels={handleResetDrillLevels}
              bestScore={cbtBestScore}
              onSaveBestScore={handleSaveBestScore}
              initialTopicFilter={cbtTopicFilter}
            />
          )}
        </main>
      </div>
    </div>
  );
}
