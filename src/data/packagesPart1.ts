import type { QuestionPackage } from '../types/curriculum';

export const PACKAGES_PART_1: QuestionPackage[] = [
  {
    id: 1,
    name: 'Paket 1: Smart Factory & Automation',
    subtitle: 'Studi kasus otomasi pabrik, robotika, dan kontrol lini produksi.',
    questions: [
      {
        id: 'pkg1-q1',
        packageId: 1,
        level: 1,
        difficulty: 'Pemula',
        topicTag: 'Flowcharts',
        examTopic: 'Flowchart & Pseudocode',
        title: 'Robotic Arm Safety Gate Flowchart',
        prompt:
          'A robotics engineer designs a flowchart for a robotic welding arm. The arm must immediately halt if the emergency button is pressed OR the safety cage door opens. Which flowchart structure is most accurate?',
        options: [
          {
            text: 'One decision diamond with a combined OR condition (`emergency_pressed OR door_open`) branching YES to a Halt process',
            isCorrect: true,
          },
          {
            text: 'Two input/output parallelograms connected straight to a single END oval without any decision symbol',
            isCorrect: false,
          },
          {
            text: 'A process rectangle containing `emergency_pressed AND door_open` with three outgoing arrows',
            isCorrect: false,
          },
          {
            text: 'Two separate START symbols leading to two unrelated Halt processes',
            isCorrect: false,
          },
          {
            text: 'One terminal symbol used as a condition check before returning to START',
            isCorrect: false,
          },
        ],
        explanation:
          'Karena salah satu dari dua kejadian memicu aksi yang sama (Halt), cukup gunakan satu simbol Decision (belah ketupat) dengan kondisi gabungan `OR` yang mengarah ke proses Halt.',
      },
      {
        id: 'pkg1-q2',
        packageId: 1,
        level: 2,
        difficulty: 'Pemula',
        topicTag: 'Pseudocode & Loops',
        examTopic: 'Flowchart & Pseudocode',
        title: 'Average Payload Calculation in Pseudocode',
        prompt: 'Consider the following pseudocode for computing average pallet loads:',
        code: `SET total = 0
SET count = 0
FOR each item IN loads
    SET total = total + item
    SET count = count + 1
ENDFOR
SET avg = total / count
OUTPUT avg`,
        codeLanguage: 'text',
        promptAfterCode:
          'If `loads` contains `[12, 18, 24, 30]`, what is the output?',
        options: [
          { text: '21.0', isCorrect: true },
          { text: '84', isCorrect: false },
          { text: '4', isCorrect: false },
          { text: '18.0', isCorrect: false },
          { text: '24.0', isCorrect: false },
        ],
        explanation:
          '`total = 12 + 18 + 24 + 30 = 84`, `count = 4`. Pembagian `84 / 4` menghasilkan `21.0`.',
        testableCode: `loads = [12, 18, 24, 30]\ntotal = 0\ncount = 0\nfor item in loads:\n    total = total + item\n    count = count + 1\navg = total / count\nprint(avg)`,
      },
      {
        id: 'pkg1-q3',
        packageId: 1,
        level: 3,
        difficulty: 'Pemula',
        topicTag: 'Pseudocode & Conditionals',
        examTopic: 'Flowchart & Pseudocode',
        title: 'Chemical Tank pH Classification',
        prompt:
          "A chemical plant classifies solution pH: if `ph < 6.5` output `'ACIDIC'`, if `6.5 <= ph <= 7.5` output `'NEUTRAL'`, otherwise output `'ALKALINE'`. Which pseudocode is completely valid?",
        options: [
          {
            text: "`INPUT ph` / `IF ph < 6.5 THEN OUTPUT 'ACIDIC'` / `ELSE IF ph <= 7.5 THEN OUTPUT 'NEUTRAL'` / `ELSE OUTPUT 'ALKALINE'`",
            isCorrect: true,
          },
          {
            text: "`INPUT ph` / `IF ph < 6.5 THEN OUTPUT 'ACIDIC'` / `IF ph <= 7.5 THEN OUTPUT 'NEUTRAL'` / `OUTPUT 'ALKALINE'`",
            isCorrect: false,
          },
          {
            text: "`IF ph < 6.5 THEN OUTPUT 'ACIDIC' ELSE OUTPUT 'ALKALINE'` (tanpa `INPUT ph` dan cabang `'NEUTRAL'`)",
            isCorrect: false,
          },
          {
            text: "`SET ph = 7.0` / `IF ph < 6.5 AND ph <= 7.5 THEN OUTPUT 'NEUTRAL'`",
            isCorrect: false,
          },
          {
            text: "`INPUT ph` / `IF ph > 7.5 THEN OUTPUT 'ACIDIC'` / `ELSE OUTPUT 'NEUTRAL'`",
            isCorrect: false,
          },
        ],
        explanation:
          'Wajib membaca `INPUT ph` terlebih dahulu lalu memakai percabangan eksklusif `IF - ELSE IF - ELSE`. Jika `ph < 6.5` salah, `ELSE IF ph <= 7.5` otomatis menangkap rentang `6.5 <= ph <= 7.5`.',
      },
      {
        id: 'pkg1-q4',
        packageId: 1,
        level: 4,
        difficulty: 'Dasar',
        topicTag: 'Python Basics & Typecasting',
        examTopic: 'Python Basics & Operators',
        title: 'Unit Conversion input() TypeError',
        prompt: 'Consider the following mass conversion script:',
        code: `kg = input('Enter mass (kg): ')
lbs = kg * 2.205
print('Mass in lbs:', lbs)`,
        codeLanguage: 'python',
        promptAfterCode: 'Why does this program crash with a `TypeError`?',
        options: [
          {
            text: '`input()` returns a `str`, and Python cannot multiply a string by the float `2.205`',
            isCorrect: true,
          },
          {
            text: '`2.205` has too many decimal places for Python arithmetic',
            isCorrect: false,
          },
          {
            text: '`print()` cannot combine a string literal and a numeric variable with a comma',
            isCorrect: false,
          },
          {
            text: 'The variable name `lbs` is a reserved keyword in Python',
            isCorrect: false,
          },
          {
            text: '`kg` must be declared with `var kg` before calling `input()`',
            isCorrect: false,
          },
        ],
        explanation:
          '`input()` selalu menghasilkan `str`. String tidak dapat dikalikan dengan bilangan desimal `float` (`2.205`) tanpa konversi `float(input(...))` terlebih dahulu.',
        testableCode: `kg = '10'  # Simulasi nilai str dari input()\nlbs = kg * 2.205\nprint('Mass in lbs:', lbs)`,
      },
      {
        id: 'pkg1-q5',
        packageId: 1,
        level: 5,
        difficulty: 'Dasar',
        topicTag: 'Arithmetic Operators',
        examTopic: 'Python Basics & Operators',
        title: 'Floor Division, Modulo & True Division',
        prompt: 'Analyze the arithmetic expression below:',
        code: `x = 29
y = 6
print(x // y, x % y, x / 2)`,
        codeLanguage: 'python',
        promptAfterCode: 'What is printed to the console?',
        options: [
          { text: '4 5 14.5', isCorrect: true },
          { text: '4.83 5 14', isCorrect: false },
          { text: '4 5 14', isCorrect: false },
          { text: '5 1 14.5', isCorrect: false },
          { text: '4 5 14.0', isCorrect: false },
        ],
        explanation:
          '`29 // 6 = 4` (hasil bagi bulat ke bawah), `29 % 6 = 5` (sisa bagi), dan `29 / 2 = 14.5` (pembagian true division selalu float).',
        testableCode: `x = 29\ny = 6\nprint(x // y, x % y, x / 2)`,
      },
      {
        id: 'pkg1-q6',
        packageId: 1,
        level: 6,
        difficulty: 'Menengah',
        topicTag: 'Conditional if-elif-else',
        examTopic: 'Conditional Selection',
        title: 'Hydraulic Pressure Alert Tiers',
        prompt: 'Consider the following pressure monitoring code:',
        code: `pressure = 68
if pressure < 30:
    print('LOW')
elif pressure < 60:
    print('NORMAL')
elif pressure < 85:
    print('ELEVATED')
else:
    print('DANGER')`,
        codeLanguage: 'python',
        promptAfterCode: 'What is the output?',
        options: [
          { text: 'ELEVATED', isCorrect: true },
          { text: 'LOW', isCorrect: false },
          { text: 'NORMAL', isCorrect: false },
          { text: 'DANGER', isCorrect: false },
          { text: 'NORMAL and ELEVATED', isCorrect: false },
        ],
        explanation:
          '`68 < 30` False, `68 < 60` False, `68 < 85` True -> mencetak `ELEVATED` dan melewati blok `else`.',
        testableCode: `pressure = 68\nif pressure < 30:\n    print('LOW')\nelif pressure < 60:\n    print('NORMAL')\nelif pressure < 85:\n    print('ELEVATED')\nelse:\n    print('DANGER')`,
      },
      {
        id: 'pkg1-q7',
        packageId: 1,
        level: 7,
        difficulty: 'Menengah',
        topicTag: 'Logical Operators',
        examTopic: 'Conditional Selection',
        title: 'Autonomous Drone Takeoff Clearance',
        prompt:
          'A factory delivery drone may take off ONLY if ALL three rules hold: (1) `battery >= 40`, (2) there is NO wind warning (`wind_warning` is False), and (3) either `gps_locked` OR `manual_override` is True. Which Python condition is correct?',
        options: [
          {
            text: '`if battery >= 40 and not wind_warning and (gps_locked or manual_override):`',
            isCorrect: true,
          },
          {
            text: '`if battery >= 40 or not wind_warning or (gps_locked and manual_override):`',
            isCorrect: false,
          },
          {
            text: '`if battery >= 40 and wind_warning and (gps_locked or manual_override):`',
            isCorrect: false,
          },
          {
            text: '`if battery >= 40 and not wind_warning and gps_locked and manual_override:`',
            isCorrect: false,
          },
          {
            text: '`if not (battery >= 40) and not wind_warning or gps_locked:`',
            isCorrect: false,
          },
        ],
        explanation:
          'Ketiga syarat utama harus digabung dengan `and`, kondisi negasi menggunakan `not wind_warning`, dan syarat alternatif `gps_locked or manual_override` wajib dikelompokkan dengan tanda kurung.',
      },
      {
        id: 'pkg1-q8',
        packageId: 1,
        level: 8,
        difficulty: 'Menengah',
        topicTag: 'List Indexing & Slicing',
        examTopic: 'Collections (List, Tuple, Dict)',
        title: 'List Slicing & Negative Index',
        prompt: 'Trace the list indexing and slicing code below:',
        code: `vals = [3, 6, 9, 12, 15, 18]
print(vals[2:5])
print(vals[-2])
print(vals[1])`,
        codeLanguage: 'python',
        promptAfterCode: 'The output of the program is...',
        options: [
          { text: '[9, 12, 15] / 15 / 6', isCorrect: true },
          { text: '[6, 9, 12] / 18 / 3', isCorrect: false },
          { text: '[9, 12, 15, 18] / 15 / 6', isCorrect: false },
          { text: '[9, 12, 15] / 18 / 6', isCorrect: false },
          { text: '[6, 9, 12, 15] / 12 / 3', isCorrect: false },
        ],
        explanation:
          '`vals[2:5]` mengambil indeks `2, 3, 4` yaitu `[9, 12, 15]`. `vals[-2]` mengambil elemen kedua dari belakang (`15`), dan `vals[1]` adalah `6`.',
        testableCode: `vals = [3, 6, 9, 12, 15, 18]\nprint(vals[2:5])\nprint(vals[-2])\nprint(vals[1])`,
      },
      {
        id: 'pkg1-q9',
        packageId: 1,
        level: 9,
        difficulty: 'Menengah',
        topicTag: 'Dictionary Mutation',
        examTopic: 'Collections (List, Tuple, Dict)',
        title: 'Motor Telemetry Dictionary Update',
        prompt: 'Consider the following dictionary mutation snippet:',
        code: `motor = {'volt': 220, 'amp': 4, 'rpm': 1200}
motor['volt'] = 240
motor['rpm'] = motor['rpm'] - 150
print(motor['volt'], motor['rpm'])`,
        codeLanguage: 'python',
        promptAfterCode: 'What does this script print?',
        options: [
          { text: '240 1050', isCorrect: true },
          { text: '220 1200', isCorrect: false },
          { text: '240 1200', isCorrect: false },
          { text: '220 1050', isCorrect: false },
          { text: '240 -150', isCorrect: false },
        ],
        explanation:
          "Nilai `'volt'` diubah ke `240` dan `'rpm'` dikurangi `150` menjadi `1200 - 150 = 1050`.",
        testableCode: `motor = {'volt': 220, 'amp': 4, 'rpm': 1200}\nmotor['volt'] = 240\nmotor['rpm'] = motor['rpm'] - 150\nprint(motor['volt'], motor['rpm'])`,
      },
      {
        id: 'pkg1-q10',
        packageId: 1,
        level: 10,
        difficulty: 'Sulit',
        topicTag: 'Tuple Unpacking & Immutability',
        examTopic: 'Collections (List, Tuple, Dict)',
        title: 'Box Dimensions Tuple Immutability',
        prompt: 'A packaging machine stores dimensions as `dims = (12.5, 8.0, 4.5)` and executes:',
        code: `w, h, d = dims
print(f'{w}x{h}x{d}')
dims[1] = 9.0`,
        codeLanguage: 'python',
        promptAfterCode: 'What happens when this code runs?',
        options: [
          {
            text: 'It prints `12.5x8.0x4.5` and then raises a `TypeError` because tuples cannot be modified',
            isCorrect: true,
          },
          {
            text: 'It prints `12.5x9.0x4.5` because `dims[1]` was updated before printing',
            isCorrect: false,
          },
          {
            text: 'It prints `12.5x8.0x4.5` and updates `h` to `9.0` without error',
            isCorrect: false,
          },
          {
            text: 'It fails immediately on line 1 with a `ValueError` during unpacking',
            isCorrect: false,
          },
          {
            text: 'It prints `12.5x8.0x4.5` and raises a `KeyError` on line 3',
            isCorrect: false,
          },
        ],
        explanation:
          'Baris unpacking dan `print` berjalan terlebih dahulu (`12.5x8.0x4.5`), lalu `dims[1] = 9.0` memicu `TypeError` karena Tuple bersifat immutable.',
        testableCode: `dims = (12.5, 8.0, 4.5)\nw, h, d = dims\nprint(f'{w}x{h}x{d}')\ndims[1] = 9.0`,
      },
      {
        id: 'pkg1-q11',
        packageId: 1,
        level: 11,
        difficulty: 'Sulit',
        topicTag: 'while Loop & Modulo',
        examTopic: 'Looping & Iteration',
        title: 'while Loop Multiples of 3',
        prompt: 'Trace the `while` loop below:',
        code: `k = 2
acc = 0
while k <= 8:
    if k % 3 == 0:
        acc += k
    k += 1
print(acc)`,
        codeLanguage: 'python',
        promptAfterCode: 'What is the final output?',
        options: [
          { text: '9', isCorrect: true },
          { text: '35', isCorrect: false },
          { text: '6', isCorrect: false },
          { text: '3', isCorrect: false },
          { text: '12', isCorrect: false },
        ],
        explanation:
          'Dari `k = 2` hingga `8`, bilangan yang habis dibagi `3` (`k % 3 == 0`) hanyalah `3` dan `6`, sehingga `acc = 3 + 6 = 9`.',
        testableCode: `k = 2\nacc = 0\nwhile k <= 8:\n    if k % 3 == 0:\n        acc += k\n    k += 1\nprint(acc)`,
      },
      {
        id: 'pkg1-q12',
        packageId: 1,
        level: 12,
        difficulty: 'Sulit',
        topicTag: 'for Loop Iteration',
        examTopic: 'Looping & Iteration',
        title: 'Server Error Code Counter',
        prompt: 'Consider the following log inspection script:',
        code: `logs = [200, 404, 200, 500, 200, 404]
errors = 0
for code in logs:
    if code >= 400:
        errors += 1
print(errors)`,
        codeLanguage: 'python',
        promptAfterCode: 'What number is printed?',
        options: [
          { text: '3', isCorrect: true },
          { text: '6', isCorrect: false },
          { text: '2', isCorrect: false },
          { text: '4', isCorrect: false },
          { text: '0', isCorrect: false },
        ],
        explanation:
          'Ada 3 elemen di `logs` yang bernilai `>= 400`, yaitu `404`, `500`, dan `404`. Jadi `errors = 3`.',
        testableCode: `logs = [200, 404, 200, 500, 200, 404]\nerrors = 0\nfor code in logs:\n    if code >= 400:\n        errors += 1\nprint(errors)`,
      },
      {
        id: 'pkg1-q13',
        packageId: 1,
        level: 13,
        difficulty: 'Sangat Sulit',
        topicTag: 'Functions & return',
        examTopic: 'Functions & Lambda',
        title: 'Profit Margin Function & round()',
        prompt: 'Consider the function below:',
        code: `def calc_margin(revenue, cost):
    if revenue == 0:
        return 0
    margin = ((revenue - cost) / revenue) * 100
    return round(margin, 1)

res = calc_margin(800, 600)
print(f'Margin: {res}%')`,
        codeLanguage: 'python',
        promptAfterCode: 'What is printed?',
        options: [
          { text: 'Margin: 25.0%', isCorrect: true },
          { text: 'Margin: 25%', isCorrect: false },
          { text: 'Margin: 75.0%', isCorrect: false },
          { text: 'Margin: 200%', isCorrect: false },
          { text: 'Margin: 0%', isCorrect: false },
        ],
        explanation:
          '`((800 - 600) / 800) * 100 = 25.0`. `round(25.0, 1)` mempertahankan tipe float `25.0`, sehingga tercetak `Margin: 25.0%`.',
        testableCode: `def calc_margin(revenue, cost):\n    if revenue == 0:\n        return 0\n    margin = ((revenue - cost) / revenue) * 100\n    return round(margin, 1)\n\nres = calc_margin(800, 600)\nprint(f'Margin: {res}%')`,
      },
      {
        id: 'pkg1-q14',
        packageId: 1,
        level: 14,
        difficulty: 'Sangat Sulit',
        topicTag: 'lambda & map()',
        examTopic: 'Functions & Lambda',
        title: 'Grams to Kilograms via lambda & map',
        prompt:
          'A logistics script needs to convert `weights_g = [500, 1250, 3000, 750]` from grams to kilograms (divide by `1000`) using `lambda` and `map`. Which code is correct?',
        options: [
          {
            text: '`g_to_kg = lambda g: g / 1000` / `result = list(map(g_to_kg, weights_g))`',
            isCorrect: true,
          },
          {
            text: '`g_to_kg = lambda g: g * 1000` / `result = list(map(g_to_kg, weights_g))`',
            isCorrect: false,
          },
          {
            text: '`g_to_kg = lambda: g / 1000` / `result = list(map(g_to_kg, weights_g))`',
            isCorrect: false,
          },
          {
            text: '`lambda g_to_kg(g): g / 1000` / `result = list(map(weights_g))`',
            isCorrect: false,
          },
          {
            text: '`g_to_kg(g) = g / 1000` / `result = list(g_to_kg, weights_g)`',
            isCorrect: false,
          },
        ],
        explanation:
          'Sintaks `lambda` membutuhkan parameter sebelum titik dua (`lambda g: g / 1000`), lalu diterapkan ke seluruh elemen melalui `list(map(g_to_kg, weights_g))`.',
        testableCode: `weights_g = [500, 1250, 3000, 750]\ng_to_kg = lambda g: g / 1000\nresult = list(map(g_to_kg, weights_g))\nprint(result)`,
      },
      {
        id: 'pkg1-q15',
        packageId: 1,
        level: 15,
        difficulty: 'BOSS UAS',
        topicTag: 'Object-Oriented Programming',
        examTopic: 'Object-Oriented Programming',
        title: 'BOSS UAS: Pump Class State Mutation',
        prompt: 'Consider the following `Pump` class definition:',
        code: `class Pump:
    def __init__(self, pump_id, max_flow):
        self.pump_id = pump_id
        self.max_flow = max_flow
        self.active = False

    def start(self, flow):
        if flow <= self.max_flow:
            self.active = True
            return f'Pump {self.pump_id} active at {flow} L/m'
        return 'Flow exceeds capacity'

p = Pump('P-07', 120)
print(p.start(95))
print(p.active)`,
        codeLanguage: 'python',
        promptAfterCode: 'What is the output of this program?',
        options: [
          { text: 'Pump P-07 active at 95 L/m / True', isCorrect: true },
          { text: 'Pump P-07 active at 95 L/m / False', isCorrect: false },
          { text: 'Flow exceeds capacity / False', isCorrect: false },
          { text: 'None / True', isCorrect: false },
          { text: "AttributeError: 'Pump' object has no attribute 'start'", isCorrect: false },
        ],
        explanation:
          'Karena `95 <= 120` bernilai True, `p.start(95)` mengubah `self.active` menjadi `True` dan mengembalikan string status aktif.',
        testableCode: `class Pump:\n    def __init__(self, pump_id, max_flow):\n        self.pump_id = pump_id\n        self.max_flow = max_flow\n        self.active = False\n\n    def start(self, flow):\n        if flow <= self.max_flow:\n            self.active = True\n            return f'Pump {self.pump_id} active at {flow} L/m'\n        return 'Flow exceeds capacity'\n\np = Pump('P-07', 120)\nprint(p.start(95))\nprint(p.active)`,
      },
    ],
  },

  {
    id: 2,
    name: 'Paket 2: IoT Sensor & Smart Campus',
    subtitle: 'Studi kasus IoT kampus, smart grid energi, dan manajemen antrean.',
    questions: [
      {
        id: 'pkg2-q1',
        packageId: 2,
        level: 1,
        difficulty: 'Pemula',
        topicTag: 'Flowcharts',
        examTopic: 'Flowchart & Pseudocode',
        title: 'Smart Irrigation Valve Flowchart',
        prompt:
          'A smart garden system opens the water valve ONLY when the soil is dry (`soil_dry == True`) AND it is NOT raining (`raining == False`). How should this be drawn in a flowchart?',
        options: [
          {
            text: 'One decision diamond checking `soil_dry AND NOT raining`, with the YES arrow going to `Open Valve`',
            isCorrect: true,
          },
          {
            text: 'One decision diamond checking `soil_dry OR raining`, with the NO arrow going to `Open Valve`',
            isCorrect: false,
          },
          {
            text: 'Two process rectangles connected without any decision diamond',
            isCorrect: false,
          },
          {
            text: 'An oval START symbol with two outgoing branches (`YES` and `NO`)',
            isCorrect: false,
          },
          {
            text: 'An input/output parallelogram executing `Open Valve` unconditionally',
            isCorrect: false,
          },
        ],
        explanation:
          'Kedua kondisi harus terpenuhi bersamaan (`soil_dry AND NOT raining`), sehingga digambarkan sebagai satu simbol Decision dengan cabang YES menuju proses `Open Valve`.',
      },
      {
        id: 'pkg2-q2',
        packageId: 2,
        level: 2,
        difficulty: 'Pemula',
        topicTag: 'Pseudocode & Loops',
        examTopic: 'Flowchart & Pseudocode',
        title: 'Pseudocode Passing Score Counter',
        prompt: 'Read the pseudocode below:',
        code: `SET passed = 0
FOR each s IN scores
    IF s >= 80 THEN
        SET passed = passed + 1
    ENDIF
ENDFOR
OUTPUT passed`,
        codeLanguage: 'text',
        promptAfterCode:
          'If `scores = [72, 88, 65, 91, 80]`, what is the output?',
        options: [
          { text: '3', isCorrect: true },
          { text: '2', isCorrect: false },
          { text: '5', isCorrect: false },
          { text: '259', isCorrect: false },
          { text: '80', isCorrect: false },
        ],
        explanation:
          'Nilai yang memenuhi `s >= 80` adalah `88`, `91`, dan `80`, sehingga `passed = 3`.',
        testableCode: `scores = [72, 88, 65, 91, 80]\npassed = 0\nfor s in scores:\n    if s >= 80:\n        passed = passed + 1\nprint(passed)`,
      },
      {
        id: 'pkg2-q3',
        packageId: 2,
        level: 3,
        difficulty: 'Pemula',
        topicTag: 'Pseudocode & Conditionals',
        examTopic: 'Flowchart & Pseudocode',
        title: 'Air Quality Index Pseudocode',
        prompt:
          "An environmental monitor classifies AQI: if `aqi <= 50` output `'GOOD'`, if `51 <= aqi <= 100` output `'MODERATE'`, otherwise `'UNHEALTHY'`. Which pseudocode is correct?",
        options: [
          {
            text: "`INPUT aqi` / `IF aqi <= 50 THEN OUTPUT 'GOOD'` / `ELSE IF aqi <= 100 THEN OUTPUT 'MODERATE'` / `ELSE OUTPUT 'UNHEALTHY'`",
            isCorrect: true,
          },
          {
            text: "`INPUT aqi` / `IF aqi <= 100 THEN OUTPUT 'MODERATE'` / `ELSE IF aqi <= 50 THEN OUTPUT 'GOOD'` / `ELSE OUTPUT 'UNHEALTHY'`",
            isCorrect: false,
          },
          {
            text: "`INPUT aqi` / `IF aqi <= 50 THEN OUTPUT 'GOOD'` / `IF aqi <= 100 THEN OUTPUT 'MODERATE'` / `OUTPUT 'UNHEALTHY'`",
            isCorrect: false,
          },
          {
            text: "`SET aqi = 0` / `IF aqi <= 50 AND aqi > 100 THEN OUTPUT 'UNHEALTHY'`",
            isCorrect: false,
          },
          {
            text: "`INPUT aqi` / `IF aqi > 50 THEN OUTPUT 'GOOD'` / `ELSE OUTPUT 'UNHEALTHY'`",
            isCorrect: false,
          },
        ],
        explanation:
          'Urutan pengecekan dari batas paling rendah (`aqi <= 50`) lalu `ELSE IF aqi <= 100` memastikan nilai `<= 50` tidak tertangkap oleh `' +
          "'MODERATE'" +
          '`.',
      },
      {
        id: 'pkg2-q4',
        packageId: 2,
        level: 4,
        difficulty: 'Dasar',
        topicTag: 'Python Basics & Typecasting',
        examTopic: 'Python Basics & Operators',
        title: 'Adding Integer to Uncasted input()',
        prompt: 'Suppose a student runs the code below and types `50` when prompted:',
        code: `score = input('Enter bonus score: ')
final_score = score + 10
print(final_score)`,
        codeLanguage: 'python',
        promptAfterCode: 'What happens?',
        options: [
          {
            text: 'It raises a `TypeError` because `score` is a `str` and cannot be added directly to the `int` `10`',
            isCorrect: true,
          },
          { text: 'It prints `60` automatically', isCorrect: false },
          { text: 'It prints `5010` by joining both values', isCorrect: false },
          { text: 'It prints `50.10` as a float', isCorrect: false },
          { text: 'It raises a `NameError` for `final_score`', isCorrect: false },
        ],
        explanation:
          'Di Python, operator `+` antara `str` (`"50"`) dan `int` (`10`) memicu `TypeError`. Wajib ubah dulu dengan `int(input(...))`.',
        testableCode: `score = '50'\nfinal_score = score + 10\nprint(final_score)`,
      },
      {
        id: 'pkg2-q5',
        packageId: 2,
        level: 5,
        difficulty: 'Dasar',
        topicTag: 'Arithmetic Operators',
        examTopic: 'Python Basics & Operators',
        title: 'Exponentiation, Floor Division & Modulo',
        prompt: 'What does the following Python code output?',
        code: `m = 25
n = 4
print(m // n, m % n, n ** 3)`,
        codeLanguage: 'python',
        options: [
          { text: '6 1 64', isCorrect: true },
          { text: '6.25 1 12', isCorrect: false },
          { text: '6 1 12', isCorrect: false },
          { text: '1 6 64', isCorrect: false },
          { text: '6 0 64', isCorrect: false },
        ],
        explanation:
          '`25 // 4 = 6`, `25 % 4 = 1`, dan `4 ** 3 = 4 * 4 * 4 = 64`.',
        testableCode: `m = 25\nn = 4\nprint(m // n, m % n, n ** 3)`,
      },
      {
        id: 'pkg2-q6',
        packageId: 2,
        level: 6,
        difficulty: 'Menengah',
        topicTag: 'Conditional if-elif-else',
        examTopic: 'Conditional Selection',
        title: 'Vehicle Speed Limiter Tiers',
        prompt: 'Consider the speed monitor below:',
        code: `speed = 115
if speed <= 40:
    print('SLOW')
elif speed <= 80:
    print('NORMAL')
elif speed <= 110:
    print('FAST')
else:
    print('OVERSPEED')`,
        codeLanguage: 'python',
        promptAfterCode: 'What is printed?',
        options: [
          { text: 'OVERSPEED', isCorrect: true },
          { text: 'FAST', isCorrect: false },
          { text: 'NORMAL', isCorrect: false },
          { text: 'SLOW', isCorrect: false },
          { text: 'No output', isCorrect: false },
        ],
        explanation:
          '`115 <= 40`, `115 <= 80`, dan `115 <= 110` semuanya False, sehingga eksekusi jatuh ke blok `else` dan mencetak `OVERSPEED`.',
        testableCode: `speed = 115\nif speed <= 40:\n    print('SLOW')\nelif speed <= 80:\n    print('NORMAL')\nelif speed <= 110:\n    print('FAST')\nelse:\n    print('OVERSPEED')`,
      },
      {
        id: 'pkg2-q7',
        packageId: 2,
        level: 7,
        difficulty: 'Menengah',
        topicTag: 'Logical Operators',
        examTopic: 'Conditional Selection',
        title: 'Campus Lab Entry Gate',
        prompt:
          'Students can enter the robotics lab ONLY if ALL of these hold: (1) `has_id` is True, (2) `hour` is between `7` and `21` inclusive, and (3) `maintenance` is False. Which Python `if` statement is correct?',
        options: [
          {
            text: '`if has_id and (hour >= 7 and hour <= 21) and not maintenance:`',
            isCorrect: true,
          },
          {
            text: '`if has_id and (hour >= 7 or hour <= 21) and not maintenance:`',
            isCorrect: false,
          },
          {
            text: '`if has_id or (hour >= 7 and hour <= 21) or maintenance:`',
            isCorrect: false,
          },
          {
            text: '`if has_id and hour >= 7 and hour <= 21 and maintenance:`',
            isCorrect: false,
          },
          {
            text: '`if not has_id and (hour < 7 or hour > 21) and not maintenance:`',
            isCorrect: false,
          },
        ],
        explanation:
          'Rentang jam `7` s.d. `21` harus menggunakan `hour >= 7 and hour <= 21` (bukan `or`, karena semua angka memenuhi `>= 7 or <= 21`!), ditambah `has_id` dan `not maintenance`.',
      },
      {
        id: 'pkg2-q8',
        packageId: 2,
        level: 8,
        difficulty: 'Menengah',
        topicTag: 'List Manipulation',
        examTopic: 'Collections (List, Tuple, Dict)',
        title: 'Service Queue List Methods',
        prompt: 'What is the final output of this queue simulation?',
        code: `queue = ['P1', 'P2', 'P3', 'P4']
queue.append('P5')
queue.pop(0)
queue.insert(1, 'VIP')
print(queue)`,
        codeLanguage: 'python',
        options: [
          { text: "['P2', 'VIP', 'P3', 'P4', 'P5']", isCorrect: true },
          { text: "['VIP', 'P2', 'P3', 'P4', 'P5']", isCorrect: false },
          { text: "['P1', 'VIP', 'P2', 'P3', 'P4']", isCorrect: false },
          { text: "['P2', 'P3', 'P4', 'VIP']", isCorrect: false },
          { text: "['P2', 'VIP', 'P3', 'P4']", isCorrect: false },
        ],
        explanation:
          "`append('P5')` menambah `'P5'` di akhir; `pop(0)` menghapus `'P1'`; `insert(1, 'VIP')` menyisipkan `'VIP'` di indeks 1 -> `['P2', 'VIP', 'P3', 'P4', 'P5']`.",
        testableCode: `queue = ['P1', 'P2', 'P3', 'P4']\nqueue.append('P5')\nqueue.pop(0)\nqueue.insert(1, 'VIP')\nprint(queue)`,
      },
      {
        id: 'pkg2-q9',
        packageId: 2,
        level: 9,
        difficulty: 'Menengah',
        topicTag: 'Dictionary Access & Mutation',
        examTopic: 'Collections (List, Tuple, Dict)',
        title: 'Microgrid Power Dictionary',
        prompt: 'Trace the dictionary operations below:',
        code: `grid = {'solar': 45, 'wind': 30}
grid['solar'] += 15
grid['battery'] = 20
print(grid['solar'] + grid['battery'], len(grid))`,
        codeLanguage: 'python',
        promptAfterCode: 'What is printed?',
        options: [
          { text: '80 3', isCorrect: true },
          { text: '65 2', isCorrect: false },
          { text: '80 2', isCorrect: false },
          { text: '60 3', isCorrect: false },
          { text: '95 3', isCorrect: false },
        ],
        explanation:
          "`grid['solar']` menjadi `45 + 15 = 60`, lalu ditambah key `'battery': 20`. `60 + 20 = 80`, dan jumlah kunci di `grid` adalah `3`.",
        testableCode: `grid = {'solar': 45, 'wind': 30}\ngrid['solar'] += 15\ngrid['battery'] = 20\nprint(grid['solar'] + grid['battery'], len(grid))`,
      },
      {
        id: 'pkg2-q10',
        packageId: 2,
        level: 10,
        difficulty: 'Sulit',
        topicTag: 'Tuple Immutability',
        examTopic: 'Collections (List, Tuple, Dict)',
        title: 'GPS Tuple Unpacking & Method Error',
        prompt: 'Consider the following code using a GPS coordinate tuple:',
        code: `gps = (-6.2, 106.8)
lat, lon = gps
print(lat, lon)
gps.append(10.0)`,
        codeLanguage: 'python',
        promptAfterCode: 'What occurs when the code runs?',
        options: [
          {
            text: 'It prints `-6.2 106.8` and then raises an `AttributeError` because tuples do not have an `append` method',
            isCorrect: true,
          },
          {
            text: 'It prints `-6.2 106.8` and appends `10.0` to `gps`',
            isCorrect: false,
          },
          {
            text: 'It raises a `ValueError` on line 2 before printing anything',
            isCorrect: false,
          },
          {
            text: 'It prints `-6.2 106.8 10.0`',
            isCorrect: false,
          },
          {
            text: 'It prints nothing and raises a `SyntaxError`',
            isCorrect: false,
          },
        ],
        explanation:
          'Tuple bersifat immutable sehingga tidak memiliki method pengubah seperti `.append()`. Baris `print(lat, lon)` berjalan dulu sebelum `AttributeError` muncul.',
        testableCode: `gps = (-6.2, 106.8)\nlat, lon = gps\nprint(lat, lon)\ngps.append(10.0)`,
      },
      {
        id: 'pkg2-q11',
        packageId: 2,
        level: 11,
        difficulty: 'Sulit',
        topicTag: 'while Loop Countdown',
        examTopic: 'Looping & Iteration',
        title: 'Countdown while Loop Step -3',
        prompt: 'What is printed by the following `while` loop?',
        code: `i = 10
s = 0
while i > 0:
    s += i
    i -= 3
print(s)`,
        codeLanguage: 'python',
        options: [
          { text: '22', isCorrect: true },
          { text: '21', isCorrect: false },
          { text: '18', isCorrect: false },
          { text: '55', isCorrect: false },
          { text: '10', isCorrect: false },
        ],
        explanation:
          'Nilai `i` berturut-turut: `10, 7, 4, 1` (selanjutnya `-2`, berhenti karena `-2 > 0` False). Total `s = 10 + 7 + 4 + 1 = 22`.',
        testableCode: `i = 10\ns = 0\nwhile i > 0:\n    s += i\n    i -= 3\nprint(s)`,
      },
      {
        id: 'pkg2-q12',
        packageId: 2,
        level: 12,
        difficulty: 'Sulit',
        topicTag: 'for Loop & range()',
        examTopic: 'Looping & Iteration',
        title: 'Step Range Summation',
        prompt: 'What is the output of this `for` loop?',
        code: `total = 0
for num in range(1, 10, 3):
    total += num
print(total)`,
        codeLanguage: 'python',
        options: [
          { text: '12', isCorrect: true },
          { text: '22', isCorrect: false },
          { text: '15', isCorrect: false },
          { text: '45', isCorrect: false },
          { text: '11', isCorrect: false },
        ],
        explanation:
          '`range(1, 10, 3)` menghasilkan `1, 4, 7` (10 tidak termasuk karena batas eksklusif). Jumlahnya `1 + 4 + 7 = 12`.',
        testableCode: `total = 0\nfor num in range(1, 10, 3):\n    total += num\nprint(total)`,
      },
      {
        id: 'pkg2-q13',
        packageId: 2,
        level: 13,
        difficulty: 'Sangat Sulit',
        topicTag: 'Recursive Function',
        examTopic: 'Functions & Lambda',
        title: 'Recursive Function Trace',
        prompt: 'Trace the recursive function call below:',
        code: `def f(n):
    if n <= 1:
        return 1
    return (n * 2) + f(n - 1)

print(f(3))`,
        codeLanguage: 'python',
        promptAfterCode: 'What does `print(f(3))` display?',
        options: [
          { text: '11', isCorrect: true },
          { text: '10', isCorrect: false },
          { text: '12', isCorrect: false },
          { text: '6', isCorrect: false },
          { text: '7', isCorrect: false },
        ],
        explanation:
          '`f(1) = 1`; `f(2) = 2*2 + f(1) = 4 + 1 = 5`; `f(3) = 3*2 + f(2) = 6 + 5 = 11`.',
        testableCode: `def f(n):\n    if n <= 1:\n        return 1\n    return (n * 2) + f(n - 1)\n\nprint(f(3))`,
      },
      {
        id: 'pkg2-q14',
        packageId: 2,
        level: 14,
        difficulty: 'Sangat Sulit',
        topicTag: 'lambda & map()',
        examTopic: 'Functions & Lambda',
        title: 'Inline lambda Transformation with map()',
        prompt: 'What is the exact output of the code below?',
        code: `vals = [0, 15, 30]
scaled = list(map(lambda v: v * 2 + 10, vals))
print(scaled)`,
        codeLanguage: 'python',
        options: [
          { text: '[10, 40, 70]', isCorrect: true },
          { text: '[20, 50, 80]', isCorrect: false },
          { text: '[0, 30, 60]', isCorrect: false },
          { text: '[10, 25, 40]', isCorrect: false },
          { text: '10', isCorrect: false },
        ],
        explanation:
          '`lambda v: v * 2 + 10` memetakan `0 -> 10`, `15 -> 40`, dan `30 -> 70`.',
        testableCode: `vals = [0, 15, 30]\nscaled = list(map(lambda v: v * 2 + 10, vals))\nprint(scaled)`,
      },
      {
        id: 'pkg2-q15',
        packageId: 2,
        level: 15,
        difficulty: 'BOSS UAS',
        topicTag: 'Object-Oriented Programming',
        examTopic: 'Object-Oriented Programming',
        title: 'BOSS UAS: Battery Recharge Cap Method',
        prompt: 'Consider the `Battery` class below:',
        code: `class Battery:
    def __init__(self, unit_id, capacity):
        self.unit_id = unit_id
        self.capacity = capacity
        self.charge = 50

    def recharge(self, amt):
        self.charge = min(self.capacity, self.charge + amt)
        return f'{self.unit_id}: {self.charge}%'

b1 = Battery('BAT-A', 100)
print(b1.recharge(35))
print(b1.recharge(40))`,
        codeLanguage: 'python',
        promptAfterCode: 'What is the output?',
        options: [
          { text: 'BAT-A: 85% / BAT-A: 100%', isCorrect: true },
          { text: 'BAT-A: 85% / BAT-A: 125%', isCorrect: false },
          { text: 'BAT-A: 35% / BAT-A: 40%', isCorrect: false },
          { text: 'BAT-A: 50% / BAT-A: 100%', isCorrect: false },
          { text: 'TypeError: min() takes 1 argument', isCorrect: false },
        ],
        explanation:
          'Panggilan pertama: `50 + 35 = 85` (`<= 100`). Panggilan kedua: `85 + 40 = 125`, dibatasi `min(100, 125) = 100`.',
        testableCode: `class Battery:\n    def __init__(self, unit_id, capacity):\n        self.unit_id = unit_id\n        self.capacity = capacity\n        self.charge = 50\n\n    def recharge(self, amt):\n        self.charge = min(self.capacity, self.charge + amt)\n        return f'{self.unit_id}: {self.charge}%'\n\nb1 = Battery('BAT-A', 100)\nprint(b1.recharge(35))\nprint(b1.recharge(40))`,
      },
    ],
  },
];
