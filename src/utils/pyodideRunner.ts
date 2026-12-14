export type PyodideEngineStatus = 'idle' | 'loading' | 'ready' | 'error';

export interface InputRequest {
  prompt: string;
  partialOutput: string;
  stepNumber: number;
}

export interface RunPythonResult {
  success: boolean;
  output: string;
  error: string | null;
  cancelled?: boolean;
  executionMs: number;
}

interface PyodideInterface {
  runPython: (code: string) => unknown;
  globals: {
    get: (name: string) => unknown;
    set: (name: string, value: unknown) => void;
    delete: (name: string) => void;
  };
}

declare global {
  interface Window {
    loadPyodide?: (config: { indexURL: string }) => Promise<PyodideInterface>;
  }
}

const PYODIDE_INDEX_URL = 'https://cdn.jsdelivr.net/pyodide/v0.27.5/full/';
const PYODIDE_SCRIPT_URL = `${PYODIDE_INDEX_URL}pyodide.js`;

let pyodidePromise: Promise<PyodideInterface> | null = null;
let pyodideInstance: PyodideInterface | null = null;
let engineStatus: PyodideEngineStatus = 'idle';
const statusListeners = new Set<(status: PyodideEngineStatus) => void>();

function setEngineStatus(next: PyodideEngineStatus) {
  engineStatus = next;
  statusListeners.forEach((cb) => cb(next));
}

export function getPyodideStatus(): PyodideEngineStatus {
  return engineStatus;
}

export function subscribePyodideStatus(
  listener: (status: PyodideEngineStatus) => void
): () => void {
  statusListeners.add(listener);
  listener(engineStatus);
  return () => {
    statusListeners.delete(listener);
  };
}

