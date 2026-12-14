import type {
  DrillFillVariant,
  DrillLevel,
  ExamOption,
  ExamQuestion,
  PackageQuestion,
  QuestionPackage,
} from '../types/curriculum';
import { shuffleArray } from '../utils/quizState';
import { PACKAGES_PART_1 } from './packagesPart1';
import { PACKAGES_PART_2 } from './packagesPart2';

export const QUESTION_PACKAGES: QuestionPackage[] = [
  ...PACKAGES_PART_1,
  ...PACKAGES_PART_2,
];

const LEVEL_META: {
  level: number;
  difficulty: DrillLevel['difficulty'];
  topic: string;
}[] = [
  { level: 1, difficulty: 'Pemula', topic: 'Flowcharts' },
  { level: 2, difficulty: 'Pemula', topic: 'Pseudocode & Loops' },
  { level: 3, difficulty: 'Pemula', topic: 'Pseudocode & Conditionals' },
  { level: 4, difficulty: 'Dasar', topic: 'Python Basics & Typecasting' },
  { level: 5, difficulty: 'Dasar', topic: 'Arithmetic Operators & PEMDAS' },
  { level: 6, difficulty: 'Menengah', topic: 'Conditional if-elif-else' },
  { level: 7, difficulty: 'Menengah', topic: 'Logical Operators (and/or/not)' },
  { level: 8, difficulty: 'Menengah', topic: 'List Indexing, Slicing & Methods' },
  { level: 9, difficulty: 'Menengah', topic: 'Dictionary Access & Mutation' },
  { level: 10, difficulty: 'Sulit', topic: 'Tuple Unpacking & Immutability' },
  { level: 11, difficulty: 'Sulit', topic: 'while Loop & Sentinel' },
  { level: 12, difficulty: 'Sulit', topic: 'for Loop & range()' },
  { level: 13, difficulty: 'Sangat Sulit', topic: 'Functions, Scope & Recursion' },
  { level: 14, difficulty: 'Sangat Sulit', topic: 'lambda & map()' },
  { level: 15, difficulty: 'BOSS UAS', topic: 'Object-Oriented Programming' },
];

