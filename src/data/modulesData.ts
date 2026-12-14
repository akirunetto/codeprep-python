import type { PythonModule, UasTopicMapItem } from '../types/curriculum';
import { TRACING_BY_MODULE } from './tracingData';

export const UAS_TOPIC_MAP: UasTopicMapItem[] = [
  {
    id: 'topic-flowchart',
    title: 'Flowchart & Pseudocode',
    summary:
      'Simbol START/END, PROCESS, INPUT/OUTPUT, DECISION (YES/NO), serta membaca pseudocode SET/FOR/IF.',
    targetView: 'cbt',
    cbtTopic: 'Flowchart & Pseudocode',
  },
  {
    id: 'topic-basics',
    title: 'Python Basics & I/O',
    summary:
      'print(), input() selalu str, aturan penamaan variabel, operator (+ - * / // % **), PEMDAS, dan typecasting.',
    targetView: 'module',
    moduleId: 'modul-9',
  },
  {
    id: 'topic-conditionals',
    title: 'Conditional Selection',
    summary:
      'if-elif-else bertingkat, operator perbandingan (==, !=, >=, <=), logika majemuk (and/or/not), dan ternary.',
    targetView: 'module',
    moduleId: 'modul-10',
  },
  {
    id: 'topic-collections',
    title: 'Collections (List, Tuple, Dict)',
    summary:
      'Indexing positif/negatif, slicing [start:stop], List mutable & methods, Tuple immutable & unpacking, Dictionary key-value.',
    targetView: 'module',
    moduleId: 'modul-11',
  },
  {
    id: 'topic-loops',
    title: 'Looping & Iteration',
    summary:
      'while counter-controlled vs sentinel-controlled, for pada koleksi, range(start, stop, step), dan guard pembagian nol.',
    targetView: 'module',
    moduleId: 'modul-12',
  },
  {
    id: 'topic-functions',
    title: 'Functions, Scope & Lambda',
    summary:
      'def sebelum pemanggilan, positional/keyword args, default value, return, global scope, rekursi, dan lambda + map().',
    targetView: 'module',
    moduleId: 'modul-13',
  },
  {
    id: 'topic-oop',
    title: 'Object-Oriented Programming',
    summary:
      'class, constructor __init__, self, instantiation object, inheritance, super().__init__(), dan method overriding.',
    targetView: 'module',
    moduleId: 'modul-14',
  },
];

