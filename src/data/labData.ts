import type { LabExercise } from '../types/curriculum';

export const LAB_EXERCISES: LabExercise[] = [
  // MODUL 9
  {
    id: 'lab-m9-inclass',
    moduleNumber: 9,
    moduleTitle: 'Modul 9: Intro & Basic I/O',
    category: 'in-class',
    title: 'Personal Info Collector (5 Anggota Klub Komputer)',
    summary:
      'Meminta data 5 anggota baru klub komputer (full_name, nick_name, age, height), menampilkan ulang dalam kalimat lengkap, lalu menghitung rata-rata umur dan rata-rata tinggi badan kelima anggota.',
    requirements: [
      'Baca input full_name (str), nick_name (str), age (int), dan height (float) untuk 5 anggota.',
      'Tampilkan kalimat perkenalan lengkap untuk masing-masing anggota.',
      'Hitung dan tampilkan rata-rata umur serta rata-rata tinggi badan dari kelima anggota.',
    ],
    sampleInputs: [
      'Andi Wijaya', 'Andi', '19', '170.5',
      'Budi Santoso', 'Budi', '20', '175.0',
      'Citra Lestari', 'Citra', '18', '162.5',
      'Dewi Anggraini', 'Dewi', '19', '165.0',
      'Eko Prasetyo', 'Eko', '21', '178.0',
    ],
    starterCode: `# Lab Modul 9 (In-Class): Personal Info Collector
# Lengkapi kode untuk 5 anggota (atau gunakan loop jika sudah mahir!)

total_age = 0
total_height = 0.0

# Anggota 1
full_name_1 = input("Member 1 Full Name: ")
nick_name_1 = input("Member 1 Nickname: ")
age_1 = int(input("Member 1 Age: "))
height_1 = float(input("Member 1 Height (cm): "))
print(f"Hello, {full_name_1} ({nick_name_1}), age {age_1}, height {height_1} cm.")

# TODO: Lanjutkan untuk Anggota 2..5, lalu hitung rata-rata umur dan tinggi badan!
`,
    hints: [
      'Ingat bahwa fungsi input() selalu menghasilkan str. Gunakan int(input(...)) untuk age dan float(input(...)) untuk height.',
      'Karena baru Modul 9 (sebelum materi loop), kamu bisa menyimpan variabel terpisah atau menggunakan list kosong lalu menjumlahkannya.',
      'Rata-rata umur = total_age / 5, dan rata-rata tinggi = total_height / 5.',
    ],
    solutionCode: `total_age = 0
total_height = 0.0

for i in range(1, 6):
    print(f"--- Anggota {i} ---")
    full_name = input("Full Name: ")
    nick_name = input("Nick Name: ")
    age = int(input("Age: "))
    height = float(input("Height (cm): "))

    print(f"My name is {full_name} (call me {nick_name}), I am {age} years old and {height} cm tall.")
    total_age += age
    total_height += height

avg_age = total_age / 5
avg_height = total_height / 5

print("\\n=== Ringkasan 5 Anggota ===")
print(f"Rata-rata Umur   : {avg_age:.2f} tahun")
print(f"Rata-rata Tinggi : {avg_height:.2f} cm")`,
  },
  {
    id: 'lab-m9-hw',
    moduleNumber: 9,
    moduleTitle: 'Modul 9: Intro & Basic I/O',
    category: 'homework',
    title: 'House Data Tracker (6 Ruangan Rumah)',
    summary:
      'Mencatat data 6 ruangan rumah (2 kamar tidur, 1 kamar mandi, 1 ruang tamu, 1 dapur, 1 garasi) beserta dimensi numerik (length, width, height) dan daftar barang (list). Menghitung luas lantai (length * width) dan volume (length * width * height) tiap ruangan serta total keseluruhan rumah.',
    requirements: [
      'Definisikan data 6 ruangan: Bedroom 1, Bedroom 2, Bathroom, Living Room, Kitchen, dan Garage.',
      'Setiap ruangan memiliki dimensi numerik length, width, height (meter) dan daftar barang (list).',
      'Hitung dan cetak luas lantai dan volume tiap ruangan, serta total luas lantai dan total volume seluruh rumah.',
    ],
    starterCode: `# Lab Modul 9 (Homework): House Data Tracker
# Contoh struktur ruangan 1 (Kamar Tidur 1)
bedroom1_items = ["Kasur", "Lemari", "Meja Belajar"]
bedroom1_len, bedroom1_wid, bedroom1_hei = 4.0, 3.5, 3.0

# TODO: Lengkapi 5 ruangan lainnya (Bedroom 2, Bathroom, Living Room, Kitchen, Garage)
# Hitung luas = length * width, volume = length * width * height
# Tampilkan rincian tiap ruangan dan total keseluruhan rumah
`,
    hints: [
      'Gunakan tipe float untuk dimensi panjang, lebar, dan tinggi ruangan.',
      'Simpan daftar barang di dalam tanda kurung siku [...], misalnya ["Sofa", "TV", "Meja"].',
      'Tambahkan luas masing-masing dari ke-6 ruangan untuk mendapat total_area dan total_volume.',
    ],
    solutionCode: `rooms = [
    ("Bedroom 1", 4.0, 3.5, 3.0, ["Kasur", "Lemari", "Meja Belajar"]),
    ("Bedroom 2", 3.5, 3.0, 3.0, ["Kasur", "Rak Buku"]),
    ("Bathroom", 2.0, 1.5, 2.8, ["Shower", "Wastafel", "Kloset"]),
    ("Living Room", 5.0, 4.0, 3.2, ["Sofa", "Televisi", "Meja Tamu"]),
    ("Kitchen", 3.5, 3.0, 3.0, ["Kompor", "Kulkas", "Wastafel Dapur"]),
    ("Garage", 5.5, 3.0, 3.0, ["Mobil", "Sepeda", "Kotak Perkakas"]),
]

total_area = 0.0
total_volume = 0.0

for name, length, width, height, items in rooms:
    area = length * width
    volume = length * width * height
    total_area += area
    total_volume += volume
    print(f"{name:12} | Luas: {area:5.2f} m2 | Volume: {volume:6.2f} m3 | Barang: {items}")

print("-" * 65)
print(f"Total Luas Lantai Rumah : {total_area:.2f} m2")
print(f"Total Volume Rumah      : {total_volume:.2f} m3")`,
  },

  // MODUL 10
  {
    id: 'lab-m10-inclass',
    moduleNumber: 10,
    moduleTitle: 'Modul 10: Conditional Selection',
    category: 'in-class',
    title: 'Total Price Calculator (Furniture)',
    summary:
      'Menghitung pajak, ongkos kirim, diskon majemuk (and vs or), serta total biaya akhir pembelian furnitur berdasarkan input price dan weight.',
    requirements: [
      'Input: price (float/int) dan weight (kg).',
      'Pajak: >= 15_000_000 (10%), >= 10_000_000 (7.5%), < 10_000_000 (5%).',
      'Ongkir: >= 30 kg (Rp200.000), >= 20 kg (Rp150.000), < 20 kg (Rp100.000).',
      'Diskon: 5% jika price >= 20_000_000 and weight >= 40; 3% jika price >= 20_000_000 or weight >= 40; selain itu 0%.',
      'Tampilkan seluruh rincian dan total biaya akhir.',
    ],
    sampleInputs: ['22000000', '45'],
    starterCode: `# Lab Modul 10 (In-Class): Total Price Calculator (Furniture)
price = float(input("Masukkan harga barang (Rp): "))
weight = float(input("Masukkan berat barang (kg): "))

# TODO: Hitung tax_rate, shipping_cost, dan discount_rate
# Pastikan syarat AND dicek lebih dulu sebelum syarat OR!
`,
    hints: [
      'Susun elif dari batas tertinggi ke terendah: >= 15_000_000 terlebih dahulu, lalu >= 10_000_000, lalu else.',
      'Pada diskon, cek `price >= 20_000_000 and weight >= 40` di cabang if PERTAMA agar tidak tertangkap lebih dulu oleh cabang `or`.',
      'total_payment = price + tax - discount + shipping.',
    ],
    solutionCode: `price = float(input("Masukkan harga barang (Rp): "))
weight = float(input("Masukkan berat barang (kg): "))

# 1. Pajak
if price >= 15_000_000:
    tax_rate = 0.10
elif price >= 10_000_000:
    tax_rate = 0.075
else:
    tax_rate = 0.05

# 2. Ongkos kirim
if weight >= 30:
    shipping = 200_000
elif weight >= 20:
    shipping = 150_000
else:
    shipping = 100_000

# 3. Diskon (AND lebih spesifik sehingga wajib dicek lebih dulu!)
if price >= 20_000_000 and weight >= 40:
    discount_rate = 0.05
elif price >= 20_000_000 or weight >= 40:
    discount_rate = 0.03
else:
    discount_rate = 0.0

tax = price * tax_rate
discount = price * discount_rate
total = price + tax - discount + shipping

print("\\n=== Rincian Pembayaran Furnitur ===")
print(f"Harga Awal    : Rp{price:,.0f}")
print(f"Pajak ({tax_rate*100:.1f}%) : Rp{tax:,.0f}")
print(f"Diskon ({discount_rate*100:.0f}%)  : -Rp{discount:,.0f}")
print(f"Ongkos Kirim  : Rp{shipping:,.0f}")
print(f"Total Akhir   : Rp{total:,.0f}")`,
  },
  {
    id: 'lab-m10-hw',
    moduleNumber: 10,
    moduleTitle: 'Modul 10: Conditional Selection',
    category: 'homework',
    title: 'New Member Registration (Computing Club)',
    summary:
      'Validasi kelayakan pendaftar Computing Club (status == "student" dan age > 21), lalu validasi username (huruf pertama harus sama dengan full_name[0]) dan password (minimal 8 karakter).',
    requirements: [
      'Input full_name, status ("guest" / "student"), dan age (int).',
      'Syarat layak: status.lower() == "student" and age > 21.',
      'Jika layak, minta username (huruf pertama harus sama dengan full_name[0]) dan password (len(password) >= 8).',
      'Tampilkan pesan registrasi berhasil atau alasan penolakan yang jelas.',
    ],
    sampleInputs: ['Raka Pratama', 'student', '22', 'Raka_dev', 'rahasia123'],
    starterCode: `# Lab Modul 10 (Homework): New Member Registration
full_name = input("Full Name: ")
status = input("Status (guest/student): ")
age = int(input("Age: "))

# TODO: Cek kelayakan, lalu validasi username & password
`,
    hints: [
      'Gunakan .strip().lower() pada status agar input "Student" tetap valid.',
      'Gunakan full_name[0].lower() == username[0].lower() untuk memeriksa kecocokan huruf pertama.',
      'Gunakan len(password) >= 8 untuk memeriksa panjang password.',
    ],
    solutionCode: `full_name = input("Full Name: ").strip()
status = input("Status (guest/student): ").strip().lower()
age = int(input("Age: "))

if status == "student" and age > 21:
    print("Status layak! Silakan buat akun.")
    username = input("Username: ").strip()
    password = input("Password (min 8 karakter): ")

    if not username or username[0].lower() != full_name[0].lower():
        print(f"Registrasi gagal: Huruf pertama username harus sama dengan '{full_name[0]}'.")
    elif len(password) < 8:
        print("Registrasi gagal: Password minimal 8 karakter.")
    else:
        print(f"Selamat datang, {full_name}! Akun '{username}' berhasil didaftarkan.")
else:
    print("Maaf, Anda belum memenuhi syarat (wajib student dan usia > 21 tahun).")`,
  },

  // MODUL 11
  {
    id: 'lab-m11-inclass',
    moduleNumber: 11,
    moduleTitle: 'Modul 11: List, Tuple & Dict',
    category: 'in-class',
    title: 'Data Compiler and Comparator (List)',
    summary:
      'Mengumpulkan data 2 orang ke dalam 2 list (person1, person2) berisi first_name, last_name, birth_date, dan status, lalu membandingkan kecocokannya untuk menentukan apakah keduanya "destiny to be a best friend".',
    requirements: [
      'Input first_name, last_name, birth_date, dan status untuk orang pertama dan kedua, simpan ke person1 dan person2.',
      'Bandingkan huruf awal nama depan & nama belakang: keduanya cocok ("100% match"), salah satu ("50% match"), atau tidak cocok.',
      'Bandingkan tanggal lahir dan status, lalu cetak kesimpulan apakah keduanya "destiny to be a best friend".',
    ],
    sampleInputs: [
      'Andi', 'Saputra', '12-05-2005', 'student',
      'Ardi', 'Santoso', '12-05-2005', 'student',
    ],
    starterCode: `# Lab Modul 11 (In-Class): Data Compiler and Comparator
person1 = [
    input("Person 1 First Name: "),
    input("Person 1 Last Name: "),
    input("Person 1 Birth Date (DD-MM-YYYY): "),
    input("Person 1 Status: "),
]

person2 = [
    input("Person 2 First Name: "),
    input("Person 2 Last Name: "),
    input("Person 2 Birth Date (DD-MM-YYYY): "),
    input("Person 2 Status: "),
]

# TODO: Bandingkan huruf awal nama depan/belakang, birth_date, dan status
`,
    hints: [
      'Akses huruf awal first_name dengan person1[0][0].lower() == person2[0][0].lower().',
      'Akses last_name di indeks [1], birth_date di indeks [2], dan status di indeks [3].',
      'Jika nama depan/belakang cocok minimal 50% DAN (tanggal lahir sama atau status sama), nyatakan "destiny to be a best friend"!',
    ],
    solutionCode: `person1 = [
    input("Person 1 First Name: ").strip(),
    input("Person 1 Last Name: ").strip(),
    input("Person 1 Birth Date (DD-MM-YYYY): ").strip(),
    input("Person 1 Status: ").strip().lower(),
]

person2 = [
    input("Person 2 First Name: ").strip(),
    input("Person 2 Last Name: ").strip(),
    input("Person 2 Birth Date (DD-MM-YYYY): ").strip(),
    input("Person 2 Status: ").strip().lower(),
]

first_match = person1[0][0].lower() == person2[0][0].lower()
last_match = person1[1][0].lower() == person2[1][0].lower()

if first_match and last_match:
    name_score = "100% match"
elif first_match or last_match:
    name_score = "50% match"
else:
    name_score = "0% match"

same_birth = person1[2] == person2[2]
same_status = person1[3] == person2[3]

print("\\n=== Hasil Perbandingan ===")
print("Initial Name Match :", name_score)
print("Same Birth Date    :", same_birth)
print("Same Status        :", same_status)

if (first_match or last_match) and (same_birth or same_status):
    print("Conclusion: You two are destiny to be a best friend!")
else:
    print("Conclusion: Great acquaintances, keep getting to know each other!")`,
  },
  {
    id: 'lab-m11-hw',
    moduleNumber: 11,
    moduleTitle: 'Modul 11: List, Tuple & Dict',
    category: 'homework',
    title: 'Lucky Customer (Dictionary & random)',
    summary:
      'Menyimpan profil pelanggan dalam Dictionary, menetapkan "status" ("even customer" / "odd customer") dari tanggal lahir, membangkitkan angka acak 1..4, dan menentukan diskon 30% atau 0%.',
    requirements: [
      'Simpan name, date_of_birth (int), dan month_of_birth pelanggan dalam Dictionary.',
      'Tambahkan kunci "status": "even customer" jika date_of_birth genap, "odd customer" jika ganjil.',
      'Bangkitkan angka acak 1..4 dengan random.randint(1, 4).',
      'Jika paritas angka acak cocok dengan paritas tanggal lahir, tambahkan "discount": "30%", selain itu "0%".',
    ],
    sampleInputs: ['Nadia', '14', 'Mei'],
    starterCode: `import random

# Lab Modul 11 (Homework): Lucky Customer
customer = {
    "name": input("Nama pelanggan: "),
    "date_of_birth": int(input("Tanggal lahir (1-31): ")),
    "month_of_birth": input("Bulan lahir: "),
}

# TODO: Tambahkan kunci "status" & "discount" berdasarkan paritas random.randint(1, 4)
`,
    hints: [
      'Gunakan modulo % 2 == 0 untuk mengecek apakah angka genap.',
      'Simpan status: customer["status"] = "even customer" if customer["date_of_birth"] % 2 == 0 else "odd customer".',
      'Cek apakah (lucky_num % 2) == (customer["date_of_birth"] % 2).',
    ],
    solutionCode: `import random

customer = {
    "name": input("Nama pelanggan: ").strip(),
    "date_of_birth": int(input("Tanggal lahir (1-31): ")),
    "month_of_birth": input("Bulan lahir: ").strip(),
}

is_even_dob = customer["date_of_birth"] % 2 == 0
customer["status"] = "even customer" if is_even_dob else "odd customer"

lucky_num = random.randint(1, 4)
is_even_lucky = lucky_num % 2 == 0

if is_even_dob == is_even_lucky:
    customer["discount"] = "30%"
else:
    customer["discount"] = "0%"

print("\\nAngka undian acak (1..4):", lucky_num)
print("Data Pelanggan:", customer)`,
  },

  // MODUL 12
  {
    id: 'lab-m12-inclass',
    moduleNumber: 12,
    moduleTitle: 'Modul 12: Looping & Iteration',
    category: 'in-class',
    title: 'Savings Goal Simulator (Compound Monthly Interest)',
    summary:
      'Menghitung berapa bulan yang dibutuhkan untuk mencapai target tabungan Rp20.000.000 dari saldo awal Rp1.000.000 dengan bunga majemuk 0.05% per bulan dan setoran bulanan dari input.',
    requirements: [
      'Saldo awal Rp1.000.000, bunga bank 0.05% (0.0005) per bulan dari saldo saat ini, target Rp20.000.000.',
      'Minta input monthly_saving dari pengguna.',
      'Gunakan while balance < 20_000_000: untuk menghitung jumlah bulan dan menampilkan saldo tiap bulan.',
    ],
    sampleInputs: ['1500000'],
    starterCode: `# Lab Modul 12 (In-Class): Savings Goal Simulator
balance = 1_000_000.0
target = 20_000_000.0
interest_rate = 0.0005  # 0.05% per bulan
monthly_saving = float(input("Masukkan tabungan per bulan (Rp): "))

months = 0
# TODO: Gunakan while balance < target untuk menambah bunga + setoran bulanan
`,
    hints: [
      'Pastikan ada validasi jika monthly_saving <= 0 (atau bunga terlalu kecil) agar tidak infinite loop.',
      'Di dalam loop: months += 1, lalu tambahkan monthly_saving dan hitung bunga `balance = (balance + monthly_saving) * (1 + interest_rate)` (atau bunga dulu lalu setoran).',
      'Cetak saldo tiap bulan agar perkembangan tabungan terlihat jelas.',
    ],
    solutionCode: `balance = 1_000_000.0
target = 20_000_000.0
interest_rate = 0.0005  # 0.05% per bulan
monthly_saving = float(input("Masukkan tabungan per bulan (Rp): "))

if monthly_saving <= 0:
    print("Setoran bulanan harus lebih dari 0 agar target tercapai!")
else:
    months = 0
    while balance < target:
        months += 1
        balance = balance * (1 + interest_rate) + monthly_saving
        print(f"Bulan ke-{months:2d} | Saldo: Rp{balance:,.2f}")

    print("-" * 45)
    print(f"Target Rp{target:,.0f} tercapai dalam {months} bulan!")`,
  },
  {
    id: 'lab-m12-hw',
    moduleNumber: 12,
    moduleTitle: 'Modul 12: Looping & Iteration',
    category: 'homework',
    title: 'Student Grade Tracker (for & list)',
    summary:
      'Menanyakan jumlah siswa n, meminta nama serta 3 nilai (mid_term, final_exam, assignment) tiap siswa menggunakan for, menyimpan ke list, lalu menampilkan rata-rata tiap siswa dan rata-rata keseluruhan kelas.',
    requirements: [
      'Tanya jumlah siswa n (int).',
      'Gunakan perulangan for untuk membaca name, mid_term, final_exam, dan assignment.',
      'Simpan data ke dalam list, hitung rata-rata tiap siswa dan rata-rata keseluruhan kelas.',
    ],
    sampleInputs: ['2', 'Sinta', '85', '90', '88', 'Bima', '75', '80', '79'],
    starterCode: `# Lab Modul 12 (Homework): Student Grade Tracker
n = int(input("Jumlah siswa: "))
students = []

# TODO: Loop sebanyak n kali, simpan nama & 3 nilai, hitung rata-rata siswa dan kelas
`,
    hints: [
      'Kamu bisa menyimpan setiap siswa sebagai dictionary di dalam list students.',
      'Rata-rata siswa = (mid_term + final_exam + assignment) / 3.',
      'Jangan lupa lindungi pembagian rata-rata kelas jika n <= 0.',
    ],
    solutionCode: `n = int(input("Jumlah siswa: "))
students = []

for i in range(1, n + 1):
    print(f"\\n--- Siswa {i} ---")
    name = input("Nama siswa: ").strip()
    mid_term = float(input("Nilai Mid-Term: "))
    final_exam = float(input("Nilai Final Exam: "))
    assignment = float(input("Nilai Assignment: "))
    avg = (mid_term + final_exam + assignment) / 3
    students.append({
        "name": name,
        "mid": mid_term,
        "final": final_exam,
        "assign": assignment,
        "avg": avg,
    })

print("\\n=== Ringkasan Nilai Kelas ===")
if len(students) > 0:
    class_total = 0.0
    for s in students:
        class_total += s["avg"]
        print(f"{s['name']:15} | Mid: {s['mid']:5.1f} | Final: {s['final']:5.1f} | Tugas: {s['assign']:5.1f} | Rata-rata: {s['avg']:5.2f}")
    print("-" * 65)
    print(f"Rata-rata Keseluruhan Kelas: {class_total / len(students):.2f}")
else:
    print("Tidak ada data siswa.")`,
  },

  // MODUL 13
  {
    id: 'lab-m13-inclass',
    moduleNumber: 13,
    moduleTitle: 'Modul 13: Functions & Lambda',
    category: 'in-class',
    title: 'Savings Target Function',
    summary:
      'Mengubah studi kasus tabungan luar negeri (saldo awal Rp1.000.000, bunga 0.05%/bulan, target Rp20.000.000) menjadi fungsi Python yang menerima parameter monthly_saving dan mengembalikan jumlah bulan (return months).',
    requirements: [
      'Buat fungsi hitung_bulan_tabungan(monthly_saving, initial_balance=1_000_000, target=20_000_000, rate=0.0005).',
      'Kembalikan (return) jumlah bulan yang dibutuhkan.',
      'Uji fungsi dengan beberapa skenario setoran bulanan (misal Rp1.000.000, Rp1.500.000, Rp2.500.000).',
    ],
    starterCode: `# Lab Modul 13 (In-Class): Savings Target Function
def hitung_bulan_tabungan(monthly_saving, initial_balance=1_000_000, target=20_000_000, rate=0.0005):
    # TODO: Implementasikan loop while dan return jumlah bulan
    pass

for setoran in [1_000_000, 1_500_000, 2_500_000]:
    bulan = hitung_bulan_tabungan(setoran)
    print(f"Setoran Rp{setoran:,.0f}/bln -> {bulan} bulan")
`,
    hints: [
      'Gunakan default parameter agar fungsi tetap ringkas saat dipanggil hanya dengan monthly_saving.',
      'Tambahkan guard jika monthly_saving <= 0 maka kembalikan None atau -1.',
      'Pastikan menggunakan `return months` di akhir fungsi, bukan hanya `print()`.',
    ],
    solutionCode: `def hitung_bulan_tabungan(monthly_saving, initial_balance=1_000_000, target=20_000_000, rate=0.0005):
    if monthly_saving <= 0:
        return None
    balance = float(initial_balance)
    months = 0
    while balance < target:
        months += 1
        balance = balance * (1 + rate) + monthly_saving
    return months

for setoran in [1_000_000, 1_500_000, 2_500_000]:
    bulan = hitung_bulan_tabungan(setoran)
    print(f"Setoran Rp{setoran:,.0f}/bln -> Tercapai dalam {bulan} bulan")`,
  },
  {
    id: 'lab-m13-hw',
    moduleNumber: 13,
    moduleTitle: 'Modul 13: Functions & Lambda',
    category: 'homework',
    title: 'Modular Student Grade Tracker',
    summary:
      'Memecah program pelacak nilai siswa menjadi beberapa fungsi modular terpisah: input data ke list, hitung rata-rata siswa, cetak tabel ringkasan, dan hitung rata-rata kelas.',
    requirements: [
      'Buat fungsi `calculate_student_average(mid, final, assign)` yang mengembalikan rata-rata.',
      'Buat fungsi `collect_students(n)` yang membaca input dan mengembalikan list data siswa.',
      'Buat fungsi `calculate_class_average(students)` yang mengembalikan rata-rata kelas.',
      'Buat fungsi `print_summary(students)` untuk mencetak tabel ringkasan.',
    ],
    sampleInputs: ['2', 'Alya', '88', '92', '90', 'Rafi', '76', '82', '80'],
    starterCode: `# Lab Modul 13 (Homework): Modular Student Grade Tracker

def calculate_student_average(mid, final, assign):
    # TODO
    pass

def collect_students(n):
    # TODO
    pass

def calculate_class_average(students):
    # TODO
    pass

def print_summary(students):
    # TODO
    pass

jumlah = int(input("Jumlah siswa: "))
data = collect_students(jumlah)
print_summary(data)
`,
    hints: [
      'Pisahkan tanggung jawab tiap fungsi: fungsi perhitungan tidak perlu mencetak ke layar, cukup return nilainya.',
      'Fungsi `print_summary` memanggil `calculate_class_average(students)` untuk menampilkan skor kelas.',
      'Jaga agar semua fungsi didefinisikan di atas sebelum kode pemanggilan di bawah.',
    ],
    solutionCode: `def calculate_student_average(mid, final, assign):
    return round((mid + final + assign) / 3, 2)

def collect_students(n):
    students = []
    for i in range(1, n + 1):
        print(f"--- Input Siswa {i} ---")
        name = input("Nama: ").strip()
        mid = float(input("Mid-Term: "))
        final = float(input("Final Exam: "))
        assign = float(input("Assignment: "))
        students.append({
            "name": name,
            "mid": mid,
            "final": final,
            "assign": assign,
            "avg": calculate_student_average(mid, final, assign),
        })
    return students

def calculate_class_average(students):
    if not students:
        return 0.0
    total = sum(s["avg"] for s in students)
    return round(total / len(students), 2)

def print_summary(students):
    print("\\n=== Laporan Nilai Mahasiswa ===")
    for s in students:
        print(f"{s['name']:15} | Avg: {s['avg']:6.2f}")
    print("-" * 35)
    print(f"Rata-rata Kelas : {calculate_class_average(students):.2f}")

jumlah = int(input("Jumlah siswa: "))
data = collect_students(jumlah)
print_summary(data)`,
  },

  // MODUL 14 (CAPSTONE OOP)
  {
    id: 'lab-m14-inclass',
    moduleNumber: 14,
    moduleTitle: 'Modul 14: Object-Oriented Programming',
    category: 'in-class',
    isCapstone: true,
    title: 'Capstone OOP: University Student Simulator',
    summary:
      'Simulasi objek mahasiswa dengan class Student (atribut name, npm, grade awal 50), method penambah & pengurang nilai, method cheat(), serta menu interaktif berbasis while loop (1..8).',
    requirements: [
      'Buat class Student dengan atribut name, npm, dan grade (nilai awal 50).',
      'Method penambah nilai: come_to_class() (+5), self_study() (+5), doing_assignment() (+10), practice() (+10).',
      'Method pengurang nilai: play_game() (-10), watching_movie() (-10).',
      'Method khusus cheat() yang langsung mengubah self.grade = 0.',
      'Bungkus dalam menu interaktif berbasis while loop (pilihan 1..8, 8 untuk keluar).',
    ],
    sampleInputs: ['Budi Hartono', '2026001', '1', '3', '5', '8'],
    starterCode: `# Capstone OOP (Modul 14 In-Class): University Student Simulator
class Student:
    def __init__(self, name, npm):
        self.name = name
        self.npm = npm
        self.grade = 50

    def come_to_class(self):
        self.grade = min(100, self.grade + 5)
        print(f"[+5] Hadir di kelas! Grade: {self.grade}")

    # TODO: Lengkapi self_study, doing_assignment, practice, play_game, watching_movie, dan cheat!

name = input("Nama Mahasiswa: ")
npm = input("NPM: ")
mhs = Student(name, npm)

while True:
    print("\\n1. Come to Class (+5) | 2. Self Study (+5) | 3. Doing Assignment (+10)")
    print("4. Practice (+10)     | 5. Play Game (-10) | 6. Watching Movie (-10)")
    print("7. Cheat (=0)         | 8. Exit")
    choice = input("Pilih aksi (1-8): ")
    if choice == "8":
        print(f"Simulasi selesai. Nilai akhir {mhs.name}: {mhs.grade}")
        break
    elif choice == "1":
        mhs.come_to_class()
    # TODO: Hubungkan pilihan 2..7
`,
    hints: [
      'Gunakan min(100, self.grade + poin) dan max(0, self.grade - poin) agar nilai selalu berada di rentang 0..100.',
      'Pada method cheat(self), langsung tetapkan self.grade = 0 dan cetak peringatan.',
      'Menu interaktif menggunakan while True dengan kondisi break saat pengguna memilih "8".',
    ],
    solutionCode: `class Student:
    def __init__(self, name, npm):
        self.name = name
        self.npm = npm
        self.grade = 50

    def come_to_class(self):
        self.grade = min(100, self.grade + 5)
        print(f"[+5] {self.name} hadir di kelas. Grade: {self.grade}")

    def self_study(self):
        self.grade = min(100, self.grade + 5)
        print(f"[+5] {self.name} belajar mandiri. Grade: {self.grade}")

    def doing_assignment(self):
        self.grade = min(100, self.grade + 10)
        print(f"[+10] {self.name} mengerjakan tugas. Grade: {self.grade}")

    def practice(self):
        self.grade = min(100, self.grade + 10)
        print(f"[+10] {self.name} berlatih coding. Grade: {self.grade}")

    def play_game(self):
        self.grade = max(0, self.grade - 10)
        print(f"[-10] {self.name} terlalu lama bermain game. Grade: {self.grade}")

    def watching_movie(self):
        self.grade = max(0, self.grade - 10)
        print(f"[-10] {self.name} menonton film. Grade: {self.grade}")

    def cheat(self):
        self.grade = 0
        print(f"[PELANGGARAN] {self.name} ketahuan menyontek! Grade direset ke {self.grade}.")

name = input("Nama Mahasiswa: ")
npm = input("NPM: ")
mhs = Student(name, npm)
print(f"Simulasi dimulai untuk {mhs.name} (NPM: {mhs.npm}) | Grade awal: {mhs.grade}")

while True:
    print("\\n--- Menu Aktivitas Mahasiswa ---")
    print("1. Come to Class (+5)   2. Self Study (+5)    3. Doing Assignment (+10)")
    print("4. Practice (+10)       5. Play Game (-10)    6. Watching Movie (-10)")
    print("7. Cheat (Grade = 0)    8. Exit")
    choice = input("Pilih menu (1-8): ").strip()

    if choice == "1":
        mhs.come_to_class()
    elif choice == "2":
        mhs.self_study()
    elif choice == "3":
        mhs.doing_assignment()
    elif choice == "4":
        mhs.practice()
    elif choice == "5":
        mhs.play_game()
    elif choice == "6":
        mhs.watching_movie()
    elif choice == "7":
        mhs.cheat()
    elif choice == "8":
        print(f"\\nSimulasi selesai! Nilai akhir {mhs.name} ({mhs.npm}): {mhs.grade}")
        break
    else:
        print("Pilihan tidak valid, silakan masukkan 1-8.")`,
  },
  {
    id: 'lab-m14-hw',
    moduleNumber: 14,
    moduleTitle: 'Modul 14: Object-Oriented Programming',
    category: 'homework',
    isCapstone: true,
    title: 'Capstone OOP: Vehicle Management System (Inheritance)',
    summary:
      'Membangun hierarki OOP dengan base class Vehicle (vehicle_id, brand, model, mileage, fuel_level) dan minimal 2 derived classes (Car, Truck, atau Motorcycle) menggunakan super().__init__(...) dengan atribut dan method unik masing-masing.',
    requirements: [
      'Buat base class Vehicle dengan atribut vehicle_id, brand, model, mileage, dan fuel_level serta method drive(distance) dan refuel(amount).',
      'Buat minimal 2 derived classes (misal Car dan Truck) yang mewarisi Vehicle lewat super().__init__(...).',
      'Tambahkan atribut & method unik pada tiap child class serta demonstrasikan instansiasi dan pemanggilannya.',
    ],
    starterCode: `# Capstone OOP (Modul 14 Homework): Vehicle Management System
class Vehicle:
    def __init__(self, vehicle_id, brand, model, mileage=0, fuel_level=100):
        self.vehicle_id = vehicle_id
        self.brand = brand
        self.model = model
        self.mileage = mileage
        self.fuel_level = fuel_level

    def drive(self, distance):
        # TODO: Kurangi bahan bakar & tambah mileage
        pass

    def refuel(self, amount):
        # TODO: Tambah fuel_level maksimal 100
        pass

# TODO: Buat class Car(Vehicle) dan class Truck(Vehicle) dengan super().__init__()
`,
    hints: [
      'Di dalam Car.__init__(self, ..., num_doors), panggil super().__init__(vehicle_id, brand, model, mileage, fuel_level) terlebih dahulu.',
      'Di dalam Truck.__init__(self, ..., max_load_ton), panggil super().__init__(...) lalu simpan self.max_load_ton dan buat method load_cargo(weight).',
      'Anda juga dapat melakukan method overriding pada info() atau drive(distance) sesuai konsumsi BBM tiap jenis kendaraan.',
    ],
    solutionCode: `class Vehicle:
    def __init__(self, vehicle_id, brand, model, mileage=0, fuel_level=100):
        self.vehicle_id = vehicle_id
        self.brand = brand
        self.model = model
        self.mileage = mileage
        self.fuel_level = fuel_level

    def drive(self, distance):
        fuel_needed = distance * 0.1
        if fuel_needed > self.fuel_level:
            return f"[{self.vehicle_id}] BBM tidak cukup untuk menempuh {distance} km!"
        self.mileage += distance
        self.fuel_level -= fuel_needed
        return f"[{self.vehicle_id}] Melaju {distance} km. Total jarak: {self.mileage} km, Sisa BBM: {self.fuel_level:.1f}%"

    def refuel(self, amount):
        self.fuel_level = min(100, self.fuel_level + amount)
        return f"[{self.vehicle_id}] Isi ulang +{amount}%. BBM saat ini: {self.fuel_level:.1f}%"


class Car(Vehicle):
    def __init__(self, vehicle_id, brand, model, num_doors, mileage=0, fuel_level=100):
        super().__init__(vehicle_id, brand, model, mileage, fuel_level)
        self.num_doors = num_doors
        self.ac_on = False

    def toggle_ac(self):
        self.ac_on = not self.ac_on
        status = "MENYALA" if self.ac_on else "MATI"
        return f"Mobil {self.brand} {self.model} ({self.num_doors} pintu): AC {status}"


class Truck(Vehicle):
    def __init__(self, vehicle_id, brand, model, max_load_ton, mileage=0, fuel_level=100):
        super().__init__(vehicle_id, brand, model, mileage, fuel_level)
        self.max_load_ton = max_load_ton
        self.current_load = 0

    def load_cargo(self, weight_ton):
        if self.current_load + weight_ton > self.max_load_ton:
            return f"Truk {self.brand}: Muatan melebihi kapasitas maksimal {self.max_load_ton} ton!"
        self.current_load += weight_ton
        return f"Truk {self.brand}: Muatan bertambah {weight_ton} ton (Total: {self.current_load}/{self.max_load_ton} ton)"

    def drive(self, distance):
        # Override: truk mengonsumsi BBM lebih boros (0.25% per km)
        fuel_needed = distance * 0.25
        if fuel_needed > self.fuel_level:
            return f"[{self.vehicle_id}] BBM Truk tidak cukup untuk {distance} km!"
        self.mileage += distance
        self.fuel_level -= fuel_needed
        return f"[{self.vehicle_id}] Truk mengangkut {self.current_load} ton sejauh {distance} km. Sisa BBM: {self.fuel_level:.1f}%"


car1 = Car("CAR-01", "Toyota", "Corolla", num_doors=4, fuel_level=80)
truck1 = Truck("TRK-09", "Hino", "Ranger", max_load_ton=12, fuel_level=90)

print(car1.toggle_ac())
print(car1.drive(120))
print(car1.refuel(15))
print()
print(truck1.load_cargo(8))
print(truck1.load_cargo(6))
print(truck1.drive(100))`,
  },
];
