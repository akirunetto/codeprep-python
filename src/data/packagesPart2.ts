import type { QuestionPackage } from '../types/curriculum';

export const PACKAGES_PART_2: QuestionPackage[] = [
  {
    id: 3,
    name: 'Paket 3: E-Commerce & FinTech',
    subtitle: 'Studi kasus kasir online, kalkulasi diskon, pajak, dan dompet digital.',
    questions: [
      {
        id: 'pkg3-q1',
        packageId: 3,
        level: 1,
        difficulty: 'Pemula',
        topicTag: 'Flowcharts',
        examTopic: 'Flowchart & Pseudocode',
        title: 'Checkout Payment Retry Flowchart',
        prompt:
          'In an e-commerce checkout flowchart, if a card payment fails (`payment_ok == False`), the flow must return to the `Enter Card` step; if it succeeds (`payment_ok == True`), it proceeds to `Confirm Order`. Which symbol handles this branching?',
        options: [
          {
            text: 'A Decision symbol (diamond) with 1 incoming arrow and 2 outgoing arrows (`True` -> `Confirm Order`, `False` -> `Enter Card`)',
            isCorrect: true,
          },
          {
            text: 'A Process symbol (rectangle) with 2 outgoing arrows labeled `True` and `False`',
            isCorrect: false,
          },
          {
            text: 'Two Input/Output symbols (parallelograms) checking `payment_ok` in parallel',
            isCorrect: false,
          },
          {
            text: 'A Terminal symbol (oval) placed inside the loop to restart the program',
            isCorrect: false,
          },
          {
            text: 'A Decision symbol with 2 incoming arrows and 1 outgoing arrow',
            isCorrect: false,
          },
        ],
        explanation:
          'Percabangan kondisi (`True/False`) atau loop ulang di flowchart wajib menggunakan simbol Decision (belah ketupat) dengan 1 panah masuk dan 2 panah keluar.',
      },
      {
        id: 'pkg3-q2',
        packageId: 3,
        level: 2,
        difficulty: 'Pemula',
        topicTag: 'Pseudocode & Loops',
        examTopic: 'Flowchart & Pseudocode',
        title: 'Cart Subtotal Pseudocode',
        prompt: 'Consider the pseudocode calculating total discounted item cost:',
        code: `SET sum = 0
FOR each p IN prices
    SET sum = sum + (p - 5)
ENDFOR
OUTPUT sum`,
        codeLanguage: 'text',
        promptAfterCode:
          'If `prices = [25, 40, 15]`, what is printed?',
        options: [
          { text: '65', isCorrect: true },
          { text: '80', isCorrect: false },
          { text: '75', isCorrect: false },
          { text: '60', isCorrect: false },
          { text: '20', isCorrect: false },
        ],
        explanation:
          'Setiap item dikurangi `5`: `(25 - 5) + (40 - 5) + (15 - 5) = 20 + 35 + 10 = 65`.',
        testableCode: `prices = [25, 40, 15]\nsum_val = 0\nfor p in prices:\n    sum_val = sum_val + (p - 5)\nprint(sum_val)`,
      },
      {
        id: 'pkg3-q3',
        packageId: 3,
        level: 3,
        difficulty: 'Pemula',
        topicTag: 'Pseudocode & Conditionals',
        examTopic: 'Flowchart & Pseudocode',
        title: 'Shipping Fee Tier Pseudocode',
        prompt:
          'An online store sets shipping cost: if `weight >= 10` then `50000`, if `5 <= weight < 10` then `30000`, otherwise `15000`. Which pseudocode is accurate?',
        options: [
          {
            text: '`INPUT weight` / `IF weight >= 10 THEN SET fee = 50000` / `ELSE IF weight >= 5 THEN SET fee = 30000` / `ELSE SET fee = 15000` / `OUTPUT fee`',
            isCorrect: true,
          },
          {
            text: '`INPUT weight` / `IF weight >= 5 THEN SET fee = 30000` / `ELSE IF weight >= 10 THEN SET fee = 50000` / `ELSE SET fee = 15000` / `OUTPUT fee`',
            isCorrect: false,
          },
          {
            text: '`IF weight >= 10 THEN OUTPUT 50000` (tanpa `INPUT weight` dan tanpa cabang `ELSE`)',
            isCorrect: false,
          },
          {
            text: '`INPUT weight` / `IF weight >= 10 AND weight < 5 THEN SET fee = 30000`',
            isCorrect: false,
          },
          {
            text: '`SET weight = 0` / `IF weight < 10 THEN OUTPUT 50000 ELSE OUTPUT 15000`',
            isCorrect: false,
          },
        ],
        explanation:
          'Syarat lebih tinggi (`weight >= 10`) wajib diletakkan di atas `ELSE IF weight >= 5`, lalu `ELSE` menangani `< 5`, dimulai dari `INPUT weight`.',
      },
      {
        id: 'pkg3-q4',
        packageId: 3,
        level: 4,
        difficulty: 'Dasar',
        topicTag: 'Python Basics & Typecasting',
        examTopic: 'Python Basics & Operators',
        title: 'String Multiplication Surprise vs Typecasting',
        prompt: 'A user enters `4` when prompted in the buggy code below. What is actually printed?',
        code: `qty = input('Quantity: ')
total = qty * 3
print(total)`,
        codeLanguage: 'python',
        options: [
          { text: '444', isCorrect: true },
          { text: '12', isCorrect: false },
          { text: 'TypeError: can only multiply int', isCorrect: false },
          { text: '12.0', isCorrect: false },
          { text: '4 4 4', isCorrect: false },
        ],
        explanation:
          'Karena `qty` bertipe `str` (`"4"`), mengalikan `str * int` di Python mengulang string tersebut sebanyak 3 kali menjadi `"444"`, bukan `12`! Ini menunjukkan pentingnya `int(input(...))`.',
        testableCode: `qty = '4'\ntotal = qty * 3\nprint(total)`,
      },
      {
        id: 'pkg3-q5',
        packageId: 3,
        level: 5,
        difficulty: 'Dasar',
        topicTag: 'Arithmetic Operators',
        examTopic: 'Python Basics & Operators',
        title: 'PEMDAS with Modulo & Floor Division',
        prompt: 'Evaluate the Python expression below:',
        code: `a = 38
b = 7
print(a // b, a % b, (a - 3) / b)`,
        codeLanguage: 'python',
        options: [
          { text: '5 3 5.0', isCorrect: true },
          { text: '5 3 5', isCorrect: false },
          { text: '5.4 3 5.0', isCorrect: false },
          { text: '6 4 5.0', isCorrect: false },
          { text: '3 5 5.0', isCorrect: false },
        ],
        explanation:
          '`38 // 7 = 5`, `38 % 7 = 3`, dan `(38 - 3) / 7 = 35 / 7 = 5.0` (true division selalu menghasilkan float).',
        testableCode: `a = 38\nb = 7\nprint(a // b, a % b, (a - 3) / b)`,
      },
      {
        id: 'pkg3-q6',
        packageId: 3,
        level: 6,
        difficulty: 'Menengah',
        topicTag: 'Conditional if-elif-else',
        examTopic: 'Conditional Selection',
        title: 'Loyalty Tier Classification',
        prompt: 'What does the following loyalty program print?',
        code: `points = 450
if points >= 1000:
    print('PLATINUM')
elif points >= 500:
    print('GOLD')
elif points >= 200:
    print('SILVER')
else:
    print('BRONZE')`,
        codeLanguage: 'python',
        options: [
          { text: 'SILVER', isCorrect: true },
          { text: 'GOLD', isCorrect: false },
          { text: 'PLATINUM', isCorrect: false },
          { text: 'BRONZE', isCorrect: false },
          { text: 'SILVER and BRONZE', isCorrect: false },
        ],
        explanation:
          '`450 >= 1000` False, `450 >= 500` False, `450 >= 200` True -> mencetak `SILVER`.',
        testableCode: `points = 450\nif points >= 1000:\n    print('PLATINUM')\nelif points >= 500:\n    print('GOLD')\nelif points >= 200:\n    print('SILVER')\nelse:\n    print('BRONZE')`,
      },
      {
        id: 'pkg3-q7',
        packageId: 3,
        level: 7,
        difficulty: 'Menengah',
        topicTag: 'Logical Operators',
        examTopic: 'Conditional Selection',
        title: 'Voucher Promo Eligibility Check',
        prompt:
          'A promo code applies ONLY when: (1) `cart_total >= 100000`, (2) the user is EITHER a `new_user` OR `is_vip`, and (3) the account is NOT banned (`banned == False`). Which condition is correct?',
        options: [
          {
            text: '`if cart_total >= 100000 and (new_user or is_vip) and not banned:`',
            isCorrect: true,
          },
          {
            text: '`if cart_total >= 100000 and new_user or is_vip and not banned:`',
            isCorrect: false,
          },
          {
            text: '`if cart_total >= 100000 or (new_user or is_vip) or not banned:`',
            isCorrect: false,
          },
          {
            text: '`if cart_total >= 100000 and (new_user and is_vip) and banned:`',
            isCorrect: false,
          },
          {
            text: '`if not cart_total < 100000 and not new_user and banned:`',
            isCorrect: false,
          },
        ],
        explanation:
          'Operator `and` memiliki prioritas lebih tinggi daripada `or`. Oleh karena itu `(new_user or is_vip)` wajib diberi tanda kurung agar tidak dievaluasi keliru.',
      },
      {
        id: 'pkg3-q8',
        packageId: 3,
        level: 8,
        difficulty: 'Menengah',
        topicTag: 'List Slicing & Indexing',
        examTopic: 'Collections (List, Tuple, Dict)',
        title: 'Cart Item Slicing & Negative Index',
        prompt: 'Consider the list operations below:',
        code: `items = ['mouse', 'keyboard', 'monitor', 'webcam', 'mic']
print(items[1:3])
print(items[-1])
print(items[-3])`,
        codeLanguage: 'python',
        promptAfterCode: 'What is the output?',
        options: [
          { text: "['keyboard', 'monitor'] / mic / monitor", isCorrect: true },
          { text: "['keyboard', 'monitor', 'webcam'] / mic / monitor", isCorrect: false },
          { text: "['mouse', 'keyboard'] / webcam / keyboard", isCorrect: false },
          { text: "['keyboard', 'monitor'] / mic / keyboard", isCorrect: false },
          { text: "['monitor', 'webcam'] / mic / monitor", isCorrect: false },
        ],
        explanation:
          '`items[1:3]` mengambil indeks 1 dan 2 (`keyboard`, `monitor`); `items[-1]` mengambil `mic`; `items[-3]` mengambil indeks ke-3 dari belakang (`monitor`).',
        testableCode: `items = ['mouse', 'keyboard', 'monitor', 'webcam', 'mic']\nprint(items[1:3])\nprint(items[-1])\nprint(items[-3])`,
      },
      {
        id: 'pkg3-q9',
        packageId: 3,
        level: 9,
        difficulty: 'Menengah',
        topicTag: 'Dictionary Mutation',
        examTopic: 'Collections (List, Tuple, Dict)',
        title: 'Digital Wallet Balance Update',
        prompt: 'What is printed by the following wallet dictionary code?',
        code: `wallet = {'owner': 'Rina', 'balance': 250, 'points': 40}
wallet['balance'] -= 75
wallet['points'] = wallet['points'] + 15
print(wallet['balance'], wallet['points'])`,
        codeLanguage: 'python',
        options: [
          { text: '175 55', isCorrect: true },
          { text: '250 40', isCorrect: false },
          { text: '175 40', isCorrect: false },
          { text: '325 55', isCorrect: false },
          { text: '75 15', isCorrect: false },
        ],
        explanation:
          '`250 - 75 = 175` untuk `balance`, dan `40 + 15 = 55` untuk `points`.',
        testableCode: `wallet = {'owner': 'Rina', 'balance': 250, 'points': 40}\nwallet['balance'] -= 75\nwallet['points'] = wallet['points'] + 15\nprint(wallet['balance'], wallet['points'])`,
      },
      {
        id: 'pkg3-q10',
        packageId: 3,
        level: 10,
        difficulty: 'Sulit',
        topicTag: 'Tuple Unpacking & Immutability',
        examTopic: 'Collections (List, Tuple, Dict)',
        title: 'Currency Rate Tuple Immutability',
        prompt: 'Trace the tuple snippet below:',
        code: `rates = ('USD', 15800)
code, idr = rates
print(f'{code}={idr}')
rates[1] = 16000`,
        codeLanguage: 'python',
        promptAfterCode: 'What happens when the code runs?',
        options: [
          {
            text: 'It prints `USD=15800` and then raises a `TypeError` because tuples are immutable',
            isCorrect: true,
          },
          {
            text: 'It prints `USD=16000` without errors',
            isCorrect: false,
          },
          {
            text: 'It prints `USD=15800` and updates `idr` to `16000`',
            isCorrect: false,
          },
          {
            text: 'It fails at line 2 with `ValueError`',
            isCorrect: false,
          },
          {
            text: 'It prints `USD=15800` and silently ignores line 4',
            isCorrect: false,
          },
        ],
        explanation:
          'Unpacking `code, idr = rates` dan `print` berjalan terlebih dahulu, kemudian `rates[1] = 16000` memicu `TypeError`.',
        testableCode: `rates = ('USD', 15800)\ncode, idr = rates\nprint(f'{code}={idr}')\nrates[1] = 16000`,
      },
      {
        id: 'pkg3-q11',
        packageId: 3,
        level: 11,
        difficulty: 'Sulit',
        topicTag: 'while Loop',
        examTopic: 'Looping & Iteration',
        title: 'Doubling Savings Threshold while Loop',
        prompt: 'How many iterations does this `while` loop run, and what is printed?',
        code: `bal = 100
months = 0
while bal < 500:
    bal *= 2
    months += 1
print(months, bal)`,
        codeLanguage: 'python',
        options: [
          { text: '3 800', isCorrect: true },
          { text: '2 400', isCorrect: false },
          { text: '4 1600', isCorrect: false },
          { text: '3 400', isCorrect: false },
          { text: '5 500', isCorrect: false },
        ],
        explanation:
          'Iterasi 1: `bal=200, months=1`; Iterasi 2: `bal=400, months=2`; Iterasi 3: `bal=800, months=3`. Cek `800 < 500` False -> berhenti dan mencetak `3 800`.',
        testableCode: `bal = 100\nmonths = 0\nwhile bal < 500:\n    bal *= 2\n    months += 1\nprint(months, bal)`,
      },
      {
        id: 'pkg3-q12',
        packageId: 3,
        level: 12,
        difficulty: 'Sulit',
        topicTag: 'for Loop Iteration',
        examTopic: 'Looping & Iteration',
        title: 'Counting Low-Stock Products',
        prompt: 'What is the output of the inventory check below?',
        code: `inv = [24, 3, 18, 4, 5, 11]
low = 0
for qty in inv:
    if qty <= 5:
        low += 1
print(low)`,
        codeLanguage: 'python',
        options: [
          { text: '3', isCorrect: true },
          { text: '2', isCorrect: false },
          { text: '12', isCorrect: false },
          { text: '6', isCorrect: false },
          { text: '4', isCorrect: false },
        ],
        explanation:
          'Elemen yang memenuhi `qty <= 5` adalah `3`, `4`, dan `5` (ada `3` produk).',
        testableCode: `inv = [24, 3, 18, 4, 5, 11]\nlow = 0\nfor qty in inv:\n    if qty <= 5:\n        low += 1\nprint(low)`,
      },
      {
        id: 'pkg3-q13',
        packageId: 3,
        level: 13,
        difficulty: 'Sangat Sulit',
        topicTag: 'Functions & Default Args',
        examTopic: 'Functions & Lambda',
        title: 'Default Parameter & return Calculation',
        prompt: 'Consider the checkout helper function below:',
        code: `def final_price(price, tax_rate=0.1):
    return round(price * (1 + tax_rate), 1)

print(final_price(200))
print(final_price(200, 0.2))`,
        codeLanguage: 'python',
        promptAfterCode: 'What is printed?',
        options: [
          { text: '220.0 / 240.0', isCorrect: true },
          { text: '220 / 240', isCorrect: false },
          { text: '200.0 / 240.0', isCorrect: false },
          { text: '220.0 / 220.0', isCorrect: false },
          { text: 'TypeError: missing 1 required positional argument', isCorrect: false },
        ],
        explanation:
          'Pemanggilan pertama memakai default `tax_rate=0.1` (`200 * 1.1 = 220.0`), sedangkan pemanggilan kedua menimpanya dengan `0.2` (`200 * 1.2 = 240.0`).',
        testableCode: `def final_price(price, tax_rate=0.1):\n    return round(price * (1 + tax_rate), 1)\n\nprint(final_price(200))\nprint(final_price(200, 0.2))`,
      },
      {
        id: 'pkg3-q14',
        packageId: 3,
        level: 14,
        difficulty: 'Sangat Sulit',
        topicTag: 'lambda & map()',
        examTopic: 'Functions & Lambda',
        title: 'Currency Conversion via lambda & map()',
        prompt:
          'Given `usd_prices = [10, 25, 50]`, an engineer wants to convert them to IDR (multiply by `16000`) using `lambda` and `map`. Which code is correct?',
        options: [
          {
            text: '`to_idr = lambda u: u * 16000` / `res = list(map(to_idr, usd_prices))`',
            isCorrect: true,
          },
          {
            text: '`to_idr = lambda u: u / 16000` / `res = list(map(to_idr, usd_prices))`',
            isCorrect: false,
          },
          {
            text: '`to_idr = lambda: u * 16000` / `res = list(map(to_idr, usd_prices))`',
            isCorrect: false,
          },
          {
            text: '`res = map(usd_prices, lambda u: u * 16000)`',
            isCorrect: false,
          },
          {
            text: '`to_idr(u) = u * 16000` / `res = list(map(to_idr, usd_prices))`',
            isCorrect: false,
          },
        ],
        explanation:
          'Urutan argumen `map(fungsi, iterable)` wajib menaruh fungsi `lambda` di posisi pertama dan list `usd_prices` di posisi kedua, lalu dibungkus `list(...)`.',
        testableCode: `usd_prices = [10, 25, 50]\nto_idr = lambda u: u * 16000\nres = list(map(to_idr, usd_prices))\nprint(res)`,
      },
      {
        id: 'pkg3-q15',
        packageId: 3,
        level: 15,
        difficulty: 'BOSS UAS',
        topicTag: 'Object-Oriented Programming',
        examTopic: 'Object-Oriented Programming',
        title: 'BOSS UAS: Order Class Discount Method',
        prompt: 'Consider the `Order` class below:',
        code: `class Order:
    def __init__(self, order_id, total):
        self.order_id = order_id
        self.total = total
        self.paid = False

    def pay(self, discount):
        self.total -= discount
        self.paid = True
        return f'{self.order_id}: {self.total}'

o1 = Order('ORD-9', 500)
print(o1.pay(80))
print(o1.paid)`,
        codeLanguage: 'python',
        promptAfterCode: 'What is printed?',
        options: [
          { text: 'ORD-9: 420 / True', isCorrect: true },
          { text: 'ORD-9: 500 / True', isCorrect: false },
          { text: 'ORD-9: 420 / False', isCorrect: false },
          { text: 'None / False', isCorrect: false },
          { text: 'TypeError: pay() takes 1 positional argument', isCorrect: false },
        ],
        explanation:
          '`o1.pay(80)` mengurangi `self.total` dari `500` menjadi `420` dan mengubah `self.paid` menjadi `True`.',
        testableCode: `class Order:\n    def __init__(self, order_id, total):\n        self.order_id = order_id\n        self.total = total\n        self.paid = False\n\n    def pay(self, discount):\n        self.total -= discount\n        self.paid = True\n        return f'{self.order_id}: {self.total}'\n\no1 = Order('ORD-9', 500)\nprint(o1.pay(80))\nprint(o1.paid)`,
      },
    ],
  },

  {
    id: 4,
    name: 'Paket 4: Transportation & Fleet',
    subtitle: 'Studi kasus armada transportasi, navigasi, bahan bakar, dan pewarisan OOP.',
    questions: [
      {
        id: 'pkg4-q1',
        packageId: 4,
        level: 1,
        difficulty: 'Pemula',
        topicTag: 'Flowcharts',
        examTopic: 'Flowchart & Pseudocode',
        title: 'Train Crossing Barrier Flowchart',
        prompt:
          'A railway crossing gate must close if a train approaches from the North OR from the South. Which flowchart design is best?',
        options: [
          {
            text: 'One Decision diamond with `train_north OR train_south` whose YES branch triggers `Close Gate`',
            isCorrect: true,
          },
          {
            text: 'One Decision diamond with `train_north AND train_south` whose YES branch triggers `Close Gate`',
            isCorrect: false,
          },
          {
            text: 'Two START symbols connected to a single `Close Gate` rectangle',
            isCorrect: false,
          },
          {
            text: 'A Process rectangle with two outgoing arrows (`YES` and `NO`)',
            isCorrect: false,
          },
          {
            text: 'An Input/Output parallelogram connected directly to END without any check',
            isCorrect: false,
          },
        ],
        explanation:
          'Jika kereta datang dari salah satu arah saja gerbang sudah wajib menutup, jadi gunakan kondisi `OR` pada satu simbol Decision.',
      },
      {
        id: 'pkg4-q2',
        packageId: 4,
        level: 2,
        difficulty: 'Pemula',
        topicTag: 'Pseudocode & Loops',
        examTopic: 'Flowchart & Pseudocode',
        title: 'Maximum Distance Finder Pseudocode',
        prompt: 'Analyze the pseudocode below:',
        code: `SET best = 0
FOR each d IN trips
    IF d > best THEN
        SET best = d
    ENDIF
ENDFOR
OUTPUT best`,
        codeLanguage: 'text',
        promptAfterCode:
          'Given `trips = [14, 42, 27, 55, 31]`, what is the output?',
        options: [
          { text: '55', isCorrect: true },
          { text: '169', isCorrect: false },
          { text: '31', isCorrect: false },
          { text: '14', isCorrect: false },
          { text: '5', isCorrect: false },
        ],
        explanation:
          'Loop membandingkan setiap jarak dengan `best`: `14 -> 42 -> 55`. Angka terbesar adalah `55`.',
        testableCode: `trips = [14, 42, 27, 55, 31]\nbest = 0\nfor d in trips:\n    if d > best:\n        best = d\nprint(best)`,
      },
      {
        id: 'pkg4-q3',
        packageId: 4,
        level: 3,
        difficulty: 'Pemula',
        topicTag: 'Pseudocode & Conditionals',
        examTopic: 'Flowchart & Pseudocode',
        title: 'Fuel Gauge Warning Pseudocode',
        prompt:
          "A dashboard displays `'HIGH'` if `fuel >= 75`, `'MEDIUM'` if `25 <= fuel < 75`, and `'LOW'` otherwise. Which pseudocode is valid?",
        options: [
          {
            text: "`INPUT fuel` / `IF fuel >= 75 THEN OUTPUT 'HIGH'` / `ELSE IF fuel >= 25 THEN OUTPUT 'MEDIUM'` / `ELSE OUTPUT 'LOW'`",
            isCorrect: true,
          },
          {
            text: "`INPUT fuel` / `IF fuel >= 25 THEN OUTPUT 'MEDIUM'` / `ELSE IF fuel >= 75 THEN OUTPUT 'HIGH'` / `ELSE OUTPUT 'LOW'`",
            isCorrect: false,
          },
          {
            text: "`INPUT fuel` / `IF fuel >= 75 THEN OUTPUT 'HIGH'` / `IF fuel >= 25 THEN OUTPUT 'MEDIUM'` / `OUTPUT 'LOW'`",
            isCorrect: false,
          },
          {
            text: "`IF fuel >= 75 THEN OUTPUT 'LOW'` / `ELSE OUTPUT 'HIGH'`",
            isCorrect: false,
          },
          {
            text: "`SET fuel = 50` / `IF fuel >= 75 AND fuel < 25 THEN OUTPUT 'MEDIUM'`",
            isCorrect: false,
          },
        ],
        explanation:
          'Membaca `INPUT fuel` lalu menguji kondisi dari tertinggi (`>= 75`) ke menengah (`ELSE IF >= 25`) dan sisa (`ELSE`) menjamin hanya satu label yang tampil.',
      },
      {
        id: 'pkg4-q4',
        packageId: 4,
        level: 4,
        difficulty: 'Dasar',
        topicTag: 'Python Basics & Naming Rules',
        examTopic: 'Python Basics & Operators',
        title: 'Invalid Variable Names & input() Cast',
        prompt: 'Which variable declaration in Python is **INVALID** and raises a `SyntaxError`?',
        options: [
          { text: '`2nd_driver = "Budi"`', isCorrect: true },
          { text: '`driver_2 = "Budi"`', isCorrect: false },
          { text: '`_route_id = 104`', isCorrect: false },
          { text: '`maxSpeed = 90.5`', isCorrect: false },
          { text: '`isActive = True`', isCorrect: false },
        ],
        explanation:
          'Aturan penamaan variabel Python (Modul 9): nama variabel **tidak boleh diawali angka** (`2nd_driver` salah, harus `second_driver` atau `driver_2`).',
      },
      {
        id: 'pkg4-q5',
        packageId: 4,
        level: 5,
        difficulty: 'Dasar',
        topicTag: 'Arithmetic Operators',
        examTopic: 'Python Basics & Operators',
        title: 'Time Conversion Using // and %',
        prompt: 'A trip takes `135` minutes. What does the code below print?',
        code: `mins = 135
hours = mins // 60
rem_mins = mins % 60
print(hours, rem_mins, mins / 60)`,
        codeLanguage: 'python',
        options: [
          { text: '2 15 2.25', isCorrect: true },
          { text: '2.25 15 2', isCorrect: false },
          { text: '2 15 2', isCorrect: false },
          { text: '15 2 2.25', isCorrect: false },
          { text: '2 35 2.25', isCorrect: false },
        ],
        explanation:
          '`135 // 60 = 2` jam, sisa baginya `135 % 60 = 15` menit, dan `135 / 60 = 2.25` jam desimal.',
        testableCode: `mins = 135\nhours = mins // 60\nrem_mins = mins % 60\nprint(hours, rem_mins, mins / 60)`,
      },
      {
        id: 'pkg4-q6',
        packageId: 4,
        level: 6,
        difficulty: 'Menengah',
        topicTag: 'Conditional if-elif-else',
        examTopic: 'Conditional Selection',
        title: 'Toll Gate Vehicle Weight Tier',
        prompt: 'Trace the toll fee calculation below:',
        code: `tons = 12
if tons <= 3:
    fee = 20
elif tons <= 10:
    fee = 45
elif tons <= 20:
    fee = 80
else:
    fee = 120
print(fee)`,
        codeLanguage: 'python',
        options: [
          { text: '80', isCorrect: true },
          { text: '45', isCorrect: false },
          { text: '120', isCorrect: false },
          { text: '20', isCorrect: false },
          { text: '245', isCorrect: false },
        ],
        explanation:
          '`12 <= 3` False, `12 <= 10` False, `12 <= 20` True -> `fee = 80`.',
        testableCode: `tons = 12\nif tons <= 3:\n    fee = 20\nelif tons <= 10:\n    fee = 45\nelif tons <= 20:\n    fee = 80\nelse:\n    fee = 120\nprint(fee)`,
      },
      {
        id: 'pkg4-q7',
        packageId: 4,
        level: 7,
        difficulty: 'Menengah',
        topicTag: 'Logical Operators',
        examTopic: 'Conditional Selection',
        title: 'Fleet Dispatch Readiness Logic',
        prompt:
          'A truck may depart ONLY if: (1) `fuel >= 60`, (2) `cargo_weight <= 15`, and (3) EITHER `driver_ready` OR `autopilot_ok` is True. Which Python condition is right?',
        options: [
          {
            text: '`if fuel >= 60 and cargo_weight <= 15 and (driver_ready or autopilot_ok):`',
            isCorrect: true,
          },
          {
            text: '`if fuel >= 60 or cargo_weight <= 15 or (driver_ready or autopilot_ok):`',
            isCorrect: false,
          },
          {
            text: '`if fuel >= 60 and cargo_weight <= 15 and driver_ready and autopilot_ok:`',
            isCorrect: false,
          },
          {
            text: '`if fuel < 60 and cargo_weight > 15 and (driver_ready or autopilot_ok):`',
            isCorrect: false,
          },
          {
            text: '`if fuel >= 60 and cargo_weight <= 15 or driver_ready and autopilot_ok:`',
            isCorrect: false,
          },
        ],
        explanation:
          'Ketiga kondisi wajib dipenuhi (`and`), dan pilihan alternatif `driver_ready or autopilot_ok` wajib dibungkus tanda kurung.',
      },
      {
        id: 'pkg4-q8',
        packageId: 4,
        level: 8,
        difficulty: 'Menengah',
        topicTag: 'List Slicing & Indexing',
        examTopic: 'Collections (List, Tuple, Dict)',
        title: 'Route Stops List Slice',
        prompt: 'What does the following Python program output?',
        code: `stops = ['Hub', 'GateA', 'Port', 'Depot', 'Mall']
print(stops[0:2])
print(stops[3:])
print(stops[-2])`,
        codeLanguage: 'python',
        options: [
          { text: "['Hub', 'GateA'] / ['Depot', 'Mall'] / Depot", isCorrect: true },
          { text: "['Hub', 'GateA', 'Port'] / ['Depot', 'Mall'] / Depot", isCorrect: false },
          { text: "['Hub', 'GateA'] / ['Port', 'Depot', 'Mall'] / Mall", isCorrect: false },
          { text: "['GateA', 'Port'] / ['Depot', 'Mall'] / Depot", isCorrect: false },
          { text: "['Hub', 'GateA'] / ['Depot'] / Port", isCorrect: false },
        ],
        explanation:
          '`stops[0:2]` mengambil indeks `0, 1`; `stops[3:]` mengambil dari indeks `3` hingga akhir (`Depot`, `Mall`); `stops[-2]` mengambil elemen kedua dari akhir (`Depot`).',
        testableCode: `stops = ['Hub', 'GateA', 'Port', 'Depot', 'Mall']\nprint(stops[0:2])\nprint(stops[3:])\nprint(stops[-2])`,
      },
      {
        id: 'pkg4-q9',
        packageId: 4,
        level: 9,
        difficulty: 'Menengah',
        topicTag: 'Dictionary Mutation',
        examTopic: 'Collections (List, Tuple, Dict)',
        title: 'Bus Telemetry Dictionary Update',
        prompt: 'Trace the dictionary values below:',
        code: `bus = {'id': 'B-12', 'fuel': 80, 'km': 320}
bus['fuel'] -= 25
bus['km'] += 90
print(bus['fuel'], bus['km'])`,
        codeLanguage: 'python',
        options: [
          { text: '55 410', isCorrect: true },
          { text: '80 320', isCorrect: false },
          { text: '55 320', isCorrect: false },
          { text: '105 410', isCorrect: false },
          { text: '25 90', isCorrect: false },
        ],
        explanation:
          '`fuel` dikurangi `25` menjadi `55`, dan `km` ditambah `90` menjadi `410`.',
        testableCode: `bus = {'id': 'B-12', 'fuel': 80, 'km': 320}\nbus['fuel'] -= 25\nbus['km'] += 90\nprint(bus['fuel'], bus['km'])`,
      },
      {
        id: 'pkg4-q10',
        packageId: 4,
        level: 10,
        difficulty: 'Sulit',
        topicTag: 'Tuple Unpacking',
        examTopic: 'Collections (List, Tuple, Dict)',
        title: 'Route Schedule Tuple Unpacking',
        prompt: 'What happens when the following code runs?',
        code: `route = ('Jakarta', 'Bandung', 150)
origin, dest, dist = route
print(f'{origin}->{dest}:{dist}km')
route[2] = 160`,
        codeLanguage: 'python',
        options: [
          {
            text: 'It prints `Jakarta->Bandung:150km` and then raises a `TypeError` because tuples are immutable',
            isCorrect: true,
          },
          {
            text: 'It prints `Jakarta->Bandung:160km`',
            isCorrect: false,
          },
          {
            text: 'It prints `Jakarta->Bandung:150km` and sets `dist = 160`',
            isCorrect: false,
          },
          {
            text: 'It fails at line 2 with `TypeError` before printing',
            isCorrect: false,
          },
          {
            text: 'It prints `Jakarta->Bandung:150km` with no errors',
            isCorrect: false,
          },
        ],
        explanation:
          'Tuple dapat di-unpack dan dicetak, namun tidak bisa diubah elemennya (`route[2] = 160` memicu `TypeError`).',
        testableCode: `route = ('Jakarta', 'Bandung', 150)\norigin, dest, dist = route\nprint(f'{origin}->{dest}:{dist}km')\nroute[2] = 160`,
      },
      {
        id: 'pkg4-q11',
        packageId: 4,
        level: 11,
        difficulty: 'Sulit',
        topicTag: 'while Loop',
        examTopic: 'Looping & Iteration',
        title: 'Fuel Consumption while Loop',
        prompt: 'What is printed after this `while` loop finishes?',
        code: `fuel = 50
km = 0
while fuel >= 15:
    fuel -= 15
    km += 40
print(km, fuel)`,
        codeLanguage: 'python',
        options: [
          { text: '120 5', isCorrect: true },
          { text: '160 -10', isCorrect: false },
          { text: '80 20', isCorrect: false },
          { text: '120 15', isCorrect: false },
          { text: '40 35', isCorrect: false },
        ],
        explanation:
          'Putaran 1: `fuel=35, km=40`; Putaran 2: `fuel=20, km=80`; Putaran 3: `fuel=5, km=120`. Karena `5 >= 15` False, loop berhenti dan mencetak `120 5`.',
        testableCode: `fuel = 50\nkm = 0\nwhile fuel >= 15:\n    fuel -= 15\n    km += 40\nprint(km, fuel)`,
      },
      {
        id: 'pkg4-q12',
        packageId: 4,
        level: 12,
        difficulty: 'Sulit',
        topicTag: 'for Loop & range()',
        examTopic: 'Looping & Iteration',
        title: 'Filtering Even Numbers in for Loop',
        prompt: 'Trace the loop below:',
        code: `speeds = [45, 60, 75, 80, 55]
even_count = 0
for s in speeds:
    if s % 2 == 0:
        even_count += 1
print(even_count)`,
        codeLanguage: 'python',
        options: [
          { text: '2', isCorrect: true },
          { text: '3', isCorrect: false },
          { text: '5', isCorrect: false },
          { text: '140', isCorrect: false },
          { text: '1', isCorrect: false },
        ],
        explanation:
          'Hanya `60` dan `80` yang memenuhi `s % 2 == 0`, jadi `even_count = 2`.',
        testableCode: `speeds = [45, 60, 75, 80, 55]\neven_count = 0\nfor s in speeds:\n    if s % 2 == 0:\n        even_count += 1\nprint(even_count)`,
      },
      {
        id: 'pkg4-q13',
        packageId: 4,
        level: 13,
        difficulty: 'Sangat Sulit',
        topicTag: 'Functions & Global Scope',
        examTopic: 'Functions & Lambda',
        title: 'Global Scope & Function Call Order',
        prompt: 'What is the output of the following script?',
        code: `trips_done = 5

def record_trip(extra):
    global trips_done
    trips_done += extra
    return trips_done

res = record_trip(3)
print(res, trips_done)`,
        codeLanguage: 'python',
        options: [
          { text: '8 8', isCorrect: true },
          { text: '8 5', isCorrect: false },
          { text: '3 5', isCorrect: false },
          { text: 'None 8', isCorrect: false },
          { text: 'UnboundLocalError', isCorrect: false },
        ],
        explanation:
          'Kata kunci `global trips_done` mengizinkan fungsi memodifikasi variabel global `trips_done` menjadi `5 + 3 = 8`, lalu mengembalikan `8`.',
        testableCode: `trips_done = 5\n\ndef record_trip(extra):\n    global trips_done\n    trips_done += extra\n    return trips_done\n\nres = record_trip(3)\nprint(res, trips_done)`,
      },
      {
        id: 'pkg4-q14',
        packageId: 4,
        level: 14,
        difficulty: 'Sangat Sulit',
        topicTag: 'lambda & map()',
        examTopic: 'Functions & Lambda',
        title: 'Kilometers to Miles via lambda & map()',
        prompt: 'What is printed by the following `lambda` + `map` code?',
        code: `km_list = [10, 20, 50]
to_meters = lambda k: k * 1000
print(list(map(to_meters, km_list)))`,
        codeLanguage: 'python',
        options: [
          { text: '[10000, 20000, 50000]', isCorrect: true },
          { text: '[0.01, 0.02, 0.05]', isCorrect: false },
          { text: '[1000, 2000, 5000]', isCorrect: false },
          { text: '[10, 20, 50]', isCorrect: false },
          { text: '10000', isCorrect: false },
        ],
        explanation:
          '`lambda k: k * 1000` mengalikan tiap nilai kilometer dengan `1000`, menghasilkan `[10000, 20000, 50000]`.',
        testableCode: `km_list = [10, 20, 50]\nto_meters = lambda k: k * 1000\nprint(list(map(to_meters, km_list)))`,
      },
      {
        id: 'pkg4-q15',
        packageId: 4,
        level: 15,
        difficulty: 'BOSS UAS',
        topicTag: 'OOP Inheritance & Overriding',
        examTopic: 'Object-Oriented Programming',
        title: 'BOSS UAS: Vehicle & ElectricCar Inheritance',
        prompt: 'Trace the OOP inheritance snippet below:',
        code: `class Vehicle:
    def __init__(self, brand, year):
        self.brand = brand
        self.year = year
    def mode(self):
        return 'Fuel'

class ElectricCar(Vehicle):
    def __init__(self, brand, year, kwh):
        super().__init__(brand, year)
        self.kwh = kwh
    def mode(self):
        return f'Electric ({self.kwh} kWh)'

ev = ElectricCar('BYD', 2026, 75)
print(ev.brand, ev.mode())`,
        codeLanguage: 'python',
        promptAfterCode: 'What is printed?',
        options: [
          { text: 'BYD Electric (75 kWh)', isCorrect: true },
          { text: 'BYD Fuel', isCorrect: false },
          { text: "AttributeError: 'ElectricCar' object has no attribute 'brand'", isCorrect: false },
          { text: '2026 Electric (75 kWh)', isCorrect: false },
          { text: 'TypeError: super() missing arguments', isCorrect: false },
        ],
        explanation:
          '`super().__init__(brand, year)` mengisi `ev.brand = "BYD"`, dan method overriding `mode()` di `ElectricCar` mengembalikan `Electric (75 kWh)`.',
        testableCode: `class Vehicle:\n    def __init__(self, brand, year):\n        self.brand = brand\n        self.year = year\n    def mode(self):\n        return 'Fuel'\n\nclass ElectricCar(Vehicle):\n    def __init__(self, brand, year, kwh):\n        super().__init__(brand, year)\n        self.kwh = kwh\n    def mode(self):\n        return f'Electric ({self.kwh} kWh)'\n\nev = ElectricCar('BYD', 2026, 75)\nprint(ev.brand, ev.mode())`,
      },
    ],
  },

  {
    id: 5,
    name: 'Paket 5: Data Pipeline & Cybersecurity',
    subtitle: 'Studi kasus pemrosesan data, keamanan login, fungsi rekursif, dan OOP.',
    questions: [
      {
        id: 'pkg5-q1',
        packageId: 5,
        level: 1,
        difficulty: 'Pemula',
        topicTag: 'Flowcharts',
        examTopic: 'Flowchart & Pseudocode',
        title: 'Two-Factor Login Flowchart Structure',
        prompt:
          'A login flowchart first checks if `password_valid` is True, and ONLY if True, checks if `otp_valid` is True before granting access. Which flowchart structure represents this nested verification?',
        options: [
          {
            text: 'Two sequential Decision diamonds: the YES branch of `password_valid` leads into `otp_valid`, and YES of `otp_valid` leads to `Grant Access`',
            isCorrect: true,
          },
          {
            text: 'One Process rectangle checking both conditions simultaneously with 2 outgoing arrows',
            isCorrect: false,
          },
          {
            text: 'Two START symbols: one for password and one for OTP',
            isCorrect: false,
          },
          {
            text: 'One Decision diamond whose NO branch grants access directly',
            isCorrect: false,
          },
          {
            text: 'An Input/Output symbol connected to END with no Decision diamonds',
            isCorrect: false,
          },
        ],
        explanation:
          'Pengecekan bertingkat ("periksa A, dan HANYA jika A benar periksa B") digambarkan dengan dua simbol Decision berurutan melalui cabang YES.',
      },
      {
        id: 'pkg5-q2',
        packageId: 5,
        level: 2,
        difficulty: 'Pemula',
        topicTag: 'Pseudocode & Loops',
        examTopic: 'Flowchart & Pseudocode',
        title: 'Pseudocode Product Accumulator',
        prompt: 'Trace the pseudocode below:',
        code: `SET result = 1
FOR each x IN factors
    SET result = result * x
ENDFOR
OUTPUT result`,
        codeLanguage: 'text',
        promptAfterCode:
          'If `factors = [2, 3, 5]`, what is the output?',
        options: [
          { text: '30', isCorrect: true },
          { text: '10', isCorrect: false },
          { text: '0', isCorrect: false },
          { text: '31', isCorrect: false },
          { text: '15', isCorrect: false },
        ],
        explanation:
          '`result` dimulai dari `1`: `1 * 2 = 2`, `2 * 3 = 6`, `6 * 5 = 30`.',
        testableCode: `factors = [2, 3, 5]\nresult = 1\nfor x in factors:\n    result = result * x\nprint(result)`,
      },
      {
        id: 'pkg5-q3',
        packageId: 5,
        level: 3,
        difficulty: 'Pemula',
        topicTag: 'Pseudocode & Conditionals',
        examTopic: 'Flowchart & Pseudocode',
        title: 'Password Strength Pseudocode',
        prompt:
          "A security validator classifies password length `n`: if `n >= 12` output `'STRONG'`, if `8 <= n < 12` output `'MEDIUM'`, otherwise `'WEAK'`. Which pseudocode is correct?",
        options: [
          {
            text: "`INPUT n` / `IF n >= 12 THEN OUTPUT 'STRONG'` / `ELSE IF n >= 8 THEN OUTPUT 'MEDIUM'` / `ELSE OUTPUT 'WEAK'`",
            isCorrect: true,
          },
          {
            text: "`INPUT n` / `IF n >= 8 THEN OUTPUT 'MEDIUM'` / `ELSE IF n >= 12 THEN OUTPUT 'STRONG'` / `ELSE OUTPUT 'WEAK'`",
            isCorrect: false,
          },
          {
            text: "`INPUT n` / `IF n >= 12 THEN OUTPUT 'STRONG'` / `IF n >= 8 THEN OUTPUT 'MEDIUM'` / `OUTPUT 'WEAK'`",
            isCorrect: false,
          },
          {
            text: "`SET n = 10` / `IF n < 8 AND n >= 12 THEN OUTPUT 'WEAK'`",
            isCorrect: false,
          },
          {
            text: "`INPUT n` / `IF n < 12 THEN OUTPUT 'STRONG'` / `ELSE OUTPUT 'WEAK'`",
            isCorrect: false,
          },
        ],
        explanation:
          'Dimulai dengan `INPUT n`, lalu menguji syarat terketat `n >= 12` lebih dulu, diikuti `ELSE IF n >= 8`, dan terakhir `ELSE`.',
      },
      {
        id: 'pkg5-q4',
        packageId: 5,
        level: 4,
        difficulty: 'Dasar',
        topicTag: 'Python Basics & Typecasting',
        examTopic: 'Python Basics & Operators',
        title: 'Explicit Typecasting float() & int()',
        prompt: 'What is printed by the following Python snippet?',
        code: `raw_a = '14'
raw_b = '3.5'
res = int(raw_a) / float(raw_b)
print(res)`,
        codeLanguage: 'python',
        options: [
          { text: '4.0', isCorrect: true },
          { text: '4', isCorrect: false },
          { text: 'TypeError', isCorrect: false },
          { text: '143.5', isCorrect: false },
          { text: 'ValueError', isCorrect: false },
        ],
        explanation:
          '`int("14") = 14` dan `float("3.5") = 3.5`. Pembagian `14 / 3.5` menghasilkan `4.0` (bertipe float).',
        testableCode: `raw_a = '14'\nraw_b = '3.5'\nres = int(raw_a) / float(raw_b)\nprint(res)`,
      },
      {
        id: 'pkg5-q5',
        packageId: 5,
        level: 5,
        difficulty: 'Dasar',
        topicTag: 'Arithmetic Operators',
        examTopic: 'Python Basics & Operators',
        title: 'PEMDAS & Remainder Check',
        prompt: 'What is the exact output of this code?',
        code: `x = 43
y = 8
print(x // y, x % y, 2 ** 4 - x % y)`,
        codeLanguage: 'python',
        options: [
          { text: '5 3 13', isCorrect: true },
          { text: '5 3 5', isCorrect: false },
          { text: '5.375 3 13', isCorrect: false },
          { text: '6 5 11', isCorrect: false },
          { text: '5 3 16', isCorrect: false },
        ],
        explanation:
          '`43 // 8 = 5`, `43 % 8 = 3`, dan `2 ** 4 - 3 = 16 - 3 = 13`.',
        testableCode: `x = 43\ny = 8\nprint(x // y, x % y, 2 ** 4 - x % y)`,
      },
      {
        id: 'pkg5-q6',
        packageId: 5,
        level: 6,
        difficulty: 'Menengah',
        topicTag: 'Conditional if-elif-else',
        examTopic: 'Conditional Selection',
        title: 'CPU Load Classification',
        prompt: 'Consider the CPU load check below:',
        code: `cpu = 88
if cpu < 50:
    print('IDLE')
elif cpu < 75:
    print('BUSY')
elif cpu < 90:
    print('HEAVY')
else:
    print('OVERLOAD')`,
        codeLanguage: 'python',
        promptAfterCode: 'What is printed?',
        options: [
          { text: 'HEAVY', isCorrect: true },
          { text: 'OVERLOAD', isCorrect: false },
          { text: 'BUSY', isCorrect: false },
          { text: 'IDLE', isCorrect: false },
          { text: 'No output', isCorrect: false },
        ],
        explanation:
          '`88 < 50` False, `88 < 75` False, `88 < 90` True -> mencetak `HEAVY`.',
        testableCode: `cpu = 88\nif cpu < 50:\n    print('IDLE')\nelif cpu < 75:\n    print('BUSY')\nelif cpu < 90:\n    print('HEAVY')\nelse:\n    print('OVERLOAD')`,
      },
      {
        id: 'pkg5-q7',
        packageId: 5,
        level: 7,
        difficulty: 'Menengah',
        topicTag: 'Logical Operators',
        examTopic: 'Conditional Selection',
        title: 'Firewall Alert Trigger Logic',
        prompt:
          'A firewall blocks a request if ALL three conditions occur: (1) `failed_attempts >= 5`, (2) `ip_trusted` is False, and (3) `port == 22` OR `port == 3389`. Which Python condition is right?',
        options: [
          {
            text: '`if failed_attempts >= 5 and not ip_trusted and (port == 22 or port == 3389):`',
            isCorrect: true,
          },
          {
            text: '`if failed_attempts >= 5 and not ip_trusted and port == 22 and port == 3389:`',
            isCorrect: false,
          },
          {
            text: '`if failed_attempts >= 5 or not ip_trusted or (port == 22 or port == 3389):`',
            isCorrect: false,
          },
          {
            text: '`if failed_attempts >= 5 and ip_trusted and (port == 22 or port == 3389):`',
            isCorrect: false,
          },
          {
            text: '`if failed_attempts >= 5 and not ip_trusted and port == 22 or 3389:`',
            isCorrect: false,
          },
        ],
        explanation:
          'Tidak mungkin `port == 22 and port == 3389` sekaligus, dan menulis `or 3389` saja selalu True! Jadi harus ditulis `(port == 22 or port == 3389)`.',
      },
      {
        id: 'pkg5-q8',
        packageId: 5,
        level: 8,
        difficulty: 'Menengah',
        topicTag: 'List Slicing & Methods',
        examTopic: 'Collections (List, Tuple, Dict)',
        title: 'List Slicing & Length After Mutation',
        prompt: 'What is printed by the following code?',
        code: `packets = [11, 22, 33, 44, 55]
sub = packets[1:4]
sub.append(66)
print(sub, packets[-1])`,
        codeLanguage: 'python',
        options: [
          { text: '[22, 33, 44, 66] 55', isCorrect: true },
          { text: '[11, 22, 33, 66] 55', isCorrect: false },
          { text: '[22, 33, 44, 55, 66] 66', isCorrect: false },
          { text: '[22, 33, 44] 66', isCorrect: false },
          { text: '[22, 33, 66] 55', isCorrect: false },
        ],
        explanation:
          '`packets[1:4]` membuat list baru `[22, 33, 44]`, lalu `sub.append(66)` menjadikannya `[22, 33, 44, 66]` tanpa mengubah `packets[-1]` (`55`).',
        testableCode: `packets = [11, 22, 33, 44, 55]\nsub = packets[1:4]\nsub.append(66)\nprint(sub, packets[-1])`,
      },
      {
        id: 'pkg5-q9',
        packageId: 5,
        level: 9,
        difficulty: 'Menengah',
        topicTag: 'Dictionary Mutation',
        examTopic: 'Collections (List, Tuple, Dict)',
        title: 'User Session Dictionary Update',
        prompt: 'Trace the dictionary operations below:',
        code: `session = {'user': 'alex', 'retries': 1, 'locked': False}
session['retries'] = session['retries'] + 2
session['locked'] = session['retries'] >= 3
print(session['retries'], session['locked'])`,
        codeLanguage: 'python',
        options: [
          { text: '3 True', isCorrect: true },
          { text: '3 False', isCorrect: false },
          { text: '2 False', isCorrect: false },
          { text: '1 True', isCorrect: false },
          { text: 'TypeError', isCorrect: false },
        ],
        explanation:
          "`session['retries']` naik dari `1` ke `3`, lalu `3 >= 3` bernilai `True` sehingga `session['locked']` menjadi `True`.",
        testableCode: `session = {'user': 'alex', 'retries': 1, 'locked': False}\nsession['retries'] = session['retries'] + 2\nsession['locked'] = session['retries'] >= 3\nprint(session['retries'], session['locked'])`,
      },
      {
        id: 'pkg5-q10',
        packageId: 5,
        level: 10,
        difficulty: 'Sulit',
        topicTag: 'Tuple Immutability',
        examTopic: 'Collections (List, Tuple, Dict)',
        title: 'IP & Port Tuple Immutability',
        prompt: 'Trace what happens when this snippet runs:',
        code: `endpoint = ('192.168.1.10', 8080)
host, port = endpoint
print(f'{host}:{port}')
endpoint[1] = 443`,
        codeLanguage: 'python',
        options: [
          {
            text: 'It prints `192.168.1.10:8080` and then raises a `TypeError` because tuples are immutable',
            isCorrect: true,
          },
          {
            text: 'It prints `192.168.1.10:443`',
            isCorrect: false,
          },
          {
            text: 'It prints `192.168.1.10:8080` and changes `port` to `443`',
            isCorrect: false,
          },
          {
            text: 'It immediately raises `ValueError` at line 2',
            isCorrect: false,
          },
          {
            text: 'It prints nothing and raises `SyntaxError`',
            isCorrect: false,
          },
        ],
        explanation:
          'Unpacking dan `print` berjalan terlebih dahulu, lalu `endpoint[1] = 443` memicu `TypeError` karena elemen Tuple tidak dapat diubah.',
        testableCode: `endpoint = ('192.168.1.10', 8080)\nhost, port = endpoint\nprint(f'{host}:{port}')\nendpoint[1] = 443`,
      },
      {
        id: 'pkg5-q11',
        packageId: 5,
        level: 11,
        difficulty: 'Sulit',
        topicTag: 'while Loop & Modulo',
        examTopic: 'Looping & Iteration',
        title: 'while Loop Divisible by 4',
        prompt: 'What is the output of this `while` loop?',
        code: `n = 1
count = 0
while n <= 12:
    if n % 4 == 0:
        count += 1
    n += 1
print(count)`,
        codeLanguage: 'python',
        options: [
          { text: '3', isCorrect: true },
          { text: '24', isCorrect: false },
          { text: '4', isCorrect: false },
          { text: '2', isCorrect: false },
          { text: '12', isCorrect: false },
        ],
        explanation:
          'Antara `1..12`, angka yang habis dibagi `4` adalah `4, 8, 12`, jadi `count = 3`.',
        testableCode: `n = 1\ncount = 0\nwhile n <= 12:\n    if n % 4 == 0:\n        count += 1\n    n += 1\nprint(count)`,
      },
      {
        id: 'pkg5-q12',
        packageId: 5,
        level: 12,
        difficulty: 'Sulit',
        topicTag: 'for Loop Iteration',
        examTopic: 'Looping & Iteration',
        title: 'Character Matching in for Loop',
        prompt: 'What is printed by the following `for` loop?',
        code: `flags = ['OK', 'ERR', 'OK', 'ERR', 'ERR']
err_total = 0
for f in flags:
    if f == 'ERR':
        err_total += 1
print(err_total)`,
        codeLanguage: 'python',
        options: [
          { text: '3', isCorrect: true },
          { text: '2', isCorrect: false },
          { text: '5', isCorrect: false },
          { text: '0', isCorrect: false },
          { text: '1', isCorrect: false },
        ],
        explanation:
          'Elemen `ERR` muncul 3 kali di dalam list `flags`.',
        testableCode: `flags = ['OK', 'ERR', 'OK', 'ERR', 'ERR']\nerr_total = 0\nfor f in flags:\n    if f == 'ERR':\n        err_total += 1\nprint(err_total)`,
      },
      {
        id: 'pkg5-q13',
        packageId: 5,
        level: 13,
        difficulty: 'Sangat Sulit',
        topicTag: 'Functions & TypeError Pitfall',
        examTopic: 'Functions & Lambda',
        title: 'Overwriting Function Name Pitfall',
        prompt: 'What happens when the following code executes?',
        code: `def greet():
    return 'Welcome!'

greet = 'System Ready'
print(greet())`,
        codeLanguage: 'python',
        options: [
          {
            text: "Raises `TypeError: 'str' object is not callable` because `greet` was overwritten by a string",
            isCorrect: true,
          },
          { text: 'Prints `Welcome!`', isCorrect: false },
          { text: 'Prints `System Ready`', isCorrect: false },
          { text: 'Prints `Welcome! System Ready`', isCorrect: false },
          { text: 'Raises `NameError: name greet is not defined`', isCorrect: false },
        ],
        explanation:
          'Menimpa nama fungsi `greet` dengan string `"System Ready"` menyebabkan pemanggilan `greet()` berikutnya gagal dengan `TypeError`.',
        testableCode: `def greet():\n    return 'Welcome!'\n\ngreet = 'System Ready'\nprint(greet())`,
      },
      {
        id: 'pkg5-q14',
        packageId: 5,
        level: 14,
        difficulty: 'Sangat Sulit',
        topicTag: 'lambda & map()',
        examTopic: 'Functions & Lambda',
        title: 'Squaring Numbers with lambda & map()',
        prompt: 'What is printed by the following Python code?',
        code: `nums = [2, 4, 6, 8]
squared = list(map(lambda x: x ** 2, nums))
print(squared)`,
        codeLanguage: 'python',
        options: [
          { text: '[4, 16, 36, 64]', isCorrect: true },
          { text: '[4, 8, 12, 16]', isCorrect: false },
          { text: '[2, 4, 6, 8]', isCorrect: false },
          { text: '[1, 2, 3, 4]', isCorrect: false },
          { text: '120', isCorrect: false },
        ],
        explanation:
          '`lambda x: x ** 2` mengkuadratkan tiap elemen: `2^2=4`, `4^2=16`, `6^2=36`, `8^2=64`.',
        testableCode: `nums = [2, 4, 6, 8]\nsquared = list(map(lambda x: x ** 2, nums))\nprint(squared)`,
      },
      {
        id: 'pkg5-q15',
        packageId: 5,
        level: 15,
        difficulty: 'BOSS UAS',
        topicTag: 'Object-Oriented Programming',
        examTopic: 'Object-Oriented Programming',
        title: 'BOSS UAS: FirewallRule Class State Method',
        prompt: 'Consider the `FirewallRule` class below:',
        code: `class FirewallRule:
    def __init__(self, port, limit):
        self.port = port
        self.limit = limit
        self.blocked = False

    def inspect(self, rate):
        if rate > self.limit:
            self.blocked = True
            return f'Port {self.port} BLOCKED'
        return f'Port {self.port} OK'

fw = FirewallRule(443, 1000)
print(fw.inspect(1450))
print(fw.blocked)`,
        codeLanguage: 'python',
        promptAfterCode: 'What is printed?',
        options: [
          { text: 'Port 443 BLOCKED / True', isCorrect: true },
          { text: 'Port 443 BLOCKED / False', isCorrect: false },
          { text: 'Port 443 OK / False', isCorrect: false },
          { text: 'Port 443 OK / True', isCorrect: false },
          { text: 'AttributeError: self.blocked not found', isCorrect: false },
        ],
        explanation:
          'Karena `1450 > 1000` True, `fw.inspect(1450)` mengubah `self.blocked` menjadi `True` dan mengembalikan `Port 443 BLOCKED`.',
        testableCode: `class FirewallRule:\n    def __init__(self, port, limit):\n        self.port = port\n        self.limit = limit\n        self.blocked = False\n\n    def inspect(self, rate):\n        if rate > self.limit:\n            self.blocked = True\n            return f'Port {self.port} BLOCKED'\n        return f'Port {self.port} OK'\n\nfw = FirewallRule(443, 1000)\nprint(fw.inspect(1450))\nprint(fw.blocked)`,
      },
    ],
  },
];