const RAW_PYTHON_MODULES: Omit<PythonModule, 'tracingCases'>[] = [
  {
    id: 'modul-9',
    number: 9,
    shortTitle: 'Intro & Basic I/O',
    title: 'Modul 9: Introduction to Python & Basic Input-Output',
    subtitle:
      'Tingkatan bahasa pemrograman, Google Colab, fungsi print(), aturan penamaan variabel, operator aritmatika (PEMDAS), input(), dan typecasting.',
    estimatedTime: '25 menit',
    iconName: 'Terminal',
    quickSummary: [
      {
        label: 'Mencetak Output ke Layar',
        detail:
          'Gunakan print() untuk menampilkan teks atau nilai variabel. Argumen yang dipisahkan koma otomatis digabungkan dengan spasi tunggal.',
        code: 'print("Hello World!")\nprint("Nama:", nama, "Umur:", umur)',
      },
      {
        label: 'Mendeklarasikan Variabel',
        detail:
          'Python menggunakan dynamic typing untuk str, int, float, bool, dan list.',
        code: 'nama = "Ferro"\numur = 38\ntinggi = 175.54\nhobi = ["game", "musik"]',
      },
      {
        label: 'Operator Aritmatika & PEMDAS',
        detail:
          '+ (tambah), - (kurang), * (kali), / (desimal/true division), // (pembagian bulat/floor), % (modulo/sisa bagi), ** (pangkat). Prioritas: PEMDAS.',
        code: '17 // 5   # 3 (floor)\n17 % 5    # 2 (sisa bagi)\n2 ** 3    # 8 (pangkat)',
      },
      {
        label: 'Membaca Input & Typecasting',
        detail:
          'input() selalu mengembalikan tipe str. Konversi dengan int() atau float() sebelum perhitungan matematika.',
        code: 'nama = input("Masukkan nama: ")\numur = int(input("Masukkan umur: "))\ntinggi = float(input("Masukkan tinggi: "))',
      },
    ],
    sections: [
      {
        id: 'm9-sec1',
        title: '1. Pengenalan Bahasa Pemrograman & Lingkungan Google Colab',
        bullets: [
          {
            label: 'Machine Language',
            text: 'Kode biner (0 dan 1) yang langsung dieksekusi oleh perangkat keras komputer.',
          },
          {
            label: 'Low-Level Language',
            text: 'Bahasa Assembly yang bergantung erat pada arsitektur mikroprosesor.',
          },
          {
            label: 'High-Level Language',
            text: 'Dekat dengan bahasa manusia sehingga mudah dibaca dan ditulis, seperti Python, C, dan Java.',
          },
          {
            label: 'Keunggulan Python',
            text: 'Easy to Learn, Huge Community, Cross-Platform, dan Large Ecosystem.',
          },
          {
            label: 'Google Colab',
            text: 'Lingkungan kerja berbasis cloud melalui Google Drive (New > More > Google Colaboratory) tanpa instalasi lokal.',
          },
        ],
        analogy: {
          title: 'Analogi — Penerjemah Bahasa Asing',
          concept: 'High-Level Language vs Machine Language',
          description:
            'Komputer ibarat pekerja ahli yang hanya mengerti kode biner (10100110), sedangkan manusia berbicara dalam bahasa sehari-hari. Python berperan sebagai penerjemah profesional yang mengubah perintah manusia menjadi instruksi mesin secara otomatis.',
        },
      },
      {
        id: 'm9-sec2',
        title: '2. Fungsi print(), Variabel, & Aturan Penamaan',
        bullets: [
          {
            label: 'Fungsi print()',
            text: 'Menampilkan teks/nilai ke konsol. Jika diberi beberapa argumen yang dipisahkan koma (,), Python otomatis menggabungkannya dengan spasi tunggal.',
          },
          {
            label: 'Tipe Data Dasar',
            text: 'str (teks dalam tanda kutip), int (bilangan bulat), float (bilangan desimal dengan titik .), bool (True/False), dan list ([...]).',
          },
          {
            label: 'Operator Penugasan (=)',
            text: 'Dibaca sebagai assign (memasukkan nilai ke wadah variabel), bukan perbandingan kesamaan (==).',
          },
        ],
        orderedList: [
          {
            label: 'Karakter diizinkan',
            text: 'Hanya boleh memakai huruf (a-z, A-Z), angka (0-9), dan underscore (_).',
          },
          {
            label: 'Tidak diawali angka',
            text: '1st_name salah, first_name benar.',
          },
          {
            label: 'Tanpa spasi/simbol khusus',
            text: 'Tidak boleh mengandung spasi atau karakter khusus (?, -, @).',
          },
          {
            label: 'Case-sensitive',
            text: 'Num berbeda dengan num.',
          },
          {
            label: 'Bukan Reserved Words',
            text: 'Dilarang memakai kata kunci Python (False, True, None, if, elif, else, for, while, def, class, return, and, or, not, in, is, global, lambda, import, dll.).',
          },
        ],
        analogy: {
          title: 'Analogi — Kotak Penyimpanan Berlabel',
          concept: 'Variabel & Re-assignment',
          description:
            'Variabel ibarat kotak kardus berstiker nama (misal age). Nilai di dalamnya dapat diganti kapan saja dengan melakukan assignment ulang.',
        },
      },
      {
        id: 'm9-sec3',
        title: '3. Operator Aritmatika & Prioritas PEMDAS',
        paragraphs: [
          'Urutan prioritas evaluasi ekspresi matematika mengikuti PEMDAS: Parentheses (kurung), Exponents (**), Multiply/Divide (*, /, //, %), dan Add/Subtract (+, -).',
        ],
        table: {
          title: 'Tabel Operator Aritmatika Python',
          headers: [
            'Operasi Matematika',
            'Operator Python',
            'Contoh Ekspresi',
            'Hasil',
            'Keterangan',
          ],
          rows: [
            ['Penjumlahan (Addition)', '+', '7 + 3', '10', 'Menjumlahkan dua bilangan'],
            ['Pengurangan (Subtraction)', '-', '7 - 3', '4', 'Mengurangkan dua bilangan'],
            ['Perkalian (Multiplication)', '*', '7 * 3', '21', 'Mengalikan dua bilangan'],
            [
              'Pembagian Desimal (True Division)',
              '/',
              '7 / 2',
              '3.5',
              'Selalu menghasilkan tipe float',
            ],
            [
              'Pembagian Bulat (Floor Division)',
              '//',
              '7 // 2',
              '3',
              'Membulatkan hasil pembagian ke bawah',
            ],
            [
              'Sisa Bagi (Modulo / Remainder)',
              '%',
              '7 % 2',
              '1',
              'Menghasilkan sisa pembagian bulat',
            ],
            ['Perpangkatan (Exponentiation)', '**', '2 ** 3', '8', 'Menghitung 2 pangkat 3'],
          ],
        },
      },
    ],
    examples: [
      {
        id: 'm9-ex1',
        title: 'Output, Variabel, & Prioritas PEMDAS',
        description:
          'Menampilkan string, int, float, dan list menggunakan print(), serta menguji perbedaan prioritas PEMDAS dan operator pembagian (/, //, %).',
        code: `# 1. Output & Variabel
name = "Ferro"
age = 38
height = 175.54
hobby = ["video games", "music", "sleep"]

print("My name is", name, "and I am", age, "years old")
print("I am", height, "cm tall, and my hobby is", hobby)

# 2. Prioritas PEMDAS & Operator Pembagian
print("Tanpa kurung:", 2 + 4 * 6 / 2)    # 14.0
print("Dengan kurung:", (2 + 4) * 6 / 2) # 18.0
print("17 // 5 =", 17 // 5, "| 17 % 5 =", 17 % 5, "| 17 / 5 =", 17 / 5)`,
        expectedOutput: `My name is Ferro and I am 38 years old
I am 175.54 cm tall, and my hobby is ['video games', 'music', 'sleep']
Tanpa kurung: 14.0
Dengan kurung: 18.0
17 // 5 = 3 | 17 % 5 = 2 | 17 / 5 = 3.4`,
      },
      {
        id: 'm9-ex2',
        title: 'Input Interaktif & Typecasting Luas Segitiga',
        description:
          'Membaca alas dan tinggi menggunakan input() yang langsung dikonversi dengan float() agar bisa dikalikan dan dibagi.',
        usesInput: true,
        sampleInputs: ['10', '6'],
        code: `# 3. Input & Typecasting
base = float(input("Please enter the base of the triangle: "))
height_tri = float(input("Please enter the height of the triangle: "))
triangle_area = base * height_tri / 2
print("The area of the triangle is equal to", triangle_area)`,
        expectedOutput: `Please enter the base of the triangle: 10
Please enter the height of the triangle: 6
The area of the triangle is equal to 30.0`,
      },
    ],
    pitfalls: [
      {
        id: 'm9-pit1',
        title: 'Lupa Typecasting pada input() sebelum Operasi Matematika',
        wrongCode: `celsius = input("Enter temperature (C): ")
fahrenheit = (celsius * 9/5) + 32
print("Fahrenheit:", fahrenheit)
# TypeError: can't multiply sequence by non-int of type 'str'`,
        rightCode: `celsius = float(input("Enter temperature (C): "))
fahrenheit = (celsius * 9/5) + 32
print("Fahrenheit:", fahrenheit)`,
        explanation:
          'Fungsi input() SELALU mengembalikan tipe str. Wajib dikonversi menggunakan float(input(...)) atau int(input(...)) sebelum dilakukan operasi matematika.',
      },
    ],
  },
  {
    id: 'modul-10',
    number: 10,
    shortTitle: 'Conditional Selection',
    title: 'Modul 10: Conditional Selection (Percabangan)',
    subtitle:
      'Tiga struktur dasar program, operator perbandingan, operator logika majemuk (and, or, not), percabangan if-elif-else, dan ternary shorthand.',
    estimatedTime: '25 menit',
    iconName: 'GitFork',
    quickSummary: [
      {
        label: 'Percabangan Standar (if - elif - else)',
        detail:
          'Dievaluasi dari atas ke bawah; Python berhenti pada cabang pertama yang bernilai True.',
        code: `if kondisi_1:
    # blok kode jika kondisi_1 True
elif kondisi_2:
    # blok kode jika kondisi_2 True
else:
    # blok kode jika semua kondisi di atas False`,
      },
      {
        label: 'Operator Perbandingan',
        detail:
          'Menghasilkan Boolean True atau False. Gunakan == untuk membandingkan kesamaan.',
        code: '>   <   ==   !=   >=   <=',
      },
      {
        label: 'Operator Logika Majemuk',
        detail:
          'and (semua syarat wajib True), or (minimal satu syarat True), not (membalik nilai Boolean).',
        code: 'if uas > 70 and uts > 70:\n    print("Lulus")',
      },
      {
        label: 'Shorthand if...else (Ternary Operator)',
        detail: 'Bentuk ringkas satu baris untuk kondisi sederhana.',
        code: 'aksi_benar if kondisi else aksi_salah',
      },
    ],
    sections: [
      {
        id: 'm10-sec1',
        title: '1. Tiga Struktur Dasar Program & Flowchart',
        orderedList: [
          {
            label: 'Sequential',
            text: 'Instruksi dijalankan berurutan dari atas ke bawah.',
          },
          {
            label: 'Conditional Selection',
            text: 'Mengevaluasi kondisi (True/False) untuk menentukan jalur eksekusi.',
          },
          {
            label: 'Loops',
            text: 'Mengulang blok kode selama kondisi terpenuhi.',
          },
        ],
        analogy: {
          title: 'Analogi — Persimpangan Jalan & Rambu Lalu Lintas',
          concept: 'Sequential vs Conditional Selection',
          description:
            'Program sekuensial ibarat jalan tol lurus satu jalur, sedangkan Conditional Selection ibarat persimpangan jalan yang memeriksa tujuan pengemudi sebelum mengarahkan belok kiri (True) atau lurus (False).',
        },
      },
      {
        id: 'm10-sec2',
        title: '2. Operator Perbandingan & Logika Majemuk',
        table: {
          title: 'Tabel Operator Perbandingan Python',
          headers: ['Operator', 'Arti', 'Contoh True', 'Contoh False', 'Catatan'],
          rows: [
            ['>', 'Lebih besar dari', '7 > 3', '7 < 3', '—'],
            ['<', 'Lebih kecil dari', '3 < 7', '3 > 7', '—'],
            ['==', 'Sama dengan', '6 == 6', '3 == 6', 'Wajib dua tanda sama dengan (==)'],
            ['!=', 'Tidak sama dengan', '4 != 8', '5 != 5', '—'],
            ['>=', 'Lebih besar atau sama dengan', '7 >= 3', '3 >= 7', '—'],
            ['<=', 'Lebih kecil atau sama dengan', '3 <= 3', '7 <= 3', '—'],
          ],
        },
        bullets: [
          {
            label: 'and',
            text: 'Bernilai True HANYA JIKA SEMUA kondisi bernilai True.',
          },
          {
            label: 'or',
            text: 'Bernilai True jika MINIMAL SALAH SATU kondisi bernilai True.',
          },
          {
            label: 'Urutan Pengecekan Bertingkat (if - elif - else)',
            text: 'Python mengevaluasi dari atas ke bawah dan langsung berhenti masuk ke cabang pertama yang bernilai True. Karena itu, syarat yang lebih spesifik/ketat harus diletakkan lebih atas.',
          },
        ],
      },
    ],
    examples: [
      {
        id: 'm10-ex1',
        title: 'Percabangan Bertingkat, Ternary 3 Jalur, & Logika Majemuk',
        description:
          'Contoh rating performa motor berdasarkan RPM, shorthand ternary 3 kondisi, serta perbedaan operator and vs or.',
        code: `# 1. Percabangan if - elif - else
rpm = 2800
if rpm < 1000:
    print("LOW")
elif rpm < 2000:
    print("MEDIUM")
elif rpm < 3000:
    print("HIGH")
else:
    print("CRITICAL")
# Output: HIGH

# 2. Shorthand if-else (Ternary) 3 jalur
a, b = 10, 20
print(a, "is bigger") if a > b else print(b, "is bigger") if a < b else print("Equal")

# 3. Operator Logika Majemuk (and / or)
uas = 75
uts = 60
if uas > 70 and uts > 70:
    print("Lulus syarat AND")
else:
    print("Gagal syarat AND")

if uas > 70 or uts > 70:
    print("Lulus syarat OR")`,
        expectedOutput: `HIGH
20 is bigger
Gagal syarat AND
Lulus syarat OR`,
      },
      {
        id: 'm10-ex2',
        title: 'Klasifikasi Tegangan Baterai (Latihan Interaktif)',
        description:
          'Membaca tegangan baterai dari pengguna dan mengklasifikasikan FULL (>= 12.0V), MEDIUM (10.0 <= V < 12.0), atau LOW (< 10.0V).',
        usesInput: true,
        sampleInputs: ['11.4'],
        code: `voltage = float(input("Masukkan tegangan baterai (V): "))

if voltage >= 12.0:
    print("Status: FULL")
elif voltage >= 10.0:
    print("Status: MEDIUM")
else:
    print("Status: LOW")`,
        expectedOutput: `Masukkan tegangan baterai (V): 11.4
Status: MEDIUM`,
      },
    ],
    pitfalls: [
      {
        id: 'm10-pit1',
        title: 'Menyingkat Kondisi Perbandingan di Kiri Operator and/or',
        wrongCode: `UAS = 60
UTS = 85
if UAS and UTS > 70:  # SALAH! Python mengevaluasi bool(UAS) secara terpisah
    print("Lulus")`,
        rightCode: `UAS = 60
UTS = 85
if UAS > 70 and UTS > 70:  # BENAR! Kedua sisi wajib eksplisit
    print("Lulus")
else:
    print("Tidak Lulus")`,
        explanation:
          'Pada Python, `UAS and UTS > 70` dibaca sebagai `(bool(UAS)) and (UTS > 70)`. Karena 60 dianggap True, hasilnya salah! Selalu tulis ekspresi perbandingan lengkap di kedua sisi.',
      },
      {
        id: 'm10-pit2',
        title: 'Syarat Rentang Mustahil (and vs or untuk di Luar Jam Kerja)',
        wrongCode: `hour = 6
# Mustahil satu angka sekaligus < 8 DAN > 17!
if hour < 8 and hour > 17:
    print("Alarm Aktif")`,
        rightCode: `hour = 6
# Gunakan OR serta tanda kurung bila digabung dengan syarat lain
if hour < 8 or hour > 17:
    print("Alarm Aktif")`,
        explanation:
          'Tidak ada angka yang secara bersamaan kurang dari 8 dan lebih dari 17. Untuk rentang terpisah ("sebelum jam 8 ATAU setelah jam 17"), gunakan operator `or` dan bungkus dengan tanda kurung `(hour < 8 or hour > 17)` saat digabung dengan `and`.',
      },
    ],
  },
  {
    id: 'modul-11',
    number: 11,
    shortTitle: 'List, Tuple & Dict',
    title: 'Modul 11: List, Tuple, & Dictionary',
    subtitle:
      'Tiga struktur koleksi utama di Python: sifat mutable vs immutable, positive/negative indexing, slicing, method manipulasi List, Tuple unpacking, dan Dictionary.',
    estimatedTime: '30 menit',
    iconName: 'Database',
    quickSummary: [
      {
        label: 'List ([...]) — Terurut & Mutable',
        detail:
          'Mengakses elemen via indeks 0, -1, dan slicing [start:stop]. Bisa diubah dan ditambah.',
        code: 'data = ["Ferro", "Yudistira", 38, 175]\ndata[0]      # "Ferro"\ndata[-1]     # 175\ndata[1:3]    # ["Yudistira", 38]',
      },
      {
        label: 'Manipulasi List',
        detail: 'Method inti untuk menambah dan menghapus elemen pada List.',
        code: 'data.append(x)\ndata.insert(idx, x)\ndata.extend([a, b])\ndata.remove(val)\ndata.pop(idx)',
      },
      {
        label: 'Tuple ((...)) — Terurut & Immutable',
        detail:
          'Bisa diakses lewat indeks dan unpacking (x, y, z = point), tetapi TIDAK bisa diubah atau ditambah.',
        code: 'point = (3.5, 7.2, 1.0)\nx, y, z = point',
      },
      {
        label: 'Dictionary ({key: value}) — Mutable',
        detail:
          'Pasangan kunci-nilai untuk data berlabel. Mendukung keys(), values(), items().',
        code: 'sensor = {"temp": 85, "rpm": 1450}\nsensor["temp"] = 92\nsensor["status"] = "NORMAL"',
      },
    ],
    sections: [
      {
        id: 'm11-sec1',
        title: '1. Perbandingan Tiga Struktur Data Koleksi',
        table: {
          title: 'List vs Tuple vs Dictionary',
          headers: ['Aspek Perbandingan', 'List', 'Tuple', 'Dictionary'],
          rows: [
            ['Simbol Kurung', 'Kurung siku [ ... ]', 'Kurung biasa ( ... )', 'Kurung kurawal { key: value }'],
            ['Cara Mengakses Data', 'Indeks angka (0, 1, 2... atau -1)', 'Indeks angka (0, 1, 2... atau -1)', 'Nama kunci (key)'],
            [
              'Sifat Perubahan Data',
              'Mutable (bisa diubah, ditambah, dihapus)',
              'Immutable (permanen, tidak bisa diubah)',
              'Mutable (nilai & key-value bisa ditambah/diubah)',
            ],
            ['Tipe Data Elemen', 'Bebas campuran', 'Bebas campuran', 'Key unik (str/int), Value bebas'],
            [
              'Kapan Digunakan?',
              'Daftar dinamis yang sering berubah',
              'Data tetap yang harus dilindungi',
              'Data terstruktur berlabel (profil, sensor)',
            ],
          ],
        },
        analogy: {
          title: 'Analogi Tiga Koleksi Data',
          concept: 'List vs Tuple vs Dictionary',
          description:
            'List = Gerbong Kereta Barang bernomor 0, 1, 2... yang muatannya bisa diganti, disisipkan, atau dilepas. Tuple = Prasasti Batu Terukir yang bisa dibaca isinya tetapi permanen tidak dapat diubah. Dictionary = Kamus Bahasa / Loker Berlabel Nama yang dicari langsung berdasarkan kata kunci (key).',
        },
      },
      {
        id: 'm11-sec2',
        title: '2. Pengindeksan, Slicing, & Method List',
        bullets: [
          {
            label: 'Indeks Positif & Negatif',
            text: 'Elemen pertama adalah [0], elemen terakhir adalah [-1].',
          },
          {
            label: 'Slicing data[start:stop]',
            text: 'Mengambil sub-list dari indeks start hingga stop - 1 (indeks stop TIDAK ikut).',
          },
          {
            label: 'append(val)',
            text: 'Menambah 1 elemen di akhir list.',
          },
          {
            label: 'insert(idx, val)',
            text: 'Menyisipkan elemen pada posisi indeks tertentu.',
          },
          {
            label: 'extend(iterable)',
            text: 'Menggabungkan elemen list lain ke akhir list.',
          },
          {
            label: 'remove(val)',
            text: 'Menghapus kemunculan pertama berdasarkan nilai.',
          },
          {
            label: 'pop(idx)',
            text: 'Menghapus elemen berdasarkan indeks (default indeks terakhir jika kosong).',
          },
        ],
      },
    ],
    examples: [
      {
        id: 'm11-ex1',
        title: 'List Indexing, Slicing, Tuple Unpacking, & Dictionary Update',
        description:
          'Demonstrasi lengkap operasi List, Tuple unpacking, dan pembaruan nilai pada Dictionary sensor.',
        code: `# 1. List Indexing, Slicing, & Manipulation
data = [5, 10, 15, 20, 25, 30]
print("Slice [1:4]:", data[1:4])  # [10, 15, 20]
print("Last [-1]:", data[-1])     # 30
print("First [0]:", data[0])      # 5

myData = ["Ferro", "Yudistira", 38, 175]
myData.append("Male")
myData.insert(3, "first year")
myData.remove("first year")
myData.pop()
print("Updated List:", myData)

# 2. Tuple Unpacking
point = (3.5, 7.2, 1.0)
x, y, z = point
print(f"X={x}, Y={y}, Z={z}")

# 3. Dictionary Access & Update
sensor = {"temperature": 85, "pressure": 4.5, "rpm": 1450}
sensor["temperature"] = 92
sensor["rpm"] = sensor["rpm"] + 50
sensor["status"] = "NORMAL"
print(sensor["temperature"], sensor["rpm"], sensor["status"])`,
        expectedOutput: `Slice [1:4]: [10, 15, 20]
Last [-1]: 30
First [0]: 5
Updated List: ['Ferro', 'Yudistira', 38, 175]
X=3.5, Y=7.2, Z=1.0
92 1500 NORMAL`,
      },
    ],
    pitfalls: [
      {
        id: 'm11-pit1',
        title: 'Mengubah Elemen Tuple secara Langsung (Immutability)',
        wrongCode: `point = (3.5, 7.2, 1.0)
x, y, z = point
print(f"X={x}, Y={y}, Z={z}")
point[0] = 4.0  # TypeError: 'tuple' object does not support item assignment`,
        rightCode: `point = (3.5, 7.2, 1.0)
x, y, z = point
print(f"X={x}, Y={y}, Z={z}")

# Jika nilai perlu diubah, gunakan list atau konversi dulu:
temp = list(point)
temp[0] = 4.0
point = tuple(temp)
print("Updated tuple:", point)`,
        explanation:
          'Tuple bersifat immutable. Baris unpacking & print tetap berjalan sebelum error muncul tepat pada baris point[0] = 4.0 dengan TypeError.',
      },
    ],
  },
  {
    id: 'modul-12',
    number: 12,
    shortTitle: 'Looping & Iteration',
    title: 'Modul 12: Looping & Iteration (Perulangan)',
    subtitle:
      'Aturan simbol flowchart perulangan, while counter-controlled vs sentinel-controlled, for loop pada koleksi, dan fungsi range().',
    estimatedTime: '30 menit',
    iconName: 'Repeat',
    quickSummary: [
      {
        label: 'while Counter-Controlled (Definite Loop)',
        detail:
          'Jumlah pengulangan diketahui pasti. Wajib melakukan update variabel counter agar tidak infinite loop.',
        code: `counter = 0
while counter < 10:
    counter += 1  # Wajib update counter!`,
      },
      {
        label: 'while Sentinel-Controlled (Indefinite Loop)',
        detail:
          'Berhenti saat nilai penanda khusus (sentinel, misal -1) dimasukkan. Baca input awal sebelum while dan input ulang di akhir blok.',
        code: `grade = int(input("Input grade (-1 to stop): "))
while grade != -1:
    grade = int(input("Input grade (-1 to stop): "))`,
      },
      {
        label: 'for pada Koleksi Data',
        detail: 'Mengiterasi setiap elemen dalam List, Tuple, String, atau Dictionary.',
        code: `for item in list_data:
    print(item)`,
      },
      {
        label: 'for dengan range(start, stop, step)',
        detail: 'Mengulang 0 s.d. 9 untuk range(10); nilai stop tidak disertakan.',
        code: `for i in range(10):
    print(i)`,
      },
    ],
    sections: [
      {
        id: 'm12-sec1',
        title: '1. Aturan Flowchart & Perulangan',
        bullets: [
          {
            label: 'Simbol START & END',
            text: 'Hanya boleh ada 1 simbol START, tetapi boleh lebih dari 1 simbol END.',
          },
          {
            label: 'PROCESS & INPUT/OUTPUT',
            text: 'Memiliki 1 panah masuk dan 1 panah keluar.',
          },
          {
            label: 'DECISION',
            text: 'Memiliki 1 panah masuk dan 2 panah keluar (YES/True dan NO/False).',
          },
        ],
      },
      {
        id: 'm12-sec2',
        title: '2. Perbandingan while: Counter-Controlled vs. Sentinel-Controlled',
        table: {
          title: 'Counter-Controlled vs. Sentinel-Controlled Loop',
          headers: [
            'Aspek Perbandingan',
            'Counter-Controlled Loop (Definite)',
            'Sentinel-Controlled Loop (Indefinite)',
          ],
          rows: [
            [
              'Jumlah Iterasi',
              'Diketahui pasti sebelum loop dimulai (misal 10 kali).',
              'Tidak diketahui di awal; bergantung input pengguna.',
            ],
            [
              'Mekanisme Berhenti',
              'Variabel pencacah (counter += 1) mencapai batas.',
              'Nilai khusus penanda berhenti (Sentinel, misal -1).',
            ],
            [
              'Risiko Kesalahan',
              'Lupa menaikkan counter memicu Infinite Loop.',
              'Lupa meminta input pertama sebelum while atau input ulang di akhir blok while.',
            ],
          ],
        },
        analogy: {
          title: 'Analogi — Lari Mengelilingi Lapangan',
          concept: 'Definite vs Indefinite Loop',
          description:
            'Counter-controlled ibarat perintah "Lari 10 putaran!", sedangkan Sentinel-controlled ibarat perintah "Terus berlari sampai peluit merah (-1) ditiup!".',
        },
      },
    ],
    examples: [
      {
        id: 'm12-ex1',
        title: 'While Loop Bilangan Genap & For Loop Stok Gudang',
        description:
          'Menjumlahkan bilangan genap 1..5 dengan while dan menghitung item stok habis (0) dengan for.',
        code: `# 1. While Loop menjumlahkan bilangan genap 1..5
n = 1
total = 0
while n <= 5:
    if n % 2 == 0:
        total += n
    n += 1
print("Total bilangan genap (1..5):", total)  # Output: 6 (2 + 4)

# 2. For Loop pada List
stock = [15, 0, 8, 0, 3, 0, 12]
out_of_stock = 0
for s in stock:
    if s == 0:
        out_of_stock += 1
print("Out of stock count:", out_of_stock)  # Output: 3`,
        expectedOutput: `Total bilangan genap (1..5): 6
Out of stock count: 3`,
      },
      {
        id: 'm12-ex2',
        title: 'Sentinel-Controlled Loop dengan Pengaman Pembagian Nol',
        description:
          'Membaca nilai mahasiswa terus-menerus hingga sentinel -1 dimasukkan, lalu menghitung rata-rata dengan aman.',
        usesInput: true,
        sampleInputs: ['85', '90', '75', '-1'],
        code: `# Sentinel-Controlled Loop dengan pengaman pembagian nol
counter = 0
total_grade = 0
grade = int(input("Input grade (-1 to stop): "))

while grade != -1:
    total_grade += grade
    counter += 1
    grade = int(input("Input grade (-1 to stop): "))

if counter > 0:
    print("Average:", total_grade / counter)
else:
    print("No grades entered.")`,
        expectedOutput: `Input grade (-1 to stop): 85
Input grade (-1 to stop): 90
Input grade (-1 to stop): 75
Input grade (-1 to stop): -1
Average: 83.33333333333333`,
      },
    ],
    pitfalls: [
      {
        id: 'm12-pit1',
        title: 'Off-by-one pada range(start, stop, step) & Lupa counter += 1',
        wrongCode: `# Kesalahan 1: mengira range(1, 5) mencetak sampai 5
for i in range(1, 5):
    print(i, end=" ")  # hanya 1 2 3 4

# Kesalahan 2: lupa update counter di while -> Infinite Loop!
# count = 0
# while count < 5:
#     print(count)`,
        rightCode: `# Untuk mencetak 1 sampai 5, stop harus 6
for i in range(1, 6):
    print(i, end=" ")
print()

count = 0
while count < 5:
    print(count, end=" ")
    count += 1  # Wajib update counter!`,
        explanation:
          'range(start, stop, step) berhenti sebelum nilai stop (exclusive). Pada while counter-controlled, lupa menaikkan counter memicu Infinite Loop.',
      },
      {
        id: 'm12-pit2',
        title: 'ZeroDivisionError pada Sentinel Loop',
        wrongCode: `counter = 0
total = 0
# Jika input pertama langsung -1, counter tetap 0:
# print(total / counter)  # ZeroDivisionError: division by zero`,
        rightCode: `counter = 0
total = 0
if counter > 0:
    print("Average:", total / counter)
else:
    print("No grades entered.")`,
        explanation:
          'Jika pengguna langsung memasukkan -1 pada input pertama, counter bernilai 0 sehingga total / counter akan memicu ZeroDivisionError jika tidak dilindungi if counter > 0:.',
      },
    ],
  },
  {
    id: 'modul-13',
    number: 13,
    shortTitle: 'Functions & Lambda',
    title: 'Modul 13: Functions, Scope, Recursion, & Lambda',
    subtitle:
      'Pemrograman modular, built-in vs module vs user-defined functions, parameter/argumen, return, variable scope (local vs global), rekursi, dan lambda + map().',
    estimatedTime: '30 menit',
    iconName: 'Boxes',
    quickSummary: [
      {
        label: 'Definisi & Pemanggilan Fungsi',
        detail:
          'Mendukung parameter default. Tanpa return, fungsi mengembalikan None.',
        code: `def nama_fungsi(param1, param2="default"):
    # blok kode
    return hasil`,
      },
      {
        label: 'Aturan Wajib Definisi',
        detail:
          'Fungsi harus didefinisikan (def) SEBELUM baris pemanggilannya, dan nama fungsi tidak boleh sama dengan nama variabel.',
        code: 'def sapa():\n    print("Halo")\nsapa()  # Benar: dipanggil setelah def',
      },
      {
        label: 'Variable Scope (Local vs Global)',
        detail:
          'Variabel di dalam fungsi bersifat local. Gunakan kata kunci global nama_var jika ingin mengubah variabel global dari dalam fungsi.',
        code: `counter = 1
def ubah():
    global counter
    counter = 2`,
      },
      {
        label: 'Recursive Function & Lambda',
        detail:
          'Rekursi wajib punya Base Case & Recursive Case. Lambda adalah fungsi anonim satu baris.',
        code: `ohm_to_kohm = lambda r: r / 1000
list(map(ohm_to_kohm, [4700, 10000]))`,
      },
    ],
    sections: [
      {
        id: 'm13-sec1',
        title: '1. Pemrograman Modular & Jenis Fungsi',
        orderedList: [
          {
            label: 'Built-in Functions',
            text: 'Fungsi bawaan Python siap pakai: print(), input(), len(), round().',
          },
          {
            label: 'Module Functions',
            text: 'Diimpor lewat import (misal import math -> math.pow()).',
          },
          {
            label: 'User-Defined Functions',
            text: 'Dibuat sendiri oleh programmer dengan kata kunci def.',
          },
        ],
        analogy: {
          title: 'Analogi — Bengkel Mobil (Workshop = Function, Pemilik Mobil = Caller)',
          concept: 'Abstraksi & Parameter/Return pada Fungsi',
          description:
            'Pemilik mobil cukup menyerahkan mobil dan keluhannya (parameter/argumen) ke bengkel tanpa perlu tahu detail cara mekanik membongkar mesin, lalu menerima kembali mobil yang sudah sehat (return value).',
        },
      },
      {
        id: 'm13-sec2',
        title: '2. Parameter, Argumen, Scope, Rekursi, & Lambda',
        bullets: [
          {
            label: 'Positional vs Keyword Arguments',
            text: 'Argumen dapat dikirim berurutan sesuai posisi atau menyebut nama parameter: show_msg(npm=12345, name="Andi").',
          },
          {
            label: 'Default Parameter Value',
            text: 'def greet(name="Andi"): menggunakan nilai bawaan jika argumen tidak diisi.',
          },
          {
            label: 'return',
            text: 'Menghentikan eksekusi fungsi dan mengembalikan nilai hasil ke pemanggil. Tanpa return, fungsi mengembalikan None.',
          },
          {
            label: 'Lambda + map()',
            text: 'list(map(lambda r: r / 1000, resistance)) menerapkan fungsi anonim ke seluruh elemen list secara ringkas.',
          },
        ],
      },
    ],
    examples: [
      {
        id: 'm13-ex1',
        title: 'Return, Global Scope, Rekursi, & Lambda + Map',
        description:
          'Empat pola inti Modul 13: calculate_efficiency dengan round(), update global variable, deret rekursif 1..n, dan konversi resistansi ohm ke kOhm.',
        code: `# 1. Fungsi dengan return & pembulatan
def calculate_efficiency(output_power, input_power):
    if input_power == 0:
        return 0
    efficiency = (output_power / input_power) * 100
    return round(efficiency, 1)

result = calculate_efficiency(450, 500)
print(f"Efficiency: {result}%")  # Output: Efficiency: 90.0%

# 2. Global Scope
counter_global = 1
def update_global():
    global counter_global
    counter_global = 2

update_global()
print("Global var:", counter_global)  # Output: 2

# 3. Fungsi Rekursif (Deret 1 + 2 + ... + n)
def calc_series(n):
    if n == 1:
        return 1
    return n + calc_series(n - 1)

print("Deret 4:", calc_series(4))  # Output: 10

# 4. Lambda & Map
resistance = [4700, 10000, 2200, 33000]
ohm_to_kohm = lambda r: r / 1000
print("kOhm:", list(map(ohm_to_kohm, resistance)))  # [4.7, 10.0, 2.2, 33.0]`,
        expectedOutput: `Efficiency: 90.0%
Global var: 2
Deret 4: 10
kOhm: [4.7, 10.0, 2.2, 33.0]`,
      },
    ],
    pitfalls: [
      {
        id: 'm13-pit1',
        title: 'Menimpa Nama Fungsi dengan Variabel / Memanggil Sebelum def',
        wrongCode: `def message():
    return "Halo dari fungsi"

message = "Halo"  # Menimpa nama fungsi!
print(message())  # TypeError: 'str' object is not callable`,
        rightCode: `def get_message():
    return "Halo dari fungsi"

text_message = "Halo"
print(get_message())
print(text_message)`,
        explanation:
          'Jika sudah menulis def message(): lalu di bawahnya menulis message = "Halo", nama fungsi tertimpa oleh string sehingga pemanggilan message() memicu TypeError. Fungsi juga wajib didefinisikan sebelum dipanggil.',
      },
      {
        id: 'm13-pit2',
        title: 'Rekursi Tanpa Base Case (RecursionError)',
        wrongCode: `def infinite_rec(n):
    return n + infinite_rec(n - 1)  # Tidak ada Base Case!
# infinite_rec(4) -> RecursionError: maximum recursion depth exceeded`,
        rightCode: `def calc_series(n):
    if n <= 1:   # Base Case wajib ada!
        return 1
    return n + calc_series(n - 1)

print(calc_series(4))`,
        explanation:
          'Setiap fungsi rekursif wajib memiliki Base Case (kondisi berhenti) dan Recursive Case yang bergerak mendekati Base Case agar tidak memicu RecursionError.',
      },
    ],
  },
  {
    id: 'modul-14',
    number: 14,
    shortTitle: 'OOP & Inheritance',
    title: 'Modul 14: Object-Oriented Programming (OOP)',
    subtitle:
      'Procedural vs OOP, empat fondasi (Class, Object, Attribute, Method), empat pilar OOP, constructor __init__ & self, serta Inheritance dengan super() & method overriding.',
    estimatedTime: '35 menit',
    iconName: 'Cpu',
    quickSummary: [
      {
        label: 'Membuat Class & Constructor (__init__ & self)',
        detail:
          'self merujuk pada instance objek yang sedang aktif. Setiap method wajib menerima self sebagai parameter pertama.',
        code: `class Mobil:
    def __init__(self, warna, merk, model):
        self.warna = warna
        self.merk = merk
        self.model = model

    def deskripsi(self):
        return f"{self.merk} {self.model} berwarna {self.warna}"`,
      },
      {
        label: 'Instantiation (Membuat Object)',
        detail: 'Memanggil nama Class dengan argumen untuk __init__ (tanpa mengisi self).',
        code: 'mobil_saya = Mobil("Merah", "Toyota", "Corolla")',
      },
      {
        label: 'Inheritance (Pewarisan) & super()',
        detail:
          'Child Class mewarisi atribut dan method Parent Class, lalu memanggil super().__init__(...) untuk inisialisasi induk.',
        code: `class Kucing(Hewan):
    def __init__(self, nama, jenis, warna_bulu):
        super().__init__(nama, jenis)
        self.warna_bulu = warna_bulu`,
      },
    ],
    sections: [
      {
        id: 'm14-sec1',
        title: '1. Procedural vs. Object-Oriented Programming',
        table: {
          title: 'Perbandingan Procedural Programming vs OOP',
          headers: [
            'Aspek Perbandingan',
            'Procedural Programming',
            'Object-Oriented Programming (OOP)',
          ],
          rows: [
            [
              'Blok Bangunan Utama',
              'Fungsi atau prosedur terpisah.',
              'Object yang membungkus data dan perilaku sekaligus.',
            ],
            [
              'Hubungan Data & Kode',
              'Data dan fungsi terpisah; fungsi memanipulasi data dari luar.',
              'Attributes (data) dan Methods (fungsi) menyatu dalam satu unit objek.',
            ],
            [
              'Keamanan Data',
              'Data global rentan berubah tidak sengaja.',
              'Objek mengelola datanya sendiri secara terkontrol.',
            ],
          ],
        },
      },
      {
        id: 'm14-sec2',
        title: '2. Empat Fondasi & Empat Pilar OOP',
        bullets: [
          {
            label: 'Fondasi — Class',
            text: 'Cetak biru (blueprint) yang mendefinisikan struktur atribut dan method.',
          },
          {
            label: 'Fondasi — Object',
            text: 'Wujud nyata (instance) yang diciptakan dari sebuah Class.',
          },
          {
            label: 'Fondasi — Attribute',
            text: 'Variabel/data yang dimiliki objek (self.merk).',
          },
          {
            label: 'Fondasi — Method',
            text: 'Fungsi di dalam Class yang mendefinisikan perilaku objek.',
          },
        ],
        orderedList: [
          {
            label: 'Encapsulation',
            text: 'Membungkus data dan perilaku dalam satu unit Class.',
          },
          {
            label: 'Abstraction',
            text: 'Menyembunyikan detail kerumitan internal dari pengguna.',
          },
          {
            label: 'Inheritance',
            text: 'Mewariskan atribut dan method dari Parent Class ke Child Class.',
          },
          {
            label: 'Polymorphism',
            text: 'Objek dari kelas berbeda merespons nama method yang sama dengan perilaku berbeda (method overriding).',
          },
        ],
        analogy: {
          title: 'Analogi — Blueprint Pabrik Mobil',
          concept: 'Class vs Object',
          description:
            'Class Mobil adalah cetak biru gambar teknik di pabrik (belum bisa dikendarai), sedangkan mobil_saya = Mobil(...) adalah unit mobil fisik nyata berwarna Merah yang keluar dari pabrik dan siap dijalankan.',
        },
      },
    ],
    examples: [
      {
        id: 'm14-ex1',
        title: 'Class Conveyor, State Change, Inheritance, & Method Overriding',
        description:
          'Contoh soal UAS Conveyor class (__init__, self, state change) serta Inheritance Hewan -> Kucing dengan super().__init__() dan method overriding.',
        code: `# 1. Class, Constructor __init__, self, & State Change
class Conveyor:
    def __init__(self, conveyor_id, max_speed):
        self.conveyor_id = conveyor_id
        self.max_speed = max_speed
        self.running = False

    def run(self, speed):
        if speed <= self.max_speed:
            self.running = True
            return f"Conveyor {self.conveyor_id} running at {speed} m/s"
        return "Speed exceeds the limit"

c1 = Conveyor("K-01", 3.0)
print(c1.run(2.5))   # Output: Conveyor K-01 running at 2.5 m/s
print(c1.running)    # Output: True

# 2. Inheritance & Method Overriding
class Hewan:
    def __init__(self, nama, jenis):
        self.nama = nama
        self.jenis = jenis

    def bersuara(self):
        return "Suara hewan"

class Kucing(Hewan):
    def __init__(self, nama, jenis, warna_bulu):
        super().__init__(nama, jenis)
        self.warna_bulu = warna_bulu

    def bersuara(self):
        return "Meow!"

kucing_saya = Kucing("Miyu", "Mamalia", "Oren")
print(f"{kucing_saya.nama} ({kucing_saya.warna_bulu}): {kucing_saya.bersuara()}")`,
        expectedOutput: `Conveyor K-01 running at 2.5 m/s
True
Miyu (Oren): Meow!`,
      },
    ],
    pitfalls: [
      {
        id: 'm14-pit1',
        title: 'Lupa Parameter self pada Method Class',
        wrongCode: `class Conveyor:
    def __init__(self, conveyor_id):
        self.conveyor_id = conveyor_id

    def run(speed):  # SALAH! Lupa parameter self
        return f"Running at {speed}"

c1 = Conveyor("K-01")
print(c1.run(2.5))  # TypeError: Conveyor.run() takes 1 positional argument but 2 were given`,
        rightCode: `class Conveyor:
    def __init__(self, conveyor_id):
        self.conveyor_id = conveyor_id

    def run(self, speed):  # BENAR: self selalu parameter pertama
        return f"Conveyor {self.conveyor_id} running at {speed}"

c1 = Conveyor("K-01")
print(c1.run(2.5))`,
        explanation:
          'Setiap method di dalam Class wajib mencantumkan self sebagai parameter pertama (def run(self, speed):), meskipun saat dipanggil cukup menulis c1.run(2.5).',
      },
      {
        id: 'm14-pit2',
        title: 'Lupa Memanggil super().__init__(...) pada Child Class',
        wrongCode: `class Hewan:
    def __init__(self, nama, jenis):
        self.nama = nama
        self.jenis = jenis

class Kucing(Hewan):
    def __init__(self, nama, jenis, warna_bulu):
        # Lupa super().__init__(nama, jenis)!
        self.warna_bulu = warna_bulu

k = Kucing("Miyu", "Mamalia", "Oren")
print(k.nama)  # AttributeError: 'Kucing' object has no attribute 'nama'`,
        rightCode: `class Hewan:
    def __init__(self, nama, jenis):
        self.nama = nama
        self.jenis = jenis

class Kucing(Hewan):
    def __init__(self, nama, jenis, warna_bulu):
        super().__init__(nama, jenis)
        self.warna_bulu = warna_bulu

k = Kucing("Miyu", "Mamalia", "Oren")
print(k.nama, "-", k.warna_bulu)`,
        explanation:
          'Jika Child Class mendefinisikan __init__, constructor Parent Class tidak berjalan otomatis. Wajib memanggil super().__init__(...) agar atribut warisan terinisialisasi dan tidak memicu AttributeError.',
      },
    ],
  },
];

export const PYTHON_MODULES: PythonModule[] = RAW_PYTHON_MODULES.map((m) => ({
  ...m,
  tracingCases: TRACING_BY_MODULE[m.id] || [],
}));
