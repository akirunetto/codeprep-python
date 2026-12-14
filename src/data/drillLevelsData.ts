import type { DrillLevel } from '../types/curriculum';

export const PYTHON_DRILL_LEVELS: DrillLevel[] = [
  // LEVEL 1: Flowcharts (Q1)
  {
    level: 1,
    difficulty: 'Pemula',
    topic: 'Flowcharts',
    variants: [
      {
        id: 'lvl1-v1',
        type: 'mcq',
        title: 'Conveyor Emergency Stop Flowchart',
        question:
          'An engineer is designing a flowchart for an automated conveyor system. The conveyor must stop if a sensor detects an object OR the speed exceeds 2 m/s. The most appropriate flowchart symbols and structure are...',
        options: [
          {
            text: 'One decision symbol with a combined OR condition leading to the Stop process',
            isCorrect: true,
          },
          {
            text: 'Two process symbols connected in series leading to a terminal symbol',
            isCorrect: false,
          },
          {
            text: 'One input/output symbol to receive the sensor signal and the speed',
            isCorrect: false,
          },
          {
            text: 'Two independent decision symbols, each leading to a different process',
            isCorrect: false,
          },
          {
            text: 'A terminal symbol at the start with two branches going directly to output',
            isCorrect: false,
          },
        ],
        explanation:
          'Karena kedua kondisi memicu satu aksi yang sama (Stop process) dengan logika OR, cukup gunakan satu simbol Decision (belah ketupat) berisi kondisi gabungan `sensor_detects_object OR speed > 2`.',
      },
      {
        id: 'lvl1-v2',
        type: 'mcq',
        title: 'Aturan Simbol & Panah pada Flowchart',
        question:
          'Which statement is TRUE regarding standard flowchart rules for Decision, Process, and Terminal (START/END) symbols?',
        options: [
          {
            text: 'There can only be 1 START symbol, multiple END symbols are allowed, and a Decision symbol has 1 incoming and 2 outgoing arrows (YES/NO)',
            isCorrect: true,
          },
          {
            text: 'A flowchart may have multiple START symbols, and a Decision symbol has 2 incoming and 1 outgoing arrow',
            isCorrect: false,
          },
          {
            text: 'An INPUT/OUTPUT symbol uses a diamond shape with 2 outgoing arrows',
            isCorrect: false,
          },
          {
            text: 'A PROCESS symbol has 1 incoming arrow and 2 outgoing arrows for True and False branches',
            isCorrect: false,
          },
          {
            text: 'There can only be 1 END symbol, while START symbols can appear in every loop branch',
            isCorrect: false,
          },
        ],
        explanation:
          'Aturan baku flowchart (Modul 12): hanya boleh ada 1 simbol START, boleh lebih dari 1 simbol END, simbol PROCESS/INPUT-OUTPUT punya 1 panah masuk & 1 keluar, dan simbol DECISION (belah ketupat) punya 1 panah masuk & 2 panah keluar (YES/True dan NO/False).',
      },
      {
        id: 'lvl1-v3',
        type: 'mcq',
        title: 'Smart Cooling Fan Flowchart Logic',
        question:
          'A server room cooling fan must turn ON ONLY when temperature > 30°C AND humidity > 70%. Which flowchart structure represents this requirement accurately?',
        options: [
          {
            text: 'One Decision diamond checking `temp > 30 AND humidity > 70` leading to a Process rectangle `Turn ON Fan` on the YES branch',
            isCorrect: true,
          },
          {
            text: 'One Decision diamond checking `temp > 30 OR humidity > 70` leading to `Turn ON Fan` on the NO branch',
            isCorrect: false,
          },
          {
            text: 'Two Input/Output parallelograms connected directly to an END oval without any Decision symbol',
            isCorrect: false,
          },
          {
            text: 'A Process rectangle containing `IF temp > 30` with 3 outgoing arrows',
            isCorrect: false,
          },
          {
            text: 'Two separate START symbols: one for temperature and one for humidity',
            isCorrect: false,
          },
        ],
        explanation:
          'Syarat "ONLY when A AND B" membutuhkan satu simbol Decision (belah ketupat) dengan kondisi gabungan `AND`, lalu cabang YES mengarah ke simbol Process (persegi panjang) `Turn ON Fan`.',
      },
    ],
  },

  // LEVEL 2: Pseudocode & Loops (Q2)
  {
    level: 2,
    difficulty: 'Pemula',
    topic: 'Pseudocode & Loops',
    variants: [
      {
        id: 'lvl2-v1',
        type: 'mcq',
        title: 'Pseudocode Average of Sensor Readings',
        question:
          'Consider the following pseudocode that calculates the average of sensor readings. If the list `readings` contains `[10, 20, 30, 40]`, the output of the pseudocode is...',
        code: `SET total = 0
SET count = 0
FOR each data IN readings
    SET total = total + data
    SET count = count + 1
ENDFOR
SET average = total / count
OUTPUT average`,
        codeLanguage: 'text',
        options: [
          { text: '25.0', isCorrect: true },
          { text: '10.0', isCorrect: false },
          { text: '100', isCorrect: false },
          { text: '0', isCorrect: false },
          { text: '4', isCorrect: false },
        ],
        explanation:
          '`total = 10 + 20 + 30 + 40 = 100`, `count = 4`. Pembagian `100 / 4` menghasilkan `25.0`.',
        testableCode: `readings = [10, 20, 30, 40]\ntotal = 0\ncount = 0\nfor data in readings:\n    total = total + data\n    count = count + 1\naverage = total / count\nprint(average)`,
      },
      {
        id: 'lvl2-v2',
        type: 'mcq',
        title: 'Pseudocode Filtered Sum Trace',
        question:
          'Consider the pseudocode below when `values = [12, 5, 18, 7, 20]`. What is printed by `OUTPUT total`?',
        code: `SET total = 0
FOR each v IN values
    IF v >= 10 THEN
        SET total = total + v
    ENDIF
ENDFOR
OUTPUT total`,
        codeLanguage: 'text',
        options: [
          { text: '50', isCorrect: true },
          { text: '62', isCorrect: false },
          { text: '30', isCorrect: false },
          { text: '3', isCorrect: false },
          { text: '12', isCorrect: false },
        ],
        explanation:
          'Hanya elemen yang memenuhi `v >= 10` yang dijumlahkan: `12 + 18 + 20 = 50`. (Angka `5` dan `7` dilewati).',
        testableCode: `values = [12, 5, 18, 7, 20]\ntotal = 0\nfor v in values:\n    if v >= 10:\n        total = total + v\nprint(total)`,
      },
      {
        id: 'lvl2-v3',
        type: 'fill',
        title: 'Lengkapi Kode dari Pseudocode Rata-rata',
        instruction:
          'Konversi pseudocode penghitung rata-rata `readings` menjadi kode Python yang valid dan aman.',
        segments: [
          { type: 'code', text: 'readings = [15, 25, 35, 45]\ntotal = 0\ncount = 0\nfor data in readings:\n    total ' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['+= data', '= total + data'],
            placeholder: 'tambah data',
            widthCh: 14,
            hint: 'Akumulasikan setiap nilai data ke variabel total.',
            explanation: '`total += data` (atau `total = total + data`) menjumlahkan seluruh pembacaan sensor.',
          },
          { type: 'code', text: '\n    count += 1\naverage = ' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['total / count'],
            placeholder: 'rumus rata-rata',
            widthCh: 14,
            hint: 'Bagi total dengan jumlah data (count).',
            explanation: '`total / count` menghitung rata-rata dalam bentuk float (`30.0`).',
          },
          { type: 'code', text: '\nprint(average)' },
        ],
      },
    ],
  },

  // LEVEL 3: Pseudocode & Conditional Selection (Q3)
  {
    level: 3,
    difficulty: 'Pemula',
    topic: 'Pseudocode & Conditionals',
    variants: [
      {
        id: 'lvl3-v1',
        type: 'mcq',
        title: 'Battery Voltage Classification Pseudocode',
        question:
          "A technician writes pseudocode to classify battery voltage: if `voltage >= 12.0 V` then `'FULL'`, if `10.0 <= voltage < 12.0` then `'MEDIUM'`, otherwise `'LOW'`. The most appropriate pseudocode is...",
        options: [
          {
            text: "`INPUT voltage` / `IF voltage >= 12.0 THEN OUTPUT 'FULL'` / `ELSE IF voltage >= 10.0 THEN OUTPUT 'MEDIUM'` / `ELSE OUTPUT 'LOW'`",
            isCorrect: true,
          },
          {
            text: "`IF voltage >= 12.0 THEN OUTPUT 'FULL' ELSE IF voltage >= 10.0 THEN OUTPUT 'MEDIUM' ELSE OUTPUT 'LOW'` (tanpa `INPUT voltage`)",
            isCorrect: false,
          },
          {
            text: "`INPUT voltage` / `IF voltage >= 12.0 THEN OUTPUT 'FULL'` / `IF voltage >= 10.0 THEN OUTPUT 'MEDIUM'` / `OUTPUT 'LOW'`",
            isCorrect: false,
          },
          {
            text: "`INPUT voltage` / `IF voltage >= 12.0 THEN OUTPUT 'LOW' ELSE OUTPUT 'FULL'`",
            isCorrect: false,
          },
          {
            text: "`SET voltage = 0` / `IF voltage >= 12.0 AND voltage >= 10.0 THEN OUTPUT 'FULL'`",
            isCorrect: false,
          },
        ],
        explanation:
          'Wajib dimulai dengan `INPUT voltage`, lalu menggunakan percabangan eksklusif `IF - ELSE IF - ELSE`. Jika memakai `IF` terpisah tanpa `ELSE IF`, nilai 13.0 akan mencetak FULL, MEDIUM, dan LOW sekaligus!',
      },
      {
        id: 'lvl3-v2',
        type: 'mcq',
        title: 'Jebakan Urutan Cabang Terbalik di Pseudocode',
        question:
          'Consider the buggy pseudocode below when `score = 92`. What will it output?',
        code: `SET score = 92
IF score >= 60 THEN
    OUTPUT 'PASS'
ELSE IF score >= 85 THEN
    OUTPUT 'EXCELLENT'
ELSE
    OUTPUT 'FAIL'
ENDIF`,
        codeLanguage: 'text',
        options: [
          { text: 'PASS', isCorrect: true },
          { text: 'EXCELLENT', isCorrect: false },
          { text: 'PASS and EXCELLENT', isCorrect: false },
          { text: 'FAIL', isCorrect: false },
          { text: 'SyntaxError', isCorrect: false },
        ],
        explanation:
          'Karena `score >= 60` diletakkan di atas `score >= 85`, saat `score = 92` kondisi `92 >= 60` langsung bernilai True sehingga mencetak `PASS` dan keluar dari blok IF-ELSE IF!',
      },
      {
        id: 'lvl3-v3',
        type: 'mcq',
        title: 'Water Tank Level Pseudocode',
        question:
          "A tank controller needs to output `'OVERFLOW'` if `level > 90`, `'NORMAL'` if `20 <= level <= 90`, and `'EMPTY'` if `level < 20`. Which pseudocode logic is completely correct?",
        options: [
          {
            text: "`INPUT level` / `IF level > 90 THEN OUTPUT 'OVERFLOW'` / `ELSE IF level >= 20 THEN OUTPUT 'NORMAL'` / `ELSE OUTPUT 'EMPTY'`",
            isCorrect: true,
          },
          {
            text: "`INPUT level` / `IF level >= 20 THEN OUTPUT 'NORMAL'` / `ELSE IF level > 90 THEN OUTPUT 'OVERFLOW'` / `ELSE OUTPUT 'EMPTY'`",
            isCorrect: false,
          },
          {
            text: "`INPUT level` / `IF level > 90 AND level < 20 THEN OUTPUT 'OVERFLOW'`",
            isCorrect: false,
          },
          {
            text: "`SET level = 50` / `IF level > 90 THEN OUTPUT 'EMPTY' ELSE OUTPUT 'OVERFLOW'`",
            isCorrect: false,
          },
          {
            text: "`INPUT level` / `IF level < 20 THEN OUTPUT 'OVERFLOW'` / `ELSE OUTPUT 'NORMAL'`",
            isCorrect: false,
          },
        ],
        explanation:
          'Urutan pemeriksaan dari batas atas (`level > 90`), lalu `ELSE IF level >= 20` (otomatis mencakup 20..90), dan terakhir `ELSE` untuk `< 20` memastikan setiap nilai masuk tepat ke satu kategori.',
      },
    ],
  },

  // LEVEL 4: Python Basics & Typecasting (Q4)
  {
    level: 4,
    difficulty: 'Dasar',
    topic: 'Python Basics & Typecasting',
    variants: [
      {
        id: 'lvl4-v1',
        type: 'mcq',
        title: 'Temperature Conversion input() TypeError',
        question:
          'Consider the following temperature conversion program. The program will produce an error. The main cause of the error is...',
        code: `celsius = input('Enter temperature (C): ')
fahrenheit = (celsius * 9/5) + 32
print('Temperature in Fahrenheit:', fahrenheit)`,
        codeLanguage: 'python',
        options: [
          {
            text: 'The variable `celsius` is a string because it comes from `input()`, so it cannot be multiplied',
            isCorrect: true,
          },
          { text: 'The Celsius-to-Fahrenheit conversion formula is wrong', isCorrect: false },
          { text: 'The `print()` function cannot print a float variable', isCorrect: false },
          { text: 'The variable name `fahrenheit` is not valid in Python', isCorrect: false },
          {
            text: 'The `+` operator cannot be used between the result of a multiplication and the number 32',
            isCorrect: false,
          },
        ],
        explanation:
          'Fungsi `input()` SELALU mengembalikan tipe `str`. Mengalikan `str` dengan `9/5` memicu `TypeError` sebelum dikonversi lewat `float(input(...))`.',
        testableCode: `celsius = '25'  # Simulasi hasil input()\nfahrenheit = (celsius * 9/5) + 32\nprint(fahrenheit)`,
      },
      {
        id: 'lvl4-v2',
        type: 'mcq',
        title: 'String Concatenation vs Addition after input()',
        question:
          'Suppose the user enters `12` for `a` and `8` for `b` in the code below. What is the exact output?',
        code: `a = input('First number: ')
b = input('Second number: ')
print(a + b)`,
        codeLanguage: 'python',
        options: [
          { text: '128', isCorrect: true },
          { text: '20', isCorrect: false },
          { text: '20.0', isCorrect: false },
          { text: 'TypeError', isCorrect: false },
          { text: '12 8', isCorrect: false },
        ],
        explanation:
          'Tanpa `int()` atau `float()`, `a` dan `b` bertipe `str` (`"12"` dan `"8"`). Operator `+` pada dua string melakukan penggabungan teks (concatenation), menghasilkan `"128"`.',
        testableCode: `a = '12'\nb = '8'\nprint(a + b)`,
      },
      {
        id: 'lvl4-v3',
        type: 'fill',
        title: 'Perbaiki Typecasting & Aturan Penamaan Variabel',
        instruction:
          'Lengkapi program penghitung luas segitiga agar `input()` terkonversi menjadi angka desimal.',
        segments: [
          { type: 'code', text: 'base = ' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['float(input("Base: "))', "float(input('Base: '))", 'float(input())'],
            placeholder: 'float(input("Base: "))',
            widthCh: 22,
            hint: 'Bungkus input("Base: ") dengan fungsi konversi desimal float(...).',
            explanation: '`float(input("Base: "))` langsung mengonversi input string menjadi float.',
          },
          { type: 'code', text: '\nheight = ' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['float(input("Height: "))', "float(input('Height: '))", 'float(input())'],
            placeholder: 'float(input("Height: "))',
            widthCh: 24,
            hint: 'Gunakan float(input("Height: ")) agar mendukung angka berkoma.',
            explanation: '`float(input("Height: "))` memastikan nilai tinggi bisa dikalikan.',
          },
          { type: 'code', text: '\narea = base * height / 2\nprint("Area:", area)' },
        ],
      },
    ],
  },

  // LEVEL 5: Arithmetic Operators & PEMDAS (Q5)
  {
    level: 5,
    difficulty: 'Dasar',
    topic: 'Arithmetic Operators & PEMDAS',
    variants: [
      {
        id: 'lvl5-v1',
        type: 'mcq',
        title: 'Floor Division, Modulo, & True Division (17 dan 5)',
        question: 'Consider the following program. The output of the program is...',
        code: `a = 17
b = 5
print(a // b, a % b, a / b)`,
        codeLanguage: 'python',
        options: [
          { text: '3 2 3.4', isCorrect: true },
          { text: '3.4 2 3', isCorrect: false },
          { text: '3 2 3', isCorrect: false },
          { text: '2 3 3.4', isCorrect: false },
          { text: '3 2 3.0', isCorrect: false },
        ],
        explanation:
          '`17 // 5 = 3` (floor division), `17 % 5 = 2` (sisa bagi), dan `17 / 5 = 3.4` (true division selalu bertipe `float`).',
        testableCode: `a = 17\nb = 5\nprint(a // b, a % b, a / b)`,
      },
      {
        id: 'lvl5-v2',
        type: 'mcq',
        title: 'Prioritas PEMDAS & Pangkat (**)',
        question: 'What is the exact output of the Python program below?',
        code: `x = 2 + 4 * 6 / 2
y = (2 + 4) * 2 ** 2
print(x, y)`,
        codeLanguage: 'python',
        options: [
          { text: '14.0 24', isCorrect: true },
          { text: '18.0 24', isCorrect: false },
          { text: '14 24.0', isCorrect: false },
          { text: '18.0 144', isCorrect: false },
          { text: '14.0 144', isCorrect: false },
        ],
        explanation:
          'Pada `x`: `*` dan `/` setara dari kiri ke kanan -> `4 * 6 = 24`, `24 / 2 = 12.0`, `2 + 12.0 = 14.0`. Pada `y`: kurung `(2 + 4) = 6`, lalu eksponen `2 ** 2 = 4`, lalu `6 * 4 = 24`.',
        testableCode: `x = 2 + 4 * 6 / 2\ny = (2 + 4) * 2 ** 2\nprint(x, y)`,
      },
      {
        id: 'lvl5-v3',
        type: 'mcq',
        title: 'Kombinasi Operator 23 dan 4',
        question: 'Consider the following program. What is printed?',
        code: `p = 23
q = 4
print(p // q, p % q, q ** 2)`,
        codeLanguage: 'python',
        options: [
          { text: '5 3 16', isCorrect: true },
          { text: '5.75 3 16', isCorrect: false },
          { text: '6 1 8', isCorrect: false },
          { text: '5 3 8', isCorrect: false },
          { text: '3 5 16', isCorrect: false },
        ],
        explanation:
          '`23 // 4 = 5` (karena `4 * 5 = 20`), sisa baginya `23 % 4 = 3`, dan `4 ** 2 = 16`.',
        testableCode: `p = 23\nq = 4\nprint(p // q, p % q, q ** 2)`,
      },
    ],
  },

  // LEVEL 6: Conditional if-elif-else (Q6)
  {
    level: 6,
    difficulty: 'Menengah',
    topic: 'Conditional if-elif-else',
    variants: [
      {
        id: 'lvl6-v1',
        type: 'mcq',
        title: 'Motor Performance Rating (rpm = 2800)',
        question:
          'Consider the following motor performance rating program. The output of the program is...',
        code: `rpm = 2800
if rpm < 1000:
    print('LOW')
elif rpm < 2000:
    print('MEDIUM')
elif rpm < 3000:
    print('HIGH')
else:
    print('CRITICAL')`,
        codeLanguage: 'python',
        options: [
          { text: 'HIGH', isCorrect: true },
          { text: 'LOW', isCorrect: false },
          { text: 'MEDIUM', isCorrect: false },
          { text: 'CRITICAL', isCorrect: false },
          { text: 'No output, because all conditions are False', isCorrect: false },
        ],
        explanation:
          '`2800 < 1000` (False), `2800 < 2000` (False), `2800 < 3000` (True) -> mencetak `HIGH` dan keluar dari blok percabangan.',
        testableCode: `rpm = 2800\nif rpm < 1000:\n    print('LOW')\nelif rpm < 2000:\n    print('MEDIUM')\nelif rpm < 3000:\n    print('HIGH')\nelse:\n    print('CRITICAL')`,
      },
      {
        id: 'lvl6-v2',
        type: 'mcq',
        title: 'Ternary Shorthand & Boundary Value',
        question: 'What is the output of the following Python code?',
        code: `temp = 75
status = 'HOT' if temp > 80 else 'WARM' if temp >= 60 else 'COOL'
print(status)`,
        codeLanguage: 'python',
        options: [
          { text: 'WARM', isCorrect: true },
          { text: 'HOT', isCorrect: false },
          { text: 'COOL', isCorrect: false },
          { text: 'HOT WARM', isCorrect: false },
          { text: 'SyntaxError', isCorrect: false },
        ],
        explanation:
          '`75 > 80` bernilai False, lalu masuk ke ternary kedua: `75 >= 60` bernilai True, sehingga `status` bernilai `WARM`.',
        testableCode: `temp = 75\nstatus = 'HOT' if temp > 80 else 'WARM' if temp >= 60 else 'COOL'\nprint(status)`,
      },
      {
        id: 'lvl6-v3',
        type: 'fill',
        title: 'Lengkapi Percabangan Pajak Furnitur',
        instruction:
          'Lengkapi syarat `if` dan `elif` agar barang >= 15 juta kena pajak 10%, >= 10 juta kena 7.5%, dan lainnya 5%.',
        segments: [
          { type: 'code', text: 'price = 12_000_000\n' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['if price >= 15_000_000:', 'if price >= 15000000:'],
            placeholder: 'if price >= ...:',
            widthCh: 23,
            hint: 'Cek batas tertinggi (>= 15_000_000) terlebih dahulu dengan kata kunci if.',
            explanation: '`if price >= 15_000_000:` mengecek batas pajak tertinggi 10%.',
          },
          { type: 'code', text: '\n    tax = 0.10\n' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['elif price >= 10_000_000:', 'elif price >= 10000000:'],
            placeholder: 'elif price >= ...:',
            widthCh: 25,
            hint: 'Gunakan elif untuk mengecek batas berikutnya (>= 10_000_000).',
            explanation: '`elif price >= 10_000_000:` menangkap rentang 10 juta hingga < 15 juta.',
          },
          { type: 'code', text: '\n    tax = 0.075\nelse:\n    tax = 0.05\nprint(tax)' },
        ],
      },
    ],
  },

  // LEVEL 7: Logical Operators (and / or / not) (Q7)
  {
    level: 7,
    difficulty: 'Menengah',
    topic: 'Logical Operators (and/or/not)',
    variants: [
      {
        id: 'lvl7-v1',
        type: 'mcq',
        title: 'Warehouse Security Alarm Condition',
        question:
          'A warehouse security system must trigger an alarm if all of the following conditions are met at the same time: (1) the door is open, (2) the time is outside working hours (before 8 or after 17), and (3) no registered employee has checked in. The most appropriate Python condition is...',
        options: [
          {
            text: '`if door_open and (hour < 8 or hour > 17) and not employee_present:`',
            isCorrect: true,
          },
          {
            text: '`if door_open or (hour < 8 or hour > 17) or not employee_present:`',
            isCorrect: false,
          },
          {
            text: '`if door_open and hour < 8 and hour > 17 and not employee_present:`',
            isCorrect: false,
          },
          {
            text: '`if door_open or hour < 8 or hour > 17 or employee_present:`',
            isCorrect: false,
          },
          {
            text: '`if not door_open and (hour < 8 or hour > 17) and employee_present:`',
            isCorrect: false,
          },
        ],
        explanation:
          'Ketiga syarat harus terpenuhi bersamaan (`and`). Waktu di luar jam kerja ("sebelum 8 ATAU setelah 17") wajib dikelompokkan dalam kurung `(hour < 8 or hour > 17)`, dan tidak ada karyawan memakai `not employee_present`.',
      },
      {
        id: 'lvl7-v2',
        type: 'mcq',
        title: 'Jebakan `if UAS and UTS > 70:`',
        question: 'What does the following Python snippet print, and why?',
        code: `UAS = 50
UTS = 85
if UAS and UTS > 70:
    print('PASS')
else:
    print('FAIL')`,
        codeLanguage: 'python',
        options: [
          {
            text: '`PASS`, because Python evaluates `bool(UAS)` as True instead of checking `UAS > 70`',
            isCorrect: true,
          },
          { text: '`FAIL`, because `UAS` is less than 70', isCorrect: false },
          { text: '`SyntaxError` because `UAS` has no comparison operator', isCorrect: false },
          { text: '`FAIL`, because `50 and 85` evaluates to False', isCorrect: false },
          { text: 'No output is printed', isCorrect: false },
        ],
        explanation:
          'Jebakan klasik UAS! `UAS and UTS > 70` dievaluasi sebagai `bool(50) and (85 > 70)` -> `True and True` -> `PASS`. Seharusnya ditulis eksplisit: `if UAS > 70 and UTS > 70:`.',
        testableCode: `UAS = 50\nUTS = 85\nif UAS and UTS > 70:\n    print('PASS')\nelse:\n    print('FAIL')`,
      },
      {
        id: 'lvl7-v3',
        type: 'mcq',
        title: 'Diskon Majemuk `and` vs `or`',
        question:
          'Given `price = 25_000_000` and `weight = 25`, what is printed by the discount check below?',
        code: `price = 25_000_000
weight = 25
if price >= 20_000_000 and weight >= 40:
    print('5% discount')
elif price >= 20_000_000 or weight >= 40:
    print('3% discount')
else:
    print('0% discount')`,
        codeLanguage: 'python',
        options: [
          { text: '3% discount', isCorrect: true },
          { text: '5% discount', isCorrect: false },
          { text: '0% discount', isCorrect: false },
          { text: '5% discount and 3% discount', isCorrect: false },
          { text: 'TypeError', isCorrect: false },
        ],
        explanation:
          'Syarat pertama `and` bernilai False karena `weight = 25 < 40`. Cabang `elif` memakai `or`, dan karena `price >= 20_000_000` True, hasilnya `3% discount`.',
        testableCode: `price = 25_000_000\nweight = 25\nif price >= 20_000_000 and weight >= 40:\n    print('5% discount')\nelif price >= 20_000_000 or weight >= 40:\n    print('3% discount')\nelse:\n    print('0% discount')`,
      },
    ],
  },

  // LEVEL 8: List Indexing, Slicing & Methods (Q8)
  {
    level: 8,
    difficulty: 'Menengah',
    topic: 'List Indexing & Slicing',
    variants: [
      {
        id: 'lvl8-v1',
        type: 'mcq',
        title: 'List Slicing [1:4], [-1], & [0]',
        question: 'Consider the following program. The output of the program is...',
        code: `data = [5, 10, 15, 20, 25, 30]
print(data[1:4])
print(data[-1])
print(data[0])`,
        codeLanguage: 'python',
        options: [
          { text: '[10, 15, 20] / 30 / 5', isCorrect: true },
          { text: '[5, 10, 15] / 25 / 5', isCorrect: false },
          { text: '[10, 15, 20, 25] / 30 / 5', isCorrect: false },
          { text: '[5, 10, 15] / 30 / 5', isCorrect: false },
          { text: '[10, 15, 20] / 25 / 5', isCorrect: false },
        ],
        explanation:
          '`data[1:4]` mengambil indeks `1, 2, 3` (indeks `4` tidak ikut) yaitu `[10, 15, 20]`. `data[-1]` mengambil elemen terakhir `30`, dan `data[0]` mengambil `5`.',
        testableCode: `data = [5, 10, 15, 20, 25, 30]\nprint(data[1:4])\nprint(data[-1])\nprint(data[0])`,
      },
      {
        id: 'lvl8-v2',
        type: 'mcq',
        title: 'List Mutation (append, insert, remove, pop)',
        question: 'What is the final list printed by this program?',
        code: `items = ['A', 'B', 'C']
items.append('D')
items.insert(1, 'X')
items.remove('B')
items.pop()
print(items)`,
        codeLanguage: 'python',
        options: [
          { text: "['A', 'X', 'C']", isCorrect: true },
          { text: "['A', 'X', 'C', 'D']", isCorrect: false },
          { text: "['X', 'A', 'C']", isCorrect: false },
          { text: "['A', 'B', 'X']", isCorrect: false },
          { text: "['A', 'C']", isCorrect: false },
        ],
        explanation:
          "`append('D')` -> `['A','B','C','D']`; `insert(1,'X')` -> `['A','X','B','C','D']`; `remove('B')` -> `['A','X','C','D']`; `pop()` menghapus elemen terakhir -> `['A','X','C']`.",
        testableCode: `items = ['A', 'B', 'C']\nitems.append('D')\nitems.insert(1, 'X')\nitems.remove('B')\nitems.pop()\nprint(items)`,
      },
      {
        id: 'lvl8-v3',
        type: 'fill',
        title: 'Lengkapi Slicing & Negative Indexing List',
        instruction:
          'Ambil 3 elemen tengah `[20, 30, 40]` dengan slicing dan elemen terakhir `50` menggunakan indeks negatif.',
        segments: [
          { type: 'code', text: 'nums = [10, 20, 30, 40, 50]\nmid = nums[' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['1:4'],
            placeholder: 'start:stop',
            widthCh: 8,
            hint: 'Angka 20 berada di indeks 1 dan 40 di indeks 3 (jadi stop = 4).',
            explanation: '`nums[1:4]` mengambil indeks 1, 2, 3 yaitu `[20, 30, 40]`.',
          },
          { type: 'code', text: ']\nlast = nums[' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['-1'],
            placeholder: 'indeks akhir',
            widthCh: 8,
            hint: 'Gunakan indeks negatif untuk elemen paling kanan.',
            explanation: '`nums[-1]` selalu menunjuk elemen terakhir list (`50`).',
          },
          { type: 'code', text: ']\nprint(mid, last)' },
        ],
      },
    ],
  },

  // LEVEL 9: Dictionary Access & Mutation (Q9)
  {
    level: 9,
    difficulty: 'Menengah',
    topic: 'Dictionary Access & Mutation',
    variants: [
      {
        id: 'lvl9-v1',
        type: 'mcq',
        title: 'Sensor Data Dictionary Update',
        question:
          'Consider the following sensor data update program. The output of the program is...',
        code: `sensor = {'temperature': 85, 'pressure': 4.5, 'rpm': 1450}
sensor['temperature'] = 92
sensor['rpm'] = sensor['rpm'] + 50
print(sensor['temperature'], sensor['rpm'])`,
        codeLanguage: 'python',
        options: [
          { text: '92 1500', isCorrect: true },
          { text: '85 1450', isCorrect: false },
          { text: '92 1450', isCorrect: false },
          { text: '85 1500', isCorrect: false },
          { text: '92 50', isCorrect: false },
        ],
        explanation:
          "Key `'temperature'` ditimpa menjadi `92`, sedangkan `'rpm'` diperbarui dari `1450 + 50 = 1500`.",
        testableCode: `sensor = {'temperature': 85, 'pressure': 4.5, 'rpm': 1450}\nsensor['temperature'] = 92\nsensor['rpm'] = sensor['rpm'] + 50\nprint(sensor['temperature'], sensor['rpm'])`,
      },
      {
        id: 'lvl9-v2',
        type: 'mcq',
        title: 'Menambah Key Baru & Akses Dictionary',
        question: 'What is printed by the following dictionary script?',
        code: `machine = {'id': 'M-02', 'load': 60}
machine['load'] += 15
machine['status'] = 'ACTIVE'
print(len(machine), machine['load'], machine['status'])`,
        codeLanguage: 'python',
        options: [
          { text: '3 75 ACTIVE', isCorrect: true },
          { text: '2 75 ACTIVE', isCorrect: false },
          { text: '3 60 ACTIVE', isCorrect: false },
          { text: 'KeyError', isCorrect: false },
          { text: '3 15 ACTIVE', isCorrect: false },
        ],
        explanation:
          "Penambahan key baru `machine['status'] = 'ACTIVE'` membuat jumlah pasangan menjadi 3 (`len = 3`), dan `load` bertambah dari 60 menjadi 75.",
        testableCode: `machine = {'id': 'M-02', 'load': 60}\nmachine['load'] += 15\nmachine['status'] = 'ACTIVE'\nprint(len(machine), machine['load'], machine['status'])`,
      },
      {
        id: 'lvl9-v3',
        type: 'fill',
        title: 'Lengkapi Update Dictionary Pelanggan',
        instruction:
          'Perbarui nilai `"points"` bertambah 20 dan tambahkan key `"tier"` bernilai `"GOLD"`.',
        segments: [
          { type: 'code', text: 'member = {"name": "Nadia", "points": 80}\nmember["points"] = ' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['member["points"] + 20', "member['points'] + 20", '100'],
            placeholder: 'tambah 20 poin',
            widthCh: 22,
            hint: 'Baca member["points"] lalu tambah 20.',
            explanation: '`member["points"] + 20` menaikkan poin dari 80 menjadi 100.',
          },
          { type: 'code', text: '\nmember[' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['"tier"', "'tier'"],
            placeholder: '"tier"',
            widthCh: 10,
            hint: 'Tuliskan nama key string "tier".',
            explanation: 'Key baru ditambahkan dengan sintaks `dict["tier"] = "GOLD"`.',
          },
          { type: 'code', text: '] = "GOLD"\nprint(member)' },
        ],
      },
    ],
  },

  // LEVEL 10: Tuple Unpacking & Immutability (Q10)
  {
    level: 10,
    difficulty: 'Sulit',
    topic: 'Tuple Unpacking & Immutability',
    variants: [
      {
        id: 'lvl10-v1',
        type: 'mcq',
        title: 'Measurement Point Tuple & TypeError',
        question:
          'An engineer stores the coordinates of a measurement point as a tuple: `point = (3.5, 7.2, 1.0)`. He then runs the code below. What happens when the code is run?',
        code: `point = (3.5, 7.2, 1.0)
x, y, z = point
print(f'X={x}, Y={y}, Z={z}')
point[0] = 4.0`,
        codeLanguage: 'python',
        options: [
          {
            text: 'It prints `X=3.5, Y=7.2, Z=1.0` and then raises a `TypeError` because tuples are immutable',
            isCorrect: true,
          },
          {
            text: 'It prints `X=3.5, Y=7.2, Z=1.0` and then changes the value of `x` to `4.0`',
            isCorrect: false,
          },
          {
            text: 'It prints `X=4.0, Y=7.2, Z=1.0` because the tuple value was successfully updated',
            isCorrect: false,
          },
          {
            text: 'It prints `X=3.5, Y=7.2, Z=1.0` without an error because the assignment is ignored',
            isCorrect: false,
          },
          {
            text: 'It immediately raises a `ValueError` because the tuple cannot be unpacked into 3 variables',
            isCorrect: false,
          },
        ],
        explanation:
          'Python mengeksekusi baris demi baris: `x, y, z = point` dan `print(...)` berhasil berjalan dulu, baru baris `point[0] = 4.0` melempar `TypeError` karena Tuple bersifat immutable.',
        testableCode: `point = (3.5, 7.2, 1.0)\nx, y, z = point\nprint(f'X={x}, Y={y}, Z={z}')\npoint[0] = 4.0`,
      },
      {
        id: 'lvl10-v2',
        type: 'mcq',
        title: 'Mengubah Tuple via Konversi ke List',
        question: 'What is the output of the following program?',
        code: `coords = (10, 20, 30)
temp = list(coords)
temp[1] = 99
coords = tuple(temp)
print(coords)`,
        codeLanguage: 'python',
        options: [
          { text: '(10, 99, 30)', isCorrect: true },
          { text: '[10, 99, 30]', isCorrect: false },
          { text: '(10, 20, 30)', isCorrect: false },
          { text: "TypeError: 'tuple' object does not support item assignment", isCorrect: false },
          { text: '(99, 20, 30)', isCorrect: false },
        ],
        explanation:
          'Konversi `list(coords)` mengubah tuple menjadi list mutable, sehingga indeks 1 dapat diubah menjadi `99`, lalu dikonversi kembali menjadi tuple `(10, 99, 30)`.',
        testableCode: `coords = (10, 20, 30)\ntemp = list(coords)\ntemp[1] = 99\ncoords = tuple(temp)\nprint(coords)`,
      },
      {
        id: 'lvl10-v3',
        type: 'mcq',
        title: 'Tuple Unpacking Count Mismatch',
        question: 'What happens when the following Python code is executed?',
        code: `rgb = (255, 128, 0)
r, g = rgb
print(r, g)`,
        codeLanguage: 'python',
        options: [
          { text: 'Raises `ValueError: too many values to unpack`', isCorrect: true },
          { text: 'Prints `255 128`', isCorrect: false },
          { text: 'Prints `255 (128, 0)`', isCorrect: false },
          { text: 'Raises `TypeError` because tuples are immutable', isCorrect: false },
          { text: 'Prints `128 0`', isCorrect: false },
        ],
        explanation:
          'Jumlah variabel penerima pada tuple unpacking (`r, g` = 2) harus sama persis dengan jumlah elemen tuple (`rgb` = 3), jika tidak maka memicu `ValueError`.',
        testableCode: `rgb = (255, 128, 0)\nr, g = rgb\nprint(r, g)`,
      },
    ],
  },

  // LEVEL 11: while Loop & Modulo (Q11)
  {
    level: 11,
    difficulty: 'Sulit',
    topic: 'while Loop & Sentinel',
    variants: [
      {
        id: 'lvl11-v1',
        type: 'mcq',
        title: 'while Loop Penjumlah Bilangan Genap (1..5)',
        question: 'Consider the following program. The output of the program is...',
        code: `n = 1
total = 0
while n <= 5:
    if n % 2 == 0:
        total += n
    n += 1
print(total)`,
        codeLanguage: 'python',
        options: [
          { text: '6', isCorrect: true },
          { text: '15', isCorrect: false },
          { text: '9', isCorrect: false },
          { text: '2', isCorrect: false },
          { text: '4', isCorrect: false },
        ],
        explanation:
          'Loop mengecek `n = 1, 2, 3, 4, 5`. Kondisi `n % 2 == 0` hanya bernilai True saat `n = 2` dan `n = 4`, sehingga `total = 2 + 4 = 6`.',
        testableCode: `n = 1\ntotal = 0\nwhile n <= 5:\n    if n % 2 == 0:\n        total += n\n    n += 1\nprint(total)`,
      },
      {
        id: 'lvl11-v2',
        type: 'mcq',
        title: 'while Loop Bilangan Ganjil (1..7)',
        question: 'Trace the `while` loop carefully. What does `print(total)` output?',
        code: `n = 1
total = 0
while n <= 7:
    if n % 2 != 0:
        total += n
    n += 2
print(total)`,
        codeLanguage: 'python',
        options: [
          { text: '16', isCorrect: true },
          { text: '9', isCorrect: false },
          { text: '12', isCorrect: false },
          { text: '28', isCorrect: false },
          { text: '7', isCorrect: false },
        ],
        explanation:
          'Karena `n += 2`, nilai `n` adalah `1, 3, 5, 7` (semuanya ganjil / `n % 2 != 0`). `total = 1 + 3 + 5 + 7 = 16`.',
        testableCode: `n = 1\ntotal = 0\nwhile n <= 7:\n    if n % 2 != 0:\n        total += n\n    n += 2\nprint(total)`,
      },
      {
        id: 'lvl11-v3',
        type: 'fill',
        title: 'Lengkapi Sentinel-Controlled Loop & Guard Pembagian Nol',
        instruction:
          'Lengkapi kondisi berhenti sentinel `-1` dan pengaman `ZeroDivisionError`.',
        segments: [
          { type: 'code', text: 'counter = 0\ntotal = 0\ngrade = int(input("Grade (-1 stop): "))\nwhile ' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['grade != -1', 'grade!=-1'],
            placeholder: 'kondisi sentinel',
            widthCh: 14,
            hint: 'Loop terus berjalan selama grade tidak sama dengan -1.',
            explanation: '`grade != -1` menghentikan while loop tepat ketika sentinel -1 dimasukkan.',
          },
          { type: 'code', text: ':\n    total += grade\n    counter += 1\n    grade = int(input("Grade (-1 stop): "))\nif ' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['counter > 0', 'counter>0', 'counter != 0'],
            placeholder: 'guard nol',
            widthCh: 13,
            hint: 'Cegah ZeroDivisionError jika user langsung input -1 di awal.',
            explanation: '`counter > 0` memastikan pembagi tidak nol sebelum menghitung `total / counter`.',
          },
          { type: 'code', text: ':\n    print("Average:", total / counter)' },
        ],
      },
    ],
  },

  // LEVEL 12: for Loop & range() (Q12)
  {
    level: 12,
    difficulty: 'Sulit',
    topic: 'for Loop & range()',
    variants: [
      {
        id: 'lvl12-v1',
        type: 'mcq',
        title: 'Stock-Checking for Loop (out_of_stock)',
        question: 'Consider the following stock-checking program. The output of the program is...',
        code: `stock = [15, 0, 8, 0, 3, 0, 12]
out_of_stock = 0
for s in stock:
    if s == 0:
        out_of_stock += 1
print(out_of_stock)`,
        codeLanguage: 'python',
        options: [
          { text: '3', isCorrect: true },
          { text: '0', isCorrect: false },
          { text: '1', isCorrect: false },
          { text: '7', isCorrect: false },
          { text: '4', isCorrect: false },
        ],
        explanation:
          'Perulangan `for` menghitung jumlah elemen bernilai `0` di dalam list `stock`, yaitu sebanyak `3` kali.',
        testableCode: `stock = [15, 0, 8, 0, 3, 0, 12]\nout_of_stock = 0\nfor s in stock:\n    if s == 0:\n        out_of_stock += 1\nprint(out_of_stock)`,
      },
      {
        id: 'lvl12-v2',
        type: 'mcq',
        title: 'Off-by-One pada range(start, stop, step)',
        question: 'What is the exact output of this `for` loop with `range()`?',
        code: `total = 0
for i in range(2, 9, 2):
    total += i
print(total)`,
        codeLanguage: 'python',
        options: [
          { text: '20', isCorrect: true },
          { text: '12', isCorrect: false },
          { text: '29', isCorrect: false },
          { text: '18', isCorrect: false },
          { text: '25', isCorrect: false },
        ],
        explanation:
          '`range(2, 9, 2)` menghasilkan `2, 4, 6, 8` (karena `9` exclusive dan `step = 2`). Jumlahnya `2 + 4 + 6 + 8 = 20`.',
        testableCode: `total = 0\nfor i in range(2, 9, 2):\n    total += i\nprint(total)`,
      },
      {
        id: 'lvl12-v3',
        type: 'mcq',
        title: 'Threshold Counter in List',
        question: 'What does the following code print?',
        code: `temps = [28, 34, 31, 29, 36, 30]
alerts = 0
for t in temps:
    if t > 30:
        alerts += 1
print(alerts)`,
        codeLanguage: 'python',
        options: [
          { text: '3', isCorrect: true },
          { text: '4', isCorrect: false },
          { text: '2', isCorrect: false },
          { text: '6', isCorrect: false },
          { text: '101', isCorrect: false },
        ],
        explanation:
          'Operator `>` (strictly greater than) hanya cocok untuk `34, 31, 36` (angka `30` tidak dihitung). Jadi `alerts = 3`.',
        testableCode: `temps = [28, 34, 31, 29, 36, 30]\nalerts = 0\nfor t in temps:\n    if t > 30:\n        alerts += 1\nprint(alerts)`,
      },
    ],
  },

  // LEVEL 13: Functions, Scope & Recursion (Q13)
  {
    level: 13,
    difficulty: 'Sangat Sulit',
    topic: 'Functions, Scope & Recursion',
    variants: [
      {
        id: 'lvl13-v1',
        type: 'mcq',
        title: 'calculate_efficiency() & round() Float Return',
        question: 'Consider the following function. The output of the program is...',
        code: `def calculate_efficiency(output_power, input_power):
    if input_power == 0:
        return 0
    efficiency = (output_power / input_power) * 100
    return round(efficiency, 1)

result = calculate_efficiency(450, 500)
print(f'Efficiency: {result}%')`,
        codeLanguage: 'python',
        options: [
          { text: 'Efficiency: 90.0%', isCorrect: true },
          { text: 'Efficiency: 90%', isCorrect: false },
          { text: 'Efficiency: 0.9%', isCorrect: false },
          { text: 'Efficiency: 450%', isCorrect: false },
          { text: 'Efficiency: 0%', isCorrect: false },
        ],
        explanation:
          '`(450 / 500) * 100 = 90.0`. `round(90.0, 1)` tetap bertipe float `90.0`, sehingga tercetak `Efficiency: 90.0%`.',
        testableCode: `def calculate_efficiency(output_power, input_power):\n    if input_power == 0:\n        return 0\n    efficiency = (output_power / input_power) * 100\n    return round(efficiency, 1)\n\nresult = calculate_efficiency(450, 500)\nprint(f'Efficiency: {result}%')`,
      },
      {
        id: 'lvl13-v2',
        type: 'mcq',
        title: 'Recursive Series & Global Scope Trace',
        question: 'What is printed by the following recursive function?',
        code: `def calc_series(n):
    if n == 1:
        return 1
    return n + calc_series(n - 1)

print(calc_series(4))`,
        codeLanguage: 'python',
        options: [
          { text: '10', isCorrect: true },
          { text: '4', isCorrect: false },
          { text: '6', isCorrect: false },
          { text: '24', isCorrect: false },
          { text: 'RecursionError', isCorrect: false },
        ],
        explanation:
          '`calc_series(4) = 4 + 3 + 2 + 1 = 10` karena berhenti tepat pada Base Case `n == 1`.',
        testableCode: `def calc_series(n):\n    if n == 1:\n        return 1\n    return n + calc_series(n - 1)\n\nprint(calc_series(4))`,
      },
      {
        id: 'lvl13-v3',
        type: 'mcq',
        title: 'Function Returning None vs Explicit Return',
        question: 'What is the output of the following code?',
        code: `def add_bonus(score, bonus=10):
    total = score + bonus

x = add_bonus(75)
print(x)`,
        codeLanguage: 'python',
        options: [
          { text: 'None', isCorrect: true },
          { text: '85', isCorrect: false },
          { text: '75', isCorrect: false },
          { text: '0', isCorrect: false },
          { text: 'NameError', isCorrect: false },
        ],
        explanation:
          'Fungsi `add_bonus` tidak memiliki pernyataan `return`, sehingga Python otomatis mengembalikan `None`.',
        testableCode: `def add_bonus(score, bonus=10):\n    total = score + bonus\n\nx = add_bonus(75)\nprint(x)`,
      },
    ],
  },

  // LEVEL 14: lambda & map() (Q14)
  {
    level: 14,
    difficulty: 'Sangat Sulit',
    topic: 'lambda & map()',
    variants: [
      {
        id: 'lvl14-v1',
        type: 'mcq',
        title: 'Ohms to Kilohms via lambda & map()',
        question:
          'The QC team wants to convert all resistance values from ohms to kilohms (divide by 1000) using `lambda` and `map`. The resistance data is stored in a list: `resistance = [4700, 10000, 2200, 33000]`. The most appropriate Python code is...',
        options: [
          {
            text: '`ohm_to_kohm = lambda r: r / 1000` / `result = list(map(ohm_to_kohm, resistance))`',
            isCorrect: true,
          },
          {
            text: '`ohm_to_kohm = lambda r: r * 1000` / `result = list(map(ohm_to_kohm, resistance))`',
            isCorrect: false,
          },
          {
            text: '`ohm_to_kohm = lambda: r / 1000` / `result = list(map(ohm_to_kohm, resistance))`',
            isCorrect: false,
          },
          {
            text: '`lambda ohm_to_kohm(r): r / 1000` / `result = map(resistance)`',
            isCorrect: false,
          },
          {
            text: '`ohm_to_kohm(r) = r / 1000` / `result = list(ohm_to_kohm, resistance)`',
            isCorrect: false,
          },
        ],
        explanation:
          'Sintaks fungsi anonim yang benar adalah `lambda parameter: ekspresi` (`lambda r: r / 1000`), lalu diterapkan ke seluruh list via `list(map(ohm_to_kohm, resistance))`.',
        testableCode: `resistance = [4700, 10000, 2200, 33000]\nohm_to_kohm = lambda r: r / 1000\nresult = list(map(ohm_to_kohm, resistance))\nprint(result)`,
      },
      {
        id: 'lvl14-v2',
        type: 'mcq',
        title: 'Trace Output map() dengan Lambda Diskon',
        question: 'What is printed by the following `lambda` + `map` expression?',
        code: `prices = [100, 200, 500]
discounted = list(map(lambda p: int(p * 0.8), prices))
print(discounted)`,
        codeLanguage: 'python',
        options: [
          { text: '[80, 160, 400]', isCorrect: true },
          { text: '[20, 40, 100]', isCorrect: false },
          { text: '[80.0, 160.0, 400.0]', isCorrect: false },
          { text: '[100, 200, 500]', isCorrect: false },
          { text: '80', isCorrect: false },
        ],
        explanation:
          '`lambda p: int(p * 0.8)` mengalikan setiap harga dengan 0.8 lalu membulatkannya menjadi `int`: `80, 160, 400`.',
        testableCode: `prices = [100, 200, 500]\ndiscounted = list(map(lambda p: int(p * 0.8), prices))\nprint(discounted)`,
      },
      {
        id: 'lvl14-v3',
        type: 'fill',
        title: 'Lengkapi Lambda & map() Konversi Suhu',
        instruction:
          'Ubah semua suhu `celcius = [0, 20, 100]` ke Fahrenheit menggunakan `lambda` dan `map`.',
        segments: [
          { type: 'code', text: 'celcius = [0, 20, 100]\nto_f = ' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['lambda c: (c * 9/5) + 32', 'lambda c: c * 9/5 + 32', 'lambda c: c * 1.8 + 32'],
            placeholder: 'lambda c: ...',
            widthCh: 26,
            hint: 'Sintaks: lambda c: (c * 9/5) + 32',
            explanation: 'Fungsi anonim menerima parameter c dan mengembalikan hasil konversi Fahrenheit.',
          },
          { type: 'code', text: '\nresult = list(' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['map(to_f, celcius)'],
            placeholder: 'map(fungsi, list)',
            widthCh: 19,
            hint: 'Kirim fungsi to_f sebagai argumen pertama map(), dan list celcius sebagai argumen kedua.',
            explanation: '`map(to_f, celcius)` menerapkan fungsi `to_f` ke setiap elemen list.',
          },
          { type: 'code', text: ')\nprint(result)' },
        ],
      },
    ],
  },

  // LEVEL 15: BOSS UAS — Object-Oriented Programming (Q15)
  {
    level: 15,
    difficulty: 'BOSS UAS',
    topic: 'Object-Oriented Programming',
    variants: [
      {
        id: 'lvl15-v1',
        type: 'mcq',
        title: 'BOSS UAS: Conveyor Class & State Mutation',
        question:
          'Consider the following `Conveyor` class. The output of the program is...',
        code: `class Conveyor:
    def __init__(self, conveyor_id, max_speed):
        self.conveyor_id = conveyor_id
        self.max_speed = max_speed
        self.running = False

    def run(self, speed):
        if speed <= self.max_speed:
            self.running = True
            return f'Conveyor {self.conveyor_id} running at {speed} m/s'
        return 'Speed exceeds the limit'

c1 = Conveyor('K-01', 3.0)
print(c1.run(2.5))
print(c1.running)`,
        codeLanguage: 'python',
        options: [
          { text: 'Conveyor K-01 running at 2.5 m/s / True', isCorrect: true },
          { text: 'Conveyor K-01 running at 2.5 m/s / False', isCorrect: false },
          { text: 'Speed exceeds the limit / False', isCorrect: false },
          { text: 'None / True', isCorrect: false },
          { text: "AttributeError: 'Conveyor' object has no attribute 'run'", isCorrect: false },
        ],
        explanation:
          "Saat `c1.run(2.5)` dipanggil, `2.5 <= 3.0` bernilai True, sehingga `self.running` berubah menjadi `True` dan mengembalikan status running. Baris berikutnya mencetak `True`.",
        testableCode: `class Conveyor:\n    def __init__(self, conveyor_id, max_speed):\n        self.conveyor_id = conveyor_id\n        self.max_speed = max_speed\n        self.running = False\n\n    def run(self, speed):\n        if speed <= self.max_speed:\n            self.running = True\n            return f'Conveyor {self.conveyor_id} running at {speed} m/s'\n        return 'Speed exceeds the limit'\n\nc1 = Conveyor('K-01', 3.0)\nprint(c1.run(2.5))\nprint(c1.running)`,
      },
      {
        id: 'lvl15-v2',
        type: 'mcq',
        title: 'BOSS UAS: Inheritance, super() & Method Overriding',
        question: 'Trace the inheritance hierarchy below. What is the exact output?',
        code: `class Vehicle:
    def __init__(self, brand, fuel):
        self.brand = brand
        self.fuel = fuel
    def drive(self):
        return f'{self.brand} moving'

class Truck(Vehicle):
    def __init__(self, brand, fuel, load):
        super().__init__(brand, fuel)
        self.load = load
    def drive(self):
        return f'{self.brand} hauling {self.load}T'

t1 = Truck('Hino', 80, 12)
print(t1.drive())
print(t1.fuel)`,
        codeLanguage: 'python',
        options: [
          { text: 'Hino hauling 12T / 80', isCorrect: true },
          { text: 'Hino moving / 80', isCorrect: false },
          { text: "AttributeError: 'Truck' object has no attribute 'fuel'", isCorrect: false },
          { text: 'Hino hauling 12T / None', isCorrect: false },
          { text: 'TypeError: super() missing argument', isCorrect: false },
        ],
        explanation:
          '`super().__init__(brand, fuel)` menginisialisasi `t1.brand` dan `t1.fuel = 80`. Pemanggilan `t1.drive()` memakai method overriding di `Truck`, mencetak `Hino hauling 12T` dan `80`.',
        testableCode: `class Vehicle:\n    def __init__(self, brand, fuel):\n        self.brand = brand\n        self.fuel = fuel\n    def drive(self):\n        return f'{self.brand} moving'\n\nclass Truck(Vehicle):\n    def __init__(self, brand, fuel, load):\n        super().__init__(brand, fuel)\n        self.load = load\n    def drive(self):\n        return f'{self.brand} hauling {self.load}T'\n\nt1 = Truck('Hino', 80, 12)\nprint(t1.drive())\nprint(t1.fuel)`,
      },
      {
        id: 'lvl15-v3',
        type: 'fill',
        title: 'BOSS UAS: Lengkapi Class Student & Inheritance super()',
        instruction:
          'Lengkapi parameter wajib `self` dan pemanggilan constructor induk `super().__init__(...)`.',
        segments: [
          { type: 'code', text: 'class Person:\n    def __init__(self, name):\n        self.name = name\n\nclass Student(Person):\n    def __init__(' },
          {
            type: 'blank',
            id: 'b1',
            answers: ['self, name, npm', 'self,name,npm'],
            placeholder: 'self, name, npm',
            widthCh: 18,
            hint: 'Parameter pertama __init__ wajib self, diikuti name dan npm.',
            explanation: '`self` wajib hadir di parameter pertama setiap method class.',
          },
          { type: 'code', text: '):\n        ' },
          {
            type: 'blank',
            id: 'b2',
            answers: ['super().__init__(name)'],
            placeholder: 'super().__init__(name)',
            widthCh: 24,
            hint: 'Panggil constructor parent Person untuk mengisi self.name.',
            explanation: '`super().__init__(name)` mewariskan inisialisasi `self.name` dari `Person`.',
          },
          { type: 'code', text: '\n        self.npm = npm\n\ns = Student("Andi", "2026001")\nprint(s.name, s.npm)' },
        ],
      },
    ],
  },
];
