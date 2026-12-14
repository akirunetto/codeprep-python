import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { tokenizePythonLine, TOKEN_COLOR_CLASS } from '../utils/pythonHighlight';

interface PythonCodeBlockProps {
  code: string;
  language?: 'python' | 'text';
  showLineNumbers?: boolean;
  showCopy?: boolean;
  className?: string;
  compact?: boolean;
}

export default function PythonCodeBlock({
  code,
  language = 'python',
  showLineNumbers = false,
  showCopy = false,
  className = '',
  compact = false,
}: PythonCodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const lines = code.split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 ${className}`}
    >
      {showCopy && (
        <button
          type="button"
          onClick={handleCopy}
          className="absolute top-2.5 right-2.5 z-10 inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-900/90 px-2.5 py-1 text-[11px] font-semibold text-zinc-200 transition-colors hover:bg-zinc-800"
          aria-label="Salin kode"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
              <span className="text-emerald-300">Tersalin</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      )}
      <pre
        className={`overflow-x-auto font-mono ${
          compact ? 'p-3 text-[12.5px] leading-relaxed' : 'p-4 text-[13px] leading-relaxed'
        } text-zinc-100`}
      >
        <code>
          {lines.map((line, lineIdx) => (
            <div key={lineIdx} className="flex min-w-max">
              {showLineNumbers && (
                <span className="mr-4 inline-block w-6 shrink-0 select-none text-right text-zinc-600">
                  {lineIdx + 1}
                </span>
              )}
              <span className="flex-1">
                {language === 'python' ? (
                  line.length === 0 ? (
                    ' '
                  ) : (
                    tokenizePythonLine(line).map((tok, tokIdx) => (
                      <span key={tokIdx} className={TOKEN_COLOR_CLASS[tok.type]}>
                        {tok.value}
                      </span>
                    ))
                  )
                ) : (
                  <span className="text-zinc-200">{line || ' '}</span>
                )}
              </span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}