export const FILL_DRILL_VARIANTS: Record<number, DrillFillVariant> = {
  2: {
    id: 'fill-lvl2',
    type: 'fill',
    title: 'Lengkapi Kode dari Pseudocode Total & Rata-rata',
    instruction:
      'Konversi pseudocode penghitung rata-rata beban `loads` menjadi kode Python yang tepat.',
    segments: [
      { type: 'code', text: 'loads = [14, 22, 30, 34]\ntotal = 0\ncount = 0\nfor item in loads:\n    total ' },
      {
        type: 'blank',
        id: 'b1',
        answers: ['+= item', '= total + item'],
        placeholder: 'tambah item',
        widthCh: 14,
        hint: 'Akumulasikan setiap elemen item ke total.',
        explanation: '`total += item` (atau `total = total + item`) menjumlahkan seluruh item.',
      },
      { type: 'code', text: '\n    count += 1\navg = ' },
      {
        type: 'blank',
        id: 'b2',
        answers: ['total / count'],
        placeholder: 'rumus rata-rata',
        widthCh: 14,
        hint: 'Bagi total dengan jumlah item (count).',
        explanation: '`total / count` menghitung rata-rata dalam tipe float (`25.0`).',
      },
      { type: 'code', text: '\nprint(avg)' },
    ],
    testableCode: `loads = [14, 22, 30, 34]\ntotal = 0\ncount = 0\nfor item in loads:\n    total += item\n    count += 1\navg = total / count\nprint(avg)`,
  },
  4: {
    id: 'fill-lvl4',
    type: 'fill',
    title: 'Perbaiki Typecasting input() untuk Energi Kinetik',
    instruction:
      'Lengkapi konversi tipe data agar `mass` dan `velocity` dapat dikalikan dalam rumus numerik.',
    segments: [
      { type: 'code', text: 'mass = ' },
      {
        type: 'blank',
        id: 'b1',
        answers: ['float(input("Mass (kg): "))', "float(input('Mass (kg): '))", 'float(input())'],
        placeholder: 'float(input("Mass (kg): "))',
        widthCh: 26,
        hint: 'Gunakan float(input(...)) agar angka desimal terbaca sebagai float.',
        explanation: '`float(input(...))` mencegah TypeError saat perkalian.',
      },
      { type: 'code', text: '\nvelocity = ' },
      {
        type: 'blank',
        id: 'b2',
        answers: ['float(input("Velocity: "))', "float(input('Velocity: '))", 'float(input())'],
        placeholder: 'float(input("Velocity: "))',
        widthCh: 25,
        hint: 'Konversi input velocity ke float juga.',
        explanation: '`float(input(...))` memastikan kedua operan bertipe numerik.',
      },
      { type: 'code', text: '\nke = 0.5 * mass * (velocity ** 2)\nprint("KE:", ke)' },
    ],
  },
  6: {
    id: 'fill-lvl6',
    type: 'fill',
    title: 'Lengkapi Percabangan Tier Ongkos Kirim',
    instruction:
      'Lengkapi percabangan `if` dan `elif` untuk tarif berat paket (`>= 20` kg -> `50000`, `>= 10` kg -> `30000`, lainnya `15000`).',
    segments: [
      { type: 'code', text: 'weight = 14\n' },
      {
        type: 'blank',
        id: 'b1',
        answers: ['if weight >= 20:'],
        placeholder: 'if weight >= ...:',
        widthCh: 18,
        hint: 'Cek syarat paling tinggi (>= 20) di baris pertama.',
        explanation: '`if weight >= 20:` menangkap paket paling berat terlebih dahulu.',
      },
      { type: 'code', text: '\n    fee = 50000\n' },
      {
        type: 'blank',
        id: 'b2',
        answers: ['elif weight >= 10:'],
        placeholder: 'elif weight >= ...:',
        widthCh: 20,
        hint: 'Gunakan elif untuk rentang berikutnya (>= 10).',
        explanation: '`elif weight >= 10:` menangani berat 10 s.d. < 20 kg.',
      },
      { type: 'code', text: '\n    fee = 30000\nelse:\n    fee = 15000\nprint(fee)' },
    ],
    testableCode: `weight = 14\nif weight >= 20:\n    fee = 50000\nelif weight >= 10:\n    fee = 30000\nelse:\n    fee = 15000\nprint(fee)`,
  },
  8: {
    id: 'fill-lvl8',
    type: 'fill',
    title: 'Lengkapi Slicing & Negative Index List',
    instruction:
      'Ambil elemen indeks 1 sampai 3 (`[200, 300, 400]`) dan elemen terakhir (`500`) dari list `ports`.',
    segments: [
      { type: 'code', text: 'ports = [100, 200, 300, 400, 500]\nmid = ports[' },
      {
        type: 'blank',
        id: 'b1',
        answers: ['1:4'],
        placeholder: 'start:stop',
        widthCh: 8,
        hint: 'Indeks stop pada slicing bersifat eksklusif (stop - 1).',
        explanation: '`ports[1:4]` mengambil indeks `1, 2, 3` yaitu `[200, 300, 400]`.',
      },
      { type: 'code', text: ']\nlast = ports[' },
      {
        type: 'blank',
        id: 'b2',
        answers: ['-1'],
        placeholder: 'indeks akhir',
        widthCh: 8,
        hint: 'Indeks negatif -1 menunjuk elemen terakhir.',
        explanation: '`ports[-1]` mengambil `500`.',
      },
      { type: 'code', text: ']\nprint(mid, last)' },
    ],
    testableCode: `ports = [100, 200, 300, 400, 500]\nmid = ports[1:4]\nlast = ports[-1]\nprint(mid, last)`,
  },
  9: {
    id: 'fill-lvl9',
    type: 'fill',
    title: 'Lengkapi Update Dictionary Akun Member',
    instruction:
      'Naikkan nilai `"credits"` sebesar `25` dan tambahkan kunci `"verified"` bernilai `True`.',
    segments: [
      { type: 'code', text: 'acct = {"name": "Dina", "credits": 75}\nacct["credits"] = ' },
      {
        type: 'blank',
        id: 'b1',
        answers: ['acct["credits"] + 25', "acct['credits'] + 25", '100'],
        placeholder: 'tambah 25',
        widthCh: 22,
        hint: 'Baca acct["credits"] lalu jumlahkan dengan 25.',
        explanation: '`acct["credits"] + 25` memperbarui nilai dari 75 menjadi 100.',
      },
      { type: 'code', text: '\nacct[' },
      {
        type: 'blank',
        id: 'b2',
        answers: ['"verified"', "'verified'"],
        placeholder: '"verified"',
        widthCh: 12,
        hint: 'Tuliskan nama kunci string "verified".',
        explanation: 'Menambahkan key baru pada dictionary: `acct["verified"] = True`.',
      },
      { type: 'code', text: '] = True\nprint(acct)' },
    ],
    testableCode: `acct = {"name": "Dina", "credits": 75}\nacct["credits"] = acct["credits"] + 25\nacct["verified"] = True\nprint(acct)`,
  },
  11: {
    id: 'fill-lvl11',
    type: 'fill',
    title: 'Lengkapi Sentinel Loop & Guard Pembagian Nol',
    instruction:
      'Lengkapi syarat berhenti sentinel `-99` dan penjaga `ZeroDivisionError`.',
    segments: [
      { type: 'code', text: 'cnt = 0\nsum_val = 0\nval = int(input("Sensor (-99 stop): "))\nwhile ' },
      {
        type: 'blank',
        id: 'b1',
        answers: ['val != -99', 'val!=-99'],
        placeholder: 'syarat sentinel',
        widthCh: 14,
        hint: 'Terus ulangi selama val tidak sama dengan -99.',
        explanation: '`val != -99` menjaga sentinel loop berjalan hingga -99 dimasukkan.',
      },
      { type: 'code', text: ':\n    sum_val += val\n    cnt += 1\n    val = int(input("Sensor (-99 stop): "))\nif ' },
      {
        type: 'blank',
        id: 'b2',
        answers: ['cnt > 0', 'cnt>0', 'cnt != 0'],
        placeholder: 'guard nol',
        widthCh: 10,
        hint: 'Pastikan cnt lebih besar dari 0 sebelum membagi.',
        explanation: '`cnt > 0` mencegah pembagian oleh nol saat input pertama langsung -99.',
      },
      { type: 'code', text: ':\n    print("Avg:", sum_val / cnt)' },
    ],
  },
  14: {
    id: 'fill-lvl14',
    type: 'fill',
    title: 'Lengkapi Lambda & map() Konversi Detik ke Menit',
    instruction:
      'Konversi list `secs = [60, 180, 300]` menjadi menit (bagi `60`) dengan `lambda` dan `map()`.',
    segments: [
      { type: 'code', text: 'secs = [60, 180, 300]\nto_min = ' },
      {
        type: 'blank',
        id: 'b1',
        answers: ['lambda s: s / 60', 'lambda s: s // 60'],
        placeholder: 'lambda s: ...',
        widthCh: 18,
        hint: 'Gunakan sintaks `lambda s: s / 60`.',
        explanation: 'Fungsi anonim menerima `s` dan mengembalikan `s / 60`.',
      },
      { type: 'code', text: '\nmins = list(' },
      {
        type: 'blank',
        id: 'b2',
        answers: ['map(to_min, secs)'],
        placeholder: 'map(fungsi, list)',
        widthCh: 18,
        hint: 'Kirim `to_min` lalu `secs` ke dalam `map()`.',
        explanation: '`map(to_min, secs)` menerapkan konversi ke seluruh elemen `secs`.',
      },
      { type: 'code', text: ')\nprint(mins)' },
    ],
    testableCode: `secs = [60, 180, 300]\nto_min = lambda s: s / 60\nmins = list(map(to_min, secs))\nprint(mins)`,
  },
  15: {
    id: 'fill-lvl15',
    type: 'fill',
    title: 'BOSS UAS: Lengkapi Parameter self & super().__init__()',
    instruction:
      'Lengkapi signature constructor `Drone` dan pemanggilan constructor induk `Device`.',
    segments: [
      { type: 'code', text: 'class Device:\n    def __init__(self, dev_id):\n        self.dev_id = dev_id\n\nclass Drone(Device):\n    def __init__(' },
      {
        type: 'blank',
        id: 'b1',
        answers: ['self, dev_id, alt', 'self,dev_id,alt'],
        placeholder: 'self, dev_id, alt',
        widthCh: 19,
        hint: 'Parameter pertama wajib `self`, diikuti `dev_id` dan `alt`.',
        explanation: 'Semua method instance class di Python wajib diawali parameter `self`.',
      },
      { type: 'code', text: '):\n        ' },
      {
        type: 'blank',
        id: 'b2',
        answers: ['super().__init__(dev_id)'],
        placeholder: 'super().__init__(dev_id)',
        widthCh: 26,
        hint: 'Panggil constructor induk via super().__init__(dev_id).',
        explanation: '`super().__init__(dev_id)` menginisialisasi atribut warisan `self.dev_id`.',
      },
      { type: 'code', text: '\n        self.alt = alt\n\nd = Drone("DRN-4", 120)\nprint(d.dev_id, d.alt)' },
    ],
    testableCode: `class Device:\n    def __init__(self, dev_id):\n        self.dev_id = dev_id\n\nclass Drone(Device):\n    def __init__(self, dev_id, alt):\n        super().__init__(dev_id)\n        self.alt = alt\n\nd = Drone("DRN-4", 120)\nprint(d.dev_id, d.alt)`,
  },
};

