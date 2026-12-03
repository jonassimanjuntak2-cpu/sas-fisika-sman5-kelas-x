import { Question } from '../types/quiz';

export const questionsGroupB: Question[] = [
  {
    number: 25,
    group: 'Kelompok B – Kinematika',
    subMaterial: 'Submateri 4: Jarak, Perpindahan, dan Gerak Lurus',
    topic: 'Jarak dan Perpindahan',
    indicator:
      'Peserta didik dapat membedakan konsep jarak dan perpindahan secara tepat.',
    cognitiveLevel: 'L1 (C2)',
    stimulus: {
      kind: 'kinematics',
      diagramType: 'path-linear',
      title: 'Diagram Lintasan Gerak Lurus Siswa',
      caption: 'Seorang siswa berjalan lurus ke arah timur dari pos A menuju pos B sejauh 120 m, lalu berbalik arah lurus ke barat menuju pos C sejauh 45 m.',
      params: { d1: 120, d2: 45 },
    },
    prompt:
      'Berdasarkan lintasan perjalanan siswa pada diagram tersebut, pasangan nilai jarak tempuh dan perpindahan siswa yang tepat berturut-turut adalah ....',
    options: [
      { key: 'A', text: 'Jarak $= 75\\text{ m}$; perpindahan $= 165\\text{ m}$ ke timur' },
      { key: 'B', text: 'Jarak $= 165\\text{ m}$; perpindahan $= 75\\text{ m}$ ke barat' },
      { key: 'C', text: 'Jarak $= 165\\text{ m}$; perpindahan $= 75\\text{ m}$ ke timur' },
      { key: 'D', text: 'Jarak $= 75\\text{ m}$; perpindahan $= 75\\text{ m}$ ke timur' },
      { key: 'E', text: 'Jarak $= 120\\text{ m}$; perpindahan $= 45\\text{ m}$ ke barat' },
    ],
    correctAnswer: 'C',
    discussion: {
      konsepFisika:
        'Jarak adalah besaran skalar yang mengukur seluruh panjang lintasan yang ditempuh benda tanpa memperhatikan arah, sedangkan perpindahan adalah besaran vektor yang diukur dari perubahan posisi awal ke posisi akhir beserta arahnya.',
      landasanTeoretis:
        'Jika gerak berlangsung pada satu garis lurus dengan arah timur ditetapkan sebagai sumbu positif ($+x$) dan barat sebagai negatif ($-x$), maka jarak dihitung dengan menjumlahkan besar tiap segmen lintasan ($s = |\\Delta x_1| + |\\Delta x_2|$), sedangkan perpindahan dihitung secara aljabar vektor ($\\Delta x = \\Delta x_1 + \\Delta x_2$).',
      highlightsRumus: [
        { label: 'Jarak Tempuh (Skalar)', formula: 's = s_{AB} + s_{BC}' },
        { label: 'Perpindahan (Vektor)', formula: '\\Delta \\vec{x} = \\vec{x}_{\\text{akhir}} - \\vec{x}_{\\text{awal}}' },
      ],
      diketahui: [
        'Posisi awal di titik $A$ ($x_A = 0\\text{ m}$).',
        'Gerak 1: ke timur sejauh $120\\text{ m}$ ($\\Delta x_1 = +120\\text{ m}$) hingga titik $B$.',
        'Gerak 2: berbalik ke barat sejauh $45\\text{ m}$ ($\\Delta x_2 = -45\\text{ m}$) hingga titik $C$.',
      ],
      ditanyakan: 'Jarak tempuh ($s$) dan perpindahan ($\\Delta \\vec{x}$).',
      penyelesaianSistematis: [
        'Hitung jarak tempuh sebagai total panjang lintasan: $s = 120\\text{ m} + 45\\text{ m} = 165\\text{ m}$.',
        'Hitung posisi akhir $C$ terhadap titik awal $A$: $x_C = +120\\text{ m} + (-45\\text{ m}) = +75\\text{ m}$.',
        'Tentukan besar dan arah perpindahan: karena bertanda positif, perpindahan sebesar $75\\text{ m}$ ke arah timur.',
      ],
      analisisOpsi: {
        A: 'Salah, nilai jarak dan perpindahan tertukar.',
        B: 'Salah arah perpindahan: posisi akhir masih berada di sebelah timur titik awal $A$.',
        C: 'Benar, jarak $= 165\\text{ m}$ dan perpindahan $= 75\\text{ m}$ ke arah timur.',
        D: 'Salah menghitung jarak tempuh.',
        E: 'Salah memahami definisi jarak dan perpindahan.',
      },
      kesimpulan:
        'Jarak tempuh siswa adalah $165\\text{ m}$ dan perpindahannya adalah $75\\text{ m}$ ke timur (C).',
      catatanPenting: [
        'Jarak selalu bernilai positif atau nol, sedangkan perpindahan memiliki arah dan dapat bernilai nol jika benda kembali ke titik asal.',
      ],
    },
  },
  {
    number: 26,
    group: 'Kelompok B – Kinematika',
    subMaterial: 'Submateri 4: Jarak, Perpindahan, dan Gerak Lurus',
    topic: 'Gerak Lingkaran',
    indicator:
      'Peserta didik dapat menentukan perpindahan benda yang bergerak melingkar penuh sebanyak 3 kali putaran.',
    cognitiveLevel: 'L2 (C3)',
    stimulus: {
      kind: 'kinematics',
      diagramType: 'circular-3x',
      title: 'Lintasan Gerak Melingkar Berjari-jari R = 7 m',
      caption: 'Sebuah mobil mainan melaju pada lintasan berbentuk lingkaran berjari-jari 7 m dari titik P dan melakukan tepat 3 kali putaran penuh (gunakan π = 22/7).',
      params: { radius: 7, laps: 3 },
    },
    prompt:
      'Setelah mobil mainan menyelesaikan tepat 3 kali putaran penuh dan berhenti kembali di titik $P$, besar jarak tempuh dan perpindahan mobil tersebut berturut-turut adalah ....',
    options: [
      { key: 'A', text: '$44\\text{ m}$ dan $44\\text{ m}$' },
      { key: 'B', text: '$132\\text{ m}$ dan $132\\text{ m}$' },
      { key: 'C', text: '$44\\text{ m}$ dan $0\\text{ m}$' },
      { key: 'D', text: '$132\\text{ m}$ dan $14\\text{ m}$' },
      { key: 'E', text: '$132\\text{ m}$ dan $0\\text{ m}$' },
    ],
    correctAnswer: 'E',
    discussion: {
      konsepFisika:
        'Pada gerak melingkar penuh sebanyak bilangan bulat putaran, benda selalu kembali ke posisi awalnya sehingga vektor perpindahannya bernilai nol meskipun panjang lintasan yang ditempuh besar.',
      landasanTeoretis:
        'Keliling satu lingkaran penuh berjari-jari $R$ adalah $K = 2\\pi R$. Untuk $N$ putaran penuh, jarak tempuh adalah $s = N \\times 2\\pi R$, sedangkan perpindahan adalah selisih vektor posisi akhir dan awal ($\\Delta \\vec{r} = \\vec{r}_{\\text{akhir}} - \\vec{r}_{\\text{awal}} = 0$).',
      highlightsRumus: [
        { label: 'Jarak N Putaran', formula: 's = N \\times 2\\pi R' },
        { label: 'Perpindahan', formula: '\\Delta \\vec{r} = \\vec{r}_{\\text{akhir}} - \\vec{r}_{\\text{awal}}' },
      ],
      diketahui: [
        'Jari-jari lintasan lingkaran $R = 7\\text{ m}$',
        'Jumlah putaran penuh $N = 3$',
        '$\\pi = \\frac{22}{7}$',
      ],
      ditanyakan: 'Jarak tempuh ($s$) dan besar perpindahan ($|\\Delta \\vec{r}|$).',
      penyelesaianSistematis: [
        'Hitung keliling satu kali putaran: $K = 2 \\times \\frac{22}{7} \\times 7\\text{ m} = 44\\text{ m}$.',
        'Hitung jarak total untuk 3 putaran penuh: $s = 3 \\times 44\\text{ m} = 132\\text{ m}$.',
        'Tentukan perpindahan: karena mobil bergerak tepat 3 putaran penuh dari titik $P$, posisi akhirnya tepat berimpit kembali di titik $P$.',
        'Oleh karena itu, perpindahannya adalah $\\Delta r = 0\\text{ m}$.',
      ],
      analisisOpsi: {
        A: 'Salah, hanya menghitung 1 putaran dan menyamakan perpindahan dengan jarak.',
        B: 'Salah menyamakan perpindahan dengan jarak tempuh 3 putaran.',
        C: 'Salah menghitung jarak (hanya 1 putaran, bukan 3 putaran).',
        D: 'Salah mengira perpindahan sama dengan diameter lingkaran ($2R = 14\\text{ m}$); diameter hanya terjadi pada setengah putaran.',
        E: 'Benar, jarak tempuh $= 132\\text{ m}$ dan perpindahan $= 0\\text{ m}$.',
      },
      kesimpulan:
        'Setelah 3 putaran penuh, jarak tempuh mobil adalah $132\\text{ m}$ dan perpindahannya adalah $0\\text{ m}$ (E).',
      catatanPenting: [
        'Setiap benda yang kembali tepat ke titik berangkatnya pasti memiliki perpindahan $= 0$, berapa pun putaran atau panjang lintasannya.',
      ],
    },
  },
  {
    number: 27,
    group: 'Kelompok B – Kinematika',
    subMaterial: 'Submateri 4: Jarak, Perpindahan, dan Gerak Lurus',
    topic: 'Vektor Perpindahan',
    indicator:
      'Disajikan rute perjalanan 4 arah mata angin, peserta didik dapat menghitung resultan perpindahannya.',
    cognitiveLevel: 'L2 (C3)',
    stimulus: {
      kind: 'kinematics',
      diagramType: 'compass-4-vectors',
      title: 'Diagram Rute Perjalanan Kurir Empat Arah Mata Angin',
      caption: 'Rute dimulai dari titik awal O: 60 m ke Utara, lalu 80 m ke Timur, kemudian 120 m ke Selatan, dan terakhir 160 m ke Barat.',
      params: { north: 60, east: 80, south: 120, west: 160 },
    },
    prompt:
      'Berdasarkan rute empat arah mata angin pada diagram tersebut, besar dan arah resultan perpindahan kurir dari titik awal $O$ ke titik akhir adalah ....',
    options: [
      { key: 'A', text: '$420\\text{ m}$ ke arah barat daya' },
      { key: 'B', text: '$100\\text{ m}$ ke arah barat daya' },
      { key: 'C', text: '$100\\text{ m}$ ke arah tenggara' },
      { key: 'D', text: '$140\\text{ m}$ ke arah barat daya' },
      { key: 'E', text: '$200\\text{ m}$ ke arah barat laut' },
    ],
    correctAnswer: 'B',
    discussion: {
      konsepFisika:
        'Perpindahan dua dimensi dalam empat arah mata angin (Utara, Selatan, Timur, Barat) diselesaikan menggunakan metode penguraian komponen vektor pada sumbu horizontal (Timur–Barat) dan sumbu vertikal (Utara–Selatan).',
      landasanTeoretis:
        'Tetapkan arah Timur sebagai $+x$, Barat sebagai $-x$, Utara sebagai $+y$, dan Selatan sebagai $-y$. Resultan masing-masing sumbu dihitung secara aljabar, lalu besar resultan perpindahan diperoleh melalui Teorema Pythagoras.',
      highlightsRumus: [
        { label: 'Komponen Sumbu-x', formula: '\\Delta x = \\Sigma x_{\\text{Timur}} - \\Sigma x_{\\text{Barat}}' },
        { label: 'Komponen Sumbu-y', formula: '\\Delta y = \\Sigma y_{\\text{Utara}} - \\Sigma y_{\\text{Selatan}}' },
        { label: 'Besar Resultan', formula: 'R = \\sqrt{(\\Delta x)^2 + (\\Delta y)^2}' },
      ],
      diketahui: [
        'Vektor 1: $60\\text{ m}$ ke Utara ($\\Delta y_1 = +60\\text{ m}$)',
        'Vektor 2: $80\\text{ m}$ ke Timur ($\\Delta x_1 = +80\\text{ m}$)',
        'Vektor 3: $120\\text{ m}$ ke Selatan ($\\Delta y_2 = -120\\text{ m}$)',
        'Vektor 4: $160\\text{ m}$ ke Barat ($\\Delta x_2 = -160\\text{ m}$)',
      ],
      ditanyakan: 'Besar dan arah resultan perpindahan ($R$).',
      penyelesaianSistematis: [
        'Hitung komponen total sumbu-$x$ (Timur–Barat): $\\Delta x = +80\\text{ m} - 160\\text{ m} = -80\\text{ m}$ (berarti $80\\text{ m}$ ke arah Barat).',
        'Hitung komponen total sumbu-$y$ (Utara–Selatan): $\\Delta y = +60\\text{ m} - 120\\text{ m} = -60\\text{ m}$ (berarti $60\\text{ m}$ ke arah Selatan).',
        'Hitung besar resultan menggunakan Pythagoras: $R = \\sqrt{(-80)^2 + (-60)^2} = \\sqrt{6400 + 3600} = \\sqrt{10000} = 100\\text{ m}$.',
        'Tentukan arah resultan: gabungan komponen ke Barat dan ke Selatan berada di kuadran III, yaitu arah barat daya.',
      ],
      analisisOpsi: {
        A: 'Salah, $420\\text{ m}$ ($60+80+120+160$) adalah jarak total, bukan perpindahan.',
        B: 'Benar, besar perpindahan $100\\text{ m}$ ke arah barat daya.',
        C: 'Salah arah: tenggara berarti Timur dan Selatan, sedangkan kurir berakhir di sisi Barat dan Selatan.',
        D: 'Salah menghitung resultan dengan menjumlahkan $|\\Delta x| + |\\Delta y| = 80 + 60 = 140\\text{ m}$ alih-alih memakai Pythagoras.',
        E: 'Salah besar maupun arah vektor.',
      },
      kesimpulan:
        'Resultan perpindahan kurir adalah $100\\text{ m}$ ke arah barat daya (B).',
      catatanPenting: [
        'Pasangan tripel Pythagoras $(60, 80, 100)$ berasal dari kelipatan tripel dasar $(3, 4, 5)$.',
      ],
    },
  },
  {
    number: 28,
    group: 'Kelompok B – Kinematika',
    subMaterial: 'Submateri 4: Jarak, Perpindahan, dan Gerak Lurus',
    topic: 'Kelajuan Rata-Rata',
    indicator:
      'Disajikan lintasan persegi dan waktu tempuh, peserta didik dapat menghitung kelajuan rata-rata anak berlari.',
    cognitiveLevel: 'L2 (C3)',
    stimulus: {
      kind: 'kinematics',
      diagramType: 'square-track',
      title: 'Lintasan Lapangan Persegi ABCD',
      caption: 'Seorang anak berlari mengelilingi tepi lapangan berbentuk persegi dengan panjang sisi 30 m sebanyak 1 putaran penuh (A → B → C → D → A) dalam waktu 40 sekon.',
      params: { side: 30, time: 40 },
    },
    prompt:
      'Berdasarkan data lintasan dan waktu tempuh tersebut, kelajuan rata-rata anak saat berlari mengelilingi lapangan adalah ....',
    options: [
      { key: 'A', text: '$0\\text{ m/s}$' },
      { key: 'B', text: '$0{,}75\\text{ m/s}$' },
      { key: 'C', text: '$3{,}0\\text{ m/s}$' },
      { key: 'D', text: '$4{,}0\\text{ m/s}$' },
      { key: 'E', text: '$1{,}33\\text{ m/s}$' },
    ],
    correctAnswer: 'C',
    discussion: {
      konsepFisika:
        'Kelajuan rata-rata merupakan besaran skalar yang membandingkan total jarak tempuh terhadap waktu tempuh, berbeda dari kecepatan rata-rata yang menggunakan besar perpindahan.',
      landasanTeoretis:
        'Meskipun anak kembali ke titik awal $A$ sehingga kecepatan rata-ratanya bernilai nol (perpindahan $= 0$), kelajuan rata-ratanya tetap bernilai positif sebesar keliling persegi dibagi selang waktu.',
      highlightsRumus: [
        { label: 'Keliling Persegi', formula: 's = 4 \\times \\text{sisi}' },
        { label: 'Kelajuan Rata-Rata', formula: 'v_{\\text{rata}} = \\frac{s_{\\text{total}}}{t_{\\text{total}}}' },
      ],
      diketahui: [
        'Panjang sisi lapangan persegi $a = 30\\text{ m}$',
        'Jumlah putaran $= 1$ putaran penuh ($A \\to B \\to C \\to D \\to A$)',
        'Waktu tempuh $t = 40\\text{ s}$',
      ],
      ditanyakan: 'Kelajuan rata-rata anak ($v_{\\text{rata}}$).',
      penyelesaianSistematis: [
        'Hitung jarak tempuh total (keliling persegi): $s = 4 \\times 30\\text{ m} = 120\\text{ m}$.',
        'Substitusikan ke rumus kelajuan rata-rata: $v_{\\text{rata}} = \\frac{120\\text{ m}}{40\\text{ s}}$.',
        'Sederhanakan: $v_{\\text{rata}} = 3{,}0\\text{ m/s}$.',
      ],
      analisisOpsi: {
        A: 'Salah, $0\\text{ m/s}$ adalah nilai kecepatan rata-rata (karena perpindahan $= 0$), bukan kelajuan rata-rata.',
        B: 'Salah, hanya membagi satu sisi ($30\\text{ m}$) dengan $40\\text{ s}$.',
        C: 'Benar, keliling $120\\text{ m}$ dibagi $40\\text{ s}$ menghasilkan $3{,}0\\text{ m/s}$.',
        D: 'Salah pembagian atau salah jumlah sisi.',
        E: 'Salah membalik rasio menjadi $40/30$.',
      },
      kesimpulan: 'Kelajuan rata-rata anak tersebut adalah $3{,}0\\text{ m/s}$ (C).',
      catatanPenting: [
        'Bedakan dengan cermat: kelajuan rata-rata = jarak / waktu; kecepatan rata-rata = perpindahan / waktu.',
      ],
    },
  },
  {
    number: 29,
    group: 'Kelompok B – Kinematika',
    subMaterial: 'Submateri 4: Jarak, Perpindahan, dan Gerak Lurus',
    topic: 'GLB (Jarak Tempuh)',
    indicator:
      'Disajikan kelajuan dan waktu tempuh (menit), peserta didik dapat menghitung jarak yang ditempuh mobil.',
    cognitiveLevel: 'L2 (C3)',
    prompt:
      'Sebuah mobil melaju di jalan tol lurus dengan kelajuan tetap sebesar $72\\text{ km/jam}$ selama $15\\text{ menit}$. Jarak yang ditempuh mobil dalam selang waktu tersebut adalah ....',
    options: [
      { key: 'A', text: '$1{,}08\\text{ km}$' },
      { key: 'B', text: '$4{,}8\\text{ km}$' },
      { key: 'C', text: '$10{,}8\\text{ km}$' },
      { key: 'D', text: '$18\\text{ km}$' },
      { key: 'E', text: '$24\\text{ km}$' },
    ],
    correctAnswer: 'D',
    discussion: {
      konsepFisika:
        'Gerak Lurus Beraturan (GLB) terjadi ketika benda bergerak pada lintasan lurus dengan kecepatan atau kelajuan konstan ($a = 0$).',
      landasanTeoretis:
        'Pada GLB, jarak tempuh berbanding lurus dengan kelajuan dan waktu tempuh sesuai persamaan $s = v \\cdot t$. Satuan waktu dan kelajuan wajib disetarakan terlebih dahulu sebelum dikalikan.',
      highlightsRumus: [
        { label: 'Persamaan GLB', formula: 's = v \\cdot t' },
      ],
      diketahui: [
        'Kelajuan tetap $v = 72\\text{ km/jam}$',
        'Waktu tempuh $t = 15\\text{ menit}$',
      ],
      ditanyakan: 'Jarak tempuh mobil ($s$).',
      penyelesaianSistematis: [
        'Konversikan satuan waktu dari menit ke jam: $t = \\frac{15}{60}\\text{ jam} = 0{,}25\\text{ jam}$ (atau ke sekon: $15 \\times 60 = 900\\text{ s}$, dengan $v = 20\\text{ m/s}$).',
        'Hitung jarak tempuh: $s = 72\\text{ km/jam} \\times 0{,}25\\text{ jam} = 18\\text{ km}$.',
        'Pemeriksaan dengan satuan SI: $s = 20\\text{ m/s} \\times 900\\text{ s} = 18.000\\text{ m} = 18\\text{ km}$.',
      ],
      analisisOpsi: {
        A: 'Salah, $1{,}08\\text{ km}$ berasal dari kesalahan mengalikan $72 \\times 15 = 1080\\text{ m}$.',
        B: 'Salah membagi $72$ dengan $15$ ($72 / 15 = 4{,}8$).',
        C: 'Salah konversi menit ke desimal jam (menganggap $15\\text{ menit} = 0{,}15\\text{ jam}$).',
        D: 'Benar, $72\\text{ km/jam} \\times \\frac{1}{4}\\text{ jam} = 18\\text{ km}$.',
        E: 'Salah menggunakan $t = \\frac{1}{3}\\text{ jam}$ ($20\\text{ menit}$).',
      },
      kesimpulan: 'Jarak yang ditempuh mobil selama 15 menit adalah $18\\text{ km}$ (D).',
      catatanPenting: [
        'Satu jam terdiri dari 60 menit, bukan 100 menit—jangan pernah mengonversi $15\\text{ menit}$ menjadi $0{,}15\\text{ jam}$!',
      ],
    },
  },
  {
    number: 30,
    group: 'Kelompok B – Kinematika',
    subMaterial: 'Submateri 4: Jarak, Perpindahan, dan Gerak Lurus',
    topic: 'GLB (Berpapasan)',
    indicator:
      'Disajikan dua kendaraan bergerak saling mendekat dengan kecepatan tertentu, peserta didik dapat menentukan waktu berpapasan.',
    cognitiveLevel: 'L3 (C4)',
    stimulus: {
      kind: 'kinematics',
      diagramType: 'two-cars-meeting',
      title: 'Dua Mobil Bergerak Saling Mendekat pada Lintasan Lurus',
      caption: 'Mobil A dan Mobil B mula-mula terpisah sejauh 500 m pada jalan lurus yang sama dan mulai bergerak bersamaan saling mendekat dengan kelajuan konstan masing-masing 54 km/jam dan 36 km/jam.',
      params: { distance: 500, vA_kmh: 54, vB_kmh: 36 },
    },
    prompt:
      'Jika kedua mobil berangkat pada waktu yang bersamaan, waktu yang diperlukan hingga Mobil A dan Mobil B berpapasan adalah ....',
    options: [
      { key: 'A', text: '$10\\text{ sekon}$' },
      { key: 'B', text: '$20\\text{ sekon}$' },
      { key: 'C', text: '$25\\text{ sekon}$' },
      { key: 'D', text: '$33{,}3\\text{ sekon}$' },
      { key: 'E', text: '$50\\text{ sekon}$' },
    ],
    correctAnswer: 'B',
    discussion: {
      konsepFisika:
        'Dua benda yang bergerak saling mendekat sepanjang garis lurus akan berpapasan ketika jumlah jarak yang ditempuh keduanya tepat sama dengan jarak pisah mula-mula.',
      landasanTeoretis:
        'Karena kedua kendaraan berangkat pada waktu yang sama ($t_A = t_B = t$), syarat berpapasan adalah $s_A + s_B = d$. Dengan substitusi rumus GLB $s = v \\cdot t$, diperoleh $(v_A + v_B)\\cdot t = d$.',
      highlightsRumus: [
        { label: 'Syarat Berpapasan', formula: 's_A + s_B = d' },
        { label: 'Waktu Berpapasan', formula: 't = \\frac{d}{v_A + v_B}' },
      ],
      diketahui: [
        'Jarak pisah awal $d = 500\\text{ m}$',
        'Kelajuan Mobil A: $v_A = 54\\text{ km/jam} = \\frac{54}{3{,}6}\\text{ m/s} = 15\\text{ m/s}$',
        'Kelajuan Mobil B: $v_B = 36\\text{ km/jam} = \\frac{36}{3{,}6}\\text{ m/s} = 10\\text{ m/s}$',
      ],
      ditanyakan: 'Waktu berpapasan ($t$) kedua kendaraan.',
      penyelesaianSistematis: [
        'Konversikan kelajuan ke satuan SI ($\\text{m/s}$): $v_A = 15\\text{ m/s}$ dan $v_B = 10\\text{ m/s}$.',
        'Terapkan syarat berpapasan: $s_A + s_B = d \\implies v_A t + v_B t = d$.',
        'Substitusikan nilai: $15t + 10t = 500$.',
        'Selesaikan persamaan: $25t = 500 \\implies t = \\frac{500}{25} = 20\\text{ sekon}$.',
        'Pengecekan: dalam $20\\text{ s}$, mobil A menempuh $15 \\times 20 = 300\\text{ m}$ dan mobil B menempuh $10 \\times 20 = 200\\text{ m}$; total $= 300 + 200 = 500\\text{ m}$ (cocok!).',
      ],
      analisisOpsi: {
        A: 'Salah, $10\\text{ s}$ hanya menghasilkan jarak total $250\\text{ m}$.',
        B: 'Benar, kedua mobil bertemu tepat pada detik ke-20.',
        C: 'Salah menghitung $500 / 20$ atau salah menjumlahkan kecepatan.',
        D: 'Salah menghitung waktu tempuh mobil A sendirian ($500 / 15 = 33{,}3\\text{ s}$).',
        E: 'Salah menghitung waktu tempuh mobil B sendirian ($500 / 10 = 50\\text{ s}$).',
      },
      kesimpulan: 'Mobil A dan Mobil B akan berpapasan setelah bergerak selama $20\\text{ sekon}$ (B).',
      catatanPenting: [
        'Jika kedua benda bergerak berlawanan arah saling mendekat, kecepatan relatifnya adalah penjumlahan ($v_A + v_B$).',
      ],
    },
  },
  {
    number: 31,
    group: 'Kelompok B – Kinematika',
    subMaterial: 'Submateri 4: Jarak, Perpindahan, dan Gerak Lurus',
    topic: 'Kelajuan Rata-Rata',
    indicator:
      'Disajikan perjalanan dua tahap dengan kelajuan berbeda, peserta didik dapat menghitung kelajuan rata-rata total.',
    cognitiveLevel: 'L2 (C3)',
    stimulus: {
      kind: 'case-text',
      title: 'Perjalanan Antar Kota dalam Dua Tahap',
      body: 'Sebuah bus antar kota menempuh perjalanan lurus dari Kota P ke Kota Q sejauh 120 km dengan kelajuan konstan 60 km/jam. Tanpa berhenti, bus melanjutkan perjalanan ke Kota R yang juga berjarak 120 km dari Kota Q dengan kelajuan konstan 40 km/jam.',
    },
    prompt:
      'Kelajuan rata-rata total bus selama menempuh perjalanan dari Kota P hingga Kota R adalah ....',
    options: [
      { key: 'A', text: '$45\\text{ km/jam}$' },
      { key: 'B', text: '$46\\text{ km/jam}$' },
      { key: 'C', text: '$48\\text{ km/jam}$' },
      { key: 'D', text: '$50\\text{ km/jam}$' },
      { key: 'E', text: '$52\\text{ km/jam}$' },
    ],
    correctAnswer: 'C',
    discussion: {
      konsepFisika:
        'Kelajuan rata-rata total didefinisikan sebagai total jarak yang ditempuh dibagi total waktu perjalanan, BUKAN rata-rata aritmetika dari kelajuan pada masing-masing tahap.',
      landasanTeoretis:
        'Karena bus melaju lebih lambat pada tahap kedua ($40\\text{ km/jam}$) untuk jarak yang sama, waktu yang dihabiskan pada kelajuan lambat lebih lama daripada waktu pada kelajuan cepat. Akibatnya kelajuan rata-rata pasti lebih kecil daripada rata-rata aritmetika ($50\\text{ km/jam}$).',
      highlightsRumus: [
        { label: 'Kelajuan Rata-Rata Total', formula: '\\bar{v} = \\frac{s_1 + s_2}{t_1 + t_2}' },
      ],
      diketahui: [
        'Tahap 1 ($P \\to Q$): $s_1 = 120\\text{ km}$, $v_1 = 60\\text{ km/jam}$',
        'Tahap 2 ($Q \\to R$): $s_2 = 120\\text{ km}$, $v_2 = 40\\text{ km/jam}$',
      ],
      ditanyakan: 'Kelajuan rata-rata total bus ($\\bar{v}$).',
      penyelesaianSistematis: [
        'Hitung waktu tempuh tahap 1: $t_1 = \\frac{s_1}{v_1} = \\frac{120\\text{ km}}{60\\text{ km/jam}} = 2\\text{ jam}$.',
        'Hitung waktu tempuh tahap 2: $t_2 = \\frac{s_2}{v_2} = \\frac{120\\text{ km}}{40\\text{ km/jam}} = 3\\text{ jam}$.',
        'Hitung jarak total: $s_{\\text{total}} = 120 + 120 = 240\\text{ km}$.',
        'Hitung waktu total: $t_{\\text{total}} = 2 + 3 = 5\\text{ jam}$.',
        'Hitung kelajuan rata-rata total: $\\bar{v} = \\frac{240\\text{ km}}{5\\text{ jam}} = 48\\text{ km/jam}$.',
      ],
      analisisOpsi: {
        A: 'Salah perhitungan pembagian.',
        B: 'Salah perhitungan pembagian.',
        C: 'Benar, total jarak $240\\text{ km}$ dibagi total waktu $5\\text{ jam}$ menghasilkan $48\\text{ km/jam}$.',
        D: 'Salah besar (miskonsepsi klasik!): $50\\text{ km/jam}$ diperoleh dari $\\frac{60 + 40}{2}$, yang hanya berlaku jika selang waktunya sama, bukan jaraknya sama.',
        E: 'Salah perhitungan.',
      },
      kesimpulan: 'Kelajuan rata-rata total bus adalah $48\\text{ km/jam}$ (C).',
      catatanPenting: [
        'Jangan pernah langsung merata-ratakan dua kecepatan dengan $\\frac{v_1 + v_2}{2}$! Selalu hitung total jarak dibagi total waktu.',
      ],
    },
  },
  {
    number: 32,
    group: 'Kelompok B – Kinematika',
    subMaterial: 'Submateri 4: Jarak, Perpindahan, dan Gerak Lurus',
    topic: 'GLB (Waktu Tempuh)',
    indicator:
      'Disajikan kelajuan tetap dan jarak tempuh, peserta didik dapat menghitung waktu tempuh kuda berlari.',
    cognitiveLevel: 'L2 (C3)',
    prompt:
      'Seekor kuda pacu berlari pada lintasan pacuan lurus sepanjang $1{,}2\\text{ km}$ dengan kelajuan tetap sebesar $54\\text{ km/jam}$. Waktu yang diperlukan kuda tersebut untuk menempuh lintasan adalah ....',
    options: [
      { key: 'A', text: '$45\\text{ sekon}$' },
      { key: 'B', text: '$60\\text{ sekon}$' },
      { key: 'C', text: '$72\\text{ sekon}$' },
      { key: 'D', text: '$80\\text{ sekon}$' },
      { key: 'E', text: '$90\\text{ sekon}$' },
    ],
    correctAnswer: 'D',
    discussion: {
      konsepFisika:
        'Pada Gerak Lurus Beraturan (GLB), waktu tempuh diperoleh dari perbandingan antara jarak lintasan dan kelajuan konstan benda.',
      landasanTeoretis:
        'Dari persamaan dasar GLB $s = v \\cdot t$, waktu tempuh dirumuskan sebagai $t = \\frac{s}{v}$. Karena pilihan jawaban dinyatakan dalam sekon, sebaiknya konversikan jarak ke meter dan kelajuan ke meter per sekon.',
      highlightsRumus: [
        { label: 'Waktu Tempuh GLB', formula: 't = \\frac{s}{v}' },
      ],
      diketahui: [
        'Jarak tempuh kuda $s = 1{,}2\\text{ km} = 1.200\\text{ m}$',
        'Kelajuan tetap kuda $v = 54\\text{ km/jam} = \\frac{54}{3{,}6}\\text{ m/s} = 15\\text{ m/s}$',
      ],
      ditanyakan: 'Waktu tempuh kuda berlari ($t$) dalam sekon.',
      penyelesaianSistematis: [
        'Konversikan jarak ke satuan meter: $s = 1{,}2 \\times 1000\\text{ m} = 1.200\\text{ m}$.',
        'Konversikan kelajuan ke satuan $\\text{m/s}$: $v = \\frac{54.000\\text{ m}}{3.600\\text{ s}} = 15\\text{ m/s}$.',
        'Hitung waktu tempuh: $t = \\frac{1.200\\text{ m}}{15\\text{ m/s}} = 80\\text{ sekon}$.',
      ],
      analisisOpsi: {
        A: 'Salah, $1200 / 15$ bukan $45$.',
        B: 'Salah mengira $900 / 15$ atau salah konversi.',
        C: 'Salah pembagian.',
        D: 'Benar, $1.200\\text{ m} \\div 15\\text{ m/s} = 80\\text{ sekon}$.',
        E: 'Salah pembagian.',
      },
      kesimpulan: 'Waktu yang diperlukan kuda untuk menempuh lintasan tersebut adalah $80\\text{ sekon}$ (D).',
      catatanPenting: [
        'Alternatif dalam jam: $t = \\frac{1{,}2}{54}\\text{ jam} \\times 3600\\text{ s/jam} = \\frac{4320}{54} = 80\\text{ s}$.',
      ],
    },
  },
  {
    number: 33,
    group: 'Kelompok B – Kinematika',
    subMaterial: 'Submateri 4: Jarak, Perpindahan, dan Gerak Lurus',
    topic: 'GLB (Jarak Tempuh)',
    indicator:
      'Disajikan kecepatan kereta dan waktu tempuh, peserta didik dapat menghitung jarak yang ditempuh.',
    cognitiveLevel: 'L2 (C3)',
    prompt:
      'Sebuah kereta api ekspres melaju pada lintasan rel lurus dengan kecepatan konstan $90\\text{ km/jam}$. Jarak yang ditempuh kereta api tersebut selama $20\\text{ menit}$ perjalanan adalah ....',
    options: [
      { key: 'A', text: '$30\\text{ km}$' },
      { key: 'B', text: '$18\\text{ km}$' },
      { key: 'C', text: '$45\\text{ km}$' },
      { key: 'D', text: '$1{,}8\\text{ km}$' },
      { key: 'E', text: '$27\\text{ km}$' },
    ],
    correctAnswer: 'A',
    discussion: {
      konsepFisika:
        'Kereta yang bergerak dengan kecepatan konstan pada lintasan lurus melakukan Gerak Lurus Beraturan (GLB), di mana besar perpindahan sama dengan jarak tempuhnya.',
      landasanTeoretis:
        'Jarak tempuh pada GLB dihitung dengan mengalikan kecepatan dan selang waktu dalam satuan yang konsisten.',
      highlightsRumus: [
        { label: 'Jarak Tempuh GLB', formula: 's = v \\cdot t' },
      ],
      diketahui: [
        'Kecepatan kereta $v = 90\\text{ km/jam}$ (atau $25\\text{ m/s}$)',
        'Waktu tempuh $t = 20\\text{ menit} = \\frac{20}{60}\\text{ jam} = \\frac{1}{3}\\text{ jam}$',
      ],
      ditanyakan: 'Jarak tempuh kereta ($s$) dalam kilometer.',
      penyelesaianSistematis: [
        'Ubah waktu tempuh ke dalam satuan jam: $t = \\frac{20}{60}\\text{ jam} = \\frac{1}{3}\\text{ jam}$.',
        'Kalikan kecepatan dengan waktu: $s = 90\\text{ km/jam} \\times \\frac{1}{3}\\text{ jam} = 30\\text{ km}$.',
        'Verifikasi dalam satuan SI: $s = 25\\text{ m/s} \\times (20 \\times 60\\text{ s}) = 25 \\times 1.200 = 30.000\\text{ m} = 30\\text{ km}$.',
      ],
      analisisOpsi: {
        A: 'Benar, $90 \\times \\frac{1}{3} = 30\\text{ km}$.',
        B: 'Salah mengonversi $20\\text{ menit}$ menjadi $0{,}20\\text{ jam}$ ($90 \\times 0{,}2 = 18$).',
        C: 'Salah mengira $20\\text{ menit}$ sebagai setengah jam ($90 \\times 0{,}5 = 45$).',
        D: 'Salah mengalikan $90 \\times 20 = 1800\\text{ m} = 1{,}8\\text{ km}$.',
        E: 'Salah perkalian.',
      },
      kesimpulan: 'Jarak yang ditempuh kereta api selama 20 menit adalah $30\\text{ km}$ (A).',
      catatanPenting: [
        'Ingat bahwa $20\\text{ menit} = \\frac{1}{3}\\text{ jam}$, bukan $0{,}2\\text{ jam}$.',
      ],
    },
  },
  {
    number: 34,
    group: 'Kelompok B – Kinematika',
    subMaterial: 'Submateri 4: Jarak, Perpindahan, dan Gerak Lurus',
    topic: 'GLBB (Kecepatan Akhir)',
    indicator:
      'Disajikan percepatan dan jarak tempuh pesawat lepas landas, peserta didik dapat menghitung kecepatan akhir pesawat.',
    cognitiveLevel: 'L2 (C3)',
    stimulus: {
      kind: 'kinematics',
      diagramType: 'runway-takeoff',
      title: 'Pesawat Dipercepat di Landasan Pacu Sebelum Lepas Landas',
      caption: 'Pesawat mulai bergerak dari keadaan diam di ujung landasan pacu dengan percepatan tetap 4 m/s² hingga mencapai jarak 800 m untuk lepas landas.',
      params: { accel: 4, distance: 800 },
    },
    prompt:
      'Kecepatan akhir pesawat tepat saat lepas landas setelah menempuh jarak $800\\text{ m}$ adalah ....',
    options: [
      { key: 'A', text: '$40\\text{ m/s}$' },
      { key: 'B', text: '$80\\text{ m/s}$' },
      { key: 'C', text: '$160\\text{ m/s}$' },
      { key: 'D', text: '$320\\text{ m/s}$' },
      { key: 'E', text: '$6.400\\text{ m/s}$' },
    ],
    correctAnswer: 'B',
    discussion: {
      konsepFisika:
        'Pesawat yang bergerak di landasan dari keadaan diam dengan percepatan konstan mengalami Gerak Lurus Berubah Beraturan (GLBB) dipercepat.',
      landasanTeoretis:
        'Ketika soal tidak memuat data waktu tempuh ($t$) melainkan percepatan ($a$) dan jarak tempuh ($s$), persamaan GLBB tanpa variabel waktu $v_t^2 = v_0^2 + 2as$ adalah pilihan yang paling efisien.',
      highlightsRumus: [
        { label: 'GLBB Tanpa Waktu', formula: 'v_t^2 = v_0^2 + 2as' },
      ],
      diketahui: [
        'Kecepatan awal pesawat (dari keadaan diam) $v_0 = 0\\text{ m/s}$',
        'Percepatan konstan $a = 4\\text{ m/s}^2$',
        'Jarak tempuh di landasan $s = 800\\text{ m}$',
      ],
      ditanyakan: 'Kecepatan akhir pesawat ($v_t$).',
      penyelesaianSistematis: [
        'Pilih persamaan GLBB yang menghubungkan kecepatan, percepatan, dan jarak: $v_t^2 = v_0^2 + 2as$.',
        'Substitusikan nilai-nilai yang diketahui: $v_t^2 = 0^2 + 2(4)(800)$.',
        'Hitung nilai kuadrat kecepatan: $v_t^2 = 6.400\\text{ m}^2/\\text{s}^2$.',
        'Tarik akar kuadrat: $v_t = \\sqrt{6.400} = 80\\text{ m/s}$.',
      ],
      analisisOpsi: {
        A: 'Salah, lupa mengalikan faktor $2$ dalam $2as$ ($\\sqrt{4 \\times 800} \\approx 56{,}6$, bukan $40$).',
        B: 'Benar, $v_t = \\sqrt{2 \\times 4 \\times 800} = \\sqrt{6.400} = 80\\text{ m/s}$.',
        C: 'Salah menarik akar kuadrat.',
        D: 'Salah menghitung $800 \\times 0{,}4$ atau salah pangkat.',
        E: 'Salah, $6.400$ adalah nilai $v_t^2$, belum diakarkan.',
      },
      kesimpulan: 'Kecepatan akhir pesawat saat lepas landas adalah $80\\text{ m/s}$ (B).',
      catatanPenting: [
        'Jangan lupa menarik akar kuadrat pada langkah terakhir saat memakai $v_t^2 = v_0^2 + 2as$!',
      ],
    },
  },
  {
    number: 35,
    group: 'Kelompok B – Kinematika',
    subMaterial: 'Submateri 4: Jarak, Perpindahan, dan Gerak Lurus',
    topic: 'GLBB (Pengereman)',
    indicator:
      'Disajikan kecepatan awal dan perlambatan mobil, peserta didik dapat menghitung waktu sampai mobil berhenti.',
    cognitiveLevel: 'L2 (C3)',
    prompt:
      'Sebuah mobil sedan melaju dengan kecepatan awal $72\\text{ km/jam}$. Pengemudi menginjak rem sehingga mobil mengalami perlambatan tetap sebesar $4\\text{ m/s}^2$ hingga berhenti. Waktu yang diperlukan mobil sejak direm sampai benar-benar berhenti adalah ....',
    options: [
      { key: 'A', text: '$2{,}5\\text{ sekon}$' },
      { key: 'B', text: '$4\\text{ sekon}$' },
      { key: 'C', text: '$5\\text{ sekon}$' },
      { key: 'D', text: '$18\\text{ sekon}$' },
      { key: 'E', text: '$20\\text{ sekon}$' },
    ],
    correctAnswer: 'C',
    discussion: {
      konsepFisika:
        'Mobil yang direm mengalami GLBB diperlambat: arah vektor percepatan berlawanan dengan arah kecepatan awal sehingga nilai percepatan bertanda negatif ($a = -4\\text{ m/s}^2$) dan kecepatan akhir saat berhenti adalah $v_t = 0$.',
      landasanTeoretis:
        'Hubungan kecepatan terhadap waktu pada GLBB dinyatakan oleh $v_t = v_0 + at$. Satuan kecepatan awal harus dikonversi ke $\\text{m/s}$ agar konsisten dengan satuan percepatan ($\\text{m/s}^2$).',
      highlightsRumus: [
        { label: 'Kecepatan-Waktu GLBB', formula: 'v_t = v_0 + a \\cdot t' },
      ],
      diketahui: [
        'Kecepatan awal $v_0 = 72\\text{ km/jam} = \\frac{72}{3{,}6}\\text{ m/s} = 20\\text{ m/s}$',
        'Perlambatan $4\\text{ m/s}^2 \\implies a = -4\\text{ m/s}^2$',
        'Kecepatan akhir (berhenti) $v_t = 0\\text{ m/s}$',
      ],
      ditanyakan: 'Waktu pengereman sampai berhenti ($t$).',
      penyelesaianSistematis: [
        'Konversikan kecepatan awal ke satuan SI: $v_0 = \\frac{72 \\times 1000}{3600} = 20\\text{ m/s}$.',
        'Gunakan rumus GLBB $v_t = v_0 + at$ dengan $a = -4\\text{ m/s}^2$ dan $v_t = 0$.',
        'Substitusikan nilai: $0 = 20 + (-4)t$.',
        'Pindahkan ruas: $4t = 20 \\implies t = \\frac{20}{4} = 5\\text{ sekon}$.',
      ],
      analisisOpsi: {
        A: 'Salah, membagi dengan faktor yang keliru.',
        B: 'Salah pembagian.',
        C: 'Benar, $20\\text{ m/s}$ berkurang $4\\text{ m/s}$ setiap detik sehingga berhenti tepat pada $5\\text{ sekon}$.',
        D: 'Salah besar (tidak mengonversi $\\text{km/jam}$ ke $\\text{m/s}$, langsung membagi $72 / 4 = 18$).',
        E: 'Salah, $20$ adalah nilai kecepatan awal dalam $\\text{m/s}$.',
      },
      kesimpulan: 'Waktu yang diperlukan mobil sampai berhenti adalah $5\\text{ sekon}$ (C).',
      catatanPenting: [
        'Kata "perlambatan" selalu berarti $a$ bernilai negatif relatif terhadap arah gerak awal.',
      ],
    },
  },
  {
    number: 36,
    group: 'Kelompok B – Kinematika',
    subMaterial: 'Submateri 4: Jarak, Perpindahan, dan Gerak Lurus',
    topic: 'GLBB (Jarak Tempuh)',
    indicator:
      'Disajikan percepatan konstan dan waktu tempuh mobil dari diam, peserta didik dapat menghitung jarak tempuhnya.',
    cognitiveLevel: 'L2 (C3)',
    prompt:
      'Sebuah mobil mula-mula dalam keadaan diam di lampu lalu lintas, kemudian melaju lurus dengan percepatan konstan $3\\text{ m/s}^2$ selama $8\\text{ sekon}$. Jarak yang ditempuh mobil selama selang waktu tersebut adalah ....',
    options: [
      { key: 'A', text: '$12\\text{ m}$' },
      { key: 'B', text: '$24\\text{ m}$' },
      { key: 'C', text: '$48\\text{ m}$' },
      { key: 'D', text: '$192\\text{ m}$' },
      { key: 'E', text: '$96\\text{ m}$' },
    ],
    correctAnswer: 'E',
    discussion: {
      konsepFisika:
        'Mobil yang bergerak dari keadaan diam dengan percepatan tetap mengalami GLBB dipercepat, sehingga jarak tempuhnya bertambah secara kuadratik terhadap waktu.',
      landasanTeoretis:
        'Persamaan posisi/jarak terhadap waktu pada GLBB adalah $s = v_0 t + \\frac{1}{2}at^2$. Karena benda berawal dari keadaan diam, suku $v_0 t$ bernilai nol.',
      highlightsRumus: [
        { label: 'Jarak Tempuh GLBB', formula: 's = v_0 t + \\frac{1}{2}at^2' },
      ],
      diketahui: [
        'Kecepatan awal (diam) $v_0 = 0\\text{ m/s}$',
        'Percepatan konstan $a = 3\\text{ m/s}^2$',
        'Waktu tempuh $t = 8\\text{ s}$',
      ],
      ditanyakan: 'Jarak tempuh mobil ($s$).',
      penyelesaianSistematis: [
        'Tuliskan rumus jarak GLBB: $s = v_0 t + \\frac{1}{2}at^2$.',
        'Substitusikan nilai: $s = (0)(8) + \\frac{1}{2}(3)(8)^2$.',
        'Hitung pangkat waktu: $8^2 = 64$.',
        'Kalikan: $s = \\frac{1}{2} \\times 3 \\times 64 = 3 \\times 32 = 96\\text{ m}$.',
      ],
      analisisOpsi: {
        A: 'Salah, menghitung $\\frac{1}{2} \\times 3 \\times 8 = 12$ (lupa mengkuadratkan $t$).',
        B: 'Salah, menghitung $v_t = a \\cdot t = 3 \\times 8 = 24\\text{ m/s}$ (ini adalah kecepatan akhir, bukan jarak!).',
        C: 'Salah pembagian.',
        D: 'Salah, lupa faktor $\\frac{1}{2}$ pada $\\frac{1}{2}at^2$ ($3 \\times 64 = 192$).',
        E: 'Benar, $s = \\frac{1}{2}(3)(8^2) = 96\\text{ m}$.',
      },
      kesimpulan: 'Jarak yang ditempuh mobil selama 8 sekon adalah $96\\text{ m}$ (E).',
      catatanPenting: [
        'Kesalahan tersering pada soal ini adalah lupa faktor $\\frac{1}{2}$ atau lupa mengkuadratkan $t$.',
      ],
    },
  },
  {
    number: 37,
    group: 'Kelompok B – Kinematika',
    subMaterial: 'Submateri 4: Jarak, Perpindahan, dan Gerak Lurus',
    topic: 'Gerak Vertikal Ke Atas',
    indicator:
      'Disajikan kecepatan awal lemparan bola ke atas, peserta didik dapat menghitung tinggi maksimum yang dicapai.',
    cognitiveLevel: 'L2 (C3)',
    stimulus: {
      kind: 'kinematics',
      diagramType: 'vertical-up',
      title: 'Lintasan Bola Dilempar Vertikal ke Atas',
      caption: 'Sebuah bola dilempar vertikal ke atas dari permukaan tanah dengan kecepatan awal v₀ = 20 m/s (percepatan gravitasi g = 10 m/s²).',
      params: { v0: 20, g: 10 },
    },
    prompt:
      'Dengan mengabaikan gesekan udara dan menggunakan percepatan gravitasi $g = 10\\text{ m/s}^2$, ketinggian maksimum yang dapat dicapai bola dari titik pelemparan adalah ....',
    options: [
      { key: 'A', text: '$10\\text{ m}$' },
      { key: 'B', text: '$20\\text{ m}$' },
      { key: 'C', text: '$40\\text{ m}$' },
      { key: 'D', text: '$50\\text{ m}$' },
      { key: 'E', text: '$200\\text{ m}$' },
    ],
    correctAnswer: 'B',
    discussion: {
      konsepFisika:
        'Gerak vertikal ke atas (GVA) merupakan kasus khusus GLBB diperlambat oleh percepatan gravitasi bumi ($a = -g$). Pada titik tertinggi, benda berhenti sesaat sebelum jatuh kembali sehingga kecepatan sesaatnya nol ($v_t = 0$).',
      landasanTeoretis:
        'Dari persamaan GLBB $v_t^2 = v_0^2 - 2gh$, syarat titik puncak $v_t = 0$ menghasilkan rumus tinggi maksimum $h_{\\text{maks}} = \\frac{v_0^2}{2g}$.',
      highlightsRumus: [
        { label: 'GLBB Vertikal ke Atas', formula: 'v_t^2 = v_0^2 - 2gh' },
        { label: 'Tinggi Maksimum', formula: 'h_{\\text{maks}} = \\frac{v_0^2}{2g}' },
      ],
      diketahui: [
        'Kecepatan awal $v_0 = 20\\text{ m/s}$',
        'Percepatan gravitasi $g = 10\\text{ m/s}^2$',
        'Kecepatan di titik tertinggi $v_t = 0\\text{ m/s}$',
      ],
      ditanyakan: 'Tinggi maksimum yang dicapai bola ($h_{\\text{maks}}$).',
      penyelesaianSistematis: [
        'Substitusikan kondisi puncak $v_t = 0$ ke persamaan $v_t^2 = v_0^2 - 2gh_{\\text{maks}}$.',
        'Diperoleh $0 = 20^2 - 2(10)h_{\\text{maks}}$.',
        'Selesaikan untuk $h_{\\text{maks}}$: $20\\,h_{\\text{maks}} = 400$.',
        'Hitung hasil akhir: $h_{\\text{maks}} = \\frac{400}{20} = 20\\text{ m}$.',
      ],
      analisisOpsi: {
        A: 'Salah, membagi dengan angka yang keliru.',
        B: 'Benar, $h_{\\text{maks}} = \\frac{20^2}{2 \\times 10} = \\frac{400}{20} = 20\\text{ m}$.',
        C: 'Salah, lupa faktor $2$ pada penyebut $2g$ ($400 / 10 = 40$).',
        D: 'Salah perhitungan.',
        E: 'Salah menghitung $v_0^2 / 2$ tanpa membagi dengan $g$.',
      },
      kesimpulan: 'Tinggi maksimum yang dicapai bola adalah $20\\text{ m}$ (B).',
      catatanPenting: [
        'Pada titik puncak, kecepatan benda memang nol ($v_t = 0$), tetapi percepatannya tetap ada sebesar $g = 10\\text{ m/s}^2$ mengarah ke bawah.',
      ],
    },
  },
  {
    number: 38,
    group: 'Kelompok B – Kinematika',
    subMaterial: 'Submateri 4: Jarak, Perpindahan, dan Gerak Lurus',
    topic: 'Gerak Vertikal Ke Atas',
    indicator:
      'Disajikan kecepatan awal lemparan bola ke atas, peserta didik dapat menghitung waktu mencapai titik tertinggi.',
    cognitiveLevel: 'L2 (C3)',
    stimulus: {
      kind: 'kinematics',
      diagramType: 'vertical-up',
      title: 'Waktu Tempuh Bola Mencapai Titik Puncak',
      caption: 'Sebuah bola kasti dilempar vertikal ke atas dengan kecepatan awal 30 m/s pada percepatan gravitasi g = 10 m/s².',
      params: { v0: 30, g: 10 },
    },
    prompt:
      'Waktu yang dibutuhkan bola kasti sejak dilempar hingga mencapai titik tertingginya adalah ....',
    options: [
      { key: 'A', text: '$1{,}5\\text{ sekon}$' },
      { key: 'B', text: '$2\\text{ sekon}$' },
      { key: 'C', text: '$6\\text{ sekon}$' },
      { key: 'D', text: '$3\\text{ sekon}$' },
      { key: 'E', text: '$4{,}5\\text{ sekon}$' },
    ],
    correctAnswer: 'D',
    discussion: {
      konsepFisika:
        'Selama bergerak ke atas, kelajuan bola berkurang sebesar $g = 10\\text{ m/s}$ tiap sekon sampai akhirnya mencapai nol di titik tertinggi.',
      landasanTeoretis:
        'Menggunakan persamaan kecepatan-waktu gerak vertikal ke atas $v_t = v_0 - gt$ dengan $v_t = 0$, diperoleh waktu ke titik puncak $t_{\\text{naik}} = \\frac{v_0}{g}$.',
      highlightsRumus: [
        { label: 'Waktu ke Titik Tertinggi', formula: 'v_t = v_0 - gt \\implies t_{\\text{puncak}} = \\frac{v_0}{g}' },
      ],
      diketahui: [
        'Kecepatan awal ke atas $v_0 = 30\\text{ m/s}$',
        'Percepatan gravitasi $g = 10\\text{ m/s}^2$',
        'Kecepatan di titik tertinggi $v_t = 0\\text{ m/s}$',
      ],
      ditanyakan: 'Waktu untuk mencapai titik tertinggi ($t_{\\text{puncak}}$).',
      penyelesaianSistematis: [
        'Tuliskan persamaan GVA: $v_t = v_0 - gt$.',
        'Substitusikan $v_t = 0$, $v_0 = 30\\text{ m/s}$, dan $g = 10\\text{ m/s}^2$: $0 = 30 - 10t$.',
        'Selesaikan persamaan linear: $10t = 30 \\implies t = \\frac{30}{10} = 3\\text{ sekon}$.',
      ],
      analisisOpsi: {
        A: 'Salah, membagi dengan $2g$ ($30 / 20 = 1{,}5$).',
        B: 'Salah perhitungan.',
        C: 'Salah, $6\\text{ sekon}$ adalah waktu total naik lalu turun kembali ke posisi awal ($2 \\times t_{\\text{puncak}}$), bukan waktu mencapai titik tertinggi.',
        D: 'Benar, $t = \\frac{30}{10} = 3\\text{ sekon}$.',
        E: 'Salah perhitungan.',
      },
      kesimpulan: 'Waktu yang diperlukan bola untuk mencapai titik tertinggi adalah $3\\text{ sekon}$ (D).',
      catatanPenting: [
        'Bedakan antara waktu ke titik tertinggi ($t_{\\text{naik}} = v_0 / g$) dengan waktu total di udara ($t_{\\text{total}} = 2v_0 / g$).',
      ],
    },
  },
  {
    number: 39,
    group: 'Kelompok B – Kinematika',
    subMaterial: 'Submateri 4: Jarak, Perpindahan, dan Gerak Lurus',
    topic: 'Gerak Vertikal Ke Bawah',
    indicator:
      'Disajikan ketinggian dan kecepatan awal lemparan ke bawah, peserta didik dapat menghitung kecepatan akhir benda.',
    cognitiveLevel: 'L2 (C3)',
    stimulus: {
      kind: 'kinematics',
      diagramType: 'vertical-down',
      title: 'Benda Dilempar Vertikal ke Bawah dari Ketinggian h = 40 m',
      caption: 'Dari ketinggian 40 m di atas permukaan tanah, sebuah batu dilempar vertikal ke bawah dengan kecepatan awal v₀ = 10 m/s (g = 10 m/s²).',
      params: { height: 40, v0: 10, g: 10 },
    },
    prompt:
      'Kecepatan batu tepat sebelum menyentuh tanah adalah ....',
    options: [
      { key: 'A', text: '$20\\text{ m/s}$' },
      { key: 'B', text: '$28{,}3\\text{ m/s}$' },
      { key: 'C', text: '$30\\text{ m/s}$' },
      { key: 'D', text: '$40\\text{ m/s}$' },
      { key: 'E', text: '$900\\text{ m/s}$' },
    ],
    correctAnswer: 'C',
    discussion: {
      konsepFisika:
        'Gerak vertikal ke bawah (GVB) adalah gerak benda dilempar ke bawah dengan kecepatan awal tidak nol ($v_0 \\neq 0$) dan dipercepat oleh gravitasi searah geraknya ($a = +g$).',
      landasanTeoretis:
        'Karena ketinggian ($h$) dan kecepatan awal ($v_0$) diketahui sementara waktu jatuh belum diketahui, gunakan persamaan GLBB vertikal tanpa waktu: $v_t^2 = v_0^2 + 2gh$.',
      highlightsRumus: [
        { label: 'Kecepatan Akhir GVB', formula: 'v_t^2 = v_0^2 + 2gh' },
      ],
      diketahui: [
        'Ketinggian jatuh $h = 40\\text{ m}$',
        'Kecepatan awal ke bawah $v_0 = 10\\text{ m/s}$',
        'Percepatan gravitasi $g = 10\\text{ m/s}^2$',
      ],
      ditanyakan: 'Kecepatan akhir batu tepat saat menyentuh tanah ($v_t$).',
      penyelesaianSistematis: [
        'Gunakan persamaan $v_t^2 = v_0^2 + 2gh$ (bertanda positif karena percepatan gravitasi searah dengan arah lemparan ke bawah).',
        'Substitusikan data: $v_t^2 = (10)^2 + 2(10)(40)$.',
        'Hitung tiap suku: $v_t^2 = 100 + 800 = 900\\text{ m}^2/\\text{s}^2$.',
        'Tarik akar kuadrat: $v_t = \\sqrt{900} = 30\\text{ m/s}$.',
      ],
      analisisOpsi: {
        A: 'Salah perhitungan (tidak menjumlahkan $v_0^2$ atau salah hitung akar).',
        B: 'Salah, $\\sqrt{800} \\approx 28{,}3\\text{ m/s}$ muncul jika keliru menganggap benda jatuh bebas ($v_0 = 0$).',
        C: 'Benar, $v_t = \\sqrt{10^2 + 2(10)(40)} = \\sqrt{900} = 30\\text{ m/s}$.',
        D: 'Salah perhitungan.',
        E: 'Salah, $900$ adalah nilai $v_t^2$, belum diakarkan.',
      },
      kesimpulan: 'Kecepatan akhir batu tepat sebelum menyentuh tanah adalah $30\\text{ m/s}$ (C).',
      catatanPenting: [
        'Bedakan Gerak Jatuh Bebas ($v_0 = 0$) dengan Gerak Vertikal ke Bawah ($v_0 > 0$).',
      ],
    },
  },
  {
    number: 40,
    group: 'Kelompok B – Kinematika',
    subMaterial: 'Submateri 4: Jarak, Perpindahan, dan Gerak Lurus',
    topic: 'Gerak Vertikal Ke Bawah',
    indicator:
      'Disajikan ketinggian gedung dan kecepatan awal lemparan ke bawah, peserta didik dapat menghitung waktu tempuh mencapai tanah.',
    cognitiveLevel: 'L2 (C3)',
    stimulus: {
      kind: 'kinematics',
      diagramType: 'vertical-down',
      title: 'Pelemparan Bola Vertikal ke Bawah dari Atap Gedung',
      caption: 'Dari atap gedung bertingkat setinggi h = 60 m, sebuah bola dilempar vertikal ke bawah dengan kecepatan awal v₀ = 5 m/s (percepatan gravitasi g = 10 m/s²).',
      params: { height: 60, v0: 5, g: 10 },
    },
    prompt:
      'Waktu yang diperlukan bola tersebut untuk mencapai permukaan tanah adalah ....',
    options: [
      { key: 'A', text: '$3\\text{ sekon}$' },
      { key: 'B', text: '$2\\text{ sekon}$' },
      { key: 'C', text: '$4\\text{ sekon}$' },
      { key: 'D', text: '$3{,}5\\text{ sekon}$' },
      { key: 'E', text: '$6\\text{ sekon}$' },
    ],
    correctAnswer: 'A',
    discussion: {
      konsepFisika:
        'Pada Gerak Vertikal ke Bawah, jarak tempuh vertikal (ketinggian gedung $h$) dipengaruhi secara simultan oleh kecepatan awal ke bawah ($v_0 t$) dan percepatan gravitasi ($\\frac{1}{2}gt^2$).',
      landasanTeoretis:
        'Hubungan ketinggian terhadap waktu tempuh mengikuti persamaan kuadrat $h = v_0 t + \\frac{1}{2}gt^2$. Karena $t$ menyatakan waktu fisik, penyelesaian persamaan kuadrat hanya mengambil akar positif ($t > 0$).',
      highlightsRumus: [
        { label: 'Ketinggian-Waktu GVB', formula: 'h = v_0 t + \\frac{1}{2}gt^2' },
      ],
      diketahui: [
        'Ketinggian gedung $h = 60\\text{ m}$',
        'Kecepatan awal ke bawah $v_0 = 5\\text{ m/s}$',
        'Percepatan gravitasi $g = 10\\text{ m/s}^2$',
      ],
      ditanyakan: 'Waktu tempuh bola mencapai tanah ($t$).',
      penyelesaianSistematis: [
        'Substitusikan data ke persamaan $h = v_0 t + \\frac{1}{2}gt^2$: $60 = 5t + \\frac{1}{2}(10)t^2$.',
        'Sederhanakan: $60 = 5t + 5t^2$.',
        'Susun menjadi bentuk baku persamaan kuadrat: $5t^2 + 5t - 60 = 0$.',
        'Bagi seluruh suku dengan $5$: $t^2 + t - 12 = 0$.',
        'Faktorkan persamaan kuadrat: $(t + 4)(t - 3) = 0$, sehingga diperoleh $t = -4\\text{ s}$ atau $t = 3\\text{ s}$.',
        'Karena waktu tempuh tidak mungkin negatif, pilih $t = 3\\text{ sekon}$.',
      ],
      analisisOpsi: {
        A: 'Benar, $5(3) + 5(3^2) = 15 + 45 = 60\\text{ m}$.',
        B: 'Salah, dalam $2\\text{ s}$ bola baru menempuh $5(2) + 5(4) = 30\\text{ m}$.',
        C: 'Salah, $4$ berasal dari akar negatif $-4$ yang dihilangkan tandanya.',
        D: 'Salah perhitungan ($\\sqrt{12} \\approx 3{,}46\\text{ s}$ jika lupa suku $v_0 t$).',
        E: 'Salah membagi $60 / 10 = 6$.',
      },
      kesimpulan: 'Waktu yang diperlukan bola untuk mencapai tanah adalah $3\\text{ sekon}$ (A).',
      catatanPenting: [
        'Selalu periksa ulang nilai $t$ yang ditemukan dengan memasukkannya kembali ke $v_0 t + \\frac{1}{2}gt^2$ untuk memastikan hasilnya sama dengan $h$.',
      ],
    },
  },
];
