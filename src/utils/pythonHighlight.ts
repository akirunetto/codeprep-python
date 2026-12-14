export interface HighlightToken {
  type:
    | 'comment'
    | 'string'
    | 'keyword'
    | 'builtin'
    | 'number'
    | 'operator'
    | 'funcdef'
    | 'self'
    | 'plain';
  value: string;
}

const PYTHON_KEYWORDS = new Set([
  'False',
  'None',
  'True',
  'and',
  'as',
  'assert',
  'async',
  'await',
  'break',
  'class',
  'continue',
  'def',
  'del',
  'elif',
  'else',
  'except',
  'finally',
  'for',
  'from',
  'global',
  'if',
  'import',
  'in',
  'is',
  'lambda',
  'nonlocal',
  'not',
  'or',
  'pass',
  'raise',
  'return',
  'try',
  'while',
  'with',
  'yield',
]);

const PYTHON_BUILTINS = new Set([
  'abs',
  'all',
  'any',
  'bool',
  'dict',
  'enumerate',
  'float',
  'input',
  'int',
  'isinstance',
  'len',
  'list',
  'map',
  'max',
  'min',
  'print',
  'range',
  'round',
  'set',
  'sorted',
  'str',
  'sum',
  'super',
  'tuple',
  'type',
  'zip',
]);

export function tokenizePythonLine(line: string): HighlightToken[] {
  const tokens: HighlightToken[] = [];
  let i = 0;
  let expectDefName = false;

  while (i < line.length) {
    const ch = line[i];

    // Comment
    if (ch === '#') {
      tokens.push({ type: 'comment', value: line.slice(i) });
      break;
    }

    // f-string / raw string prefix + quote or standard quote
    if (
      (ch === 'f' || ch === 'r' || ch === 'F' || ch === 'R') &&
      (line[i + 1] === '"' || line[i + 1] === "'")
    ) {
      const quote = line[i + 1];
      const isTriple = line.slice(i + 1, i + 4) === quote.repeat(3);
      let j = i + (isTriple ? 4 : 2);
      while (j < line.length) {
        if (line[j] === '\\') {
          j += 2;
          continue;
        }
        if (isTriple) {
          if (line.slice(j, j + 3) === quote.repeat(3)) {
            j += 3;
            break;
          }
          j += 1;
        } else {
          if (line[j] === quote) {
            j += 1;
            break;
          }
          j += 1;
        }
      }
      tokens.push({ type: 'string', value: line.slice(i, j) });
      i = j;
      expectDefName = false;
      continue;
    }

    if (ch === '"' || ch === "'") {
      const quote = ch;
      const isTriple = line.slice(i, i + 3) === quote.repeat(3);
      let j = i + (isTriple ? 3 : 1);
      while (j < line.length) {
        if (line[j] === '\\') {
          j += 2;
          continue;
        }
        if (isTriple) {
          if (line.slice(j, j + 3) === quote.repeat(3)) {
            j += 3;
            break;
          }
          j += 1;
        } else {
          if (line[j] === quote) {
            j += 1;
            break;
          }
          j += 1;
        }
      }
      tokens.push({ type: 'string', value: line.slice(i, j) });
      i = j;
      expectDefName = false;
      continue;
    }

    // Numbers
    if (/[0-9]/.test(ch)) {
      let j = i;
      while (j < line.length && /[0-9_.]/.test(line[j])) {
        j++;
      }
      tokens.push({ type: 'number', value: line.slice(i, j) });
      i = j;
      expectDefName = false;
      continue;
    }

    // Identifiers & Keywords
    if (/[A-Za-z_]/.test(ch)) {
      let j = i;
      while (j < line.length && /[A-Za-z0-9_]/.test(line[j])) {
        j++;
      }
      const word = line.slice(i, j);
      if (expectDefName) {
        tokens.push({ type: 'funcdef', value: word });
        expectDefName = false;
      } else if (word === 'self') {
        tokens.push({ type: 'self', value: word });
      } else if (PYTHON_KEYWORDS.has(word)) {
        tokens.push({ type: 'keyword', value: word });
        if (word === 'def' || word === 'class') {
          expectDefName = true;
        }
      } else if (PYTHON_BUILTINS.has(word)) {
        tokens.push({ type: 'builtin', value: word });
      } else {
        tokens.push({ type: 'plain', value: word });
      }
      i = j;
      continue;
    }

    // Whitespace
    if (/\s/.test(ch)) {
      let j = i;
      while (j < line.length && /\s/.test(line[j])) {
        j++;
      }
      tokens.push({ type: 'plain', value: line.slice(i, j) });
      i = j;
      continue;
    }

    // Operators / Punctuation
    if (/[+\-*/%=<>!&|^~:]/.test(ch)) {
      let j = i + 1;
      const twoChar = line.slice(i, i + 2);
      if (['//', '**', '==', '!=', '<=', '>=', '+=', '-=', '*=', '/=', '->'].includes(twoChar)) {
        j = i + 2;
      }
      tokens.push({ type: 'operator', value: line.slice(i, j) });
      i = j;
      expectDefName = false;
      continue;
    }

    tokens.push({ type: 'plain', value: ch });
    i++;
    expectDefName = false;
  }

  return tokens;
}

export const TOKEN_COLOR_CLASS: Record<HighlightToken['type'], string> = {
  comment: 'text-zinc-500 italic',
  string: 'text-amber-300',
  keyword: 'text-violet-400 font-semibold',
  builtin: 'text-sky-300',
  number: 'text-emerald-300',
  operator: 'text-rose-300',
  funcdef: 'text-emerald-200 font-semibold',
  self: 'text-pink-300 italic',
  plain: 'text-zinc-100',
};
