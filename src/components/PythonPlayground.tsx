import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Copy,
  Check,
  RotateCcw,
  Terminal,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  Eye,
  EyeOff,
  CornerDownLeft,
  X,
} from 'lucide-react';
import {
  runPythonCode,
  subscribePyodideStatus,
  type PyodideEngineStatus,
  type InputRequest,
  type RunPythonResult,
} from '../utils/pyodideRunner';
import { tokenizePythonLine, TOKEN_COLOR_CLASS } from '../utils/pythonHighlight';

interface PythonPlaygroundProps {
  title?: string;
  description?: string;
  initialCode: string;
  expectedOutput?: string;
  sampleInputs?: string[];
  code?: string;
  onCodeChange?: (nextCode: string) => void;
  minHeightClass?: string;
}

export default function PythonPlayground({
  title,
  description,
  initialCode,
  expectedOutput,
  sampleInputs,
  code: controlledCode,
  onCodeChange,
  minHeightClass = 'min-h-[200px]',
}: PythonPlaygroundProps) {
  const [internalCode, setInternalCode] = useState(initialCode);
  const activeCode = controlledCode !== undefined ? controlledCode : internalCode;

  const setActiveCode = (next: string) => {
    if (onCodeChange) {
      onCodeChange(next);
    } else {
      setInternalCode(next);
    }
  };

  useEffect(() => {
    if (controlledCode === undefined) {
      setInternalCode(initialCode);
    }
  }, [initialCode, controlledCode]);

  const [pyStatus, setPyStatus] = useState<PyodideEngineStatus>('idle');
  const [isRunning, setIsRunning] = useState(false);
  const [runResult, setRunResult] = useState<RunPythonResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [showExpectedFallback, setShowExpectedFallback] = useState(false);

  const [pendingInput, setPendingInput] = useState<InputRequest | null>(null);
  const [inlineInputValue, setInlineInputValue] = useState('');
  const inputResolverRef = useRef<((val: string | null) => void) | null>(null);
  const inlineInputRef = useRef<HTMLInputElement>(null);
  const consoleSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return subscribePyodideStatus(setPyStatus);
  }, []);

  // Focus inline input right inside this playground without jumping the viewport away
  useEffect(() => {
    if (pendingInput) {
      setInlineInputValue('');
      const timer = window.setTimeout(() => {
        consoleSectionRef.current?.scrollIntoView({
          block: 'nearest',
          behavior: 'smooth',
        });
        inlineInputRef.current?.focus({ preventScroll: true });
      }, 20);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [pendingInput]);

  const requestInputFromInline = (req: InputRequest): Promise<string | null> => {
    return new Promise((resolve) => {
      inputResolverRef.current = resolve;
      setPendingInput(req);
    });
  };

  const handleInlineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const resolver = inputResolverRef.current;
    inputResolverRef.current = null;
    const submitted = inlineInputValue;
    setPendingInput(null);
    setInlineInputValue('');
    resolver?.(submitted);
  };

  const handleInlineCancel = () => {
    const resolver = inputResolverRef.current;
    inputResolverRef.current = null;
    setPendingInput(null);
    setInlineInputValue('');
    resolver?.(null);
  };

  const executeCode = async (preloaded: string[] = []) => {
    if (isRunning) return;
    setIsRunning(true);
    setRunResult(null);
    try {
      const result = await runPythonCode(activeCode, requestInputFromInline, preloaded);
      setRunResult(result);
    } catch (err) {
      setRunResult({
        success: false,
        output: '',
        error:
          err instanceof Error
            ? err.message
            : 'Gagal menjalankan Python di browser. Periksa koneksi internet untuk memuat Pyodide.',
        executionMs: 0,
      });
    } finally {
      setIsRunning(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard errors
    }
  };

  const handleReset = () => {
    if (pendingInput) {
      handleInlineCancel();
    }
    setActiveCode(initialCode);
    setRunResult(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const updated = `${activeCode.slice(0, start)}    ${activeCode.slice(end)}`;
      setActiveCode(updated);
      requestAnimationFrame(() => {
        target.selectionStart = start + 4;
        target.selectionEnd = start + 4;
      });
    } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      void executeCode();
    }
  };

  const lines = activeCode.split('\n');
  const isModified = activeCode !== initialCode;

  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
      {/* Header / Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 bg-zinc-50 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950/60">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-zinc-950 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-300 dark:bg-zinc-800">
              <Terminal className="h-3 w-3" aria-hidden="true" />
              Python 3
            </span>
            {title && (
              <h4 className="truncate text-sm font-bold text-zinc-950 dark:text-zinc-100">
                {title}
              </h4>
            )}
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                pyStatus === 'ready'
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                  : pyStatus === 'loading'
                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
                    : pyStatus === 'error'
                      ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300'
                      : 'bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
              }`}
            >
              {pyStatus === 'ready'
                ? 'Pyodide Siap'
                : pyStatus === 'loading'
                  ? 'Memuat Pyodide...'
                  : pyStatus === 'error'
                    ? 'Engine Offline'
                    : 'Klik Run untuk Eksekusi'}
            </span>
          </div>
          {description && (
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{description}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {sampleInputs && sampleInputs.length > 0 && (
            <button
              type="button"
              onClick={() => void executeCode(sampleInputs)}
              disabled={isRunning}
              title={`Jalankan cepat dengan sample input: ${sampleInputs.join(', ')}`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 disabled:opacity-50 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 dark:hover:bg-emerald-900/60"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Demo Input</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span>Tersalin</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleReset}
            disabled={!isModified && !runResult && !pendingInput}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-45 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={() => void executeCode()}
            disabled={isRunning}
            className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-zinc-800 disabled:opacity-60 dark:bg-emerald-600 dark:hover:bg-emerald-500"
          >
            {isRunning ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                <span>{pendingInput ? 'Menunggu Input...' : 'Menjalankan...'}</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>Run Code</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Unified-Scroll Interactive Syntax-Highlighted Editor */}
      <div
        className={`max-h-[480px] overflow-y-auto bg-zinc-950 font-mono text-[13px] leading-6 ${minHeightClass}`}
      >
        <div className="flex min-h-full">
          {/* Line numbers gutter (scrolls naturally with code) */}
          <div
            aria-hidden="true"
            className="w-11 shrink-0 select-none border-r border-zinc-800/80 bg-zinc-950 py-3.5 pr-2.5 text-right text-xs leading-6 text-zinc-600"
          >
            {lines.map((_, idx) => (
              <div key={idx}>{idx + 1}</div>
            ))}
          </div>

          {/* Horizontal scroll container with 1-to-1 overlay */}
          <div className="min-w-0 flex-1 overflow-x-auto">
            <div className="relative min-h-full w-max min-w-full">
              <pre
                aria-hidden="true"
                className="pointer-events-none m-0 min-h-full p-3.5 font-mono text-[13px] leading-6 whitespace-pre"
              >
                {lines.map((line, lineIdx) => (
                  <div key={lineIdx} className="min-h-6">
                    {line.length === 0 ? (
                      ' '
                    ) : (
                      tokenizePythonLine(line).map((tok, tokIdx) => (
                        <span key={tokIdx} className={TOKEN_COLOR_CLASS[tok.type]}>
                          {tok.value}
                        </span>
                      ))
                    )}
                  </div>
                ))}
              </pre>

              <textarea
                value={activeCode}
                onChange={(e) => setActiveCode(e.target.value)}
                onKeyDown={handleKeyDown}
                spellCheck={false}
                autoCapitalize="off"
                autoComplete="off"
                autoCorrect="off"
                aria-label={title ? `Editor kode Python: ${title}` : 'Editor kode Python'}
                className="absolute inset-0 h-full w-full resize-none overflow-hidden bg-transparent p-3.5 font-mono text-[13px] leading-6 whitespace-pre text-transparent caret-emerald-400 selection:bg-emerald-500/25 focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Console Output & Inline Terminal Input Prompt */}
      <div
        ref={consoleSectionRef}
        className="border-t border-zinc-200 bg-zinc-50/80 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950/70"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold text-zinc-700 dark:text-zinc-300">
            <Terminal className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
            <span>Console Output</span>
            {pendingInput && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-900 ring-1 ring-amber-300 dark:bg-amber-950 dark:text-amber-300 dark:ring-amber-800">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500" />
                Menunggu input() #{pendingInput.stepNumber}
              </span>
            )}
            {!pendingInput && runResult && (
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  runResult.success
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                }`}
              >
                {runResult.success ? (
                  <>
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    Sukses ({runResult.executionMs} ms)
                  </>
                ) : (
                  <>
                    <AlertCircle className="h-3 w-3" aria-hidden="true" />
                    {runResult.cancelled ? 'Dibatalkan' : 'Error'}
                  </>
                )}
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            {expectedOutput && (
              <button
                type="button"
                onClick={() => setShowExpectedFallback((v) => !v)}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                {showExpectedFallback ? (
                  <>
                    <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                    Sembunyikan Referensi Output
                  </>
                ) : (
                  <>
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    Lihat Referensi Output
                  </>
                )}
              </button>
            )}
            <span className="hidden text-[11px] text-zinc-400 sm:inline">
              Ctrl+Enter untuk Run
            </span>
          </div>
        </div>

        {/* Inline Interactive input() Prompt directly inside this playground's console */}
        {pendingInput ? (
          <div className="mt-2.5 overflow-hidden rounded-xl border-2 border-emerald-500/70 bg-zinc-950 shadow-sm">
            {pendingInput.partialOutput && (
              <pre className="max-h-48 overflow-y-auto border-b border-zinc-800 p-3 font-mono text-xs leading-relaxed text-emerald-300">
                {pendingInput.partialOutput}
              </pre>
            )}
            <form
              onSubmit={handleInlineSubmit}
              className="space-y-2.5 bg-zinc-900/90 p-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor={`inline-input-${title || 'playground'}`}
                  className="font-mono text-xs font-semibold text-amber-300 sm:text-[13px]"
                >
                  &gt; {pendingInput.prompt}
                </label>
                <button
                  type="button"
                  onClick={handleInlineCancel}
                  className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-800 px-2 py-1 text-[11px] font-semibold text-zinc-300 transition-colors hover:bg-zinc-700 hover:text-white"
                  title="Batalkan eksekusi (Esc)"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                  Batal
                </button>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  ref={inlineInputRef}
                  id={`inline-input-${title || 'playground'}`}
                  type="text"
                  value={inlineInputValue}
                  onChange={(e) => setInlineInputValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') {
                      e.preventDefault();
                      handleInlineCancel();
                    }
                  }}
                  placeholder="Ketik nilai input lalu tekan Enter..."
                  className="min-w-0 flex-1 rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 font-mono text-sm text-white placeholder:font-sans placeholder:text-zinc-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/30 focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-emerald-500"
                >
                  <span>Kirim</span>
                  <CornerDownLeft className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>
        ) : runResult ? (
          <div className="mt-2.5 space-y-2">
            {runResult.output && (
              <pre className="max-h-60 overflow-auto rounded-xl border border-zinc-800 bg-zinc-950 p-3 font-mono text-xs leading-relaxed text-emerald-300">
                {runResult.output}
              </pre>
            )}
            {runResult.error && (
              <pre className="max-h-52 overflow-auto rounded-xl border border-rose-300 bg-rose-950 p-3 font-mono text-xs leading-relaxed text-rose-200 dark:border-rose-900">
                {runResult.error}
              </pre>
            )}
            {!runResult.output && !runResult.error && (
              <div className="rounded-xl border border-zinc-200 bg-white px-3 py-2 font-mono text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                (Program selesai tanpa mencetak output)
              </div>
            )}
          </div>
        ) : (
          <div className="mt-2 rounded-xl border border-dashed border-zinc-300 bg-white px-3.5 py-2.5 text-xs text-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400">
            Klik <strong className="text-zinc-800 dark:text-zinc-200">Run Code</strong> untuk menjalankan Python langsung di browser (Pyodide WebAssembly). Kode di atas bisa langsung kamu edit!
          </div>
        )}

        {showExpectedFallback && expectedOutput && (
          <div className="mt-2.5 rounded-xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="mb-1 text-[11px] font-bold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
              Referensi Output Terverifikasi
            </div>
            <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-zinc-800 dark:text-zinc-200">
              {expectedOutput}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