function loadScriptOnce(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`) as HTMLScriptElement | null;
    if (existing) {
      if (window.loadPyodide) {
        resolve();
        return;
      }
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener(
        'error',
        () => reject(new Error('Gagal memuat skrip Pyodide dari CDN.')),
        { once: true }
      );
      return;
    }

    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Gagal memuat skrip Pyodide dari CDN.'));
    document.head.appendChild(script);
  });
}

export async function ensurePyodideLoaded(): Promise<PyodideInterface> {
  if (pyodideInstance) {
    return pyodideInstance;
  }
  if (pyodidePromise) {
    return pyodidePromise;
  }

  setEngineStatus('loading');
  pyodidePromise = (async () => {
    try {
      await loadScriptOnce(PYODIDE_SCRIPT_URL);
      if (!window.loadPyodide) {
        throw new Error('window.loadPyodide tidak tersedia setelah memuat skrip.');
      }
      const py = await window.loadPyodide({ indexURL: PYODIDE_INDEX_URL });
      pyodideInstance = py;
      setEngineStatus('ready');
      return py;
    } catch (err) {
      pyodidePromise = null;
      setEngineStatus('error');
      throw err;
    }
  })();

  return pyodidePromise;
}

const HARNESS_PYTHON = `
import builtins
import io
import json
import random
import sys
import traceback

class __CodePrepNeedInput__(BaseException):
    def __init__(self, prompt_text):
        super().__init__(prompt_text)
        self.prompt_text = prompt_text

def __codeprep_run__(user_code, queued_inputs_json, seed_value):
    queued_inputs = json.loads(queued_inputs_json)
    input_state = {"idx": 0}
    stdout_buf = io.StringIO()
    stderr_buf = io.StringIO()

    orig_stdout = sys.stdout
    orig_stderr = sys.stderr
    orig_input = builtins.input
    orig_trace = sys.gettrace()

    def custom_input(prompt=""):
        prompt_str = "" if prompt is None else str(prompt)
        idx = input_state["idx"]
        if idx < len(queued_inputs):
            val = str(queued_inputs[idx])
            input_state["idx"] += 1
            stdout_buf.write(f"{prompt_str}{val}\\n")
            return val
        raise __CodePrepNeedInput__(prompt_str)

    step_counter = {"count": 0}
    max_steps = 60000

    def trace_guard(frame, event, arg):
        if event == "line" and frame.f_code.co_filename == "<playground>":
            step_counter["count"] += 1
            if step_counter["count"] > max_steps:
                raise RuntimeError(
                    "Eksekusi dihentikan: melebihi batas 60.000 langkah (kemungkinan infinite loop)."
                )
        return trace_guard

    sys.stdout = stdout_buf
    sys.stderr = stderr_buf
    builtins.input = custom_input
    random.seed(seed_value)

    try:
        compiled = compile(user_code, "<playground>", "exec")
        namespace = {"__name__": "__main__"}
        sys.settrace(trace_guard)
        exec(compiled, namespace, namespace)
        return json.dumps({
            "status": "ok",
            "stdout": stdout_buf.getvalue(),
            "stderr": stderr_buf.getvalue(),
        })
    except __CodePrepNeedInput__ as need:
        return json.dumps({
            "status": "need_input",
            "prompt": need.prompt_text,
            "stdout": stdout_buf.getvalue(),
        })
    except BaseException as exc:
        tb_lines = traceback.format_exception(type(exc), exc, exc.__traceback__)
        filtered = []
        found_playground = False
        for line in tb_lines:
            if 'File "<playground>"' in line:
                found_playground = True
            if found_playground or line.startswith(type(exc).__name__) or not line.strip().startswith("File "):
                filtered.append(line)
        clean_tb = "".join(filtered) if filtered else "".join(tb_lines)
        return json.dumps({
            "status": "error",
            "stdout": stdout_buf.getvalue(),
            "error": clean_tb.strip(),
        })
    finally:
        sys.settrace(orig_trace)
        sys.stdout = orig_stdout
        sys.stderr = orig_stderr
        builtins.input = orig_input
`;

let harnessInstalled = false;

export async function runPythonCode(
  code: string,
  onRequestInput: (req: InputRequest) => Promise<string | null>,
  preloadedInputs: string[] = []
): Promise<RunPythonResult> {
  const startTime = performance.now();
  const py = await ensurePyodideLoaded();

  if (!harnessInstalled) {
    py.runPython(HARNESS_PYTHON);
    harnessInstalled = true;
  }

  const inputQueue: string[] = [...preloadedInputs];
  const seed = Math.floor(Math.random() * 1_000_000_000);
  let promptCount = 0;

  while (true) {
    py.globals.set('__cp_user_code__', code);
    py.globals.set('__cp_inputs_json__', JSON.stringify(inputQueue));
    py.globals.set('__cp_seed__', seed);

    let rawResult = '';
    try {
      rawResult = String(
        py.runPython(
          '__codeprep_run__(__cp_user_code__, __cp_inputs_json__, __cp_seed__)'
        )
      );
    } finally {
      py.globals.delete('__cp_user_code__');
      py.globals.delete('__cp_inputs_json__');
      py.globals.delete('__cp_seed__');
    }

    const parsed = JSON.parse(rawResult) as
      | { status: 'ok'; stdout: string; stderr: string }
      | { status: 'need_input'; prompt: string; stdout: string }
      | { status: 'error'; stdout: string; error: string };

    if (parsed.status === 'need_input') {
      promptCount += 1;
      if (promptCount > 50) {
        return {
          success: false,
          output: parsed.stdout,
          error: 'Eksekusi dihentikan: terlalu banyak permintaan input (> 50 kali).',
          executionMs: Math.round(performance.now() - startTime),
        };
      }
      const userValue = await onRequestInput({
        prompt: parsed.prompt || 'Masukkan input:',
        partialOutput: parsed.stdout,
        stepNumber: inputQueue.length + 1,
      });

      if (userValue === null) {
        return {
          success: false,
          cancelled: true,
          output: parsed.stdout,
          error: '[Eksekusi dibatalkan oleh pengguna pada input()]',
          executionMs: Math.round(performance.now() - startTime),
        };
      }

      inputQueue.push(userValue);
      continue;
    }

    const elapsed = Math.round(performance.now() - startTime);

    if (parsed.status === 'error') {
      return {
        success: false,
        output: parsed.stdout,
        error: parsed.error,
        executionMs: elapsed,
      };
    }

    const combinedOut = [parsed.stdout, parsed.stderr].filter(Boolean).join('\n');
    return {
      success: true,
      output: combinedOut,
      error: null,
      executionMs: elapsed,
    };
  }
}
