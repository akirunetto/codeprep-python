# Computational Thinking — Python (Materi 9–14 & Final Exam Practice)

---

## Modul 9: Introduction to Python & Basic Input-Output

### Quick Summary
- **Mencetak Output ke Layar:** `print("Hello World!")` atau `print("Nama:", nama, "Umur:", umur)`
- **Mendeklarasikan Variabel:** `nama = "Ferro"`, `umur = 38`, `tinggi = 175.54`, `hobi = ["game", "musik"]`
- **Operator Aritmatika Dasar:** `+` (tambah), `-` (kurang), `*` (kali), `/` (pembagian desimal/*true division*), `//` (pembagian bulat/*floor division*), `%` (sisa bagi/*modulo*), `**` (pangkat)
- **Urutan Prioritas Operasi:** **PEMDAS** (*Parentheses, Exponents, Multiply/Divide, Add/Subtract*)
- **Membaca Input Pengguna:** `nama = input("Masukkan nama: ")` (hasil **selalu** bertipe `str`)
- **Konversi Tipe Data (*Typecasting*):** `umur = int(input("Masukkan umur: "))` atau `tinggi = float(input("Masukkan tinggi: "))`

### 1. Pengenalan Bahasa Pemrograman & Lingkungan Google Colab
- **Tingkatan Bahasa:**
  - *Machine Language:* Kode biner (`0` dan `1`) yang langsung dieksekusi perangkat keras.
  - *Low-Level Language:* Bahasa *Assembly*, bergantung pada arsitektur mikroprosesor.
  - *High-Level Language:* Dekat dengan bahasa manusia sehingga mudah dibaca dan ditulis, seperti **Python**, C, dan Java.
- **Keunggulan Python:** *Easy to Learn*, *Huge Community*, *Cross-Platform*, dan *Large Ecosystem*.
- **Google Colab:** Lingkungan kerja berbasis *cloud* melalui Google Drive (`New > More > Google Colaboratory`) tanpa instalasi lokal.

> **Analogi — Penerjemah Bahasa Asing:** Komputer ibarat pekerja ahli yang hanya mengerti kode biner (`10100110`), sedangkan manusia berbicara dalam bahasa sehari-hari. Python berperan sebagai penerjemah profesional yang mengubah perintah manusia menjadi instruksi mesin secara otomatis.

### 2. Fungsi `print()`, Variabel, & Aturan Penamaan
- `print()` menampilkan teks/nilai ke konsol. Jika diberi beberapa argumen yang dipisahkan koma `,`, Python otomatis menggabungkannya dengan spasi tunggal.
- **Tipe Data Dasar:** `str` (teks dalam tanda kutip), `int` (bilangan bulat), `float` (bilangan desimal dengan titik `.`), `bool` (`True`/`False`), dan `list` (`[...]`).
- **Operator Penugasan (`=`):** Dibaca sebagai *assign* (memasukkan nilai ke wadah variabel), bukan perbandingan kesamaan (`==`).
- **Aturan Penamaan Variabel:**
  1. Hanya boleh memakai huruf (`a-z`, `A-Z`), angka (`0-9`), dan *underscore* (`_`).
  2. Tidak boleh diawali angka (`1st_name` salah, `first_name` benar).
  3. Tidak boleh mengandung spasi atau karakter khusus (`?`, `-`, `@`).
  4. *Case-sensitive* (`Num` berbeda dengan `num`).
  5. Dilarang memakai *Reserved Words* Python (`False`, `True`, `None`, `if`, `elif`, `else`, `for`, `while`, `def`, `class`, `return`, `and`, `or`, `not`, `in`, `is`, `global`, `lambda`, `import`, dll.).

> **Analogi — Kotak Penyimpanan Berlabel:** Variabel ibarat kotak kardus berstiker nama (misal `age`). Nilai di dalamnya dapat diganti kapan saja dengan melakukan *assignment* ulang.

### 3. Operator Aritmatika & Prioritas PEMDAS

| Operasi Matematika | Operator Python | Contoh Ekspresi | Hasil | Keterangan |
| :--- | :---: | :--- | :---: | :--- |
| Penjumlahan (*Addition*) | `+` | `7 + 3` | `10` | Menjumlahkan dua bilangan |
| Pengurangan (*Subtraction*) | `-` | `7 - 3` | `4` | Mengurangkan dua bilangan |
| Perkalian (*Multiplication*) | `*` | `7 * 3` | `21` | Mengalikan dua bilangan |
| Pembagian Desimal (*True Division*) | `/` | `7 / 2` | `3.5` | Selalu menghasilkan tipe `float` |
| Pembagian Bulat (*Floor Division*) | `//` | `7 // 2` | `3` | Membulatkan hasil pembagian ke bawah |
| Sisa Bagi (*Modulo / Remainder*) | `%` | `7 % 2` | `1` | Menghasilkan sisa pembagian bulat |
| Perpangkatan (*Exponentiation*) | `**` | `2 ** 3` | `8` | Menghitung $2^3$ |

### 4. Contoh Kode & Output
```python
# 1. Output & Variabel
name = "Ferro"
age = 38
height = 175.54
hobby = ["video games", "music", "sleep"]

print("My name is", name, "and I am", age, "years old")
print("I am", height, "cm tall, and my hobby is", hobby)

# 2. Prioritas PEMDAS & Operator Pembagian
print("Tanpa kurung:", 2 + 4 * 6 / 2)    # 14.0
print("Dengan kurung:", (2 + 4) * 6 / 2) # 18.0
print("17 // 5 =", 17 // 5, "| 17 % 5 =", 17 % 5, "| 17 / 5 =", 17 / 5)

# 3. Input & Typecasting
base = float(input("Please enter the base of the triangle: "))
height_tri = float(input("Please enter the height of the triangle: "))
triangle_area = base * height_tri / 2
print("The area of the triangle is equal to", triangle_area)
```

### 5. Jebakan Ujian (Exam Pitfall)
- **Buggy Code:**
  ```python
  celsius = input("Enter temperature (C): ")
  fahrenheit = (celsius * 9/5) + 32  # TypeError: can't multiply sequence by non-int of type 'str'
  ```
- **Penyebab & Perbaikan:** Fungsi `input()` **selalu** mengembalikan tipe `str`. Wajib dikonversi menggunakan `float(input(...))` atau `int(input(...))` sebelum dilakukan operasi matematika.

### 6. Latihan & Tugas Modul 9
- **In-Class Exercise — Personal Info Collector:**
  - Meminta data 5 anggota baru klub komputer (`full_name`, `nick_name`, `age`, `height`), menampilkan ulang dalam kalimat lengkap, lalu menghitung rata-rata umur dan rata-rata tinggi badan kelima anggota.
- **Homework — House Data Tracker:**
  - Mencatat data 6 ruangan rumah (2 kamar tidur, 1 kamar mandi, 1 ruang tamu, 1 dapur, 1 garasi) beserta dimensi numerik (`length`, `width`, `height`) dan daftar barang (`list`). Menghitung luas lantai (`length * width`) dan volume (`length * width * height`) tiap ruangan serta total keseluruhan rumah.

---

## Modul 10: Conditional Selection

### Quick Summary
- **Percabangan Standar (`if - elif - else`):**
  ```python
  if kondisi_1:
      # blok kode jika kondisi_1 True
  elif kondisi_2:
      # blok kode jika kondisi_2 True
  else:
      # blok kode jika semua kondisi di atas False
  ```
- **Operator Perbandingan:** `>`, `<`, `==`, `!=`, `>=`, `<=`
- **Operator Logika Majemuk:** `and` (semua syarat wajib `True`), `or` (minimal satu syarat `True`), `not` (membalik nilai Boolean)
- **Shorthand `if...else` (*Ternary Operator*):** `aksi_benar if kondisi else aksi_salah`

### 1. Tiga Struktur Dasar Program & Flowchart
1. **Sequential:** Instruksi dijalankan berurutan dari atas ke bawah.
2. **Conditional Selection:** Mengevaluasi kondisi (`True`/`False`) untuk menentukan jalur eksekusi.
3. **Loops:** Mengulang blok kode selama kondisi terpenuhi.

> **Analogi — Persimpangan Jalan & Rambu Lalu Lintas:** Program sekuensial ibarat jalan tol lurus satu jalur, sedangkan *Conditional Selection* ibarat persimpangan jalan yang memeriksa tujuan pengemudi sebelum mengarahkan belok kiri (`True`) atau lurus (`False`).

### 2. Operator Perbandingan & Logika Majemuk

| Operator | Arti | Contoh `True` | Contoh `False` | Catatan |
| :---: | :--- | :---: | :---: | :--- |
| `>` | Lebih besar dari | `7 > 3` | `7 < 3` | — |
| `<` | Lebih kecil dari | `3 < 7` | `3 > 7` | — |
| `==` | Sama dengan | `6 == 6` | `3 == 6` | Wajib dua tanda sama dengan (`==`) |
| `!=` | Tidak sama dengan | `4 != 8` | `5 != 5` | — |
| `>=` | Lebih besar atau sama dengan | `7 >= 3` | `3 >= 7` | — |
| `<=` | Lebih kecil atau sama dengan | `3 <= 3` | `7 <= 3` | — |

- **`and`:** Bernilai `True` **hanya jika semua** kondisi bernilai `True`.
- **`or`:** Bernilai `True` jika **minimal salah satu** kondisi bernilai `True`.
- **Urutan Pengecekan Bertingkat (`if - elif - else`):** Python mengevaluasi dari atas ke bawah dan langsung berhenti masuk ke cabang pertama yang bernilai `True`. Karena itu, syarat yang lebih spesifik/ketat harus diletakkan lebih atas.

### 3. Contoh Kode & Output
```python
# 1. Percabangan if - elif - else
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
    print("Lulus syarat OR")
```

### 4. Jebakan Ujian (Exam Pitfall)
- **Buggy Code:**
  ```python
  if UAS and UTS > 70:  # SALAH! Python mengevaluasi bool(UAS) secara terpisah
  ```
- **Perbaikan:** Selalu tulis ekspresi perbandingan lengkap di kedua sisi: `if UAS > 70 and UTS > 70:`. Selain itu, hati-hati dengan syarat mustahil seperti `hour < 8 and hour > 17` (seharusnya `hour < 8 or hour > 17`).

### 5. Latihan & Tugas Modul 10
- **In-Class Exercise — Total Price Calculator (Furniture):**
  - Input: `price` dan `weight` (kg).
  - Pajak: `>= 15_000_000` (10%), `>= 10_000_000` (7.5%), `< 10_000_000` (5%).
  - Ongkir: `>= 30 kg` (Rp200.000), `>= 20 kg` (Rp150.000), `< 20 kg` (Rp100.000).
  - Diskon: 5% jika `price >= 20_000_000 and weight >= 40`; 3% jika `price >= 20_000_000 or weight >= 40`.
  - Tampilkan seluruh rincian dan total biaya akhir.
- **Homework — New Member Registration (Computing Club):**
  - Input `full_name`, `status` (`"guest"`/`"student"`), dan `age`.
  - Syarat layak: `status == "student" and age > 21`. Jika layak, minta `username` (huruf pertama harus sama dengan `full_name[0]`) dan `password` (minimal 8 karakter).

---

## Modul 11: List, Tuple, & Dictionary

### Quick Summary
- **List (`[...]`) — Terurut & *Mutable*:** `data = ["Ferro", "Yudistira", 38, 175]` $\rightarrow$ Akses: `data[0]`, `data[-1]`, *slicing* `data[1:4]`.
- **Manipulasi List:** `append(x)`, `insert(idx, x)`, `extend([a, b])`, `remove(val)`, `pop(idx)`.
- **Tuple (`(...)`) — Terurut & *Immutable*:** `point = (3.5, 7.2, 1.0)` $\rightarrow$ Bisa diakses indeks & *unpacking* (`x, y, z = point`), **tidak bisa diubah/ditambah**.
- **Dictionary (`{key: value}`) — Pasangan Kunci-Nilai & *Mutable*:** `sensor = {"temp": 85, "rpm": 1450}` $\rightarrow$ Akses & ubah lewat `sensor["temp"]`, `keys()`, `values()`, `items()`.

### 1. Perbandingan Tiga Struktur Data Koleksi

| Aspek Perbandingan | List | Tuple | Dictionary |
| :--- | :--- | :--- | :--- |
| **Simbol Kurung** | Kurung siku `[ ... ]` | Kurung biasa `( ... )` | Kurung kurawal `{ key: value }` |
| **Cara Mengakses Data** | Indeks angka (`0, 1, 2...` atau `-1`) | Indeks angka (`0, 1, 2...` atau `-1`) | Nama kunci (`key`) |
| **Sifat Perubahan Data** | **Mutable** (bisa diubah, ditambah, dihapus) | **Immutable** (permanen, tidak bisa diubah) | **Mutable** (nilai & key-value bisa ditambah/diubah) |
| **Tipe Data Elemen** | Bebas campuran | Bebas campuran | Key unik (*str/int*), Value bebas |
| **Kapan Digunakan?** | Daftar dinamis yang sering berubah | Data tetap yang harus dilindungi | Data terstruktur berlabel (profil, sensor) |

> **Analogi:**
> - **List** = *Gerbong Kereta Barang* bernomor 0, 1, 2... yang muatannya bisa diganti, disisipkan, atau dilepas.
> - **Tuple** = *Prasasti Batu Terukir* yang bisa dibaca isinya tetapi permanen tidak dapat diubah.
> - **Dictionary** = *Kamus Bahasa / Loker Berlabel Nama* yang dicari langsung berdasarkan kata kunci (`key`).

### 2. Pengindeksan, Slicing, & Method List
- **Indeks Positif & Negatif:** Elemen pertama adalah `[0]`, elemen terakhir adalah `[-1]`.
- **Slicing `data[start:stop]`:** Mengambil sub-list dari indeks `start` hingga `stop - 1` (indeks `stop` **tidak** ikut).
- **Method List:**
  - `append(val)`: Menambah 1 elemen di akhir list.
  - `insert(idx, val)`: Menyisipkan elemen pada posisi indeks tertentu.
  - `extend(iterable)`: Menggabungkan elemen list lain ke akhir list.
  - `remove(val)`: Menghapus kemunculan pertama berdasarkan **nilai**.
  - `pop(idx)`: Menghapus elemen berdasarkan **indeks** (default indeks terakhir jika kosong).

### 3. Contoh Kode & Output
```python
# 1. List Indexing, Slicing, & Manipulation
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
print(sensor["temperature"], sensor["rpm"])  # 92 1500
```

### 4. Jebakan Ujian (Exam Pitfall)
- **Buggy Code:**
  ```python
  point = (3.5, 7.2, 1.0)
  point[0] = 4.0  # TypeError: 'tuple' object does not support item assignment
  ```
- **Perbaikan:** Tuple bersifat *immutable*. Jika nilai perlu diubah, gunakan `list` atau konversi terlebih dahulu `temp = list(point)`.

### 5. Latihan & Tugas Modul 11
- **In-Class Exercise — Data Compiler and Comparator (List):**
  - Meminta `first_name`, `last_name`, `birth_date`, dan `status` untuk 2 orang ke dalam 2 list (`person1`, `person2`). Bandingkan huruf awal nama depan & belakang (`100% match` vs `50% match`), tanggal lahir, dan status, lalu tentukan apakah keduanya *"destiny to be a best friend"*.
- **Homework — Lucky Customer (Dictionary & `random`):**
  - Simpan `name`, `date_of_birth`, dan `month_of_birth` pelanggan dalam Dictionary. Tambahkan kunci `"status"` (`"even customer"` jika tanggal lahir genap, `"odd customer"` jika ganjil). Bangkitkan angka acak `1..4` dengan `random.randint(1, 4)`; jika paritas cocok, beri `"discount": "30%"`, jika tidak `"0%"`.

---

## Modul 12: Looping & Iteration (Perulangan)

### Quick Summary
- **`while` Counter-Controlled (*Definite Loop*):**
  ```python
  counter = 0
  while counter < 10:
      counter += 1  # Wajib update counter!
  ```
- **`while` Sentinel-Controlled (*Indefinite Loop*):**
  ```python
  grade = int(input("Input grade (-1 to stop): "))
  while grade != -1:
      grade = int(input("Input grade (-1 to stop): "))
  ```
- **`for` pada Koleksi Data:** `for item in list_data:`
- **`for` dengan `range(start, stop, step)`:** `for i in range(10):` (mengulang `0` s.d. `9`; nilai `stop` tidak disertakan).

### 1. Aturan Flowchart & Perulangan
- Hanya boleh ada **1 simbol `START`**, tetapi boleh lebih dari 1 simbol `END`.
- Simbol `PROCESS` & `INPUT/OUTPUT` memiliki **1 panah masuk** dan **1 panah keluar**.
- Simbol `DECISION` memiliki **1 panah masuk** dan **2 panah keluar** (`YES/True` dan `NO/False`).

### 2. Perbandingan `while`: Counter-Controlled vs. Sentinel-Controlled

| Aspek Perbandingan | Counter-Controlled Loop (Definite) | Sentinel-Controlled Loop (Indefinite) |
| :--- | :--- | :--- |
| **Jumlah Iterasi** | Diketahui pasti sebelum loop dimulai (misal 10 kali). | Tidak diketahui di awal; bergantung input pengguna. |
| **Mekanisme Berhenti** | Variabel pencacah (`counter += 1`) mencapai batas. | Nilai khusus penanda berhenti (*Sentinel*, misal `-1`). |
| **Risiko Kesalahan** | Lupa menaikkan `counter` memicu **Infinite Loop**. | Lupa meminta input pertama sebelum `while` atau input ulang di akhir blok `while`. |

> **Analogi — Lari Mengelilingi Lapangan:** *Counter-controlled* ibarat perintah *"Lari 10 putaran!"*, sedangkan *Sentinel-controlled* ibarat perintah *"Terus berlari sampai peluit merah (-1) ditiup!"*.

### 3. Contoh Kode & Output
```python
# 1. While Loop menjumlahkan bilangan genap 1..5
n = 1
total = 0
while n <= 5:
    if n % 2 == 0:
        total += n
    n += 1
print("Total bilangan genap (1..5):", total)  # Output: 6 (2 + 4)

# 2. Sentinel-Controlled Loop dengan pengaman pembagian nol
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
    print("No grades entered.")

# 3. For Loop pada List & Dictionary
stock = [15, 0, 8, 0, 3, 0, 12]
out_of_stock = 0
for s in stock:
    if s == 0:
        out_of_stock += 1
print("Out of stock count:", out_of_stock)  # Output: 3
```

### 4. Jebakan Ujian (Exam Pitfall)
- **Off-by-one pada `range(start, stop, step)`:** `range(1, 5)` menghasilkan `1, 2, 3, 4` (angka `5` tidak termasuk).
- **ZeroDivisionError pada Sentinel Loop:** Jika pengguna langsung memasukkan `-1` pada input pertama, `counter` bernilai `0` sehingga `total / counter` akan error jika tidak dilindungi `if counter > 0:`.

### 5. Latihan & Tugas Modul 12
- **In-Class Assignment — Savings Goal Simulator (Compound Monthly Interest):**
  - Saldo awal `Rp1.000.000`, bunga bank `0.05%` (`0.0005`) per bulan dari saldo saat ini, target `Rp20.000.000`. Minta input `monthly_saving`, gunakan `while balance < 20_000_000:` untuk menghitung jumlah bulan dan saldo tiap bulan.
- **Homework — Student Grade Tracker (`for` & `list`):**
  - Tanya jumlah siswa `n`, minta nama serta 3 nilai (`mid_term`, `final_exam`, `assignment`) tiap siswa menggunakan `for`, simpan ke list, tampilkan ringkasan rata-rata tiap siswa dan rata-rata keseluruhan kelas.

---

## Modul 13: Functions

### Quick Summary
- **Definisi & Pemanggilan Fungsi:**
  ```python
  def nama_fungsi(param1, param2="default"):
      # blok kode
      return hasil
  ```
- **Aturan Wajib:** Fungsi harus didefinisikan (`def`) **sebelum** baris pemanggilannya, dan nama fungsi tidak boleh sama dengan nama variabel.
- **Variable Scope:** Variabel di dalam fungsi bersifat *local*. Gunakan kata kunci `global nama_var` jika ingin mengubah variabel global dari dalam fungsi.
- **Recursive Function:** Fungsi yang memanggil dirinya sendiri; wajib memiliki **Base Case** (kondisi berhenti) dan **Recursive Case**.
- **Lambda Function:** Fungsi anonim satu baris: `ohm_to_kohm = lambda r: r / 1000`.

### 1. Pemrograman Modular & Jenis Fungsi
- **Tiga Sumber Fungsi:**
  1. *Built-in Functions:* `print()`, `input()`, `len()`, `round()`.
  2. *Module Functions:* Diimpor lewat `import` (misal `import math` $\rightarrow$ `math.pow()`).
  3. *User-Defined Functions:* Dibuat sendiri dengan kata kunci `def`.

> **Analogi — Bengkel Mobil (`Workshop = Function`, `Pemilik Mobil = Caller`):** Pemilik mobil cukup menyerahkan mobil dan keluhannya (*parameter/argumen*) ke bengkel tanpa perlu tahu detail cara mekanik membongkar mesin, lalu menerima kembali mobil yang sudah sehat (*return value*).

### 2. Parameter, Argumen, Scope, Rekursi, & Lambda
- **Positional vs Keyword Arguments:** Argumen dapat dikirim berurutan sesuai posisi atau menyebut nama parameter (`show_msg(npm=12345, name="Andi")`).
- **Default Parameter Value:** `def greet(name="Andi"):` menggunakan nilai bawaan jika argumen tidak diisi.
- **`return`:** Menghentikan eksekusi fungsi dan mengembalikan nilai hasil ke pemanggil. Tanpa `return`, fungsi mengembalikan `None`.
- **Lambda + `map()`:** `list(map(lambda r: r / 1000, resistance))` menerapkan fungsi anonim ke seluruh elemen list secara ringkas.

### 3. Contoh Kode & Output
```python
# 1. Fungsi dengan return & pembulatan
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
print("kOhm:", list(map(ohm_to_kohm, resistance)))  # [4.7, 10.0, 2.2, 33.0]
```

### 4. Jebakan Ujian (Exam Pitfall)
- **Menimpa Nama Fungsi dengan Variabel:** Jika sudah menulis `def message(): ...`, lalu di bawahnya menulis `message = "Halo"`, pemanggilan `message()` berikutnya akan memicu `TypeError: 'str' object is not callable`.
- **Rekursi Tanpa Base Case:** Memicu `RecursionError: maximum recursion depth exceeded`.

### 5. Latihan & Tugas Modul 13
- **In-Class Assignment — Savings Target Function:**
  - Mengubah studi kasus tabungan luar negeri (saldo awal Rp1.000.000, bunga 0.05%/bulan, target Rp20.000.000) menjadi fungsi Python yang menerima parameter `monthly_saving` dan mengembalikan jumlah bulan (`return months`).
- **Homework — Modular Student Grade Tracker:**
  - Memecah program pelacak nilai siswa (input data ke list, hitung rata-rata siswa, cetak tabel ringkasan, hitung rata-rata kelas) ke dalam beberapa fungsi modular terpisah.

---

## Modul 14: Object-Oriented Programming (OOP)

### Quick Summary
- **Membuat Class & Constructor (`__init__` & `self`):**
  ```python
  class Mobil:
      def __init__(self, warna, merk, model):
          self.warna = warna
          self.merk = merk
          self.model = model

      def deskripsi(self):
          return f"{self.merk} {self.model} berwarna {self.warna}"
  ```
- **Instantiation (Membuat Object):** `mobil_saya = Mobil("Merah", "Toyota", "Corolla")`
- **Inheritance (Pewarisan) & `super()`:**
  ```python
  class Kucing(Hewan):
      def __init__(self, nama, jenis, warna_bulu):
          super().__init__(nama, jenis)
          self.warna_bulu = warna_bulu
  ```

### 1. Procedural vs. Object-Oriented Programming

| Aspek Perbandingan | Procedural Programming | Object-Oriented Programming (OOP) |
| :--- | :--- | :--- |
| **Blok Bangunan Utama** | Fungsi atau prosedur terpisah. | **Object** yang membungkus data dan perilaku sekaligus. |
| **Hubungan Data & Kode** | Data dan fungsi terpisah; fungsi memanipulasi data dari luar. | **Attributes** (data) dan **Methods** (fungsi) menyatu dalam satu unit objek. |
| **Keamanan Data** | Data global rentan berubah tidak sengaja. | Objek mengelola datanya sendiri secara terkontrol. |

### 2. Empat Fondasi & Empat Pilar OOP
- **Fondasi:**
  - **Class:** Cetak biru (*blueprint*) yang mendefinisikan struktur atribut dan method.
  - **Object:** Wujud nyata (*instance*) yang diciptakan dari sebuah Class.
  - **Attribute:** Variabel/data yang dimiliki objek (`self.merk`).
  - **Method:** Fungsi di dalam Class yang mendefinisikan perilaku objek.
- **Empat Pilar:**
  1. **Encapsulation:** Membungkus data dan perilaku dalam satu unit Class.
  2. **Abstraction:** Menyembunyikan detail kerumitan internal dari pengguna.
  3. **Inheritance:** Mewariskan atribut dan method dari *Parent Class* ke *Child Class*.
  4. **Polymorphism:** Objek dari kelas berbeda merespons nama method yang sama dengan perilaku berbeda (*method overriding*).

> **Analogi — Blueprint Pabrik Mobil:** `Class Mobil` adalah cetak biru gambar teknik di pabrik (belum bisa dikendarai), sedangkan `mobil_saya = Mobil(...)` adalah unit mobil fisik nyata berwarna Merah yang keluar dari pabrik dan siap dijalankan.

### 3. Contoh Kode & Output
```python
# 1. Class, Constructor __init__, self, & State Change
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
print(f"{kucing_saya.nama} ({kucing_saya.warna_bulu}): {kucing_saya.bersuara()}")
```

### 4. Jebakan Ujian (Exam Pitfall)
- **Lupa Parameter `self`:** Setiap method di dalam Class wajib mencantumkan `self` sebagai parameter pertama (`def run(self, speed):`), meskipun saat dipanggil cukup menulis `c1.run(2.5)`.
- **Lupa `super().__init__(...)` pada Child Class:** Membuat atribut warisan dari Parent Class tidak terinisialisasi sehingga memicu `AttributeError`.

### 5. Latihan & Capstone Project Modul 14
- **In-Class Assignment — University Student Simulator:**
  - Buat class `Student` dengan atribut `name`, `npm`, dan `grade` (nilai awal `50`).
  - Method penambah nilai (`+5` atau `+10`): `come_to_class()`, `self_study()`, `doing_assignment()`, `practice()`.
  - Method pengurang nilai (`-10`): `play_game()`, `watching_movie()`.
  - Method khusus `cheat()` yang langsung mengubah `self.grade = 0`.
  - Bungkus dalam menu interaktif berbasis `while` loop (`1..8`).
- **Homework — Vehicle Management System (Inheritance):**
  - Buat base class `Vehicle` (`vehicle_id`, `brand`, `model`, `mileage`, `fuel_level`) dengan method `drive(distance)` dan `refuel(amount)`.
  - Buat minimal 2 *derived classes* (`Car`, `Truck`, atau `Motorcycle`) menggunakan `super().__init__(...)` dengan atribut dan method unik masing-masing.

---

## Final Exam Practice Questions (Computational Thinking 05 - 2026)

### Soal 1 (Flowcharts)
**Pertanyaan:** An engineer is designing a flowchart for an automated conveyor system. The conveyor must stop if a sensor detects an object OR the speed exceeds 2 m/s. The most appropriate flowchart symbols and structure are...
- **A.** One decision symbol with a combined OR condition leading to the Stop process
- **B.** Two process symbols connected in series leading to a terminal symbol
- **C.** One input/output symbol to receive the sensor signal and the speed
- **D.** Two independent decision symbols, each leading to a different process
- **E.** A terminal symbol at the start with two branches going directly to output
- **Kunci Jawaban:** `A`
- **Pembahasan:** Karena kedua kondisi memicu satu aksi yang sama (*Stop process*) dengan logika `OR`, cukup gunakan satu simbol *Decision* (belah ketupat) berisi kondisi gabungan `sensor_detects_object OR speed > 2`.

### Soal 2 (Pseudocode & Loops)
**Pertanyaan:** Consider the following pseudocode that calculates the average of sensor readings:
```text
SET total = 0
SET count = 0
FOR each data IN readings
    SET total = total + data
    SET count = count + 1
ENDFOR
SET average = total / count
OUTPUT average
```
If the list `readings` contains `[10, 20, 30, 40]`, the output of the pseudocode is...
- **A.** `10.0`
- **B.** `100`
- **C.** `0`
- **D.** `25.0`
- **E.** `4`
- **Kunci Jawaban:** `D`
- **Pembahasan:** `total = 10 + 20 + 30 + 40 = 100`, `count = 4`. Pembagian `100 / 4` menghasilkan `25.0`.

### Soal 3 (Pseudocode & Conditional Selection)
**Pertanyaan:** A technician writes pseudocode to classify battery voltage: if `voltage >= 12.0 V` then `'FULL'`, if `10.0 <= voltage < 12.0` then `'MEDIUM'`, otherwise `'LOW'`. The most appropriate pseudocode is...
- **A.** `IF voltage >= 12.0 THEN OUTPUT 'FULL' ELSE IF voltage >= 10.0 THEN OUTPUT 'MEDIUM' ELSE OUTPUT 'LOW'` (tanpa `INPUT voltage`)
- **B.** `INPUT voltage` / `IF voltage >= 12.0 THEN OUTPUT 'FULL'` / `IF voltage >= 10.0 THEN OUTPUT 'MEDIUM'` / `OUTPUT 'LOW'`
- **C.** `INPUT voltage` / `IF voltage >= 12.0 THEN OUTPUT 'LOW' ELSE OUTPUT 'FULL'`
- **D.** `INPUT voltage` / `IF voltage >= 12.0 THEN OUTPUT 'FULL'` / `ELSE IF voltage >= 10.0 THEN OUTPUT 'MEDIUM'` / `ELSE OUTPUT 'LOW'`
- **E.** `SET voltage = 0` / `IF voltage >= 12.0 AND voltage >= 10.0 THEN OUTPUT 'FULL'`
- **Kunci Jawaban:** `D`
- **Pembahasan:** Dimulai dengan membaca `INPUT voltage`, lalu menggunakan struktur bertingkat `IF - ELSE IF - ELSE`. Saat `voltage >= 12.0` bernilai salah, cabang `ELSE IF voltage >= 10.0` otomatis mencakup rentang `10.0 <= voltage < 12.0`.

### Soal 4 (Python Basics & Typecasting)
**Pertanyaan:** Consider the following temperature conversion program:
```python
celsius = input('Enter temperature (C): ')
fahrenheit = (celsius * 9/5) + 32
print('Temperature in Fahrenheit:', fahrenheit)
```
The program will produce an error. The main cause of the error is...
- **A.** The Celsius-to-Fahrenheit conversion formula is wrong
- **B.** The `print()` function cannot print a float variable
- **C.** The variable `celsius` is a string because it comes from `input()`, so it cannot be multiplied
- **D.** The variable name `fahrenheit` is not valid in Python
- **E.** The `+` operator cannot be used between the result of a multiplication and the number 32
- **Kunci Jawaban:** `C`
- **Pembahasan:** `input()` selalu mengembalikan `str`. Ekspresi `celsius * 9/5` memicu `TypeError` karena string tidak dapat dikalikan dengan bilangan `float` tanpa di-typecast menjadi `float(celsius)` terlebih dahulu.

### Soal 5 (Arithmetic Operators)
**Pertanyaan:** Consider the following program:
```python
a = 17
b = 5
print(a // b, a % b, a / b)
```
The output of the program is...
- **A.** `3.4 2 3`
- **B.** `3 2 3`
- **C.** `2 3 3.4`
- **D.** `3 2 3.0`
- **E.** `3 2 3.4`
- **Kunci Jawaban:** `E`
- **Pembahasan:** `17 // 5 = 3` (*floor division*), `17 % 5 = 2` (*modulo* / sisa bagi), dan `17 / 5 = 3.4` (*true division* menghasilkan `float`).

### Soal 6 (Conditional `if-elif-else`)
**Pertanyaan:** Consider the following motor performance rating program:
```python
rpm = 2800
if rpm < 1000:
    print('LOW')
elif rpm < 2000:
    print('MEDIUM')
elif rpm < 3000:
    print('HIGH')
else:
    print('CRITICAL')
```
The output of the program is...
- **A.** `LOW`
- **B.** `MEDIUM`
- **C.** `CRITICAL`
- **D.** No output, because all conditions are False
- **E.** `HIGH`
- **Kunci Jawaban:** `E`
- **Pembahasan:** `2800 < 1000` (`False`), `2800 < 2000` (`False`), `2800 < 3000` (`True`) $\rightarrow$ mencetak `'HIGH'` dan keluar dari blok percabangan.

### Soal 7 (Logical Operators `and` / `or` / `not`)
**Pertanyaan:** A warehouse security system must trigger an alarm if all of the following conditions are met at the same time: (1) the door is open, (2) the time is outside working hours (before 8 or after 17), and (3) no registered employee has checked in. The most appropriate Python condition is...
- **A.** `if door_open or (hour < 8 or hour > 17) or not employee_present:`
- **B.** `if door_open and (hour < 8 or hour > 17) and not employee_present:`
- **C.** `if door_open and hour < 8 and hour > 17 and not employee_present:`
- **D.** `if door_open or hour < 8 or hour > 17 or employee_present:`
- **E.** `if not door_open and (hour < 8 or hour > 17) and employee_present:`
- **Kunci Jawaban:** `B`
- **Pembahasan:** Ketiga syarat utama harus terpenuhi bersamaan sehingga dihubungkan dengan `and`. Syarat waktu di luar jam kerja ("sebelum 8 ATAU setelah 17") wajib dikelompokkan dengan tanda kurung `(hour < 8 or hour > 17)`, dan tidak ada karyawan diwakili oleh `not employee_present`.

### Soal 8 (List Indexing & Slicing)
**Pertanyaan:** Consider the following program:
```python
data = [5, 10, 15, 20, 25, 30]
print(data[1:4])
print(data[-1])
print(data[0])
```
The output of the program is...
- **A.** `[5, 10, 15]` / `25` / `5`
- **B.** `[10, 15, 20]` / `30` / `5`
- **C.** `[10, 15, 20, 25]` / `30` / `5`
- **D.** `[5, 10, 15]` / `30` / `5`
- **E.** `[10, 15, 20]` / `25` / `5`
- **Kunci Jawaban:** `B`
- **Pembahasan:** `data[1:4]` mengambil indeks `1, 2, 3` yaitu `[10, 15, 20]`; `data[-1]` mengambil elemen terakhir `30`; `data[0]` mengambil elemen pertama `5`.

### Soal 9 (Dictionary Access & Mutation)
**Pertanyaan:** Consider the following sensor data update program:
```python
sensor = {'temperature': 85, 'pressure': 4.5, 'rpm': 1450}
sensor['temperature'] = 92
sensor['rpm'] = sensor['rpm'] + 50
print(sensor['temperature'], sensor['rpm'])
```
The output of the program is...
- **A.** `85 1450`
- **B.** `92 1450`
- **C.** `85 1500`
- **D.** `92 1500`
- **E.** `92 50`
- **Kunci Jawaban:** `D`
- **Pembahasan:** Nilai `'temperature'` diperbarui menjadi `92`, dan `'rpm'` diperbarui dari `1450 + 50 = 1500`.

### Soal 10 (Tuple Unpacking & Immutability)
**Pertanyaan:** An engineer stores the coordinates of a measurement point as a tuple: `point = (3.5, 7.2, 1.0)`. He then runs the following code:
```python
x, y, z = point
print(f'X={x}, Y={y}, Z={z}')
point[0] = 4.0
```
What happens when the code is run?
- **A.** It prints `X=3.5, Y=7.2, Z=1.0` and then changes the value of `x` to `4.0`
- **B.** It prints `X=4.0, Y=7.2, Z=1.0` because the tuple value was successfully updated
- **C.** It prints `X=3.5, Y=7.2, Z=1.0` without an error because the assignment is ignored
- **D.** It immediately raises a `ValueError` because the tuple cannot be unpacked into 3 variables
- **E.** It prints `X=3.5, Y=7.2, Z=1.0` and then raises a `TypeError` because tuples are immutable
- **Kunci Jawaban:** `E`
- **Pembahasan:** *Tuple unpacking* `x, y, z = point` dan `print(...)` berhasil dijalankan terlebih dahulu, lalu baris `point[0] = 4.0` memicu `TypeError` karena elemen Tuple bersifat *immutable*.

### Soal 11 (`while` Loop & Modulo)
**Pertanyaan:** Consider the following program:
```python
n = 1
total = 0
while n <= 5:
    if n % 2 == 0:
        total += n
    n += 1
print(total)
```
The output of the program is...
- **A.** `15`
- **B.** `9`
- **C.** `6`
- **D.** `2`
- **E.** `4`
- **Kunci Jawaban:** `C`
- **Pembahasan:** Loop berjalan untuk `n = 1, 2, 3, 4, 5`. Kondisi `n % 2 == 0` hanya terpenuhi saat `n = 2` dan `n = 4`, sehingga `total = 2 + 4 = 6`.

### Soal 12 (`for` Loop Iteration)
**Pertanyaan:** Consider the following stock-checking program:
```python
stock = [15, 0, 8, 0, 3, 0, 12]
out_of_stock = 0
for s in stock:
    if s == 0:
        out_of_stock += 1
print(out_of_stock)
```
The output of the program is...
- **A.** `3`
- **B.** `0`
- **C.** `1`
- **D.** `7`
- **E.** `4`
- **Kunci Jawaban:** `A`
- **Pembahasan:** Perulangan menghitung jumlah elemen yang bernilai `0` di dalam list `stock`, yaitu sebanyak `3` elemen.

### Soal 13 (Functions & `return`)
**Pertanyaan:** Consider the following function:
```python
def calculate_efficiency(output_power, input_power):
    if input_power == 0:
        return 0
    efficiency = (output_power / input_power) * 100
    return round(efficiency, 1)

result = calculate_efficiency(450, 500)
print(f'Efficiency: {result}%')
```
The output of the program is...
- **A.** `Efficiency: 90.0%`
- **B.** `Efficiency: 90%`
- **C.** `Efficiency: 0.9%`
- **D.** `Efficiency: 450%`
- **E.** `Efficiency: 0%`
- **Kunci Jawaban:** `A`
- **Pembahasan:** `(450 / 500) * 100 = 90.0`. `round(90.0, 1)` mempertahankan tipe `float` `90.0`, sehingga tercetak `Efficiency: 90.0%`.

### Soal 14 (`lambda` & `map()`)
**Pertanyaan:** The QC team wants to convert all resistance values from ohms to kilohms (divide by 1000) using `lambda` and `map`. The resistance data is stored in a list: `resistance = [4700, 10000, 2200, 33000]`. The most appropriate Python code is...
- **A.** `ohm_to_kohm = lambda r: r * 1000` / `result = list(map(ohm_to_kohm, resistance))`
- **B.** `ohm_to_kohm = lambda: r / 1000` / `result = list(map(ohm_to_kohm, resistance))`
- **C.** `ohm_to_kohm = lambda r: r / 1000` / `result = list(map(ohm_to_kohm, resistance))`
- **D.** `lambda ohm_to_kohm(r): r / 1000` / `result = map(resistance)`
- **E.** `ohm_to_kohm(r) = r / 1000` / `result = list(ohm_to_kohm, resistance)`
- **Kunci Jawaban:** `C`
- **Pembahasan:** Sintaks fungsi anonim yang benar adalah `lambda parameter: ekspresi` (`lambda r: r / 1000`), lalu diterapkan ke seluruh list melalui `list(map(ohm_to_kohm, resistance))`.

### Soal 15 (Object-Oriented Programming)
**Pertanyaan:** Consider the following `Conveyor` class:
```python
class Conveyor:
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
print(c1.running)
```
The output of the program is...
- **A.** `Conveyor K-01 running at 2.5 m/s` / `False`
- **B.** `Conveyor K-01 running at 2.5 m/s` / `True`
- **C.** `Speed exceeds the limit` / `False`
- **D.** `None` / `True`
- **E.** `AttributeError: 'Conveyor' object has no attribute 'run'`
- **Kunci Jawaban:** `B`
- **Pembahasan:** Saat `c1.run(2.5)` dipanggil, `2.5 <= 3.0` bernilai `True`, sehingga atribut `self.running` berubah menjadi `True` dan mengembalikan string status running. Baris berikutnya mencetak `True`.