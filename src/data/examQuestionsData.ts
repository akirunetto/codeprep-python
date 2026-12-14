import type { ExamQuestion, ExamTopic } from '../types/curriculum';

export const EXAM_TOPICS: ExamTopic[] = [
  'Flowchart & Pseudocode',
  'Python Basics & Operators',
  'Conditional Selection',
  'Collections (List, Tuple, Dict)',
  'Looping & Iteration',
  'Functions & Lambda',
  'Object-Oriented Programming',
];

export const EXAM_QUESTIONS: ExamQuestion[] = [
  {
    number: 1,
    topicTag: 'Flowcharts',
    topic: 'Flowchart & Pseudocode',
    prompt:
      'An engineer is designing a flowchart for an automated conveyor system. The conveyor must stop if a sensor detects an object OR the speed exceeds 2 m/s. The most appropriate flowchart symbols and structure are...',
    options: [
      {
        letter: 'A',
        text: 'One decision symbol with a combined OR condition leading to the Stop process',
      },
      {
        letter: 'B',
        text: 'Two process symbols connected in series leading to a terminal symbol',
      },
      {
        letter: 'C',
        text: 'One input/output symbol to receive the sensor signal and the speed',
      },
      {
        letter: 'D',
        text: 'Two independent decision symbols, each leading to a different process',
      },
      {
        letter: 'E',
        text: 'A terminal symbol at the start with two branches going directly to output',
      },
    ],
    correctLetter: 'A',
    explanation:
      'Karena kedua kondisi memicu satu aksi yang sama (Stop process) dengan logika OR, cukup gunakan satu simbol Decision (belah ketupat) berisi kondisi gabungan `sensor_detects_object OR speed > 2`.',
  },
  {
    number: 2,
    topicTag: 'Pseudocode & Loops',
    topic: 'Flowchart & Pseudocode',
    prompt: 'Consider the following pseudocode that calculates the average of sensor readings:',
    code: `SET total = 0
SET count = 0
FOR each data IN readings
    SET total = total + data
    SET count = count + 1
ENDFOR
SET average = total / count
OUTPUT average`,
    codeLanguage: 'text',
    promptAfterCode:
      'If the list `readings` contains `[10, 20, 30, 40]`, the output of the pseudocode is...',
    options: [
      { letter: 'A', text: '10.0' },
      { letter: 'B', text: '100' },
      { letter: 'C', text: '0' },
      { letter: 'D', text: '25.0' },
      { letter: 'E', text: '4' },
    ],
    correctLetter: 'D',
    explanation:
      'Langkah trace: total = 10 + 20 + 30 + 40 = 100, count = 4. Pembagian `100 / 4` menghasilkan `25.0`.',
    testableCode: `readings = [10, 20, 30, 40]
total = 0
count = 0
for data in readings:
    total = total + data
    count = count + 1
average = total / count
print(average)`,
  },
  {
    number: 3,
    topicTag: 'Pseudocode & Conditional Selection',
    topic: 'Flowchart & Pseudocode',
    prompt:
      "A technician writes pseudocode to classify battery voltage: if `voltage >= 12.0 V` then `'FULL'`, if `10.0 <= voltage < 12.0` then `'MEDIUM'`, otherwise `'LOW'`. The most appropriate pseudocode is...",
    options: [
      {
        letter: 'A',
        text: "`IF voltage >= 12.0 THEN OUTPUT 'FULL' ELSE IF voltage >= 10.0 THEN OUTPUT 'MEDIUM' ELSE OUTPUT 'LOW'` (tanpa `INPUT voltage`)",
      },
      {
        letter: 'B',
        text: "`INPUT voltage` / `IF voltage >= 12.0 THEN OUTPUT 'FULL'` / `IF voltage >= 10.0 THEN OUTPUT 'MEDIUM'` / `OUTPUT 'LOW'`",
      },
      {
        letter: 'C',
        text: "`INPUT voltage` / `IF voltage >= 12.0 THEN OUTPUT 'LOW' ELSE OUTPUT 'FULL'`",
      },
      {
        letter: 'D',
        text: "`INPUT voltage` / `IF voltage >= 12.0 THEN OUTPUT 'FULL'` / `ELSE IF voltage >= 10.0 THEN OUTPUT 'MEDIUM'` / `ELSE OUTPUT 'LOW'`",
      },
      {
        letter: 'E',
        text: "`SET voltage = 0` / `IF voltage >= 12.0 AND voltage >= 10.0 THEN OUTPUT 'FULL'`",
      },
    ],
    correctLetter: 'D',
    explanation:
      'Dimulai dengan membaca `INPUT voltage`, lalu menggunakan struktur bertingkat `IF - ELSE IF - ELSE`. Saat `voltage >= 12.0` bernilai salah, cabang `ELSE IF voltage >= 10.0` otomatis mencakup rentang `10.0 <= voltage < 12.0`.',
  },
  {
    number: 4,
    topicTag: 'Python Basics & Typecasting',
    topic: 'Python Basics & Operators',
    prompt: 'Consider the following temperature conversion program:',
    code: `celsius = input('Enter temperature (C): ')
fahrenheit = (celsius * 9/5) + 32
print('Temperature in Fahrenheit:', fahrenheit)`,
    codeLanguage: 'python',
    promptAfterCode:
      'The program will produce an error. The main cause of the error is...',
    options: [
      { letter: 'A', text: 'The Celsius-to-Fahrenheit conversion formula is wrong' },
      { letter: 'B', text: 'The `print()` function cannot print a float variable' },
      {
        letter: 'C',
        text: 'The variable `celsius` is a string because it comes from `input()`, so it cannot be multiplied',
      },
      { letter: 'D', text: 'The variable name `fahrenheit` is not valid in Python' },
      {
        letter: 'E',
        text: 'The `+` operator cannot be used between the result of a multiplication and the number 32',
      },
    ],
    correctLetter: 'C',
    explanation:
      '`input()` selalu mengembalikan `str`. Ekspresi `celsius * 9/5` memicu `TypeError` karena string tidak dapat dikalikan dengan bilangan `float` tanpa di-typecast menjadi `float(celsius)` terlebih dahulu.',
    testableCode: `celsius = '25'  # Simulasi nilai str yang dikembalikan input()
fahrenheit = (celsius * 9/5) + 32
print('Temperature in Fahrenheit:', fahrenheit)`,
  },
  {
    number: 5,
    topicTag: 'Arithmetic Operators',
    topic: 'Python Basics & Operators',
    prompt: 'Consider the following program:',
    code: `a = 17
b = 5
print(a // b, a % b, a / b)`,
    codeLanguage: 'python',
    promptAfterCode: 'The output of the program is...',
    options: [
      { letter: 'A', text: '3.4 2 3' },
      { letter: 'B', text: '3 2 3' },
      { letter: 'C', text: '2 3 3.4' },
      { letter: 'D', text: '3 2 3.0' },
      { letter: 'E', text: '3 2 3.4' },
    ],
    correctLetter: 'E',
    explanation:
      '`17 // 5 = 3` (floor division), `17 % 5 = 2` (modulo / sisa bagi), dan `17 / 5 = 3.4` (true division menghasilkan `float`).',
    testableCode: `a = 17
b = 5
print(a // b, a % b, a / b)`,
  },
  {
    number: 6,
    topicTag: 'Conditional if-elif-else',
    topic: 'Conditional Selection',
    prompt: 'Consider the following motor performance rating program:',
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
    promptAfterCode: 'The output of the program is...',
    options: [
      { letter: 'A', text: 'LOW' },
      { letter: 'B', text: 'MEDIUM' },
      { letter: 'C', text: 'CRITICAL' },
      { letter: 'D', text: 'No output, because all conditions are False' },
      { letter: 'E', text: 'HIGH' },
    ],
    correctLetter: 'E',
    explanation:
      '`2800 < 1000` (False), `2800 < 2000` (False), `2800 < 3000` (True) -> mencetak `HIGH` dan langsung keluar dari blok percabangan.',
    testableCode: `rpm = 2800
if rpm < 1000:
    print('LOW')
elif rpm < 2000:
    print('MEDIUM')
elif rpm < 3000:
    print('HIGH')
else:
    print('CRITICAL')`,
  },
  {
    number: 7,
    topicTag: 'Logical Operators and / or / not',
    topic: 'Conditional Selection',
    prompt:
      'A warehouse security system must trigger an alarm if all of the following conditions are met at the same time: (1) the door is open, (2) the time is outside working hours (before 8 or after 17), and (3) no registered employee has checked in. The most appropriate Python condition is...',
    options: [
      {
        letter: 'A',
        text: '`if door_open or (hour < 8 or hour > 17) or not employee_present:`',
      },
      {
        letter: 'B',
        text: '`if door_open and (hour < 8 or hour > 17) and not employee_present:`',
      },
      {
        letter: 'C',
        text: '`if door_open and hour < 8 and hour > 17 and not employee_present:`',
      },
      {
        letter: 'D',
        text: '`if door_open or hour < 8 or hour > 17 or employee_present:`',
      },
      {
        letter: 'E',
        text: '`if not door_open and (hour < 8 or hour > 17) and employee_present:`',
      },
    ],
    correctLetter: 'B',
    explanation:
      'Ketiga syarat utama harus terpenuhi bersamaan sehingga dihubungkan dengan `and`. Syarat waktu di luar jam kerja ("sebelum 8 ATAU setelah 17") wajib dikelompokkan dengan tanda kurung `(hour < 8 or hour > 17)`, dan tidak ada karyawan diwakili oleh `not employee_present`.',
  },
  {
    number: 8,
    topicTag: 'List Indexing & Slicing',
    topic: 'Collections (List, Tuple, Dict)',
    prompt: 'Consider the following program:',
    code: `data = [5, 10, 15, 20, 25, 30]
print(data[1:4])
print(data[-1])
print(data[0])`,
    codeLanguage: 'python',
    promptAfterCode: 'The output of the program is...',
    options: [
      { letter: 'A', text: '[5, 10, 15] / 25 / 5' },
      { letter: 'B', text: '[10, 15, 20] / 30 / 5' },
      { letter: 'C', text: '[10, 15, 20, 25] / 30 / 5' },
      { letter: 'D', text: '[5, 10, 15] / 30 / 5' },
      { letter: 'E', text: '[10, 15, 20] / 25 / 5' },
    ],
    correctLetter: 'B',
    explanation:
      '`data[1:4]` mengambil indeks 1, 2, 3 yaitu `[10, 15, 20]`; `data[-1]` mengambil elemen terakhir `30`; `data[0]` mengambil elemen pertama `5`.',
    testableCode: `data = [5, 10, 15, 20, 25, 30]
print(data[1:4])
print(data[-1])
print(data[0])`,
  },
  {
    number: 9,
    topicTag: 'Dictionary Access & Mutation',
    topic: 'Collections (List, Tuple, Dict)',
    prompt: 'Consider the following sensor data update program:',
    code: `sensor = {'temperature': 85, 'pressure': 4.5, 'rpm': 1450}
sensor['temperature'] = 92
sensor['rpm'] = sensor['rpm'] + 50
print(sensor['temperature'], sensor['rpm'])`,
    codeLanguage: 'python',
    promptAfterCode: 'The output of the program is...',
    options: [
      { letter: 'A', text: '85 1450' },
      { letter: 'B', text: '92 1450' },
      { letter: 'C', text: '85 1500' },
      { letter: 'D', text: '92 1500' },
      { letter: 'E', text: '92 50' },
    ],
    correctLetter: 'D',
    explanation:
      "Nilai `'temperature'` diperbarui menjadi `92`, dan `'rpm'` diperbarui dari `1450 + 50 = 1500`.",
    testableCode: `sensor = {'temperature': 85, 'pressure': 4.5, 'rpm': 1450}
sensor['temperature'] = 92
sensor['rpm'] = sensor['rpm'] + 50
print(sensor['temperature'], sensor['rpm'])`,
  },
  {
    number: 10,
    topicTag: 'Tuple Unpacking & Immutability',
    topic: 'Collections (List, Tuple, Dict)',
    prompt:
      'An engineer stores the coordinates of a measurement point as a tuple: `point = (3.5, 7.2, 1.0)`. He then runs the following code:',
    code: `x, y, z = point
print(f'X={x}, Y={y}, Z={z}')
point[0] = 4.0`,
    codeLanguage: 'python',
    promptAfterCode: 'What happens when the code is run?',
    options: [
      {
        letter: 'A',
        text: 'It prints `X=3.5, Y=7.2, Z=1.0` and then changes the value of `x` to `4.0`',
      },
      {
        letter: 'B',
        text: 'It prints `X=4.0, Y=7.2, Z=1.0` because the tuple value was successfully updated',
      },
      {
        letter: 'C',
        text: 'It prints `X=3.5, Y=7.2, Z=1.0` without an error because the assignment is ignored',
      },
      {
        letter: 'D',
        text: 'It immediately raises a `ValueError` because the tuple cannot be unpacked into 3 variables',
      },
      {
        letter: 'E',
        text: 'It prints `X=3.5, Y=7.2, Z=1.0` and then raises a `TypeError` because tuples are immutable',
      },
    ],
    correctLetter: 'E',
    explanation:
      'Tuple unpacking `x, y, z = point` dan `print(...)` berhasil dijalankan terlebih dahulu, lalu baris `point[0] = 4.0` memicu `TypeError` karena elemen Tuple bersifat immutable.',
    testableCode: `point = (3.5, 7.2, 1.0)
x, y, z = point
print(f'X={x}, Y={y}, Z={z}')
point[0] = 4.0`,
  },
  {
    number: 11,
    topicTag: 'while Loop & Modulo',
    topic: 'Looping & Iteration',
    prompt: 'Consider the following program:',
    code: `n = 1
total = 0
while n <= 5:
    if n % 2 == 0:
        total += n
    n += 1
print(total)`,
    codeLanguage: 'python',
    promptAfterCode: 'The output of the program is...',
    options: [
      { letter: 'A', text: '15' },
      { letter: 'B', text: '9' },
      { letter: 'C', text: '6' },
      { letter: 'D', text: '2' },
      { letter: 'E', text: '4' },
    ],
    correctLetter: 'C',
    explanation:
      'Loop berjalan untuk n = 1, 2, 3, 4, 5. Kondisi `n % 2 == 0` hanya terpenuhi saat n = 2 dan n = 4, sehingga `total = 2 + 4 = 6`.',
    testableCode: `n = 1
total = 0
while n <= 5:
    if n % 2 == 0:
        total += n
    n += 1
print(total)`,
  },
  {
    number: 12,
    topicTag: 'for Loop Iteration',
    topic: 'Looping & Iteration',
    prompt: 'Consider the following stock-checking program:',
    code: `stock = [15, 0, 8, 0, 3, 0, 12]
out_of_stock = 0
for s in stock:
    if s == 0:
        out_of_stock += 1
print(out_of_stock)`,
    codeLanguage: 'python',
    promptAfterCode: 'The output of the program is...',
    options: [
      { letter: 'A', text: '3' },
      { letter: 'B', text: '0' },
      { letter: 'C', text: '1' },
      { letter: 'D', text: '7' },
      { letter: 'E', text: '4' },
    ],
    correctLetter: 'A',
    explanation:
      'Perulangan menghitung jumlah elemen yang bernilai `0` di dalam list `stock`, yaitu sebanyak `3` elemen.',
    testableCode: `stock = [15, 0, 8, 0, 3, 0, 12]
out_of_stock = 0
for s in stock:
    if s == 0:
        out_of_stock += 1
print(out_of_stock)`,
  },
  {
    number: 13,
    topicTag: 'Functions & return',
    topic: 'Functions & Lambda',
    prompt: 'Consider the following function:',
    code: `def calculate_efficiency(output_power, input_power):
    if input_power == 0:
        return 0
    efficiency = (output_power / input_power) * 100
    return round(efficiency, 1)

result = calculate_efficiency(450, 500)
print(f'Efficiency: {result}%')`,
    codeLanguage: 'python',
    promptAfterCode: 'The output of the program is...',
    options: [
      { letter: 'A', text: 'Efficiency: 90.0%' },
      { letter: 'B', text: 'Efficiency: 90%' },
      { letter: 'C', text: 'Efficiency: 0.9%' },
      { letter: 'D', text: 'Efficiency: 450%' },
      { letter: 'E', text: 'Efficiency: 0%' },
    ],
    correctLetter: 'A',
    explanation:
      '`(450 / 500) * 100 = 90.0`. `round(90.0, 1)` mempertahankan tipe `float` `90.0`, sehingga tercetak `Efficiency: 90.0%`.',
    testableCode: `def calculate_efficiency(output_power, input_power):
    if input_power == 0:
        return 0
    efficiency = (output_power / input_power) * 100
    return round(efficiency, 1)

result = calculate_efficiency(450, 500)
print(f'Efficiency: {result}%')`,
  },
  {
    number: 14,
    topicTag: 'lambda & map()',
    topic: 'Functions & Lambda',
    prompt:
      'The QC team wants to convert all resistance values from ohms to kilohms (divide by 1000) using `lambda` and `map`. The resistance data is stored in a list: `resistance = [4700, 10000, 2200, 33000]`. The most appropriate Python code is...',
    options: [
      {
        letter: 'A',
        text: '`ohm_to_kohm = lambda r: r * 1000` / `result = list(map(ohm_to_kohm, resistance))`',
      },
      {
        letter: 'B',
        text: '`ohm_to_kohm = lambda: r / 1000` / `result = list(map(ohm_to_kohm, resistance))`',
      },
      {
        letter: 'C',
        text: '`ohm_to_kohm = lambda r: r / 1000` / `result = list(map(ohm_to_kohm, resistance))`',
      },
      {
        letter: 'D',
        text: '`lambda ohm_to_kohm(r): r / 1000` / `result = map(resistance)`',
      },
      {
        letter: 'E',
        text: '`ohm_to_kohm(r) = r / 1000` / `result = list(ohm_to_kohm, resistance)`',
      },
    ],
    correctLetter: 'C',
    explanation:
      'Sintaks fungsi anonim yang benar adalah `lambda parameter: ekspresi` (`lambda r: r / 1000`), lalu diterapkan ke seluruh list melalui `list(map(ohm_to_kohm, resistance))`.',
    testableCode: `resistance = [4700, 10000, 2200, 33000]
ohm_to_kohm = lambda r: r / 1000
result = list(map(ohm_to_kohm, resistance))
print(result)`,
  },
  {
    number: 15,
    topicTag: 'Object-Oriented Programming',
    topic: 'Object-Oriented Programming',
    prompt: 'Consider the following `Conveyor` class:',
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
    promptAfterCode: 'The output of the program is...',
    options: [
      { letter: 'A', text: 'Conveyor K-01 running at 2.5 m/s / False' },
      { letter: 'B', text: 'Conveyor K-01 running at 2.5 m/s / True' },
      { letter: 'C', text: 'Speed exceeds the limit / False' },
      { letter: 'D', text: 'None / True' },
      { letter: 'E', text: "AttributeError: 'Conveyor' object has no attribute 'run'" },
    ],
    correctLetter: 'B',
    explanation:
      "Saat `c1.run(2.5)` dipanggil, `2.5 <= 3.0` bernilai True, sehingga atribut `self.running` berubah menjadi `True` dan mengembalikan string status running. Baris berikutnya mencetak `True`.",
    testableCode: `class Conveyor:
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
  },
];
