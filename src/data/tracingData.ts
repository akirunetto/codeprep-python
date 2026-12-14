import type { TracingCase } from '../types/curriculum';

export const TRACING_BY_MODULE: Record<string, TracingCase[]> = {
  'modul-9': [
    {
      id: 'trace-m9-pemdas',
      title: 'Operator Pembagian (//, %, /) & PEMDAS',
      description:
        'Amati perbedaan pembagian bulat (//), sisa bagi (%), pembagian desimal (/), dan efek tanda kurung pada PEMDAS.',
      isExamPattern: true,
      question: 'Tebak apa yang tercetak oleh baris print() terakhir!',
      expectedOutput: '3 2 3.4',
      logicSummary:
        '17 // 5 menghasilkan 3 (bulat ke bawah), 17 % 5 menghasilkan 2 (sisa bagi), dan 17 / 5 selalu menghasilkan float 3.4.',
      lines: [
        'a = 17',
        'b = 5',
        'tanpa_kurung = 2 + 4 * 6 / 2',
        'dengan_kurung = (2 + 4) * 6 / 2',
        'print(a // b, a % b, a / b)',
      ],
      steps: [
        {
          line: 1,
          variables: [{ name: 'a', value: '17', type: 'int', changed: true }],
          output: [],
          note: 'Variabel a diisi bilangan bulat (int) 17.',
        },
        {
          line: 2,
          variables: [
            { name: 'a', value: '17', type: 'int' },
            { name: 'b', value: '5', type: 'int', changed: true },
          ],
          output: [],
          note: 'Variabel b diisi bilangan bulat (int) 5.',
        },
        {
          line: 3,
          variables: [
            { name: 'a', value: '17', type: 'int' },
            { name: 'b', value: '5', type: 'int' },
            { name: 'tanpa_kurung', value: '14.0', type: 'float', changed: true },
          ],
          output: [],
          note: 'PEMDAS: 4 * 6 = 24, lalu 24 / 2 = 12.0, lalu 2 + 12.0 = 14.0 (bertipe float karena ada /).',
        },
        {
          line: 4,
          variables: [
            { name: 'a', value: '17', type: 'int' },
            { name: 'b', value: '5', type: 'int' },
            { name: 'tanpa_kurung', value: '14.0', type: 'float' },
            { name: 'dengan_kurung', value: '18.0', type: 'float', changed: true },
          ],
          output: [],
          note: 'Tanda kurung dihitung paling awal: (2 + 4) = 6, lalu 6 * 6 = 36, lalu 36 / 2 = 18.0.',
        },
        {
          line: 5,
          variables: [
            { name: 'a', value: '17', type: 'int' },
            { name: 'b', value: '5', type: 'int' },
            { name: 'tanpa_kurung', value: '14.0', type: 'float' },
            { name: 'dengan_kurung', value: '18.0', type: 'float' },
          ],
          output: ['3 2 3.4'],
          note: '17 // 5 = 3 (floor), 17 % 5 = 2 (modulo), 17 / 5 = 3.4 (true division). Koma pada print() memberi spasi otomatis.',
        },
      ],
    },
    {
      id: 'trace-m9-input-cast',
      title: 'Alur input() & Typecasting float()',
      description:
        'Telusuri bagaimana nilai teks (str) dari input() berubah menjadi float sebelum dihitung sebagai luas segitiga.',
      question: 'Jika input base = "10" dan height = "6", berapa hasil triangle_area?',
      expectedOutput: 'The area of the triangle is equal to 30.0',
      logicSummary:
        'input() mengembalikan str "10" dan "6", lalu float() mengonversinya menjadi 10.0 dan 6.0 sehingga 10.0 * 6.0 / 2 = 30.0.',
      lines: [
        'raw_base = "10"   # simulasi input()',
        'base = float(raw_base)',
        'height_tri = float("6")',
        'triangle_area = base * height_tri / 2',
        'print("The area of the triangle is equal to", triangle_area)',
      ],
      steps: [
        {
          line: 1,
          variables: [{ name: 'raw_base', value: '"10"', type: 'str', changed: true }],
          output: [],
          note: 'input() selalu mengembalikan str ("10"), belum bisa langsung dikalikan dengan float.',
        },
        {
          line: 2,
          variables: [
            { name: 'raw_base', value: '"10"', type: 'str' },
            { name: 'base', value: '10.0', type: 'float', changed: true },
          ],
          output: [],
          note: 'Typecasting float("10") mengubah teks menjadi bilangan desimal 10.0.',
        },
        {
          line: 3,
          variables: [
            { name: 'raw_base', value: '"10"', type: 'str' },
            { name: 'base', value: '10.0', type: 'float' },
            { name: 'height_tri', value: '6.0', type: 'float', changed: true },
          ],
          output: [],
          note: 'Typecasting float("6") menghasilkan 6.0.',
        },
        {
          line: 4,
          variables: [
            { name: 'raw_base', value: '"10"', type: 'str' },
            { name: 'base', value: '10.0', type: 'float' },
            { name: 'height_tri', value: '6.0', type: 'float' },
            { name: 'triangle_area', value: '30.0', type: 'float', changed: true },
          ],
          output: [],
          note: 'Menghitung 10.0 * 6.0 / 2 = 30.0 dan menyimpannya ke triangle_area.',
        },
        {
          line: 5,
          variables: [
            { name: 'raw_base', value: '"10"', type: 'str' },
            { name: 'base', value: '10.0', type: 'float' },
            { name: 'height_tri', value: '6.0', type: 'float' },
            { name: 'triangle_area', value: '30.0', type: 'float' },
          ],
          output: ['The area of the triangle is equal to 30.0'],
          note: 'print() menggabungkan teks dan nilai float 30.0 ke layar.',
        },
      ],
    },
  ],

  'modul-10': [
    {
      id: 'trace-m10-rpm',
      title: 'Percabangan Bertingkat if - elif - else (Motor RPM)',
      description:
        'Amati bagaimana Python mengevaluasi kondisi dari atas ke bawah dan langsung keluar setelah cabang True pertama ditemukan.',
      isExamPattern: true,
      question: 'Dengan rpm = 2800, cabang mana yang dijalankan dan apa outputnya?',
      expectedOutput: 'HIGH',
      logicSummary:
        '2800 < 1000 (False), 2800 < 2000 (False), 2800 < 3000 (True) -> mencetak HIGH lalu melompati blok else.',
      lines: [
        'rpm = 2800',
        'if rpm < 1000:',
        '    print("LOW")',
        'elif rpm < 2000:',
        '    print("MEDIUM")',
        'elif rpm < 3000:',
        '    print("HIGH")',
        'else:',
        '    print("CRITICAL")',
      ],
      steps: [
        {
          line: 1,
          variables: [{ name: 'rpm', value: '2800', type: 'int', changed: true }],
          output: [],
          note: 'Variabel rpm diinisialisasi dengan nilai 2800.',
        },
        {
          line: 2,
          variables: [{ name: 'rpm', value: '2800', type: 'int' }],
          output: [],
          note: 'Cek kondisi 1: apakah 2800 < 1000? False -> lewati baris 3, lanjut ke elif.',
        },
        {
          line: 4,
          variables: [{ name: 'rpm', value: '2800', type: 'int' }],
          output: [],
          note: 'Cek kondisi 2: apakah 2800 < 2000? False -> lewati baris 5, lanjut ke elif berikutnya.',
        },
        {
          line: 6,
          variables: [{ name: 'rpm', value: '2800', type: 'int' }],
          output: [],
          note: 'Cek kondisi 3: apakah 2800 < 3000? True! Masuk ke blok baris 7.',
        },
        {
          line: 7,
          variables: [{ name: 'rpm', value: '2800', type: 'int' }],
          output: ['HIGH'],
          note: 'Mencetak "HIGH", lalu seluruh blok if-elif-else selesai (else tidak dicek).',
        },
      ],
    },
    {
      id: 'trace-m10-logic',
      title: 'Evaluasi Operator Logika and vs or',
      description:
        'Bandingkan hasil pengecekan syarat gabungan AND (kedua wajib True) dengan OR (minimal satu True).',
      question: 'Jika uas = 75 dan uts = 60, pesan apa saja yang tercetak?',
      expectedOutput: 'Gagal AND | Lulus OR',
      logicSummary:
        'uas > 70 (True) and uts > 70 (False) menghasilkan False. Sedangkan True or False menghasilkan True.',
      lines: [
        'uas = 75',
        'uts = 60',
        'if uas > 70 and uts > 70:',
        '    print("Lulus AND")',
        'else:',
        '    print("Gagal AND")',
        'if uas > 70 or uts > 70:',
        '    print("Lulus OR")',
      ],
      steps: [
        {
          line: 1,
          variables: [{ name: 'uas', value: '75', type: 'int', changed: true }],
          output: [],
          note: 'Variabel uas diisi 75.',
        },
        {
          line: 2,
          variables: [
            { name: 'uas', value: '75', type: 'int' },
            { name: 'uts', value: '60', type: 'int', changed: true },
          ],
          output: [],
          note: 'Variabel uts diisi 60.',
        },
        {
          line: 3,
          variables: [
            { name: 'uas', value: '75', type: 'int' },
            { name: 'uts', value: '60', type: 'int' },
          ],
          output: [],
          note: 'Evaluasi AND: (75 > 70) adalah True, (60 > 70) adalah False -> True and False = False.',
        },
        {
          line: 6,
          variables: [
            { name: 'uas', value: '75', type: 'int' },
            { name: 'uts', value: '60', type: 'int' },
          ],
          output: ['Gagal AND'],
          note: 'Masuk ke cabang else dan mencetak "Gagal AND".',
        },
        {
          line: 7,
          variables: [
            { name: 'uas', value: '75', type: 'int' },
            { name: 'uts', value: '60', type: 'int' },
          ],
          output: ['Gagal AND'],
          note: 'Evaluasi OR: (75 > 70) adalah True -> karena sudah True, syarat OR terpenuhi!',
        },
        {
          line: 8,
          variables: [
            { name: 'uas', value: '75', type: 'int' },
            { name: 'uts', value: '60', type: 'int' },
          ],
          output: ['Gagal AND', 'Lulus OR'],
          note: 'Mencetak "Lulus OR".',
        },
      ],
    },
  ],

  'modul-11': [
    {
      id: 'trace-m11-list',
      title: 'List Slicing & Method Mutation (append, insert, pop)',
      description:
        'Pantau perubahan isi list langkah demi langkah saat melakukan slicing [1:4], append, insert, remove, dan pop.',
      isExamPattern: true,
      question: 'Apa output slicing data[1:4], data[-1], dan isi akhir myData?',
      expectedOutput: "[10, 15, 20] | 30 | ['Ferro', 38]",
      logicSummary:
        'data[1:4] mengambil indeks 1, 2, 3 (indeks 4 tidak ikut). data[-1] mengambil elemen terakhir (30).',
      lines: [
        'data = [5, 10, 15, 20, 25, 30]',
        'print(data[1:4])',
        'print(data[-1])',
        'myData = ["Ferro", 38]',
        'myData.append("Male")',
        'myData.insert(1, "ID")',
        'myData.remove("ID")',
        'myData.pop()',
      ],
      steps: [
        {
          line: 1,
          variables: [{ name: 'data', value: '[5, 10, 15, 20, 25, 30]', type: 'list', changed: true }],
          output: [],
          note: 'List data berisi 6 elemen dengan indeks 0..5 (atau -6..-1).',
        },
        {
          line: 2,
          variables: [{ name: 'data', value: '[5, 10, 15, 20, 25, 30]', type: 'list' }],
          output: ['[10, 15, 20]'],
          note: 'Slicing data[1:4] mengambil elemen indeks 1, 2, 3 (indeks stop 4 tidak diikutkan).',
        },
        {
          line: 3,
          variables: [{ name: 'data', value: '[5, 10, 15, 20, 25, 30]', type: 'list' }],
          output: ['[10, 15, 20]', '30'],
          note: 'Indeks negatif data[-1] mengambil elemen paling akhir yaitu 30.',
        },
        {
          line: 4,
          variables: [
            { name: 'data', value: '[5, 10, 15, 20, 25, 30]', type: 'list' },
            { name: 'myData', value: '["Ferro", 38]', type: 'list', changed: true },
          ],
          output: ['[10, 15, 20]', '30'],
          note: 'Membuat list myData baru (mutable).',
        },
        {
          line: 5,
          variables: [
            { name: 'data', value: '[5, 10, 15, 20, 25, 30]', type: 'list' },
            { name: 'myData', value: '["Ferro", 38, "Male"]', type: 'list', changed: true },
          ],
          output: ['[10, 15, 20]', '30'],
          note: 'append("Male") menambahkan elemen baru di posisi paling belakang.',
        },
        {
          line: 6,
          variables: [
            { name: 'data', value: '[5, 10, 15, 20, 25, 30]', type: 'list' },
            { name: 'myData', value: '["Ferro", "ID", 38, "Male"]', type: 'list', changed: true },
          ],
          output: ['[10, 15, 20]', '30'],
          note: 'insert(1, "ID") menyisipkan "ID" tepat di indeks 1 dan menggeser sisanya ke kanan.',
        },
        {
          line: 7,
          variables: [
            { name: 'data', value: '[5, 10, 15, 20, 25, 30]', type: 'list' },
            { name: 'myData', value: '["Ferro", 38, "Male"]', type: 'list', changed: true },
          ],
          output: ['[10, 15, 20]', '30'],
          note: 'remove("ID") menghapus kemunculan pertama nilai "ID".',
        },
        {
          line: 8,
          variables: [
            { name: 'data', value: '[5, 10, 15, 20, 25, 30]', type: 'list' },
            { name: 'myData', value: '["Ferro", 38]', type: 'list', changed: true },
          ],
          output: ['[10, 15, 20]', '30'],
          note: 'pop() tanpa indeks menghapus elemen paling terakhir ("Male").',
        },
      ],
    },
    {
      id: 'trace-m11-dict-tuple',
      title: 'Dictionary Update & Tuple Unpacking',
      description:
        'Telusuri perubahan key-value di Dictionary sensor serta unpacking Tuple point (dan mengapa point[0] = 4.0 memicu TypeError).',
      isExamPattern: true,
      question: 'Apa output baris print() sebelum baris point[0] = 4.0 error?',
      expectedOutput: '92 1500 | X=3.5, Y=7.2, Z=1.0',
      logicSummary:
        'Dictionary bersifat mutable sehingga temperature dan rpm bisa diperbarui. Tuple bisa di-unpack ke x, y, z tetapi immutable.',
      lines: [
        'sensor = {"temperature": 85, "rpm": 1450}',
        'sensor["temperature"] = 92',
        'sensor["rpm"] = sensor["rpm"] + 50',
        'print(sensor["temperature"], sensor["rpm"])',
        'point = (3.5, 7.2, 1.0)',
        'x, y, z = point',
        'print(f"X={x}, Y={y}, Z={z}")',
        '# point[0] = 4.0  -> TypeError!',
      ],
      steps: [
        {
          line: 1,
          variables: [
            { name: 'sensor', value: '{"temperature": 85, "rpm": 1450}', type: 'dict', changed: true },
          ],
          output: [],
          note: 'Dictionary sensor dibuat dengan 2 pasang key-value.',
        },
        {
          line: 2,
          variables: [
            { name: 'sensor', value: '{"temperature": 92, "rpm": 1450}', type: 'dict', changed: true },
          ],
          output: [],
          note: 'Nilai key "temperature" diubah dari 85 menjadi 92.',
        },
        {
          line: 3,
          variables: [
            { name: 'sensor', value: '{"temperature": 92, "rpm": 1500}', type: 'dict', changed: true },
          ],
          output: [],
          note: 'Nilai "rpm" dibaca (1450), ditambah 50, lalu disimpan kembali sebagai 1500.',
        },
        {
          line: 4,
          variables: [
            { name: 'sensor', value: '{"temperature": 92, "rpm": 1500}', type: 'dict' },
          ],
          output: ['92 1500'],
          note: 'Mencetak nilai terbaru dari dictionary: 92 1500.',
        },
        {
          line: 5,
          variables: [
            { name: 'sensor', value: '{"temperature": 92, "rpm": 1500}', type: 'dict' },
            { name: 'point', value: '(3.5, 7.2, 1.0)', type: 'tuple', changed: true },
          ],
          output: ['92 1500'],
          note: 'Tuple point (immutable) dibuat dengan 3 koordinat.',
        },
        {
          line: 6,
          variables: [
            { name: 'point', value: '(3.5, 7.2, 1.0)', type: 'tuple' },
            { name: 'x', value: '3.5', type: 'float', changed: true },
            { name: 'y', value: '7.2', type: 'float', changed: true },
            { name: 'z', value: '1.0', type: 'float', changed: true },
          ],
          output: ['92 1500'],
          note: 'Tuple unpacking memecah 3 elemen point ke dalam variabel x, y, z.',
        },
        {
          line: 7,
          variables: [
            { name: 'point', value: '(3.5, 7.2, 1.0)', type: 'tuple' },
            { name: 'x', value: '3.5', type: 'float' },
            { name: 'y', value: '7.2', type: 'float' },
            { name: 'z', value: '1.0', type: 'float' },
          ],
          output: ['92 1500', 'X=3.5, Y=7.2, Z=1.0'],
          note: 'f-string mencetak "X=3.5, Y=7.2, Z=1.0". Jika baris 8 dijalankan tanpa komentar, langsung muncul TypeError!',
        },
      ],
    },
  ],

  'modul-12': [
    {
      id: 'trace-m12-while',
      title: 'while Loop & Modulo Bilangan Genap (1..5)',
      description:
        'Telusuri nilai n dan total pada setiap putaran while loop hingga n mencapai 6.',
      isExamPattern: true,
      question: 'Berapa nilai akhir variabel total yang dicetak?',
      expectedOutput: '6',
      logicSummary:
        'Loop berjalan untuk n = 1, 2, 3, 4, 5. Hanya n = 2 dan n = 4 yang memenuhi n % 2 == 0, sehingga total = 2 + 4 = 6.',
      lines: [
        'n = 1',
        'total = 0',
        'while n <= 5:',
        '    if n % 2 == 0:',
        '        total += n',
        '    n += 1',
        'print(total)',
      ],
      steps: [
        {
          line: 1,
          variables: [{ name: 'n', value: '1', type: 'int', changed: true }],
          output: [],
          note: 'Inisialisasi counter n = 1.',
        },
        {
          line: 2,
          variables: [
            { name: 'n', value: '1', type: 'int' },
            { name: 'total', value: '0', type: 'int', changed: true },
          ],
          output: [],
          note: 'Inisialisasi akumulator total = 0.',
        },
        {
          line: 4,
          variables: [
            { name: 'n', value: '1', type: 'int' },
            { name: 'total', value: '0', type: 'int' },
          ],
          output: [],
          note: 'Iterasi 1 (n=1 <= 5 True): 1 % 2 == 1 (False), jadi total tidak bertambah.',
        },
        {
          line: 6,
          variables: [
            { name: 'n', value: '2', type: 'int', changed: true },
            { name: 'total', value: '0', type: 'int' },
          ],
          output: [],
          note: 'Update counter: n naik menjadi 2.',
        },
        {
          line: 5,
          variables: [
            { name: 'n', value: '2', type: 'int' },
            { name: 'total', value: '2', type: 'int', changed: true },
          ],
          output: [],
          note: 'Iterasi 2 (n=2): 2 % 2 == 0 (True)! total = 0 + 2 = 2.',
        },
        {
          line: 6,
          variables: [
            { name: 'n', value: '3', type: 'int', changed: true },
            { name: 'total', value: '2', type: 'int' },
          ],
          output: [],
          note: 'n naik menjadi 3. Pada iterasi 3, 3 % 2 == 1 (False), lalu n naik menjadi 4.',
        },
        {
          line: 5,
          variables: [
            { name: 'n', value: '4', type: 'int', changed: true },
            { name: 'total', value: '6', type: 'int', changed: true },
          ],
          output: [],
          note: 'Iterasi 4 (n=4): 4 % 2 == 0 (True)! total = 2 + 4 = 6.',
        },
        {
          line: 6,
          variables: [
            { name: 'n', value: '6', type: 'int', changed: true },
            { name: 'total', value: '6', type: 'int' },
          ],
          output: [],
          note: 'Setelah n=5 (ganjil, total tetap 6), n += 1 membuat n = 6. Cek while 6 <= 5 adalah False -> keluar loop!',
        },
        {
          line: 7,
          variables: [
            { name: 'n', value: '6', type: 'int' },
            { name: 'total', value: '6', type: 'int' },
          ],
          output: ['6'],
          note: 'Mencetak hasil akhir total yaitu 6.',
        },
      ],
    },
    {
      id: 'trace-m12-for',
      title: 'for Loop Menghitung Stok Habis (Stock = 0)',
      description:
        'Amati bagaimana perulangan for mengunjungi setiap elemen dalam list stock satu per satu.',
      isExamPattern: true,
      question: 'Berapa nilai out_of_stock setelah loop selesai?',
      expectedOutput: '3',
      logicSummary:
        'Variabel s mengambil nilai tiap elemen di list stock. Ada 3 elemen yang bernilai 0 sehingga out_of_stock = 3.',
      lines: [
        'stock = [15, 0, 8, 0, 3, 0, 12]',
        'out_of_stock = 0',
        'for s in stock:',
        '    if s == 0:',
        '        out_of_stock += 1',
        'print(out_of_stock)',
      ],
      steps: [
        {
          line: 1,
          variables: [{ name: 'stock', value: '[15, 0, 8, 0, 3, 0, 12]', type: 'list', changed: true }],
          output: [],
          note: 'List stock berisi 7 angka.',
        },
        {
          line: 2,
          variables: [
            { name: 'stock', value: '[15, 0, 8, 0, 3, 0, 12]', type: 'list' },
            { name: 'out_of_stock', value: '0', type: 'int', changed: true },
          ],
          output: [],
          note: 'Inisialisasi penghitung out_of_stock = 0.',
        },
        {
          line: 4,
          variables: [
            { name: 's', value: '15', type: 'int', changed: true },
            { name: 'out_of_stock', value: '0', type: 'int' },
          ],
          output: [],
          note: 'Elemen ke-1: s = 15. Kondisi 15 == 0 adalah False.',
        },
        {
          line: 5,
          variables: [
            { name: 's', value: '0', type: 'int', changed: true },
            { name: 'out_of_stock', value: '1', type: 'int', changed: true },
          ],
          output: [],
          note: 'Elemen ke-2: s = 0 -> s == 0 True! out_of_stock menjadi 1.',
        },
        {
          line: 5,
          variables: [
            { name: 's', value: '0', type: 'int' },
            { name: 'out_of_stock', value: '2', type: 'int', changed: true },
          ],
          output: [],
          note: 'Melewati s = 8 (False), lalu elemen ke-4 s = 0 (True) -> out_of_stock menjadi 2.',
        },
        {
          line: 5,
          variables: [
            { name: 's', value: '0', type: 'int' },
            { name: 'out_of_stock', value: '3', type: 'int', changed: true },
          ],
          output: [],
          note: 'Melewati s = 3 (False), lalu elemen ke-6 s = 0 (True) -> out_of_stock menjadi 3. Elemen terakhir 12 adalah False.',
        },
        {
          line: 6,
          variables: [
            { name: 's', value: '12', type: 'int', changed: true },
            { name: 'out_of_stock', value: '3', type: 'int' },
          ],
          output: ['3'],
          note: 'Loop selesai dan mencetak out_of_stock = 3.',
        },
      ],
    },
  ],

  'modul-13': [
    {
      id: 'trace-m13-func',
      title: 'Pemanggilan Fungsi, Local Scope, & return',
      description:
        'Ikuti alur eksekusi dari baris pemanggilan masuk ke dalam fungsi calculate_efficiency() dan kembali lewat return.',
      isExamPattern: true,
      question: 'Apa output yang dicetak oleh print(f"Efficiency: {result}%")?',
      expectedOutput: 'Efficiency: 90.0%',
      logicSummary:
        'Python tidak menjalankan isi def sampai dipanggil di baris 7. (450 / 500) * 100 = 90.0, dan round(90.0, 1) tetap bertipe float 90.0.',
      lines: [
        'def calculate_efficiency(output_power, input_power):',
        '    if input_power == 0:',
        '        return 0',
        '    efficiency = (output_power / input_power) * 100',
        '    return round(efficiency, 1)',
        '',
        'result = calculate_efficiency(450, 500)',
        'print(f"Efficiency: {result}%")',
      ],
      steps: [
        {
          line: 1,
          variables: [{ name: 'calculate_efficiency', value: '<function>', type: 'function', changed: true }],
          output: [],
          note: 'Baris 1-5 mendaftarkan definisi fungsi ke memori (belum dieksekusi).',
        },
        {
          line: 7,
          variables: [
            { name: 'output_power', value: '450', type: 'int', changed: true },
            { name: 'input_power', value: '500', type: 'int', changed: true },
          ],
          output: [],
          note: 'Fungsi dipanggil! Argumen 450 & 500 dikirim ke parameter local output_power & input_power.',
        },
        {
          line: 2,
          variables: [
            { name: 'output_power', value: '450', type: 'int' },
            { name: 'input_power', value: '500', type: 'int' },
          ],
          output: [],
          note: 'Cek guard: input_power == 0 (500 == 0) adalah False -> lewati return 0.',
        },
        {
          line: 4,
          variables: [
            { name: 'output_power', value: '450', type: 'int' },
            { name: 'input_power', value: '500', type: 'int' },
            { name: 'efficiency', value: '90.0', type: 'float', changed: true },
          ],
          output: [],
          note: '(450 / 500) * 100 = 0.9 * 100 = 90.0 disimpan di variabel local efficiency.',
        },
        {
          line: 5,
          variables: [
            { name: 'result', value: '90.0', type: 'float', changed: true },
          ],
          output: [],
          note: 'return round(90.0, 1) mengembalikan 90.0 ke pemanggil dan menyimpannya ke result. Variabel local fungsi dihapus.',
        },
        {
          line: 8,
          variables: [{ name: 'result', value: '90.0', type: 'float' }],
          output: ['Efficiency: 90.0%'],
          note: 'Mencetak string "Efficiency: 90.0%".',
        },
      ],
    },
    {
      id: 'trace-m13-recursion',
      title: 'Rekursi (Base Case & Unwind) + Lambda Map',
      description:
        'Lihat bagaimana calc_series(3) menumpuk pemanggilan hingga Base Case n == 1 lalu menjumlahkan balik hasilnya.',
      question: 'Berapa hasil calc_series(3) dan list hasil map(lambda)?',
      expectedOutput: '6 | [4.7, 10.0]',
      logicSummary:
        'calc_series(3) = 3 + calc_series(2) = 3 + 2 + calc_series(1) = 3 + 2 + 1 = 6.',
      lines: [
        'def calc_series(n):',
        '    if n == 1:',
        '        return 1',
        '    return n + calc_series(n - 1)',
        '',
        'hasil = calc_series(3)',
        'ohm_to_kohm = lambda r: r / 1000',
        'print(hasil, list(map(ohm_to_kohm, [4700, 10000])))',
      ],
      steps: [
        {
          line: 6,
          variables: [{ name: 'n (call #1)', value: '3', type: 'int', changed: true }],
          output: [],
          note: 'Memanggil calc_series(3). Karena 3 != 1, masuk ke baris 4: 3 + calc_series(2).',
        },
        {
          line: 4,
          variables: [
            { name: 'n (call #1)', value: '3', type: 'int' },
            { name: 'n (call #2)', value: '2', type: 'int', changed: true },
          ],
          output: [],
          note: 'Memanggil calc_series(2). Karena 2 != 1, menunggu hasil 2 + calc_series(1).',
        },
        {
          line: 3,
          variables: [
            { name: 'n (call #3)', value: '1', type: 'int', changed: true },
          ],
          output: [],
          note: 'Base Case tercapai (n == 1)! Mengembalikan 1 ke call #2 -> call #2 return 2 + 1 = 3 -> call #1 return 3 + 3 = 6.',
        },
        {
          line: 6,
          variables: [{ name: 'hasil', value: '6', type: 'int', changed: true }],
          output: [],
          note: 'Variabel hasil menerima nilai kembalian 6.',
        },
        {
          line: 7,
          variables: [
            { name: 'hasil', value: '6', type: 'int' },
            { name: 'ohm_to_kohm', value: '<lambda r: r/1000>', type: 'function', changed: true },
          ],
          output: [],
          note: 'Mendefinisikan fungsi anonim lambda satu baris.',
        },
        {
          line: 8,
          variables: [
            { name: 'hasil', value: '6', type: 'int' },
            { name: 'ohm_to_kohm', value: '<lambda r: r/1000>', type: 'function' },
          ],
          output: ['6 [4.7, 10.0]'],
          note: 'map() menerapkan r / 1000 ke 4700 (4.7) dan 10000 (10.0), lalu list() membungkus hasilnya.',
        },
      ],
    },
  ],

  'modul-14': [
    {
      id: 'trace-m14-conveyor',
      title: 'Class Conveyor, __init__, self & Perubahan State',
      description:
        'Pantau atribut di dalam objek c1 (conveyor_id, max_speed, running) saat inisialisasi dan pemanggilan method c1.run(2.5).',
      isExamPattern: true,
      question: 'Apa output dari c1.run(2.5) dan c1.running?',
      expectedOutput: 'Conveyor K-01 running at 2.5 m/s | True',
      logicSummary:
        'Saat __init__ dijalankan, c1.running bernilai False. Ketika c1.run(2.5) dipanggil, 2.5 <= 3.0 True sehingga self.running berubah menjadi True.',
      lines: [
        'class Conveyor:',
        '    def __init__(self, conveyor_id, max_speed):',
        '        self.conveyor_id = conveyor_id',
        '        self.max_speed = max_speed',
        '        self.running = False',
        '    def run(self, speed):',
        '        if speed <= self.max_speed:',
        '            self.running = True',
        '            return f"Conveyor {self.conveyor_id} running at {speed} m/s"',
        '        return "Speed exceeds the limit"',
        'c1 = Conveyor("K-01", 3.0)',
        'print(c1.run(2.5))',
        'print(c1.running)',
      ],
      steps: [
        {
          line: 11,
          variables: [
            { name: 'c1.conveyor_id', value: '"K-01"', type: 'str', changed: true },
            { name: 'c1.max_speed', value: '3.0', type: 'float', changed: true },
            { name: 'c1.running', value: 'False', type: 'bool', changed: true },
          ],
          output: [],
          note: 'Instansiasi Conveyor("K-01", 3.0) otomatis memanggil __init__(c1, "K-01", 3.0) dan mengisi 3 atribut pada objek c1.',
        },
        {
          line: 7,
          variables: [
            { name: 'c1.conveyor_id', value: '"K-01"', type: 'str' },
            { name: 'c1.max_speed', value: '3.0', type: 'float' },
            { name: 'c1.running', value: 'False', type: 'bool' },
            { name: 'speed', value: '2.5', type: 'float', changed: true },
          ],
          output: [],
          note: 'Memanggil c1.run(2.5). Cek syarat: speed <= self.max_speed (2.5 <= 3.0) adalah True!',
        },
        {
          line: 8,
          variables: [
            { name: 'c1.conveyor_id', value: '"K-01"', type: 'str' },
            { name: 'c1.max_speed', value: '3.0', type: 'float' },
            { name: 'c1.running', value: 'True', type: 'bool', changed: true },
          ],
          output: [],
          note: 'State objek berubah! Atribut c1.running diubah dari False menjadi True.',
        },
        {
          line: 12,
          variables: [
            { name: 'c1.conveyor_id', value: '"K-01"', type: 'str' },
            { name: 'c1.max_speed', value: '3.0', type: 'float' },
            { name: 'c1.running', value: 'True', type: 'bool' },
          ],
          output: ['Conveyor K-01 running at 2.5 m/s'],
          note: 'Method run() mengembalikan f-string dan dicetak oleh print() di baris 12.',
        },
        {
          line: 13,
          variables: [
            { name: 'c1.conveyor_id', value: '"K-01"', type: 'str' },
            { name: 'c1.max_speed', value: '3.0', type: 'float' },
            { name: 'c1.running', value: 'True', type: 'bool' },
          ],
          output: ['Conveyor K-01 running at 2.5 m/s', 'True'],
          note: 'Membaca c1.running yang sekarang bernilai True.',
        },
      ],
    },
    {
      id: 'trace-m14-inheritance',
      title: 'Inheritance, super().__init__(), & Method Overriding',
      description:
        'Lihat bagaimana Child Class Kucing memanggil constructor Parent Class Hewan via super() dan menimpa method bersuara().',
      question: 'Apa output saat kucing_saya.bersuara() dipanggil?',
      expectedOutput: 'Miyu (Oren): Meow!',
      logicSummary:
        'super().__init__(nama, jenis) mengisi self.nama dan self.jenis dari Parent Class, lalu bersuara() di Kucing menggantikan (override) versi Hewan.',
      lines: [
        'class Hewan:',
        '    def __init__(self, nama, jenis):',
        '        self.nama = nama',
        '        self.jenis = jenis',
        '    def bersuara(self):',
        '        return "Suara hewan"',
        'class Kucing(Hewan):',
        '    def __init__(self, nama, jenis, warna_bulu):',
        '        super().__init__(nama, jenis)',
        '        self.warna_bulu = warna_bulu',
        '    def bersuara(self):',
        '        return "Meow!"',
        'k = Kucing("Miyu", "Mamalia", "Oren")',
        'print(f"{k.nama} ({k.warna_bulu}): {k.bersuara()}")',
      ],
      steps: [
        {
          line: 13,
          variables: [
            { name: 'k (instance)', value: 'Kucing', type: 'Kucing', changed: true },
          ],
          output: [],
          note: 'Membuat instance Kucing("Miyu", "Mamalia", "Oren") -> memanggil Kucing.__init__.',
        },
        {
          line: 9,
          variables: [
            { name: 'k.nama', value: '"Miyu"', type: 'str', changed: true },
            { name: 'k.jenis', value: '"Mamalia"', type: 'str', changed: true },
          ],
          output: [],
          note: 'super().__init__(nama, jenis) menjalankan constructor Hewan sehingga k.nama dan k.jenis terisi.',
        },
        {
          line: 10,
          variables: [
            { name: 'k.nama', value: '"Miyu"', type: 'str' },
            { name: 'k.jenis', value: '"Mamalia"', type: 'str' },
            { name: 'k.warna_bulu', value: '"Oren"', type: 'str', changed: true },
          ],
          output: [],
          note: 'Kucing.__init__ menambahkan atribut khusus warna_bulu = "Oren".',
        },
        {
          line: 14,
          variables: [
            { name: 'k.nama', value: '"Miyu"', type: 'str' },
            { name: 'k.jenis', value: '"Mamalia"', type: 'str' },
            { name: 'k.warna_bulu', value: '"Oren"', type: 'str' },
          ],
          output: ['Miyu (Oren): Meow!'],
          note: 'k.bersuara() memakai method overriding milik Kucing ("Meow!"), bukan milik Hewan ("Suara hewan").',
        },
      ],
    },
  ],
};
