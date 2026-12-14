import type { DrillMcqOption, DrillMcqVariant, DrillVariant } from '../types/curriculum';

export const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

export function normalizeAnswer(str: string): string {
  return String(str || '').trim().replace(/\s+/g, ' ');
}

export function shuffleArray<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export interface HydratedMcqOption extends DrillMcqOption {
  uid: string;
  letter: string;
}

export interface HydratedMcqVariant extends Omit<DrillMcqVariant, 'options'> {
  options: HydratedMcqOption[];
}

export type HydratedDrillVariant =
  | HydratedMcqVariant
  | Extract<DrillVariant, { type: 'fill' }>;

export function withMcqOptions(
  item: DrillVariant,
  savedOptionOrder: string[] | null = null
): HydratedDrillVariant {
  if (item.type !== 'mcq') return item;

  let orderedOptions: DrillMcqOption[];
  if (Array.isArray(savedOptionOrder) && savedOptionOrder.length > 0) {
    const byText = new Map(item.options.map((opt) => [opt.text, opt]));
    const matched = savedOptionOrder
      .map((text) => byText.get(text))
      .filter((opt): opt is DrillMcqOption => Boolean(opt));
    const remaining = item.options.filter(
      (opt) => !savedOptionOrder.includes(opt.text)
    );
    orderedOptions = [...matched, ...remaining];
  } else {
    orderedOptions = shuffleArray(item.options);
  }

  return {
    ...item,
    options: orderedOptions.map((opt, idx) => ({
      ...opt,
      uid: `${item.id}-opt-${idx}`,
      letter: OPTION_LETTERS[idx] || String(idx + 1),
    })),
  };
}

export interface QuestionRef {
  id: string;
  optionOrder: string[] | null;
}

export function serializeQuestionRef(item: HydratedDrillVariant): QuestionRef {
  return {
    id: item.id,
    optionOrder:
      item.type === 'mcq' && Array.isArray(item.options)
        ? item.options.map((o) => o.text)
        : null,
  };
}
