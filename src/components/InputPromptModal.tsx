import React, { useState, useEffect, useRef } from 'react';
import { Terminal, CornerDownLeft, X } from 'lucide-react';
import type { InputRequest } from '../utils/pyodideRunner';

interface InputPromptModalProps {
  request: InputRequest | null;
  onSubmit: (value: string) => void;
  onCancel: () => void;
}

export default function InputPromptModal({
  request,
  onSubmit,
  onCancel,
}: InputPromptModalProps) {
  const [value, setValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (request) {
      setValue('');
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 30);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [request]);

  if (!request) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(value);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pyodide-input-title"
    >
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-50 px-5 py-3.5 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-950 text-emerald-400 dark:bg-zinc-800">
              <Terminal className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <h3
                id="pyodide-input-title"
                className="text-sm font-bold text-zinc-950 dark:text-zinc-100"
              >
                Python <code className="font-mono text-emerald-600 dark:text-emerald-400">input()</code> Prompt #{request.stepNumber}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg p-1 text-zinc-500 transition-colors hover:bg-zinc-200/70 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            aria-label="Batalkan eksekusi"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          {request.partialOutput && (
            <div>
              <div className="mb-1.5 text-[11px] font-bold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                Output Konsol Sejauh Ini
              </div>
              <pre className="max-h-36 overflow-y-auto rounded-xl border border-zinc-800 bg-zinc-950 p-3 font-mono text-xs leading-relaxed text-emerald-300">
                {request.partialOutput}
              </pre>
            </div>
          )}

          <div>
            <label
              htmlFor="pyodide-modal-input"
              className="block text-sm font-semibold text-zinc-900 dark:text-zinc-100"
            >
              {request.prompt}
            </label>
            <input
              ref={inputRef}
              id="pyodide-modal-input"
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Ketik nilai input lalu tekan Enter..."
              className="mt-2 w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 font-mono text-sm text-zinc-900 placeholder:font-sans placeholder:text-zinc-400 focus:border-zinc-950 focus:ring-2 focus:ring-zinc-300 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-emerald-400 dark:focus:ring-emerald-900"
            />
            <p className="mt-1.5 text-[11px] text-zinc-500 dark:text-zinc-400">
              Nilai dikembalikan sebagai <code className="font-mono">str</code> persis seperti{' '}
              <code className="font-mono">builtins.input()</code> di Python.
            </p>
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onCancel}
              className="rounded-xl border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
            >
              Batal
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-zinc-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
            >
              <span>Kirim Input</span>
              <CornerDownLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