export const PYTHON_DRILL_LEVELS: DrillLevel[] = LEVEL_META.map((meta) => {
  const pkgVariants = QUESTION_PACKAGES.map((pkg) => {
    const q = pkg.questions.find((item) => item.level === meta.level)!;
    return {
      id: q.id,
      type: 'mcq' as const,
      title: `${pkg.name.split(':')[0]} · ${q.title}`,
      question: q.promptAfterCode ? `${q.prompt}\n${q.promptAfterCode}` : q.prompt,
      code: q.code,
      codeLanguage: q.codeLanguage,
      options: q.options,
      explanation: q.explanation,
      testableCode: q.testableCode,
    };
  });

  const fillVar = FILL_DRILL_VARIANTS[meta.level];
  return {
    level: meta.level,
    difficulty: meta.difficulty,
    topic: meta.topic,
    variants: fillVar ? [...pkgVariants, fillVar] : pkgVariants,
  };
});

const LETTERS: ('A' | 'B' | 'C' | 'D' | 'E')[] = ['A', 'B', 'C', 'D', 'E'];

export function toShuffledExamQuestion(
  q: PackageQuestion,
  displayNumber: number
): ExamQuestion {
  const shuffled = shuffleArray(q.options);
  const options: ExamOption[] = shuffled.map((opt, idx) => ({
    letter: LETTERS[idx] || 'A',
    text: opt.text,
  }));
  const correctIdx = shuffled.findIndex((opt) => opt.isCorrect);
  const correctLetter = LETTERS[correctIdx >= 0 ? correctIdx : 0];

  return {
    number: displayNumber,
    topicTag: q.topicTag,
    topic: q.examTopic,
    prompt: q.prompt,
    code: q.code,
    codeLanguage: q.codeLanguage,
    promptAfterCode: q.promptAfterCode,
    options,
    correctLetter,
    explanation: q.explanation,
    testableCode: q.testableCode,
  };
}

