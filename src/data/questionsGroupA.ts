import { Question } from '../types/quiz';

export const questionsGroupA: Question[] = [
  {
    number: 1,
    group: 'Kelompok A – Besaran, Satuan, dan Pengukuran',
    subMaterial: 'Submateri 1: Besaran dan Satuan',
    topic: 'Besaran Turunan',
    indicator:
      'Disajikan beberapa kelompok besaran, peserta didik dapat mengidentifikasi kelompok besaran turunan.',
    cognitiveLevel: 'L1 (C2)',
    stimulus: {
      kind: 'table',
      caption: 'Daftar Kelompok Besaran Fisika Hasil Pengamatan Laboratorium',
      headers: ['Kelompok', 'Daftar Besaran Fisika'],
      rows: [
        ['Kelompok 1', 'Massa, waktu, dan kecepatan'],
        ['Kelompok 2', 'Panjang, suhu, dan luas'],
        ['Kelompok 3', 'Volume, percepatan, gaya, dan massa jenis'],
        ['Kelompok 4', 'Kuat arus listrik, gaya, dan intensitas cahaya'],
        ['Kelompok 5', 'Jumlah zat, kecepatan, dan luas'],
      ],
    },
    prompt:
      'Berdasarkan tabel pengelompokan besaran di atas, kelompok yang seluruhnya tersusun atas besaran turunan adalah ....',
    options: [
      { key: 'A', text: 'Kelompok 1' },
      { key: 'B', text: 'Kelompok 2' },
      { key: 'C', text: 'Kelompok 3' },
      { key: 'D', text: 'Kelompok 4' },
      { key: 'E', text: 'Kelompok 5' },
    ],
    correctAnswer: 'C',
    discussion: {
      konsepFisika:
        'Besaran dalam fisika dibedakan menjadi besaran pokok (7 besaran dasar yang berdiri sendiri secara internasional) dan besaran turunan (besaran yang diturunkan atau dibentuk dari kombinasi besaran-besaran pokok).',
      landasanTeoretis:
        'Tujuh besaran pokok dalam Sistem Internasional (SI) adalah panjang, massa, waktu, suhu, kuat arus listrik, intensitas cahaya, dan jumlah zat. Setiap besaran di luar ketujuh besaran tersebut yang diperoleh dari operasi perkalian atau pembagian besaran pokok termasuk besaran turunan, misalnya luas, volume, kecepatan, percepatan, gaya, dan massa jenis.',
      highlightsRumus: [
        { label: 'Volume', formula: 'V = p \\times l \\times t \\;\\; [L^3]' },
        { label: 'Percepatan', formula: 'a = \\frac{\\Delta v}{\\Delta t} \\;\\; [LT^{-2}]' },
        { label: 'Gaya', formula: 'F = m \\cdot a \\;\\; [MLT^{-2}]' },
        { label: 'Massa Jenis', formula: '\\rho = \\frac{m}{V} \\;\\; [ML^{-3}]' },
      ],
      diketahui: [
        'Kelompok 1: massa, waktu, kecepatan',
        'Kelompok 2: panjang, suhu, luas',
        'Kelompok 3: volume, percepatan, gaya, massa jenis',
        'Kelompok 4: kuat arus listrik, gaya, intensitas cahaya',
        'Kelompok 5: jumlah zat, kecepatan, luas',
      ],
      ditanyakan: 'Kelompok yang seluruh anggotanya merupakan besaran turunan.',
      penyelesaianSistematis: [
        'Identifikasi anggota setiap kelompok dengan membandingkannya terhadap 7 besaran pokok SI.',
        'Kelompok 1 mengandung massa dan waktu (keduanya besaran pokok), sehingga tidak seluruhnya turunan.',
        'Kelompok 2 mengandung panjang dan suhu (keduanya besaran pokok).',
        'Kelompok 3 tersusun atas volume (dari panjang), percepatan (dari panjang dan waktu), gaya (dari massa, panjang, dan waktu), serta massa jenis (dari massa dan panjang). Keempatnya merupakan besaran turunan.',
        'Kelompok 4 mengandung kuat arus listrik dan intensitas cahaya (besaran pokok).',
        'Kelompok 5 mengandung jumlah zat (besaran pokok).',
      ],
      analisisOpsi: {
        A: 'Kelompok 1 salah karena massa dan waktu adalah besaran pokok.',
        B: 'Kelompok 2 salah karena panjang dan suhu adalah besaran pokok.',
        C: 'Kelompok 3 benar karena volume, percepatan, gaya, dan massa jenis semuanya diturunkan dari besaran pokok.',
        D: 'Kelompok 4 salah karena kuat arus listrik dan intensitas cahaya adalah besaran pokok.',
        E: 'Kelompok 5 salah karena jumlah zat adalah besaran pokok.',
      },
      kesimpulan: 'Kelompok yang seluruhnya merupakan besaran turunan adalah Kelompok 3 (C).',
      catatanPenting: [
        'Hafalkan 7 besaran pokok SI (panjang, massa, waktu, suhu, kuat arus, intensitas cahaya, jumlah zat) untuk langsung mengenali pengecualian pada soal pengelompokan.',
        'Luas dan volume tetap merupakan besaran turunan meskipun hanya diturunkan dari satu jenis besaran pokok (panjang).',
      ],
    },
  },
  {
    number: 2,
    group: 'Kelompok A – Besaran, Satuan, dan Pengukuran',
    subMaterial: 'Submateri 1: Besaran dan Satuan',
    topic: 'Satuan dan Dimensi',
    indicator:
      'Peserta didik dapat menjelaskan konsep perbedaan hakikat antara satuan dan dimensi.',
    cognitiveLevel: 'L1 (C2)',
    stimulus: {
      kind: 'table',
      caption: 'Perbandingan Satuan dan Dimensi Beberapa Besaran Fisika',
      headers: ['Besaran Fisika', 'Contoh Satuan yang Digunakan', 'Dimensi'],
      rows: [
        ['Kelajuan', '$\\text{m/s}$, $\\text{km/jam}$, $\\text{cm/s}$', '$[L][T]^{-1}$'],
        ['Gaya', '$\\text{N}$ ($\\text{kg}\\cdot\\text{m/s}^2$), $\\text{dyne}$ ($\\text{g}\\cdot\\text{cm/s}^2$)', '$[M][L][T]^{-2}$'],
        ['Energi', '$\\text{J}$ ($\\text{kg}\\cdot\\text{m}^2/\\text{s}^2$), $\\text{erg}$ ($\\text{g}\\cdot\\text{cm}^2/\\text{s}^2$)', '$[M][L]^2[T]^{-2}$'],
      ],
    },
    prompt:
      'Perhatikan tabel di atas. Pernyataan yang paling tepat menjelaskan perbedaan hakikat antara satuan dan dimensi suatu besaran fisika adalah ....',
    options: [
      {
        key: 'A',
        text: 'Dimensi selalu berubah apabila sistem satuan diubah dari SI ke CGS, sedangkan satuan tetap sama.',
      },
      {
        key: 'B',
        text: 'Dimensi menggambarkan hakikat penyusunan suatu besaran dari besaran pokok secara universal tanpa bergantung sistem satuan, sedangkan satuan adalah skala pembanding ukur yang bergantung pada sistem pengukuran.',
      },
      {
        key: 'C',
        text: 'Satuan hanya berlaku untuk besaran pokok, sedangkan dimensi hanya dimiliki oleh besaran turunan.',
      },
      {
        key: 'D',
        text: 'Dua besaran fisika yang berbeda tidak mungkin memiliki dimensi yang sama, tetapi selalu memiliki satuan dasar yang identik.',
      },
      {
        key: 'E',
        text: 'Satuan digunakan untuk memeriksa kebenaran matematis rumus fisika tanpa memerlukan nilai numerik, sedangkan dimensi menentukan besar kecilnya alat ukur.',
      },
    ],
    correctAnswer: 'B',
    discussion: {
      konsepFisika:
        'Satuan dan dimensi sama-sama mendeskripsikan besaran fisika, tetapi keduanya berperan pada tingkat abstraksi yang berbeda: satuan berkaitan dengan skala pengukuran konkret, sedangkan dimensi menggambarkan struktur dasar besaran tersebut.',
      landasanTeoretis:
        'Dimensi suatu besaran menyatakan cara besaran tersebut tersusun dari besaran-besaran pokok (misalnya $[M], [L], [T]$). Karena merepresentasikan sifat fisis intrinsik, dimensi tidak berubah meskipun satuan diubah (misalnya kelajuan dalam $\\text{m/s}$ maupun $\\text{km/jam}$ tetap berdimensi $[L][T]^{-1}$). Sebaliknya, satuan adalah acuan atau pembanding tetap dalam pengukuran yang bergantung pada sistem konvensi (SI, CGS, atau Imperial).',
      highlightsRumus: [
        { label: 'Dimensi Kelajuan', formula: '[v] = \\frac{[L]}{[T]} = [L][T]^{-1}' },
        { label: 'Kesamaan Sistem', formula: '\\text{m/s} \\neq \\text{km/jam (satuan)}, \\;\\; [LT^{-1}] = [LT^{-1}] \\text{ (dimensi)}' },
      ],
      diketahui: [
        'Kelajuan dapat dinyatakan dalam m/s, km/jam, atau cm/s, tetapi seluruhnya memiliki dimensi $[L][T]^{-1}$.',
        'Gaya dapat bersatuan newton (SI) atau dyne (CGS), tetapi dimensinya tetap $[M][L][T]^{-2}$.',
      ],
      ditanyakan: 'Penjelasan paling tepat mengenai perbedaan hakikat antara satuan dan dimensi.',
      penyelesaianSistematis: [
        'Amati kolom satuan pada tabel: satu besaran dapat memiliki bermacam-macam satuan tergantung sistem yang dipakai (SI, CGS, atau non-SI).',
        'Amati kolom dimensi pada tabel: dimensi bersifat tunggal dan tetap untuk jenis besaran tersebut, tidak terpengaruh oleh konversi satuan.',
        'Evaluasi kelima pernyataan: hanya opsi B yang secara akurat menempatkan dimensi sebagai representasi hakikat susunan besaran pokok dan satuan sebagai skala pembanding ukur.',
      ],
      analisisOpsi: {
        A: 'Salah, justru satuan yang berubah saat sistem diubah, sedangkan dimensi tetap.',
        B: 'Benar, sesuai hakikat bahwa dimensi bersifat universal berdasarkan besaran pokok, sementara satuan adalah pembanding ukur dalam sistem tertentu.',
        C: 'Salah, baik besaran pokok maupun besaran turunan sama-sama memiliki satuan dan dimensi.',
        D: 'Salah, besaran berbeda seperti usaha dan energi (atau momen gaya dan energi) dapat memiliki dimensi yang sama yaitu $[M][L]^2[T]^{-2}$.',
        E: 'Salah, analisis dimensi (bukan satuan semata) yang paling mendasar digunakan untuk menguji homogenitas persamaan fisika.',
      },
      kesimpulan:
        'Perbedaan hakikat yang tepat ditunjukkan oleh opsi B: dimensi menyatakan susunan besaran pokok secara universal, sedangkan satuan adalah skala pembanding ukur yang bergantung sistem pengukuran.',
      catatanPenting: [
        'Dimensi selalu ditulis dengan huruf kapital di dalam kurung siku, misalnya $[M]$, $[L]$, $[T]$.',
        'Mengubah satuan (seperti $\\text{km/jam}$ ke $\\text{m/s}$) tidak pernah mengubah dimensi suatu besaran.',
      ],
    },
  },
  {
    number: 3,
    group: 'Kelompok A – Besaran, Satuan, dan Pengukuran',
    subMaterial: 'Submateri 1: Besaran dan Satuan',
    topic: 'Besaran Pokok',
    indicator:
      'Disajikan kelompok satuan, peserta didik dapat menentukan kelompok satuan SI besaran pokok.',
    cognitiveLevel: 'L1 (C2)',
    prompt:
      'Dalam konferensi standar metrologi, ilmuwan hanya menggunakan satuan standar Sistem Internasional (SI) milik besaran pokok. Manakah kelompok satuan berikut yang seluruhnya merupakan satuan SI resmi untuk besaran pokok?',
    options: [
      { key: 'A', text: 'meter, gram, sekon, dan ampere' },
      { key: 'B', text: 'kilogram, kelvin, ampere, dan mol' },
      { key: 'C', text: 'kilometer, sekon, kandela, dan newton' },
      { key: 'D', text: 'meter, celcius, kilogram, dan joule' },
      { key: 'E', text: 'sekon, liter, ampere, dan kelvin' },
    ],
    correctAnswer: 'B',
    discussion: {
      konsepFisika:
        'Setiap dari tujuh besaran pokok memiliki satu satuan dasar resmi yang ditetapkan secara internasional dalam Sistem Internasional (SI) atau sistem MKS.',
      landasanTeoretis:
        'Ketujuh pasangan besaran pokok dan satuan SI resminya adalah: panjang (meter, m), massa (kilogram, kg), waktu (sekon, s), suhu (kelvin, K), kuat arus listrik (ampere, A), intensitas cahaya (kandela, cd), dan jumlah zat (mol).',
      highlightsRumus: [
        { label: '7 Satuan Pokok SI', formula: '\\text{m, kg, s, K, A, cd, mol}' },
      ],
      diketahui: ['Lima pilihan kelompok satuan dengan kombinasi satuan SI pokok, satuan CGS, kelipatan awalan, dan satuan turunan.'],
      ditanyakan: 'Kelompok yang seluruhnya berisi satuan SI resmi untuk besaran pokok.',
      penyelesaianSistematis: [
        'Periksa Opsi A: gram adalah satuan massa sistem CGS, bukan satuan SI dasar (SI massa adalah kilogram).',
        'Periksa Opsi B: kilogram (massa), kelvin (suhu), ampere (kuat arus), dan mol (jumlah zat) semuanya adalah satuan SI dasar besaran pokok.',
        'Periksa Opsi C: newton adalah satuan besaran turunan (gaya), dan kilometer memakai awalan kilo (satuan dasar panjang SI adalah meter).',
        'Periksa Opsi D: celcius bukan satuan SI untuk suhu (harus kelvin), dan joule adalah satuan turunan (energi).',
        'Periksa Opsi E: liter adalah satuan turunan untuk volume.',
      ],
      analisisOpsi: {
        A: 'Salah karena gram merupakan satuan CGS, bukan kilogram.',
        B: 'Benar karena kilogram, kelvin, ampere, dan mol merupakan satuan SI resmi bagi massa, suhu, kuat arus listrik, dan jumlah zat.',
        C: 'Salah karena terdapat satuan turunan (newton) dan satuan berawalan (kilometer).',
        D: 'Salah karena celcius bukan satuan SI dan joule merupakan satuan energi (turunan).',
        E: 'Salah karena liter merupakan satuan volume (besaran turunan).',
      },
      kesimpulan: 'Kelompok satuan SI besaran pokok yang tepat adalah kilogram, kelvin, ampere, dan mol (B).',
      catatanPenting: [
        'Satuan SI untuk massa adalah kilogram (satu-satunya satuan dasar SI yang memakai awalan "kilo"), bukan gram.',
        'Satuan SI untuk suhu adalah kelvin (K), bukan derajat Celsius ($^\\circ\\text{C}$).',
      ],
    },
  },
  {
    number: 4,
    group: 'Kelompok A – Besaran, Satuan, dan Pengukuran',
    subMaterial: 'Submateri 1: Besaran dan Satuan',
    topic: 'Satuan Energi SI',
    indicator:
      'Disajikan fenomena energi, peserta didik dapat menentukan satuan SI dari besaran energi.',
    cognitiveLevel: 'L1 (C1)',
    stimulus: {
      kind: 'case-text',
      title: 'Transformasi Energi pada Pembangkit Listrik Tenaga Air (PLTA)',
      body: 'Air di dalam waduk yang berada pada ketinggian tertentu memiliki energi potensial gravitasi. Ketika pintu air dibuka, energi tersebut berubah menjadi energi kinetik yang memutar turbin sehingga generator menghasilkan energi listrik yang disalurkan ke rumah-rumah warga.',
    },
    prompt:
      'Seluruh bentuk energi yang terlibat dalam fenomena PLTA tersebut—baik energi potensial, energi kinetik, maupun energi listrik—dalam Sistem Internasional (SI) dinyatakan dalam satuan ....',
    options: [
      { key: 'A', text: 'watt (W)' },
      { key: 'B', text: 'newton (N)' },
      { key: 'C', text: 'pascal (Pa)' },
      { key: 'D', text: 'joule (J)' },
      { key: 'E', text: 'volt (V)' },
    ],
    correctAnswer: 'D',
    discussion: {
      konsepFisika:
        'Energi adalah kemampuan untuk melakukan usaha. Meskipun tampil dalam berbagai bentuk (potensial, kinetik, listrik, kalor), semua bentuk energi merupakan besaran fisika yang sejenis.',
      landasanTeoretis:
        'Menurut Sistem Internasional (SI), satuan baku untuk usaha dan seluruh bentuk energi adalah joule (J). Satu joule didefinisikan sebagai usaha yang dilakukan oleh gaya sebesar 1 newton untuk memindahkan benda sejauh 1 meter ($1\\text{ J} = 1\\text{ N}\\cdot\\text{m} = 1\\text{ kg}\\cdot\\text{m}^2/\\text{s}^2$).',
      highlightsRumus: [
        { label: 'Energi Potensial', formula: 'E_p = m \\cdot g \\cdot h \\;\\; (\\text{J})' },
        { label: 'Energi Kinetik', formula: 'E_k = \\frac{1}{2} m v^2 \\;\\; (\\text{J})' },
        { label: 'Kesetaraan Joule', formula: '1\\text{ J} = 1\\text{ kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}' },
      ],
      diketahui: ['Fenomena perubahan energi potensial menjadi energi kinetik dan energi listrik pada PLTA.'],
      ditanyakan: 'Satuan SI dari besaran energi.',
      penyelesaianSistematis: [
        'Tinjau satuan rumus energi kinetik: $m$ bersatuan $\\text{kg}$ dan $v^2$ bersatuan $(\\text{m/s})^2 = \\text{m}^2/\\text{s}^2$.',
        'Hasil kali satuannya adalah $\\text{kg}\\cdot\\text{m}^2/\\text{s}^2$.',
        'Dalam Sistem Internasional, kombinasi satuan $\\text{kg}\\cdot\\text{m}^2/\\text{s}^2$ diberi nama khusus yaitu joule (J).',
      ],
      analisisOpsi: {
        A: 'Salah, watt (W) adalah satuan SI untuk daya (energi per satuan waktu, J/s).',
        B: 'Salah, newton (N) adalah satuan SI untuk gaya.',
        C: 'Salah, pascal (Pa) adalah satuan SI untuk tekanan ($\\text{N/m}^2$).',
        D: 'Benar, joule (J) adalah satuan SI resmi untuk semua jenis energi.',
        E: 'Salah, volt (V) adalah satuan SI untuk beda potensial listrik atau tegangan.',
      },
      kesimpulan: 'Satuan SI dari besaran energi adalah joule (D).',
      catatanPenting: [
        'Jangan tertukar antara energi (joule, J) dan daya listrik (watt, W = J/s).',
        'Satuan kWh pada meteran listrik rumah tangga adalah satuan energi praktis, bukan satuan dasar SI.',
      ],
    },
  },
  {
    number: 5,
    group: 'Kelompok A – Besaran, Satuan, dan Pengukuran',
    subMaterial: 'Submateri 1: Besaran dan Satuan',
    topic: 'Satuan Gaya Gesek',
    indicator:
      'Disajikan dimensi gaya gesek, peserta didik dapat menyimpulkan satuannya dalam SI.',
    cognitiveLevel: 'L2 (C3)',
    prompt:
      'Sebuah balok didorong di atas lantai kasar sehingga mengalami gaya gesek kinetis. Diketahui dimensi gaya gesek adalah $[M][L][T]^{-2}$. Berdasarkan Hukum II Newton dan analisis dimensi tersebut, satuan gaya gesek dalam satuan dasar SI adalah ....',
    options: [
      { key: 'A', text: '$\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-1}$' },
      { key: 'B', text: '$\\text{kg}\\cdot\\text{m}^{2}\\cdot\\text{s}^{-2}$' },
      { key: 'C', text: '$\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}$' },
      { key: 'D', text: '$\\text{kg}\\cdot\\text{m}^{-1}\\cdot\\text{s}^{-2}$' },
      { key: 'E', text: '$\\text{kg}^{-1}\\cdot\\text{m}\\cdot\\text{s}^{-2}$' },
    ],
    correctAnswer: 'C',
    discussion: {
      konsepFisika:
        'Setiap jenis gaya dalam mekanika—baik gaya dorong, gaya berat, maupun gaya gesek—memiliki dimensi dan satuan SI yang sama.',
      landasanTeoretis:
        'Berdasarkan Hukum II Newton ($F = m \\cdot a$), dimensi $[M]$ berkorespondensi dengan besaran pokok massa (satuan SI: $\\text{kg}$), dimensi $[L]$ dengan panjang (satuan SI: $\\text{m}$), dan dimensi $[T]$ dengan waktu (satuan SI: $\\text{s}$).',
      highlightsRumus: [
        { label: 'Hukum II Newton', formula: 'F = m \\cdot a' },
        { label: 'Konversi Dimensi ke SI', formula: '[M][L][T]^{-2} \\rightarrow \\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2} = \\text{N}' },
      ],
      diketahui: ['Dimensi gaya gesek $= [M][L][T]^{-2}$'],
      ditanyakan: 'Satuan gaya gesek dalam satuan dasar SI.',
      penyelesaianSistematis: [
        'Substitusikan setiap lambang dimensi dengan satuan dasar SI-nya: $[M] \\to \\text{kg}$, $[L] \\to \\text{m}$, $[T] \\to \\text{s}$.',
        'Terapkan pangkat masing-masing dimensi: $[M]^1[L]^1[T]^{-2}$ menjadi $\\text{kg}^1 \\cdot \\text{m}^1 \\cdot \\text{s}^{-2}$.',
        'Tuliskan dalam bentuk baku: $\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}$ (yang setara dengan $1\\text{ newton}$).',
      ],
      analisisOpsi: {
        A: 'Salah, $\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-1}$ merupakan satuan momentum atau impuls ($[M][L][T]^{-1}$).',
        B: 'Salah, $\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}$ merupakan satuan energi atau usaha ($[M][L]^2[T]^{-2}$).',
        C: 'Benar, $[M][L][T]^{-2}$ tepat berpadanan dengan $\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}$.',
        D: 'Salah, $\\text{kg}\\cdot\\text{m}^{-1}\\cdot\\text{s}^{-2}$ merupakan satuan tekanan ($[M][L]^{-1}[T]^{-2}$).',
        E: 'Salah, pangkat massa seharusnya $+1$, bukan $-1$.',
      },
      kesimpulan: 'Satuan gaya gesek dalam satuan dasar SI adalah $\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}$ (C).',
      catatanPenting: [
        'Satuan $\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}$ identik dengan satuan turunan newton (N).',
        'Pangkat negatif pada $[T]^{-2}$ menandakan pembagian terhadap sekon kuadrat ($/\\text{s}^2$).',
      ],
    },
  },
  {
    number: 6,
    group: 'Kelompok A – Besaran, Satuan, dan Pengukuran',
    subMaterial: 'Submateri 1: Besaran dan Satuan',
    topic: 'Kesetaraan Satuan',
    indicator:
      'Peserta didik dapat menentukan kesetaraan satuan dalam satuan dasar SI.',
    cognitiveLevel: 'L1 (C2)',
    prompt:
      'Dalam suatu pengujian fluida laboratorium, tercatat massa jenis minyak goreng sebesar $0{,}85\\text{ g/cm}^3$ dan laju alirannya $54\\text{ km/jam}$. Nilai kedua besaran tersebut jika dinyatakan secara berturut-turut dalam satuan SI ($\\text{kg/m}^3$ dan $\\text{m/s}$) adalah ....',
    options: [
      { key: 'A', text: '$850\\text{ kg/m}^3$ dan $15\\text{ m/s}$' },
      { key: 'B', text: '$85\\text{ kg/m}^3$ dan $15\\text{ m/s}$' },
      { key: 'C', text: '$8{,}5\\text{ kg/m}^3$ dan $150\\text{ m/s}$' },
      { key: 'D', text: '$850\\text{ kg/m}^3$ dan $19{,}4\\text{ m/s}$' },
      { key: 'E', text: '$8.500\\text{ kg/m}^3$ dan $15\\text{ m/s}$' },
    ],
    correctAnswer: 'A',
    discussion: {
      konsepFisika:
        'Konversi satuan dilakukan dengan mengalikan faktor konversi yang bernilai satu sehingga besaran fisik aslinya tetap tidak berubah, hanya skalanya yang menyesuaikan sistem SI.',
      landasanTeoretis:
        'Untuk mengonversi $\\text{g/cm}^3$ ke $\\text{kg/m}^3$, ingat bahwa $1\\text{ g} = 10^{-3}\\text{ kg}$ dan $1\\text{ cm}^3 = (10^{-2}\\text{ m})^3 = 10^{-6}\\text{ m}^3$. Untuk $\\text{km/jam}$ ke $\\text{m/s}$, gunakan $1\\text{ km} = 1000\\text{ m}$ dan $1\\text{ jam} = 3600\\text{ s}$.',
      highlightsRumus: [
        { label: 'Konversi Massa Jenis', formula: '1\\text{ g/cm}^3 = \\frac{10^{-3}\\text{ kg}}{10^{-6}\\text{ m}^3} = 10^3\\text{ kg/m}^3' },
        { label: 'Konversi Kelajuan', formula: '1\\text{ km/jam} = \\frac{1000\\text{ m}}{3600\\text{ s}} = \\frac{1}{3{,}6}\\text{ m/s}' },
      ],
      diketahui: [
        'Massa jenis $\\rho = 0{,}85\\text{ g/cm}^3$',
        'Laju aliran $v = 54\\text{ km/jam}$',
      ],
      ditanyakan: 'Nilai $\\rho$ dalam $\\text{kg/m}^3$ dan $v$ dalam $\\text{m/s}$.',
      penyelesaianSistematis: [
        'Konversi massa jenis: $\\rho = 0{,}85 \\times \\frac{10^{-3}\\text{ kg}}{10^{-6}\\text{ m}^3} = 0{,}85 \\times 10^{3}\\text{ kg/m}^3 = 850\\text{ kg/m}^3$.',
        'Konversi laju aliran: $v = 54 \\times \\frac{1000\\text{ m}}{3600\\text{ s}} = \\frac{54.000}{3600}\\text{ m/s}$.',
        'Sederhanakan: $\\frac{54}{3{,}6} = 15\\text{ m/s}$.',
      ],
      analisisOpsi: {
        A: 'Benar, $0{,}85\\text{ g/cm}^3 = 850\\text{ kg/m}^3$ dan $54\\text{ km/jam} = 15\\text{ m/s}$.',
        B: 'Salah karena keliru mengalikan faktor massa jenis dengan $10^2$ bukan $10^3$.',
        C: 'Salah pada kedua konversi.',
        D: 'Salah karena $54$ dikali $3{,}6$ (menghasilkan $194{,}4$ atau $19{,}4$), padahal seharusnya dibagi $3{,}6$.',
        E: 'Salah karena faktor konversi $\\text{g/cm}^3$ ke $\\text{kg/m}^3$ adalah $1000$, bukan $10.000$.',
      },
      kesimpulan:
        'Nilai yang setara dalam satuan SI adalah $850\\text{ kg/m}^3$ dan $15\\text{ m/s}$ (A).',
      catatanPenting: [
        'Ingat patokan cepat: $1\\text{ g/cm}^3 = 1000\\text{ kg/m}^3$ (seperti air).',
        'Dari $\\text{km/jam}$ ke $\\text{m/s}$ selalu dibagi $3{,}6$, sedangkan sebaliknya dikali $3{,}6$.',
      ],
    },
  },
  {
    number: 7,
    group: 'Kelompok A – Besaran, Satuan, dan Pengukuran',
    subMaterial: 'Submateri 1: Besaran dan Satuan',
    topic: 'Analisis Dimensi',
    indicator:
      'Peserta didik dapat menentukan dimensi gaya berdasarkan rumus F = m . a.',
    cognitiveLevel: 'L2 (C3)',
    prompt:
      'Dalam analisis mekanika, gaya didefinisikan melalui persamaan Hukum II Newton $F = m \\cdot a$, dengan $m$ adalah massa dan $a$ adalah percepatan ($a = \\frac{\\Delta v}{\\Delta t}$). Proses penurunan dimensi gaya yang tepat menghasilkan ....',
    options: [
      { key: 'A', text: '$[M][L][T]^{-1}$' },
      { key: 'B', text: '$[M][L][T]^{-2}$' },
      { key: 'C', text: '$[M][L]^2[T]^{-2}$' },
      { key: 'D', text: '$[M][L]^{-1}[T]^{-2}$' },
      { key: 'E', text: '$[M][L]^2[T]^{-1}$' },
    ],
    correctAnswer: 'B',
    discussion: {
      konsepFisika:
        'Analisis dimensi menguraikan setiap besaran turunan ke dalam perkalian atau pembagian pangkat dari besaran-besaran pokok penyusunnya.',
      landasanTeoretis:
        'Massa ($m$) merupakan besaran pokok berdimensi $[M]$. Percepatan ($a$) merupakan perubahan kecepatan tiap satuan waktu, sedangkan kecepatan ($v$) adalah perpindahan tiap satuan waktu.',
      highlightsRumus: [
        { label: 'Dimensi Kecepatan', formula: '[v] = \\frac{[s]}{[t]} = [L][T]^{-1}' },
        { label: 'Dimensi Percepatan', formula: '[a] = \\frac{[v]}{[t]} = \\frac{[L][T]^{-1}}{[T]} = [L][T]^{-2}' },
        { label: 'Dimensi Gaya', formula: '[F] = [m]\\cdot[a] = [M][L][T]^{-2}' },
      ],
      diketahui: [
        'Persamaan gaya $F = m \\cdot a$',
        'Dimensi massa $[m] = [M]$',
        'Dimensi panjang $[s] = [L]$ dan waktu $[t] = [T]$',
      ],
      ditanyakan: 'Dimensi gaya $[F]$ melalui proses analisis dimensi.',
      penyelesaianSistematis: [
        'Tentukan dimensi kecepatan terlebih dahulu: $[v] = \\frac{[\\Delta s]}{[\\Delta t]} = \\frac{[L]}{[T]} = [L][T]^{-1}$.',
        'Turunkan dimensi percepatan dari definisi $a = \\frac{\\Delta v}{\\Delta t}$: $[a] = \\frac{[L][T]^{-1}}{[T]} = [L][T]^{-1-1} = [L][T]^{-2}$.',
        'Substitusikan $[m]$ dan $[a]$ ke dalam persamaan $[F] = [m] \\cdot [a]$.',
        'Diperoleh $[F] = [M] \\cdot [L][T]^{-2} = [M][L][T]^{-2}$.',
      ],
      analisisOpsi: {
        A: 'Salah, $[M][L][T]^{-1}$ adalah dimensi momentum ($p = m \\cdot v$), keliru karena memakai kecepatan bukan percepatan.',
        B: 'Benar, hasil penurunan dimensi $F = m \\cdot a$ adalah $[M][L][T]^{-2}$.',
        C: 'Salah, $[M][L]^2[T]^{-2}$ adalah dimensi usaha/energi ($W = F \\cdot s$).',
        D: 'Salah, $[M][L]^{-1}[T]^{-2}$ adalah dimensi tekanan ($P = F / A$).',
        E: 'Salah, $[M][L]^2[T]^{-1}$ adalah dimensi momentum sudut atau konstanta Planck.',
      },
      kesimpulan: 'Dimensi gaya berdasarkan $F = m \\cdot a$ adalah $[M][L][T]^{-2}$ (B).',
      catatanPenting: [
        'Pastikan selalu menurunkan $[a]$ secara bertahap dari $[v]/[T]$ agar pangkat $[T]$ tidak keliru menjadi $-1$.',
        'Menguasai $[F] = [M][L][T]^{-2}$ memudahkan penurunan dimensi usaha, daya, dan tekanan.',
      ],
    },
  },
  {
    number: 8,
    group: 'Kelompok A – Besaran, Satuan, dan Pengukuran',
    subMaterial: 'Submateri 2: Pengukuran',
    topic: 'Kegiatan Pengukuran',
    indicator:
      'Disajikan 4 pernyataan aktivitas, peserta didik dapat mengidentifikasi kegiatan pengukuran yang tepat.',
    cognitiveLevel: 'L1 (C2)',
    stimulus: {
      kind: 'case-text',
      title: 'Aktivitas Siswa di Laboratorium IPA',
      body: 'Perhatikan empat aktivitas berikut:\n(1) Raka mengamati bahwa warna larutan berubah menjadi keruh setelah dipanaskan.\n(2) Sinta menimbang massa sebongkah logam menggunakan neraca digital dan memperoleh nilai 42,5 gram.\n(3) Budi menyimpulkan bahwa bunyi garputala pertama terdengar lebih nyaring daripada garputala kedua.\n(4) Dini menentukan suhu air hangat menggunakan termometer raksa dan membaca skala 48,0 °C.',
    },
    prompt:
      'Berdasarkan hakikat pengukuran dalam fisika, aktivitas yang termasuk kegiatan pengukuran kuantitatif yang tepat adalah ....',
    options: [
      { key: 'A', text: '(1) dan (2)' },
      { key: 'B', text: '(1) dan (3)' },
      { key: 'C', text: '(2) dan (3)' },
      { key: 'D', text: '(2) dan (4)' },
      { key: 'E', text: '(3) dan (4)' },
    ],
    correctAnswer: 'D',
    discussion: {
      konsepFisika:
        'Pengukuran adalah proses membandingkan suatu besaran yang belum diketahui nilainya dengan alat ukur yang memiliki satuan standar tertentu sehingga menghasilkan nilai kuantitatif (angka dan satuan).',
      landasanTeoretis:
        'Pengamatan ilmiah terbagi menjadi pengamatan kualitatif (mendeskripsikan sifat dengan pancaindra seperti warna, rasa, bau, atau kesan nyaring tanpa angka dan satuan baku) dan pengamatan kuantitatif atau pengukuran (menggunakan alat ukur terkalibrasi dan menghasilkan besaran berupa angka beserta satuan).',
      highlightsRumus: [
        { label: 'Syarat Pengukuran', formula: '\\text{Objek Ukur} + \\text{Alat Ukur Standar} \\rightarrow \\text{Angka} + \\text{Satuan}' },
      ],
      diketahui: [
        '(1) Mengamati perubahan warna keruh (kualitatif).',
        '(2) Menimbang massa logam dengan neraca -> 42,5 gram (kuantitatif).',
        '(3) Membandingkan kenyaringan bunyi dengan pendengaran (kualitatif).',
        '(4) Mengukur suhu dengan termometer -> 48,0 °C (kuantitatif).',
      ],
      ditanyakan: 'Pasangan aktivitas yang termasuk kegiatan pengukuran yang tepat.',
      penyelesaianSistematis: [
        'Evaluasi pernyataan (1): mengamati warna keruh tidak menggunakan alat ukur bersatuan dan tidak menghasilkan nilai numerik, sehingga tergolong pengamatan kualitatif.',
        'Evaluasi pernyataan (2): menggunakan neraca digital untuk memperoleh angka $42{,}5$ dan satuan gram merupakan kegiatan pengukuran massa.',
        'Evaluasi pernyataan (3): membandingkan nyaring tidaknya bunyi hanya mengandalkan indra pendengaran tanpa alat ukur (kualitatif).',
        'Evaluasi pernyataan (4): menggunakan termometer berskala untuk memperoleh nilai $48{,}0\\,^\\circ\\text{C}$ merupakan kegiatan pengukuran suhu.',
      ],
      analisisOpsi: {
        A: 'Salah karena (1) adalah pengamatan kualitatif.',
        B: 'Salah karena (1) dan (3) keduanya merupakan pengamatan kualitatif.',
        C: 'Salah karena (3) tidak memakai alat ukur standar maupun nilai numerik.',
        D: 'Benar karena (2) dan (4) sama-sama membandingkan besaran dengan alat ukur standar dan menghasilkan angka serta satuan.',
        E: 'Salah karena (3) bukan kegiatan pengukuran.',
      },
      kesimpulan: 'Kegiatan yang termasuk pengukuran yang tepat adalah (2) dan (4) (D).',
      catatanPenting: [
        'Kata kunci pengukuran: ada alat ukur terkalibrasi, terdapat nilai numerik (angka), dan terdapat satuan.',
        'Membandingkan "lebih berat", "lebih panas", atau "lebih terang" tanpa alat ukur bukan termasuk pengukuran fisika.',
      ],
    },
  },
  {
    number: 9,
    group: 'Kelompok A – Besaran, Satuan, dan Pengukuran',
    subMaterial: 'Submateri 2: Pengukuran',
    topic: 'Jangka Sorong',
    indicator:
      'Disajikan gambar jangka sorong, peserta didik dapat membaca hasil pengukurannya beserta ketidakpastiannya.',
    cognitiveLevel: 'L2 (C3)',
    stimulus: {
      kind: 'vernier',
      title: 'Pengukuran Tebal Pelat Logam Menggunakan Jangka Sorong',
      caption: 'Jangka sorong memiliki ketelitian (nilai skala terkecil) sebesar 0,01 cm. Perhatikan posisi angka 0 skala nonius dan garis nonius yang tepat berimpit dengan skala utama.',
      mainCm: 2.4,
      vernierIndex: 6,
      precisionCm: 0.01,
      objectLabel: 'Pelat Logam',
    },
    prompt:
      'Berdasarkan pembacaan skala jangka sorong pada gambar di atas, hasil pengukuran tebal pelat logam beserta ketidakpastian mutlaknya ($\\Delta x = \\frac{1}{2} \\times \\text{nst}$) yang paling tepat dilaporkan adalah ....',
    options: [
      { key: 'A', text: '$(2{,}400 \\pm 0{,}005)\\text{ cm}$' },
      { key: 'B', text: '$(2{,}460 \\pm 0{,}005)\\text{ cm}$' },
      { key: 'C', text: '$(2{,}460 \\pm 0{,}050)\\text{ cm}$' },
      { key: 'D', text: '$(2{,}560 \\pm 0{,}005)\\text{ cm}$' },
      { key: 'E', text: '$(2{,}640 \\pm 0{,}005)\\text{ cm}$' },
    ],
    correctAnswer: 'B',
    discussion: {
      konsepFisika:
        'Jangka sorong memiliki dua skala: skala utama (SU) dengan jarak antarstrip $0{,}1\\text{ cm}$ ($1\\text{ mm}$) dan skala nonius/vernier (SN) dengan nilai skala terkecil (nst) $0{,}01\\text{ cm}$.',
      landasanTeoretis:
        'Hasil pembacaan jangka sorong adalah jumlah dari nilai skala utama tepat di sebelah kiri angka 0 nonius ditambah perkalian garis nonius yang segaris (berimpit) dengan skala utama dikali nst ($0{,}01\\text{ cm}$). Untuk pengukuran tunggal, ketidakpastian mutlak $\\Delta x = \\frac{1}{2} \\times \\text{nst} = 0{,}005\\text{ cm}$, dan jumlah angka desimal nilai ukur disetarakan menjadi 3 angka di belakang koma.',
      highlightsRumus: [
        { label: 'Hasil Baca Jangka Sorong', formula: 'x = \\text{SU} + (\\text{SN} \\times 0{,}01\\text{ cm})' },
        { label: 'Ketidakpastian Tunggal', formula: '\\Delta x = \\frac{1}{2} \\times \\text{nst} = \\frac{1}{2} \\times 0{,}01 = 0{,}005\\text{ cm}' },
      ],
      diketahui: [
        'Skala utama tepat sebelum garis 0 nonius: $2{,}4\\text{ cm}$ (4 garis setelah angka 2).',
        'Garis skala nonius yang tepat berimpit lurus dengan garis skala utama: garis ke-$6$.',
        'Nilai skala terkecil (nst) $= 0{,}01\\text{ cm}$.',
      ],
      ditanyakan: 'Laporan hasil pengukuran $(x \\pm \\Delta x)$ dalam satuan $\\text{cm}$.',
      penyelesaianSistematis: [
        'Baca skala utama (SU): angka 0 pada skala nonius berada tepat di sebelah kanan garis $2{,}4\\text{ cm}$ dan belum mencapai $2{,}5\\text{ cm}$, sehingga $\\text{SU} = 2{,}4\\text{ cm}$.',
        'Baca skala nonius (SN): cari garis skala nonius yang segaris lurus dengan salah satu garis skala utama, yakni garis ke-$6$. Nilai nonius $= 6 \\times 0{,}01\\text{ cm} = 0{,}06\\text{ cm}$.',
        'Jumlahkan kedua pembacaan: $x = 2{,}4\\text{ cm} + 0{,}06\\text{ cm} = 2{,}46\\text{ cm}$.',
        'Hitung ketidakpastian mutlak pengukuran tunggal: $\\Delta x = \\frac{1}{2} \\times 0{,}01\\text{ cm} = 0{,}005\\text{ cm}$.',
        'Sesuaikan jumlah angka desimal $x$ mengikuti ketelitian $\\Delta x$ (3 desimal), sehingga $2{,}46\\text{ cm}$ ditulis $2{,}460\\text{ cm}$.',
      ],
      analisisOpsi: {
        A: 'Salah, mengabaikan pembacaan skala nonius ke-6.',
        B: 'Benar, hasil baca $2{,}46\\text{ cm}$ dan ketidakpastian $0{,}005\\text{ cm}$ dituliskan $(2{,}460 \\pm 0{,}005)\\text{ cm}$.',
        C: 'Salah pada nilai ketidakpastian ($0{,}050\\text{ cm}$ merupakan ketidakpastian mistar, bukan jangka sorong).',
        D: 'Salah membaca skala utama sebagai $2{,}5\\text{ cm}$, padahal angka 0 nonius belum melewati garis $2{,}5\\text{ cm}$.',
        E: 'Salah menukar posisi pembacaan nonius dan skala utama.',
      },
      kesimpulan:
        'Hasil pengukuran yang tepat dilaporkan adalah $(2{,}460 \\pm 0{,}005)\\text{ cm}$ (B).',
      catatanPenting: [
        'Selalu baca skala utama yang berada di SEBELAH KIRI garis nol nonius, bukan di kanan atau pada ujung rahang.',
        'Garis yang paling lurus berimpit dengan skala utama adalah garis nonius yang benar.',
      ],
    },
  },
  {
    number: 10,
    group: 'Kelompok A – Besaran, Satuan, dan Pengukuran',
    subMaterial: 'Submateri 2: Pengukuran',
    topic: 'Alat Ukur',
    indicator:
      'Peserta didik dapat mengidentifikasi fungsi/kegunaan jangka sorong.',
    cognitiveLevel: 'L1 (C2)',
    prompt:
      'Seorang siswa teknik hendak mengukur tiga dimensi sebuah komponen silinder berongga berturut-turut: (1) diameter luar silinder, (2) diameter lubang bagian dalam, dan (3) kedalaman lubang baut. Satu alat ukur yang dapat mengukur ketiganya sekaligus beserta pasangan bagian yang tepat adalah ....',
    options: [
      {
        key: 'A',
        text: 'Jangka sorong: (1) rahang bawah/luar, (2) rahang atas/dalam, dan (3) tangkai pengukur kedalaman.',
      },
      {
        key: 'B',
        text: 'Jangka sorong: (1) rahang atas/dalam, (2) rahang bawah/luar, dan (3) sekrup pengunci.',
      },
      {
        key: 'C',
        text: 'Mikrometer sekrup: (1) poros tetap, (2) poros geser, dan (3) gigi pemutar (ratchet).',
      },
      {
        key: 'D',
        text: 'Mistar baja: (1) ujung nol, (2) skala sentimeter, dan (3) skala milimeter.',
      },
      {
        key: 'E',
        text: 'Jangka sorong: (1) tangkai kedalaman, (2) rahang bawah/luar, dan (3) rahang atas/dalam.',
      },
    ],
    correctAnswer: 'A',
    discussion: {
      konsepFisika:
        'Jangka sorong adalah alat ukur panjang serbaguna dengan ketelitian $0{,}1\\text{ mm}$ ($0{,}01\\text{ cm}$) yang dirancang khusus untuk mengukur dimensi luar, dimensi dalam, dan kedalaman suatu benda.',
      landasanTeoretis:
        'Struktur mekanik jangka sorong memiliki tiga bagian fungsional pengukur: rahang bawah (luar) yang menjepit bagian luar benda, rahang atas (dalam) yang dimasukkan ke rongga benda, dan tangkai ukur kedalaman (depth probe) yang memanjang dari ujung skala utama.',
      highlightsRumus: [
        { label: 'Fungsi Rahang Bawah', formula: '\\text{Diameter luar / ketebalan / panjang}' },
        { label: 'Fungsi Rahang Atas', formula: '\\text{Diameter dalam pipa / celah}' },
        { label: 'Fungsi Tangkai Ekor', formula: '\\text{Kedalaman lubang / tabung}' },
      ],
      diketahui: [
        'Kebutuhan pengukuran: (1) diameter luar, (2) diameter dalam, (3) kedalaman lubang.',
      ],
      ditanyakan: 'Alat ukur dan fungsi bagian-bagiannya secara berurutan.',
      penyelesaianSistematis: [
        'Identifikasi alat ukur: mikrometer sekrup dan mistar tidak memiliki bagian pengukur diameter dalam sekaligus kedalaman secara terpadu; hanya jangka sorong yang memiliki ketiganya.',
        'Untuk (1) diameter luar silinder, benda dijepit menggunakan rahang bawah (rahang luar).',
        'Untuk (2) diameter lubang dalam, rahang atas (rahang dalam) dimasukkan ke dalam rongga lalu digeser hingga menyentuh dinding dalam.',
        'Untuk (3) kedalaman lubang baut, tangkai ekor pengukur kedalaman diturunkan sampai menyentuh dasar lubang.',
      ],
      analisisOpsi: {
        A: 'Benar, sesuai fungsi ketiga bagian jangka sorong secara berurutan.',
        B: 'Salah, rahang atas dan bawah tertukar fungsinya, serta sekrup pengunci berfungsi menahan skala bukan mengukur kedalaman.',
        C: 'Salah, mikrometer sekrup tidak dapat mengukur diameter dalam maupun kedalaman lubang.',
        D: 'Salah, mistar tidak akurat untuk mengukur diameter dalam maupun kedalaman lubang sempit.',
        E: 'Salah, urutan fungsi bagian jangka sorong terbalik.',
      },
      kesimpulan:
        'Alat dan bagian yang tepat adalah jangka sorong dengan (1) rahang bawah, (2) rahang atas, dan (3) tangkai pengukur kedalaman (A).',
      catatanPenting: [
        'Jangan memaksa menggunakan mikrometer sekrup untuk mengukur diameter dalam pipa atau kedalaman lubang.',
        'Gunakan sekrup pengunci pada jangka sorong sebelum melepas alat dari benda jika posisi pembacaan sulit dilihat.',
      ],
    },
  },
  {
    number: 11,
    group: 'Kelompok A – Besaran, Satuan, dan Pengukuran',
    subMaterial: 'Submateri 3: Angka Penting',
    topic: 'Aturan Angka Penting',
    indicator:
      'Disajikan nilai hasil pengukuran, peserta didik dapat menentukan jumlah angka pentingnya.',
    cognitiveLevel: 'L1 (C2)',
    prompt:
      'Dalam suatu praktikum fisika dasar, ketebalan lapisan pelindung terukur sebesar $0{,}004050\\text{ m}$. Jumlah angka penting pada hasil pengukuran tersebut adalah ....',
    options: [
      { key: 'A', text: '2 angka penting' },
      { key: 'B', text: '3 angka penting' },
      { key: 'C', text: '4 angka penting' },
      { key: 'D', text: '6 angka penting' },
      { key: 'E', text: '7 angka penting' },
    ],
    correctAnswer: 'C',
    discussion: {
      konsepFisika:
        'Angka penting (significant figures) terdiri atas semua angka pasti dan satu angka taksiran yang diperoleh dari hasil pengukuran alat ukur.',
      landasanTeoretis:
        'Aturan penentuan jumlah angka penting meliputi: (1) semua angka bukan nol adalah angka penting; (2) angka nol yang terletak di antara angka bukan nol adalah angka penting; (3) angka nol di sebelah kiri angka bukan nol pertama (leading zeros) BUKAN angka penting; (4) angka nol di sebelah kanan tanda desimal setelah angka bukan nol adalah angka penting.',
      highlightsRumus: [
        { label: 'Bentuk Notasi Ilmiah', formula: '0{,}004050\\text{ m} = 4{,}050 \\times 10^{-3}\\text{ m}' },
      ],
      diketahui: ['Nilai hasil pengukuran $= 0{,}004050\\text{ m}$'],
      ditanyakan: 'Jumlah angka penting pada bilangan $0{,}004050$.',
      penyelesaianSistematis: [
        'Tiga angka nol di awal (`0,00`) berada di sebelah kiri angka bukan nol pertama (`4`), sehingga hanya penanda posisi desimal dan BUKAN angka penting.',
        'Angka `4` dan `5` merupakan angka bukan nol, sehingga termasuk angka penting (2 angka).',
        'Angka `0` di antara `4` dan `5` merupakan nol apit, sehingga termasuk angka penting (1 angka).',
        'Angka `0` paling kanan setelah angka `5` pada bilangan desimal menunjukkan ketelitian alat ukur, sehingga termasuk angka penting (1 angka).',
        'Total angka penting adalah digit `4, 0, 5, 0` = 4 angka penting.',
      ],
      analisisOpsi: {
        A: 'Salah, hanya menghitung digit `4` dan `5` tanpa mengikutsertakan nol apit dan nol trailing desimal.',
        B: 'Salah, melupakan nol di paling kanan setelah tanda desimal.',
        C: 'Benar, digit penting pada $0{,}004050$ adalah `4`, `0`, `5`, dan `0` (4 angka penting).',
        D: 'Salah, ikut menghitung dua nol di belakang koma setelah nol satuan.',
        E: 'Salah, menghitung seluruh 7 digit yang tertulis.',
      },
      kesimpulan: 'Bilangan $0{,}004050\\text{ m}$ memiliki 4 angka penting (C).',
      catatanPenting: [
        'Cara termudah mengecek angka penting adalah mengubahnya ke notasi ilmiah: $4{,}050 \\times 10^{-3}$, lalu hitung seluruh digit pada mantisa (`4,050` = 4 AP).',
      ],
    },
  },
  {
    number: 12,
    group: 'Kelompok A – Besaran, Satuan, dan Pengukuran',
    subMaterial: 'Submateri 3: Angka Penting',
    topic: 'Aturan Angka Penting',
    indicator:
      'Disajikan 5 pilihan nilai pengukuran, peserta didik dapat memilih nilai yang memiliki 3 angka penting.',
    cognitiveLevel: 'L1 (C2)',
    prompt:
      'Dari lima data hasil pengukuran di laboratorium berikut ini, nilai pengukuran yang memiliki tepat 3 angka penting adalah ....',
    options: [
      { key: 'A', text: '$0{,}02040\\text{ m}$' },
      { key: 'B', text: '$0{,}00508\\text{ kg}$' },
      { key: 'C', text: '$1{,}2050\\text{ s}$' },
      { key: 'D', text: '$40{,}00\\text{ cm}$' },
      { key: 'E', text: '$0{,}3500\\text{ A}$' },
    ],
    correctAnswer: 'B',
    discussion: {
      konsepFisika:
        'Ketepatan membaca angka penting sangat bergantung pada kemampuan membedakan angka nol pengisi posisi desimal (leading zero) dengan angka nol hasil pengukuran (nol apit dan nol kanan desimal).',
      landasanTeoretis:
        'Angka nol sebelum angka bukan nol pertama pada bilangan desimal kurang dari satu tidak dihitung sebagai angka penting. Sebaliknya, nol di tengah dan nol di akhir pecahan desimal selalu dihitung sebagai angka penting.',
      highlightsRumus: [
        { label: 'Cek Mantisa Ilmiah', formula: '0{,}00508 = 5{,}08 \\times 10^{-3} \\;\\; (3\\text{ AP})' },
      ],
      diketahui: [
        'Opsi A: $0{,}02040\\text{ m}$',
        'Opsi B: $0{,}00508\\text{ kg}$',
        'Opsi C: $1{,}2050\\text{ s}$',
        'Opsi D: $40{,}00\\text{ cm}$',
        'Opsi E: $0{,}3500\\text{ A}$',
      ],
      ditanyakan: 'Nilai pengukuran yang memiliki tepat 3 angka penting.',
      penyelesaianSistematis: [
        'Opsi A ($0{,}02040$): `0,0` bukan AP; `2, 0, 4, 0` adalah AP $\\rightarrow$ 4 angka penting.',
        'Opsi B ($0{,}00508$): `0,00` bukan AP; `5, 0, 8` adalah AP $\\rightarrow$ 3 angka penting.',
        'Opsi C ($1{,}2050$): `1, 2, 0, 5, 0` semuanya AP $\\rightarrow$ 5 angka penting.',
        'Opsi D ($40{,}00$): `4, 0, 0, 0` semuanya AP $\\rightarrow$ 4 angka penting.',
        'Opsi E ($0{,}3500$): `0,` bukan AP; `3, 5, 0, 0` adalah AP $\\rightarrow$ 4 angka penting.',
      ],
      analisisOpsi: {
        A: 'Salah, memiliki 4 angka penting (`2, 0, 4, 0`).',
        B: 'Benar, memiliki tepat 3 angka penting (`5, 0, 8`).',
        C: 'Salah, memiliki 5 angka penting (`1, 2, 0, 5, 0`).',
        D: 'Salah, memiliki 4 angka penting (`4, 0, 0, 0`).',
        E: 'Salah, memiliki 4 angka penting (`3, 5, 0, 0`).',
      },
      kesimpulan: 'Nilai yang memiliki tepat 3 angka penting adalah $0{,}00508\\text{ kg}$ (B).',
      catatanPenting: [
        'Nol di sebelah kanan tanda koma setelah angka bukan nol sengaja ditulis oleh pembuat alat ukur untuk menunjukkan ketelitian alat.',
      ],
    },
  },
  {
    number: 13,
    group: 'Kelompok A – Besaran, Satuan, dan Pengukuran',
    subMaterial: 'Submateri 3: Angka Penting',
    topic: 'Aturan Angka Penting',
    indicator:
      'Disajikan bilangan desimal, peserta didik dapat menentukan jumlah angka pentingnya.',
    cognitiveLevel: 'L1 (C2)',
    prompt:
      'Hasil pembacaan massa sampel bubuk mineral pada neraca analitik adalah $0{,}0030900\\text{ kg}$. Banyaknya angka penting pada bilangan desimal tersebut adalah ....',
    options: [
      { key: 'A', text: '2' },
      { key: 'B', text: '3' },
      { key: 'C', text: '4' },
      { key: 'D', text: '5' },
      { key: 'E', text: '8' },
    ],
    correctAnswer: 'D',
    discussion: {
      konsepFisika:
        'Bilangan desimal yang sangat kecil sering memuat beberapa angka nol di depan sekaligus angka nol di tengah dan di belakang.',
      landasanTeoretis:
        'Angka nol di depan angka `3` hanya berfungsi menunjukkan orde desimal (seperseribu), sehingga bukan angka penting. Sementara itu, angka nol di antara `3` dan `9` serta dua angka nol di belakang `9` merupakan angka penting karena berada di sebelah kanan angka bukan nol dan di belakang tanda desimal.',
      highlightsRumus: [
        { label: 'Notasi Ilmiah', formula: '0{,}0030900 = 3{,}0900 \\times 10^{-3}' },
      ],
      diketahui: ['Bilangan desimal $0{,}0030900\\text{ kg}$.'],
      ditanyakan: 'Jumlah angka penting pada bilangan tersebut.',
      penyelesaianSistematis: [
        'Abaikan tiga angka nol di sebelah kiri angka `3` (`0,00`).',
        'Hitung mulai dari angka bukan nol pertama (`3`) hingga digit paling kanan (`0`).',
        'Digit-digit penting tersebut adalah `3`, `0`, `9`, `0`, dan `0`.',
        'Total terdapat 5 angka penting.',
      ],
      analisisOpsi: {
        A: 'Salah, hanya menghitung `3` dan `9`.',
        B: 'Salah, mengabaikan dua nol di kanan `9`.',
        C: 'Salah, hanya menghitung satu nol di belakang.',
        D: 'Benar, `3, 0, 9, 0, 0` berjumlah 5 angka penting.',
        E: 'Salah, ikut menghitung seluruh nol pengisi desimal di depan.',
      },
      kesimpulan: 'Jumlah angka penting pada $0{,}0030900\\text{ kg}$ adalah 5 (D).',
      catatanPenting: [
        'Mulailah menghitung angka penting dari digit bukan nol paling kiri sampai digit paling kanan jika bilangan memiliki tanda koma desimal.',
      ],
    },
  },
  {
    number: 14,
    group: 'Kelompok A – Besaran, Satuan, dan Pengukuran',
    subMaterial: 'Submateri 3: Angka Penting',
    topic: 'Operasi Penjumlahan AP',
    indicator:
      'Disajikan data panjang dua kabel, peserta didik dapat menghitung jumlah panjangnya sesuai aturan angka penting.',
    cognitiveLevel: 'L2 (C3)',
    prompt:
      'Seorang teknisi jaringan menyambungkan dua potongan kabel listrik. Panjang kabel pertama terukur $14{,}68\\text{ m}$ dan panjang kabel kedua terukur $5{,}7\\text{ m}$. Jika kedua kabel disambung lurus tanpa tumpang tindih, panjang total kabel yang tepat dilaporkan menurut aturan angka penting adalah ....',
    options: [
      { key: 'A', text: '$20{,}38\\text{ m}$' },
      { key: 'B', text: '$20{,}3\\text{ m}$' },
      { key: 'C', text: '$20{,}4\\text{ m}$' },
      { key: 'D', text: '$20\\text{ m}$' },
      { key: 'E', text: '$21\\text{ m}$' },
    ],
    correctAnswer: 'C',
    discussion: {
      konsepFisika:
        'Penjumlahan hasil pengukuran tidak ditentukan oleh banyaknya angka penting total, melainkan oleh ketelitian desimal (jumlah angka di belakang koma) yang paling sedikit atau paling kasar.',
      landasanTeoretis:
        'Dalam penjumlahan dan pengurangan angka penting, hasil perhitungan hanya boleh mengandung satu angka taksiran. Oleh karena itu, hasil akhir harus dibulatkan mengikuti jumlah tempat desimal paling sedikit di antara bilangan-bilangan yang dioperasikan.',
      highlightsRumus: [
        { label: 'Aturan Penjumlahan AP', formula: '\\text{Jumlah desimal hasil} = \\min(\\text{desimal suku})' },
      ],
      diketahui: [
        'Panjang kabel 1 ($l_1$) $= 14{,}68\\text{ m}$ (2 angka di belakang koma, angka taksiran pada perseratusan `8`).',
        'Panjang kabel 2 ($l_2$) $= 5{,}7\\text{ m}$ (1 angka di belakang koma, angka taksiran pada persepuluhan `7`).',
      ],
      ditanyakan: 'Panjang total kabel ($l_1 + l_2$) sesuai aturan angka penting.',
      penyelesaianSistematis: [
        'Jumlahkan kedua nilai secara biasa: $14{,}68 + 5{,}7 = 20{,}38\\text{ m}$.',
        'Identifikasi tempat desimal masing-masing data: $14{,}68$ memiliki 2 tempat desimal, sedangkan $5{,}7$ memiliki 1 tempat desimal.',
        'Sesuai aturan penjumlahan angka penting, hasil harus dibulatkan hingga memiliki 1 tempat desimal (mengikuti $5{,}7\\text{ m}$).',
        'Karena digit kedua di belakang koma adalah `8` ($\\ge 5$), maka `3` dibulatkan naik menjadi `4`, sehingga diperoleh $20{,}4\\text{ m}$.',
      ],
      analisisOpsi: {
        A: 'Salah, $20{,}38\\text{ m}$ belum dibulatkan dan masih memiliki dua angka taksiran.',
        B: 'Salah, keliru membulatkan ke bawah meskipun digit berikutnya adalah 8.',
        C: 'Benar, $20{,}38\\text{ m}$ dibulatkan menjadi 1 tempat desimal yaitu $20{,}4\\text{ m}$.',
        D: 'Salah, keliru menerapkan aturan perkalian (2 AP) untuk operasi penjumlahan.',
        E: 'Salah pembulatan dan salah aturan tempat desimal.',
      },
      kesimpulan: 'Panjang total kabel sesuai aturan angka penting adalah $20{,}4\\text{ m}$ (C).',
      catatanPenting: [
        'Penjumlahan/pengurangan melihat JUMLAH ANGKA DI BELAKANG KOMA, sedangkan perkalian/pembagian melihat TOTAL ANGKA PENTING.',
      ],
    },
  },
  {
    number: 15,
    group: 'Kelompok A – Besaran, Satuan, dan Pengukuran',
    subMaterial: 'Submateri 3: Angka Penting',
    topic: 'Operasi Pengurangan AP',
    indicator:
      'Disajikan data massa dua benda, peserta didik dapat menghitung hasil pengurangannya sesuai aturan angka penting.',
    cognitiveLevel: 'L2 (C3)',
    prompt:
      'Sebuah gelas kimia berisi cairan bermassa total $48{,}62\\text{ g}$. Setelah cairan dituangkan keluar, massa gelas kimia kosong tertimbang sebesar $15{,}3\\text{ g}$. Berdasarkan aturan angka penting, massa cairan yang dituangkan adalah ....',
    options: [
      { key: 'A', text: '$33{,}32\\text{ g}$' },
      { key: 'B', text: '$33{,}3\\text{ g}$' },
      { key: 'C', text: '$33{,}4\\text{ g}$' },
      { key: 'D', text: '$33\\text{ g}$' },
      { key: 'E', text: '$33{,}0\\text{ g}$' },
    ],
    correctAnswer: 'B',
    discussion: {
      konsepFisika:
        'Pengurangan dua besaran hasil pengukuran mengikuti kaidah ketelitian tempat desimal paling sedikit, sama seperti penjumlahan.',
      landasanTeoretis:
        'Ketika bilangan dengan 2 tempat desimal dikurangi bilangan dengan 1 tempat desimal, posisi persepuluhan sudah mengandung ketidakpastian dari alat kedua, sehingga hasil tidak boleh dilaporkan lebih teliti hingga perseratusan.',
      highlightsRumus: [
        { label: 'Selisih Massa', formula: 'm_{\\text{cairan}} = m_{\\text{total}} - m_{\\text{gelas}}' },
      ],
      diketahui: [
        '$m_{\\text{total}} = 48{,}62\\text{ g}$ (2 angka di belakang koma)',
        '$m_{\\text{gelas}} = 15{,}3\\text{ g}$ (1 angka di belakang koma)',
      ],
      ditanyakan: 'Massa cairan ($m_{\\text{total}} - m_{\\text{gelas}}$) sesuai aturan angka penting.',
      penyelesaianSistematis: [
        'Lakukan pengurangan matematis: $48{,}62 - 15{,}3 = 33{,}32\\text{ g}$.',
        'Bandingkan jumlah angka di belakang koma: $48{,}62$ (2 desimal) dan $15{,}3$ (1 desimal).',
        'Ambil jumlah desimal terkecil yaitu 1 angka di belakang koma.',
        'Bulatkan $33{,}32\\text{ g}$ menjadi 1 tempat desimal: karena angka perseratusannya adalah `2` ($< 5$), maka dibulatkan ke bawah menjadi $33{,}3\\text{ g}$.',
      ],
      analisisOpsi: {
        A: 'Salah, $33{,}32\\text{ g}$ belum disesuaikan dengan aturan 1 tempat desimal.',
        B: 'Benar, $33{,}32\\text{ g}$ dibulatkan hingga 1 tempat desimal menjadi $33{,}3\\text{ g}$.',
        C: 'Salah, angka `2` tidak dibulatkan ke atas.',
        D: 'Salah, membuang semua angka desimal tidak sesuai kaidah pengurangan AP.',
        E: 'Salah menghitung selisih angka persepuluhan.',
      },
      kesimpulan: 'Massa cairan yang tepat menurut aturan angka penting adalah $33{,}3\\text{ g}$ (B).',
      catatanPenting: [
        'Pada $33{,}3\\text{ g}$, meskipun hasilnya memiliki 3 angka penting, pertimbangan utamanya tetap jumlah 1 tempat desimal dari $15{,}3\\text{ g}$.',
      ],
    },
  },
  {
    number: 16,
    group: 'Kelompok A – Besaran, Satuan, dan Pengukuran',
    subMaterial: 'Submateri 3: Angka Penting',
    topic: 'Operasi Pembagian AP',
    indicator:
      'Disajikan data massa dan volume zat cair, peserta didik dapat menentukan massa jenisnya sesuai aturan angka penting.',
    cognitiveLevel: 'L2 (C3)',
    prompt:
      'Di laboratorium kimia, seorang peserta didik mengukur massa sampel cairan sebesar $64{,}8\\text{ g}$ dan volumenya sebesar $52\\text{ cm}^3$. Berdasarkan aturan angka penting, massa jenis zat cair tersebut adalah ....',
    options: [
      { key: 'A', text: '$1{,}2\\text{ g/cm}^3$' },
      { key: 'B', text: '$1{,}25\\text{ g/cm}^3$' },
      { key: 'C', text: '$1{,}246\\text{ g/cm}^3$' },
      { key: 'D', text: '$1{,}3\\text{ g/cm}^3$' },
      { key: 'E', text: '$1{,}20\\text{ g/cm}^3$' },
    ],
    correctAnswer: 'A',
    discussion: {
      konsepFisika:
        'Massa jenis ($\\rho$) didefinisikan sebagai perbandingan antara massa benda dan volumenya. Operasi pembagian dua hasil pengukuran harus mematuhi aturan angka penting perkalian dan pembagian.',
      landasanTeoretis:
        'Pada operasi perkalian dan pembagian, jumlah angka penting hasil akhir harus sama dengan jumlah angka penting PALING SEDIKIT dari bilangan-bilangan yang dioperasikan.',
      highlightsRumus: [
        { label: 'Rumus Massa Jenis', formula: '\\rho = \\frac{m}{V}' },
      ],
      diketahui: [
        'Massa zat cair $m = 64{,}8\\text{ g}$ (memiliki 3 angka penting).',
        'Volume zat cair $V = 52\\text{ cm}^3$ (memiliki 2 angka penting).',
      ],
      ditanyakan: 'Massa jenis zat cair ($\\rho$) sesuai aturan angka penting.',
      penyelesaianSistematis: [
        'Hitung pembagian secara matematis: $\\rho = \\frac{64{,}8\\text{ g}}{52\\text{ cm}^3} \\approx 1{,}24615...\\text{ g/cm}^3$.',
        'Tentukan jumlah angka penting masing-masing data: $64{,}8$ memiliki 3 AP dan $52$ memiliki 2 AP.',
        'Sesuai aturan pembagian AP, hasil akhir wajib memiliki jumlah angka penting paling sedikit, yaitu 2 angka penting.',
        'Bulatkan $1{,}24615...$ hingga 2 angka penting: karena digit ketiga adalah `4` ($< 5$), maka dibulatkan menjadi $1{,}2\\text{ g/cm}^3$.',
      ],
      analisisOpsi: {
        A: 'Benar, hasil pembagian $1{,}246...$ dibulatkan menjadi 2 angka penting yaitu $1{,}2\\text{ g/cm}^3$.',
        B: 'Salah, $1{,}25\\text{ g/cm}^3$ memiliki 3 angka penting (mengikuti $64{,}8$, bukan yang paling sedikit).',
        C: 'Salah, $1{,}246\\text{ g/cm}^3$ memiliki 4 angka penting.',
        D: 'Salah pembulatan: digit ketiga `4` dibulatkan ke bawah, tidak boleh langsung dibulatkan berantai dari `6` menjadi `5` lalu ke `3`.',
        E: 'Salah, $1{,}20\\text{ g/cm}^3$ memiliki 3 angka penting.',
      },
      kesimpulan: 'Massa jenis zat cair sesuai aturan angka penting adalah $1{,}2\\text{ g/cm}^3$ (A).',
      catatanPenting: [
        'Aturan pembulatan hanya melihat satu digit tepat di sebelah kanan batas pembulatan (`4` pada `1,246`), bukan pembulatan berantai dari kanan.',
      ],
    },
  },
  {
    number: 17,
    group: 'Kelompok A – Besaran, Satuan, dan Pengukuran',
    subMaterial: 'Submateri 3: Angka Penting',
    topic: 'Operasi Perkalian AP',
    indicator:
      'Disajikan ukuran panjang dan lebar persegi panjang, peserta didik dapat menghitung luasnya sesuai aturan angka penting.',
    cognitiveLevel: 'L2 (C3)',
    prompt:
      'Sebuah pelat aluminium berbentuk persegi panjang diukur panjangnya $12{,}4\\text{ cm}$ dan lebarnya $4{,}2\\text{ cm}$. Luas permukaan pelat tersebut menurut aturan angka penting adalah ....',
    options: [
      { key: 'A', text: '$52{,}08\\text{ cm}^2$' },
      { key: 'B', text: '$52{,}1\\text{ cm}^2$' },
      { key: 'C', text: '$52{,}0\\text{ cm}^2$' },
      { key: 'D', text: '$52\\text{ cm}^2$' },
      { key: 'E', text: '$50\\text{ cm}^2$' },
    ],
    correctAnswer: 'D',
    discussion: {
      konsepFisika:
        'Perhitungan luas bangun datar dari dua pengukuran panjang mengikuti kaidah perkalian angka penting.',
      landasanTeoretis:
        'Dalam perkalian dua bilangan hasil pengukuran, jumlah angka penting hasil akhir tidak boleh melebihi jumlah angka penting terkecil dari faktor-faktor pengalinya.',
      highlightsRumus: [
        { label: 'Luas Persegi Panjang', formula: 'A = p \\times l' },
      ],
      diketahui: [
        'Panjang $p = 12{,}4\\text{ cm}$ (3 angka penting).',
        'Lebar $l = 4{,}2\\text{ cm}$ (2 angka penting).',
      ],
      ditanyakan: 'Luas pelat ($A$) sesuai aturan angka penting.',
      penyelesaianSistematis: [
        'Kalikan panjang dan lebar: $A = 12{,}4\\text{ cm} \\times 4{,}2\\text{ cm} = 52{,}08\\text{ cm}^2$.',
        'Tentukan batas angka penting hasil: antara 3 AP dan 2 AP, yang paling sedikit adalah 2 angka penting.',
        'Bulatkan $52{,}08\\text{ cm}^2$ menjadi 2 angka penting.',
        'Karena digit ketiga adalah `0` ($< 5$), hasilnya adalah $52\\text{ cm}^2$.',
      ],
      analisisOpsi: {
        A: 'Salah, $52{,}08\\text{ cm}^2$ memiliki 4 angka penting dan belum dibulatkan.',
        B: 'Salah, $52{,}1\\text{ cm}^2$ memiliki 3 angka penting (seharusnya 2 angka penting).',
        C: 'Salah, $52{,}0\\text{ cm}^2$ memiliki 3 angka penting.',
        D: 'Benar, $52\\text{ cm}^2$ tepat memiliki 2 angka penting mengikuti lebar $4{,}2\\text{ cm}$.',
        E: 'Salah, $50\\text{ cm}^2$ menyimpang terlalu jauh dari nilai $52{,}08$.',
      },
      kesimpulan: 'Luas pelat sesuai aturan angka penting adalah $52\\text{ cm}^2$ (D).',
      catatanPenting: [
        'Jangan menuliskan `.0` di belakang `52` karena `52,0` akan dihitung memiliki 3 angka penting.',
      ],
    },
  },
  {
    number: 18,
    group: 'Kelompok A – Besaran, Satuan, dan Pengukuran',
    subMaterial: 'Submateri 3: Angka Penting',
    topic: 'Operasi Perkalian AP',
    indicator:
      'Disajikan ukuran lahan, peserta didik dapat menghitung luas lahan sesuai aturan angka penting.',
    cognitiveLevel: 'L2 (C3)',
    prompt:
      'Sebidang lahan kebun percobaan di sekolah berbentuk persegi panjang memiliki panjang terukur $24{,}5\\text{ m}$ dan lebar $8{,}4\\text{ m}$. Luas lahan kebun tersebut apabila dituliskan sesuai aturan angka penting dan notasi ilmiah adalah ....',
    options: [
      { key: 'A', text: '$205{,}8\\text{ m}^2$' },
      { key: 'B', text: '$206\\text{ m}^2$' },
      { key: 'C', text: '$2{,}06 \\times 10^2\\text{ m}^2$' },
      { key: 'D', text: '$2{,}1 \\times 10^2\\text{ m}^2$' },
      { key: 'E', text: '$2{,}0 \\times 10^2\\text{ m}^2$' },
    ],
    correctAnswer: 'D',
    discussion: {
      konsepFisika:
        'Ketika hasil pembulatan angka penting memerlukan penghilangan angka di depan koma (seperti ratusan ke puluhan), penulisan notasi ilmiah menghilangkan keraguan apakah angka nol di belakang termasuk angka penting atau bukan.',
      landasanTeoretis:
        'Luas lahan diperoleh dari perkalian panjang dan lebar. Hasil perkalian wajib dibulatkan ke jumlah angka penting paling sedikit dari kedua besaran ukur.',
      highlightsRumus: [
        { label: 'Luas Lahan', formula: 'L = p \\times l' },
        { label: 'Notasi Ilmiah Baku', formula: 'a \\times 10^n, \\;\\; 1 \\le a < 10' },
      ],
      diketahui: [
        'Panjang lahan $p = 24{,}5\\text{ m}$ (3 angka penting).',
        'Lebar lahan $l = 8{,}4\\text{ m}$ (2 angka penting).',
      ],
      ditanyakan: 'Luas lahan sesuai aturan angka penting dalam notasi ilmiah.',
      penyelesaianSistematis: [
        'Hitung luas secara eksak: $L = 24{,}5\\text{ m} \\times 8{,}4\\text{ m} = 205{,}8\\text{ m}^2$.',
        'Identifikasi jumlah AP minimum: 2 angka penting (dari $8{,}4\\text{ m}$).',
        'Nyatakan $205{,}8$ dalam notasi ilmiah: $2{,}058 \\times 10^2\\text{ m}^2$.',
        'Bulatkan mantisa $2{,}058$ menjadi 2 angka penting: karena digit ketiga adalah `5` yang diikuti angka `8` (bukan nol, sehingga lebih besar dari setengah), maka dibulatkan ke atas menjadi $2{,}1 \\times 10^2\\text{ m}^2$.',
      ],
      analisisOpsi: {
        A: 'Salah, $205{,}8\\text{ m}^2$ memiliki 4 angka penting.',
        B: 'Salah, $206\\text{ m}^2$ memiliki 3 angka penting.',
        C: 'Salah, $2{,}06 \\times 10^2\\text{ m}^2$ memiliki 3 angka penting.',
        D: 'Benar, $2{,}1 \\times 10^2\\text{ m}^2$ tepat memiliki 2 angka penting dan hasil pembulatan dari $205{,}8$ ke ratusan puluhan terdekat ($210$).',
        E: 'Salah pembulatan: $205{,}8$ lebih dekat ke $210$ daripada $200$.',
      },
      kesimpulan: 'Luas lahan sesuai aturan angka penting adalah $2{,}1 \\times 10^2\\text{ m}^2$ (D).',
      catatanPenting: [
        'Notasi ilmiah selalu membuat jumlah angka penting menjadi jelas tanpa ambigu.',
      ],
    },
  },
  {
    number: 19,
    group: 'Kelompok A – Besaran, Satuan, dan Pengukuran',
    subMaterial: 'Submateri 3: Angka Penting',
    topic: 'Mikrometer Sekrup',
    indicator:
      'Disajikan gambar skala mikrometer sekrup, peserta didik dapat membaca hasil pengukuran tebal pelat beserta ketidakpastiannya.',
    cognitiveLevel: 'L2 (C3)',
    stimulus: {
      kind: 'micrometer',
      title: 'Pengukuran Tebal Pelat Baja dengan Mikrometer Sekrup',
      caption: 'Mikrometer sekrup memiliki nilai skala terkecil (ketelitian) 0,01 mm. Amati garis skala utama (atas = 1 mm, bawah = 0,5 mm) dan garis skala putar yang sejajar sumbu mendatar.',
      readings: [{ label: 'Tebal Pelat', valueMm: 4.73, precisionMm: 0.01 }],
    },
    prompt:
      'Berdasarkan gambar skala mikrometer sekrup tersebut, hasil pengukuran ketebalan pelat beserta ketidakpastian mutlaknya ($\\Delta x = \\frac{1}{2} \\times \\text{nst}$) yang tepat adalah ....',
    options: [
      { key: 'A', text: '$(4{,}230 \\pm 0{,}005)\\text{ mm}$' },
      { key: 'B', text: '$(4{,}523 \\pm 0{,}005)\\text{ mm}$' },
      { key: 'C', text: '$(4{,}730 \\pm 0{,}005)\\text{ mm}$' },
      { key: 'D', text: '$(4{,}730 \\pm 0{,}050)\\text{ mm}$' },
      { key: 'E', text: '$(4{,}780 \\pm 0{,}005)\\text{ mm}$' },
    ],
    correctAnswer: 'C',
    discussion: {
      konsepFisika:
        'Mikrometer sekrup digunakan untuk mengukur ketebalan benda tipis atau diameter benda kecil dengan ketelitian hingga $0{,}01\\text{ mm}$.',
      landasanTeoretis:
        'Pembacaan mikrometer sekrup merupakan penjumlahan skala utama (sleeve) dan skala putar (thimble). Garis bagian atas pada skala utama bernilai kelipatan $1\\text{ mm}$, sedangkan garis bagian bawah bernilai kelipatan $0{,}5\\text{ mm}$ di antara angka bulat. Satu skala pada selubung putar bernilai $0{,}01\\text{ mm}$, sehingga ketidakpastian pengukuran tunggalnya $\\Delta x = \\frac{1}{2} \\times 0{,}01\\text{ mm} = 0{,}005\\text{ mm}$.',
      highlightsRumus: [
        { label: 'Pembacaan Mikrometer', formula: 'x = \\text{SU} + (\\text{SP} \\times 0{,}01\\text{ mm})' },
        { label: 'Ketidakpastian', formula: '\\Delta x = \\frac{1}{2} \\times 0{,}01\\text{ mm} = 0{,}005\\text{ mm}' },
      ],
      diketahui: [
        'Garis skala utama atas yang terlihat sebelum tepi selubung putar: $4\\text{ mm}$.',
        'Garis setengah milimeter di bagian bawah setelah angka 4 sudah terlihat jelas, sehingga $\\text{SU} = 4{,}5\\text{ mm}$.',
        'Garis skala putar yang segaris lurus dengan garis poros mendatar: skala ke-$23$.',
      ],
      ditanyakan: 'Hasil pengukuran $(x \\pm \\Delta x)$ dalam satuan $\\text{mm}$.',
      penyelesaianSistematis: [
        'Baca skala utama: garis $4\\text{ mm}$ terlihat diikuti garis bawah $0{,}5\\text{ mm}$ di kanannya, sehingga $\\text{SU} = 4{,}5\\text{ mm}$.',
        'Baca skala putar: garis ke-$23$ berimpit lurus dengan garis horizontal skala utama, nilainya $= 23 \\times 0{,}01\\text{ mm} = 0{,}23\\text{ mm}$.',
        'Jumlahkan kedua skala: $x = 4{,}5\\text{ mm} + 0{,}23\\text{ mm} = 4{,}73\\text{ mm}$.',
        'Hitung ketidakpastian: $\\Delta x = \\frac{1}{2} \\times 0{,}01\\text{ mm} = 0{,}005\\text{ mm}$.',
        'Sesuaikan jumlah angka desimal nilai ukur dengan $\\Delta x$ (3 desimal): $(4{,}730 \\pm 0{,}005)\\text{ mm}$.',
      ],
      analisisOpsi: {
        A: 'Salah, melewatkan garis setengah milimeter ($0{,}5\\text{ mm}$) di bagian bawah skala utama.',
        B: 'Salah menggabungkan angka $4{,}5$ dengan $23$ tanpa penjumlahan desimal yang benar.',
        C: 'Benar, $4{,}5 + 0{,}23 = 4{,}73\\text{ mm}$ dilaporkan dengan ketidakpastian $\\pm 0{,}005\\text{ mm}$ menjadi $(4{,}730 \\pm 0{,}005)\\text{ mm}$.',
        D: 'Salah nilai ketidakpastian ($0{,}050\\text{ mm}$ adalah 10 kali lebih besar dari yang semestinya).',
        E: 'Salah membaca skala putar.',
      },
      kesimpulan: 'Hasil pengukuran tebal pelat adalah $(4{,}730 \\pm 0{,}005)\\text{ mm}$ (C).',
      catatanPenting: [
        'Selalu periksa garis $0{,}5\\text{ mm}$ di bagian bawah skala utama sebelum menjumlahkan dengan skala putar!',
      ],
    },
  },
  {
    number: 20,
    group: 'Kelompok A – Besaran, Satuan, dan Pengukuran',
    subMaterial: 'Submateri 3: Angka Penting',
    topic: 'Pengukuran dan Angka Penting',
    indicator:
      'Disajikan gambar skala mikrometer untuk diameter dan tinggi kapsul, peserta didik dapat menghitung volume kapsul sesuai aturan AP.',
    cognitiveLevel: 'L3 (C4)',
    stimulus: {
      kind: 'micrometer',
      title: 'Pengukuran Diameter (d) dan Panjang Total (L) Kapsul Obat',
      caption: 'Kapsul dimodelkan sebagai sebuah tabung (silinder) yang kedua ujungnya tertutup setengah bola identik (berdiameter sama dengan diameter silinder). Gunakan π = 3,14.',
      readings: [
        { label: 'Diameter Kapsul (d)', valueMm: 6.2, precisionMm: 0.01 },
        { label: 'Panjang Total Kapsul (L)', valueMm: 14.55, precisionMm: 0.01 },
      ],
    },
    prompt:
      'Berdasarkan pembacaan kedua mikrometer sekrup di atas (gunakan $\\pi = 3{,}14$), volume kapsul tersebut jika dilaporkan sesuai aturan angka penting adalah ....',
    options: [
      { key: 'A', text: '$376{,}69\\text{ mm}^3$' },
      { key: 'B', text: '$377\\text{ mm}^3$' },
      { key: 'C', text: '$444\\text{ mm}^3$' },
      { key: 'D', text: '$3{,}8 \\times 10^2\\text{ mm}^3$' },
      { key: 'E', text: '$501\\text{ mm}^3$' },
    ],
    correctAnswer: 'B',
    discussion: {
      konsepFisika:
        'Soal keterampilan proses tingkat lanjut ini memadukan pembacaan instrumen ukur presisi, pemodelan geometri tiga dimensi (gabungan silinder dan dua setengah bola yang membentuk satu bola utuh), serta aturan pembulatan angka penting.',
      landasanTeoretis:
        'Sebuah kapsul dengan panjang total $L$ dan diameter $d$ memiliki dua ujung setengah bola berjari-jari $r = \\frac{d}{2}$. Gabungan dua ujung setengah bola tersebut membentuk satu bola penuh bervolume $\\frac{4}{3}\\pi r^3$, sedangkan bagian tengah berupa silinder dengan tinggi efektif $h_{\\text{sil}} = L - 2r = L - d$.',
      highlightsRumus: [
        { label: 'Tinggi Bagian Silinder', formula: 'h_{\\text{sil}} = L - d' },
        { label: 'Volume Silinder', formula: 'V_{\\text{sil}} = \\pi r^2 h_{\\text{sil}}' },
        { label: 'Volume 2 Ujung ½ Bola', formula: 'V_{\\text{bola}} = \\frac{4}{3}\\pi r^3' },
        { label: 'Volume Total Kapsul', formula: 'V = \\pi r^2 h_{\\text{sil}} + \\frac{4}{3}\\pi r^3' },
      ],
      diketahui: [
        'Mikrometer 1 (Diameter $d$): skala utama $6{,}0\\text{ mm}$, skala putar $20 \\implies d = 6{,}20\\text{ mm}$ (3 AP).',
        'Mikrometer 2 (Panjang total $L$): skala utama $14{,}5\\text{ mm}$, skala putar $5 \\implies L = 14{,}55\\text{ mm}$ (4 AP).',
        'Nilai $\\pi = 3{,}14$ (3 AP).',
      ],
      ditanyakan: 'Volume total kapsul ($V$) dalam $\\text{mm}^3$ sesuai aturan angka penting.',
      penyelesaianSistematis: [
        'Hitung jari-jari kapsul: $r = \\frac{d}{2} = \\frac{6{,}20\\text{ mm}}{2} = 3{,}10\\text{ mm}$ (tetap 3 angka penting karena pembagi $2$ adalah bilangan eksak).',
        'Hitung panjang bagian silinder saja: $h_{\\text{sil}} = L - d = 14{,}55\\text{ mm} - 6{,}20\\text{ mm} = 8{,}35\\text{ mm}$ (2 angka di belakang koma, memiliki 3 AP).',
        'Hitung volume bagian silinder: $V_{\\text{sil}} = 3{,}14 \\times (3{,}10)^2 \\times 8{,}35 = 3{,}14 \\times 9{,}61 \\times 8{,}35 = 251{,}96459\\text{ mm}^3$.',
        'Hitung volume gabungan dua ujung setengah bola (1 bola): $V_{\\text{bola}} = \\frac{4}{3} \\times 3{,}14 \\times (3{,}10)^3 = \\frac{4}{3} \\times 3{,}14 \\times 29{,}791 = 124{,}72499\\text{ mm}^3$.',
        'Jumlahkan kedua volume: $V = 251{,}96459 + 124{,}72499 = 376{,}68958\\text{ mm}^3$.',
        'Terapkan aturan angka penting: besaran pengukuran $d = 6{,}20\\text{ mm}$ (dan $r = 3{,}10\\text{ mm}$, $h_{\\text{sil}} = 8{,}35\\text{ mm}$) memiliki jumlah angka penting terkecil yakni 3 AP.',
        'Bulatkan $376{,}68958\\text{ mm}^3$ menjadi 3 angka penting: digit keempat adalah `6` ($\\ge 5$), sehingga menjadi $377\\text{ mm}^3$.',
      ],
      analisisOpsi: {
        A: 'Salah, $376{,}69\\text{ mm}^3$ memiliki 5 angka penting (belum dibulatkan ke 3 AP).',
        B: 'Benar, hasil perhitungan volume kapsul dengan 3 angka penting adalah $377\\text{ mm}^3$.',
        C: 'Salah, $444\\text{ mm}^3$ muncul jika langsung memakai tinggi $L = 14{,}55\\text{ mm}$ sebagai tinggi silinder tanpa dikurangi $d$ ($\\pi r^2 L \\approx 439$).',
        D: 'Salah, $3{,}8 \\times 10^2\\text{ mm}^3$ hanya memiliki 2 angka penting.',
        E: 'Salah, $501\\text{ mm}^3$ muncul akibat keliru menjumlahkan setengah bola tanpa mengurangi panjang silinder atau salah membaca diameter.',
      },
      kesimpulan: 'Volume kapsul sesuai aturan angka penting adalah $377\\text{ mm}^3$ (B).',
      catatanPenting: [
        'Hati-hati! Panjang total kapsul sudah termasuk jari-jari di kedua ujungnya, jadi tinggi silinder adalah $L - 2r = L - d$, bukan $L$.',
        'Jangan membulatkan di tengah perhitungan; bulatkan hanya pada hasil akhir sesuai jumlah AP paling sedikit (3 AP).',
      ],
    },
  },
  {
    number: 21,
    group: 'Kelompok A – Besaran, Satuan, dan Pengukuran',
    subMaterial: 'Submateri 3: Angka Penting',
    topic: 'Alat Ukur Panjang',
    indicator:
      'Disajikan gambar pengukuran balok, peserta didik dapat menentukan nilai pengukurannya.',
    cognitiveLevel: 'L2 (C3)',
    stimulus: {
      kind: 'ruler',
      title: 'Pengukuran Panjang Balok Kayu dengan Mistar Milimeter',
      caption: 'Mistar memiliki skala terkecil 1 mm (0,1 cm). Perhatikan posisi tepi kiri dan tepi kanan balok pada skala mistar.',
      startCm: 2.4,
      endCm: 8.7,
      objectLabel: 'Balok Kayu',
    },
    prompt:
      'Seorang siswa mengukur panjang balok kayu menggunakan mistar dengan posisi seperti ditunjukkan pada gambar. Nilai panjang balok kayu tersebut adalah ....',
    options: [
      { key: 'A', text: '$8{,}7\\text{ cm}$' },
      { key: 'B', text: '$6{,}2\\text{ cm}$' },
      { key: 'C', text: '$6{,}3\\text{ cm}$' },
      { key: 'D', text: '$6{,}4\\text{ cm}$' },
      { key: 'E', text: '$5{,}3\\text{ cm}$' },
    ],
    correctAnswer: 'C',
    discussion: {
      konsepFisika:
        'Jika suatu benda diukur tidak dimulai dari angka nol pada mistar (misalnya karena ujung nol mistar sudah aus atau bergeser), panjang benda ditentukan dari selisih pembacaan skala akhir dan skala awal.',
      landasanTeoretis:
        'Panjang benda $L = x_{\\text{akhir}} - x_{\\text{awal}}$, di mana setiap strip kecil pada mistar sentimeter standar bernilai $0{,}1\\text{ cm}$ ($1\\text{ mm}$).',
      highlightsRumus: [
        { label: 'Selisih Skala Mistar', formula: 'L = x_2 - x_1' },
      ],
      diketahui: [
        'Posisi tepi kiri balok ($x_1$) $= 2{,}4\\text{ cm}$ (4 strip setelah angka 2).',
        'Posisi tepi kanan balok ($x_2$) $= 8{,}7\\text{ cm}$ (7 strip setelah angka 8).',
      ],
      ditanyakan: 'Panjang balok kayu ($L$).',
      penyelesaianSistematis: [
        'Baca skala awal tempat tepi kiri balok berada: $x_1 = 2{,}4\\text{ cm}$.',
        'Baca skala akhir tempat tepi kanan balok berada: $x_2 = 8{,}7\\text{ cm}$.',
        'Hitung panjang balok dengan mengurangkan kedua nilai: $L = 8{,}7\\text{ cm} - 2{,}4\\text{ cm} = 6{,}3\\text{ cm}$.',
      ],
      analisisOpsi: {
        A: 'Salah, $8{,}7\\text{ cm}$ adalah pembacaan ujung kanan tanpa mengurangkan posisi awal $2{,}4\\text{ cm}$.',
        B: 'Salah menghitung selisih atau keliru membaca garis milimeter.',
        C: 'Benar, $8{,}7\\text{ cm} - 2{,}4\\text{ cm} = 6{,}3\\text{ cm}$.',
        D: 'Salah membaca satu strip lebih besar.',
        E: 'Salah pengurangan bagian satuan ($8 - 2 = 6$, bukan $5$).',
      },
      kesimpulan: 'Panjang balok kayu hasil pengukuran adalah $6{,}3\\text{ cm}$ (C).',
      catatanPenting: [
        'Mengukur dari titik selain angka nol sering diterapkan pada mistar yang ujungnya rusak agar hasil tetap akurat.',
      ],
    },
  },
  {
    number: 22,
    group: 'Kelompok A – Besaran, Satuan, dan Pengukuran',
    subMaterial: 'Submateri 3: Angka Penting',
    topic: 'Jangka Sorong',
    indicator:
      'Disajikan gambar jangka sorong, peserta didik dapat menentukan hasil pengukuran diameter silinder.',
    cognitiveLevel: 'L2 (C3)',
    stimulus: {
      kind: 'vernier',
      title: 'Pengukuran Diameter Luar Silinder dengan Jangka Sorong',
      caption: 'Rahang luar jangka sorong menjepit sebuah silinder kuningan dengan ketelitian 0,01 cm.',
      mainCm: 3.1,
      vernierIndex: 8,
      precisionCm: 0.01,
      objectLabel: 'Silinder Kuningan',
    },
    prompt:
      'Diameter silinder kuningan yang diukur dengan jangka sorong pada gambar di atas adalah ....',
    options: [
      { key: 'A', text: '$3{,}08\\text{ cm}$' },
      { key: 'B', text: '$3{,}10\\text{ cm}$' },
      { key: 'C', text: '$3{,}16\\text{ cm}$' },
      { key: 'D', text: '$3{,}18\\text{ cm}$' },
      { key: 'E', text: '$3{,}28\\text{ cm}$' },
    ],
    correctAnswer: 'D',
    discussion: {
      konsepFisika:
        'Pembacaan jangka sorong memadukan skala utama dalam sentimeter (ketelitian $0{,}1\\text{ cm}$) dengan skala nonius (ketelitian $0{,}01\\text{ cm}$).',
      landasanTeoretis:
        'Nilai skala utama (SU) diambil dari garis terakhir yang telah dilewati atau sejajar tepat di sebelah kiri garis angka 0 nonius. Nilai skala nonius (SN) diambil dari garis ke-$n$ pada skala geser yang berimpit lurus dengan salah satu garis pada skala utama.',
      highlightsRumus: [
        { label: 'Diameter Silinder', formula: 'd = \\text{SU} + (n \\times 0{,}01\\text{ cm})' },
      ],
      diketahui: [
        'Garis angka 0 nonius berada di antara $3{,}1\\text{ cm}$ dan $3{,}2\\text{ cm}$, sehingga $\\text{SU} = 3{,}1\\text{ cm}$.',
        'Garis nonius yang tepat lurus berimpit dengan skala utama adalah garis ke-$8$.',
      ],
      ditanyakan: 'Hasil pengukuran diameter silinder ($d$).',
      penyelesaianSistematis: [
        'Baca skala utama di sebelah kiri garis 0 nonius: garis ke-1 setelah angka $3\\text{ cm}$ telah terlewati $\\implies \\text{SU} = 3{,}1\\text{ cm}$.',
        'Amati garis skala nonius yang segaris lurus dengan skala utama: garis ke-$8$, sehingga $\\text{SN} = 8 \\times 0{,}01\\text{ cm} = 0{,}08\\text{ cm}$.',
        'Jumlahkan kedua skala: $d = 3{,}1\\text{ cm} + 0{,}08\\text{ cm} = 3{,}18\\text{ cm}$.',
      ],
      analisisOpsi: {
        A: 'Salah membaca skala utama menjadi $3{,}0\\text{ cm}$.',
        B: 'Salah, tidak menambahkan pembacaan skala nonius ke-8.',
        C: 'Salah mengidentifikasi garis nonius yang berimpit.',
        D: 'Benar, $3{,}1\\text{ cm} + 0{,}08\\text{ cm} = 3{,}18\\text{ cm}$.',
        E: 'Salah membaca skala utama sebagai $3{,}2\\text{ cm}$ padahal angka 0 nonius belum melewati $3{,}2\\text{ cm}$.',
      },
      kesimpulan: 'Diameter silinder kuningan tersebut adalah $3{,}18\\text{ cm}$ (D).',
      catatanPenting: [
        'Karena garis ke-8 berimpit, garis 0 nonius tampak hampir mendekati $3{,}2\\text{ cm}$, namun belum melewatinya—pastikan tidak terkecoh membaca $3{,}2\\text{ cm}$.',
      ],
    },
  },
  {
    number: 23,
    group: 'Kelompok A – Besaran, Satuan, dan Pengukuran',
    subMaterial: 'Submateri 3: Angka Penting',
    topic: 'Notasi Ilmiah',
    indicator:
      'Disajikan bilangan desimal sangat kecil, peserta didik dapat mengubahnya ke dalam bentuk notasi ilmiah.',
    cognitiveLevel: 'L1 (C2)',
    prompt:
      'Dalam pengamatan mikroskop elektron, diameter sebuah partikel virus terukur sebesar $0{,}00000452\\text{ m}$. Penulisan ukuran partikel tersebut dalam bentuk notasi ilmiah yang baku dan mempertahankan jumlah angka pentingnya adalah ....',
    options: [
      { key: 'A', text: '$4{,}52 \\times 10^{-5}\\text{ m}$' },
      { key: 'B', text: '$4{,}52 \\times 10^{-6}\\text{ m}$' },
      { key: 'C', text: '$45{,}2 \\times 10^{-7}\\text{ m}$' },
      { key: 'D', text: '$4{,}52 \\times 10^{6}\\text{ m}$' },
      { key: 'E', text: '$0{,}452 \\times 10^{-5}\\text{ m}$' },
    ],
    correctAnswer: 'B',
    discussion: {
      konsepFisika:
        'Notasi ilmiah (bentuk baku) memudahkan penulisan bilangan yang sangat besar atau sangat kecil sekaligus memperlihatkan angka pentingnya secara jelas.',
      landasanTeoretis:
        'Notasi ilmiah baku berbentuk $a \\times 10^n$, dengan syarat nilai mantisa $1 \\le a < 10$ dan $n$ adalah bilangan bulat. Jika tanda koma digeser ke kanan sebanyak $k$ langkah untuk bilangan kurang dari 1, maka eksponen $n = -k$.',
      highlightsRumus: [
        { label: 'Bentuk Baku Notasi Ilmiah', formula: 'a \\times 10^n \\;\\; (1 \\le a < 10)' },
      ],
      diketahui: ['Bilangan desimal $0{,}00000452\\text{ m}$ (3 angka penting).'],
      ditanyakan: 'Bentuk notasi ilmiah yang baku.',
      penyelesaianSistematis: [
        'Identifikasi angka bukan nol pertama yaitu `4`, sehingga mantisa baku $a$ harus bernilai $4{,}52$ (memenuhi $1 \\le 4{,}52 < 10$).',
        'Hitung banyaknya pergeseran tanda koma ke kanan dari posisi awal hingga tepat setelah angka `4`: `0,` $\\rightarrow$ melewati lima angka `0` dan satu angka `4` = 6 langkah.',
        'Karena koma digeser ke kanan 6 kali (bilangan awal $< 1$), pangkat sepuluh bernilai negatif: $10^{-6}$.',
        'Tuliskan hasil akhir beserta satuannya: $4{,}52 \\times 10^{-6}\\text{ m}$.',
      ],
      analisisOpsi: {
        A: 'Salah menghitung jumlah pergeseran koma (kurang satu langkah).',
        B: 'Benar, $4{,}52$ memenuhi $1 \\le a < 10$ dan pergeseran ke kanan 6 langkah menghasilkan $10^{-6}$.',
        C: 'Salah, $45{,}2$ tidak memenuhi syarat notasi ilmiah baku ($a \\ge 10$).',
        D: 'Salah tanda eksponen: pangkat positif menyatakan jutaan meter, bukan sepersejuta meter.',
        E: 'Salah, $0{,}452$ tidak memenuhi syarat notasi ilmiah baku ($a < 1$).',
      },
      kesimpulan: 'Penulisan notasi ilmiah yang tepat adalah $4{,}52 \\times 10^{-6}\\text{ m}$ (B).',
      catatanPenting: [
        'Bilangan lebih kecil dari $1$ selalu berpangkat negatif; bilangan lebih besar atau sama dengan $10$ berpangkat positif.',
      ],
    },
  },
  {
    number: 24,
    group: 'Kelompok A – Besaran, Satuan, dan Pengukuran',
    subMaterial: 'Submateri 3: Angka Penting',
    topic: 'Operasi Notasi Ilmiah',
    indicator:
      'Disajikan pembagian dua bilangan ber-eksponen, peserta didik dapat menghitung hasilnya sesuai aturan AP dan notasi ilmiah.',
    cognitiveLevel: 'L2 (C3)',
    prompt:
      'Hasil operasi pembagian dua bilangan hasil pengukuran $\\dfrac{7{,}20 \\times 10^{6}}{2{,}4 \\times 10^{-2}}$ apabila dinyatakan sesuai aturan angka penting dan bentuk notasi ilmiah baku adalah ....',
    options: [
      { key: 'A', text: '$3{,}0 \\times 10^{8}$' },
      { key: 'B', text: '$3{,}00 \\times 10^{8}$' },
      { key: 'C', text: '$3 \\times 10^{8}$' },
      { key: 'D', text: '$3{,}0 \\times 10^{4}$' },
      { key: 'E', text: '$0{,}30 \\times 10^{9}$' },
    ],
    correctAnswer: 'A',
    discussion: {
      konsepFisika:
        'Pembagian bilangan dalam notasi ilmiah memisahkan pembagian mantisa (yang tunduk pada aturan angka penting) dan pengurangan eksponen basis sepuluh.',
      landasanTeoretis:
        'Pada pembagian $\\frac{a \\times 10^m}{b \\times 10^n} = \\left(\\frac{a}{b}\\right) \\times 10^{m-n}$. Nilai mantisa hasil pembagian harus dilaporkan dengan jumlah angka penting paling sedikit antara pembilang dan penyebut, dan tetap memenuhi $1 \\le \\text{mantisa} < 10$.',
      highlightsRumus: [
        { label: 'Pembagian Eksponen', formula: '\\frac{a \\times 10^m}{b \\times 10^n} = \\frac{a}{b} \\times 10^{m - n}' },
      ],
      diketahui: [
        'Pembilang: $7{,}20 \\times 10^{6}$ (mantisa `7,20` memiliki 3 angka penting).',
        'Penyebut: $2{,}4 \\times 10^{-2}$ (mantisa `2,4` memiliki 2 angka penting).',
      ],
      ditanyakan: 'Hasil pembagian sesuai aturan angka penting dan notasi ilmiah baku.',
      penyelesaianSistematis: [
        'Bagi bagian mantisa: $\\frac{7{,}20}{2{,}4} = 3$.',
        'Kurangkan eksponen basis sepuluh: $10^{6 - (-2)} = 10^{6 + 2} = 10^{8}$.',
        'Terapkan aturan pembagian angka penting: pembilang punya 3 AP dan penyebut punya 2 AP, sehingga hasil akhir wajib memiliki 2 angka penting.',
        'Tuliskan angka $3$ dengan 2 angka penting sebagai $3{,}0$, sehingga hasil akhirnya adalah $3{,}0 \\times 10^{8}$.',
      ],
      analisisOpsi: {
        A: 'Benar, $3{,}0$ memiliki 2 angka penting sesuai pembagi $2{,}4$ dan eksponen $6 - (-2) = 8$.',
        B: 'Salah, $3{,}00$ memiliki 3 angka penting.',
        C: 'Salah, $3$ hanya memiliki 1 angka penting.',
        D: 'Salah operasi pangkat: keliru menjumlahkan $6 + (-2) = 4$, padahal pembagian berarti dikurangi $6 - (-2) = 8$.',
        E: 'Salah, $0{,}30$ bukan bentuk baku notasi ilmiah ($< 1$).',
      },
      kesimpulan: 'Hasil operasi pembagian yang tepat adalah $3{,}0 \\times 10^{8}$ (A).',
      catatanPenting: [
        'Waspada terhadap tanda minus di penyebut! Mengurangi bilangan negatif sama dengan menjumlahkannya.',
        'Meskipun $7{,}20 \\div 2{,}4$ menghasilkan angka bulat $3$, dalam fisika nol di belakang koma tetap ditulis ($3{,}0$) agar jumlah angka pentingnya tetap 2.',
      ],
    },
  },
];