export type QuizPackageChoice = 'mix' | 1 | 2 | 3 | 4 | 5;

export function buildRandomizedQuizSet(
  choice: QuizPackageChoice,
  prevQuestionIds: string[] = [],
  shuffleQuestionOrder = false
): { questions: ExamQuestion[]; sourceIds: string[]; label: string } {
  let picked: PackageQuestion[];
  let label: string;

  if (choice === 'mix') {
    picked = LEVEL_META.map((meta) => {
      const pool = QUESTION_PACKAGES.map(
        (pkg) => pkg.questions.find((q) => q.level === meta.level)!
      );
      const fresh = pool.filter((q) => !prevQuestionIds.includes(q.id));
      const candidates = fresh.length > 0 ? fresh : pool;
      return candidates[Math.floor(Math.random() * candidates.length)];
    });
    label = 'Mix Acak dari 5 Paket';
  } else {
    const pkg =
      QUESTION_PACKAGES.find((p) => p.id === choice) || QUESTION_PACKAGES[0];
    picked = [...pkg.questions];
    label = pkg.name;
  }

  if (shuffleQuestionOrder) {
    picked = shuffleArray(picked);
  }

  return {
    questions: picked.map((q, idx) => toShuffledExamQuestion(q, idx + 1)),
    sourceIds: picked.map((q) => q.id),
    label,
  };
}
