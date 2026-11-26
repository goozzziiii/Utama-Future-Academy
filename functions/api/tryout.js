// functions/api/tryout.js

const BANK_SOAL = {
  tni_polri: [
    {
      id: 1,
      subtest: "Wawasan Kebangsaan",
      question: "Operasi militer yang dilancarkan TNI untuk menumpas pemberontakan PRRI di Sumatra Barat pada tahun 1958 dipimpin oleh Kolonel Ahmad Yani dengan sandi operasi...",
      options: ["Operasi Merdeka", "Operasi 17 Agustus", "Operasi Tegas", "Operasi Saptamarga", "Operasi Pagar Betis"],
      answer: 1,
      explanation: "Operasi 17 Agustus dipimpin oleh Kolonel Ahmad Yani untuk mengamankan wilayah Sumatra Barat dari gerakan PRRI."
    },
    {
      id: 2,
      subtest: "Matematika Dasar",
      question: "Jika 3x - 2y = 12 dan 2x + y = 15, maka nilai dari x + 2y adalah...",
      options: ["9", "10", "12", "14", "15"],
      answer: 2,
      explanation: "Eliminasi y: (3x - 2y = 12) + (4x + 2y = 30) => 7x = 42 => x = 6. Substitusi x = 6 ke 2(6) + y = 15 => y = 3. Maka x + 2y = 6 + 6 = 12."
    },
    {
      id: 3,
      subtest: "Psikotes Logika",
      question: "Semua taruna Akademi Kepolisian memiliki ketahanan fisik yang prima. Sebagian pemuda di desa Sukamaju adalah taruna Akademi Kepolisian. Simpulan yang paling tepat adalah...",
      options: [
        "Semua pemuda di desa Sukamaju memiliki ketahanan fisik yang prima.",
        "Sebagian pemuda di desa Sukamaju memiliki ketahanan fisik yang prima.",
        "Semua yang memiliki ketahanan fisik prima adalah taruna Akpol.",
        "Sebagian taruna Akpol berasal dari desa Sukamaju.",
        "Tidak dapat ditarik kesimpulan."
      ],
      answer: 1,
      explanation: "Silogisme universal-partikular menghasilkan kesimpulan partikular: sebagian pemuda desa Sukamaju adalah taruna Akpol, sehingga mereka pasti memiliki ketahanan fisik yang prima."
    },
    {
      id: 4,
      subtest: "Fisika Dasar",
      question: "Sebuah peluru ditembakkan vertikal ke atas dengan kecepatan awal 40 m/s. Jika percepatan gravitasi g = 10 m/s², ketinggian maksimum yang dicapai peluru adalah...",
      options: ["40 meter", "60 meter", "80 meter", "120 meter", "160 meter"],
      answer: 2,
      explanation: "h_maks = v₀² / (2g) = 40² / (2 × 10) = 1600 / 20 = 80 meter."
    },
    {
      id: 5,
      subtest: "Deret Angka",
      question: "Tentukan angka selanjutnya dari deret berikut: 4, 5, 8, 13, 20, 29, ...",
      options: ["38", "39", "40", "41", "42"],
      answer: 2,
      explanation: "Pola selisih berurutan adalah bilangan ganjil: +1, +3, +5, +7, +9, maka berikutnya +11 => 29 + 11 = 40."
    },
    {
      id: 6,
      subtest: "Wawasan Nusantara",
      question: "Deklarasi Djuanda yang dicetuskan pada tanggal 13 Desember 1957 menegaskan bahwa laut di antara pulau-pulau Indonesia merupakan...",
      options: [
        "Wilayah perairan internasional bebas",
        "Zona Ekonomi Eksklusif sejauh 200 mil",
        "Bagian tak terpisahkan dari wilayah kedaulatan NKRI",
        "Batas landas kontinen Asia-Australia",
        "Wilayah pengawasan bersama negara ASEAN"
      ],
      answer: 2,
      explanation: "Deklarasi Djuanda menyatakan laut di sekitar, di antara, dan yang menghubungkan pulau-pulau Indonesia menjadi satu kesatuan wilayah NKRI."
    },
    {
      id: 7,
      subtest: "Aritmatika Sosial",
      question: "Seorang siswa berlari mengelilingi lapangan berbentuk persegi panjang berukuran 80 m × 60 m sebanyak 5 putaran dalam waktu 14 menit. Kecepatan rata-rata lari siswa tersebut adalah...",
      options: ["50 m/menit", "75 m/menit", "100 m/menit", "120 m/menit", "140 m/menit"],
      answer: 2,
      explanation: "Keliling = 2 × (80 + 60) = 280 m. Total jarak = 5 × 280 = 1.400 m. Kecepatan = 1.400 m / 14 menit = 100 m/menit."
    },
    {
      id: 8,
      subtest: "Sinonim & Analogi",
      question: "KOMPAS : ARAH = TERMOMETER : ...",
      options: ["Cuaca", "Suhu", "Panas", "Derajat", "Iklim"],
      answer: 1,
      explanation: "Kompas adalah alat untuk mengukur/menentukan arah, sebagaimana termometer adalah alat untuk mengukur suhu."
    },
    {
      id: 9,
      subtest: "Bahasa Inggris",
      question: "The candidates _______ for the physical fitness test since early this morning.",
      options: ["prepare", "are preparing", "have been preparing", "prepared", "will prepare"],
      answer: 2,
      explanation: "Penggunaan keterangan waktu 'since early this morning' menunjukkan aktivitas yang dimulai di masa lampau dan masih berlangsung hingga sekarang (Present Perfect Continuous Tense)."
    },
    {
      id: 10,
      subtest: "Penalaran Analitis",
      question: "Lima peserta seleksi (A, B, C, D, E) mengikuti tes lari. A finis lebih cepat dari B, tetapi lebih lambat dari C. D finis tepat setelah B, sedangkan E finis paling akhir. Siapakah yang berada di urutan kedua?",
      options: ["A", "B", "C", "D", "E"],
      answer: 0,
      explanation: "Urutan dari yang tercepat hingga terlambat: C - A - B - D - E. Jadi urutan kedua adalah A."
    }
  ],

  kedinasan_cpns: [
    {
      id: 1,
      subtest: "TWK - Pilar Negara",
      question: "Pasal 28J ayat (2) UUD NRI Tahun 1945 menegaskan bahwa dalam menjalankan hak dan kebebasannya, setiap orang wajib tunduk kepada pembatasan yang ditetapkan dengan undang-undang dengan maksud semata-mata untuk...",
      options: [
        "Menjaga stabilitas kekuasaan pemerintah",
        "Menjamin pengakuan serta penghormatan atas hak dan kebebasan orang lain",
        "Membatasi ruang gerak organisasi masyarakat",
        "Mempercepat pembangunan infrastruktur nasional",
        "Menyeragamkan pandangan politik warga negara"
      ],
      answer: 1,
      explanation: "Pasal 28J ayat (2) mengatur batas pelaksanaan HAM agar menghormati hak orang lain serta memenuhi tuntutan keadilan sesuai pertimbangan moral, nilai agama, keamanan, dan ketertiban umum."
    },
    {
      id: 2,
      subtest: "TIU - Perbandingan Kuantitatif",
      question: "Sebuah proyek pembangunan gedung dapat diselesaikan oleh 18 pekerja dalam waktu 40 hari. Jika proyek tersebut harus selesai dalam waktu 24 hari, tambahan pekerja yang dibutuhkan adalah...",
      options: ["10 orang", "12 orang", "15 orang", "20 orang", "30 orang"],
      answer: 1,
      explanation: "Perbandingan berbalik nilai: Total pekerja = (18 × 40) / 24 = 30 orang. Tambahan pekerja = 30 - 18 = 12 orang."
    },
    {
      id: 3,
      subtest: "TWK - Integritas & Anti Korupsi",
      question: "Seorang ASN menolak pemberian parsel mewah dari rekanan proyek meskipun diberikan pada hari raya keagamaan di luar jam kantor. Sikap ASN tersebut mencerminkan nilai dasar integritas berupa...",
      options: ["Sederhana dan peduli", "Jujur dan berani menolak gratifikasi", "Mandiri dan pekerja keras", "Adil dan bertanggung jawab", "Disiplin dan taat aturan"],
      answer: 1,
      explanation: "Pemberian hadiah dari rekanan yang berhubungan dengan jabatan termasuk kategori gratifikasi yang dilarang; menolaknya adalah wujud kejujuran dan integritas ASN."
    },
    {
      id: 4,
      subtest: "TIU - Deret Angka",
      question: "Tentukan nilai X dan Y pada pola berikut: 3, 6, 4, 8, 6, 12, 10, X, Y",
      options: ["18 dan 16", "20 dan 18", "14 dan 28", "20 dan 16", "15 dan 30"],
      answer: 1,
      explanation: "Pola berulang adalah (×2) lalu (-2): 3×2=6, 6-2=4, 4×2=8, 8-2=6, 6×2=12, 12-2=10. Maka X = 10×2 = 20, dan Y = 20-2 = 18."
    },
    {
      id: 5,
      subtest: "TIU - Silogisme",
      question: "Jika hujan turun deras, maka kegiatan apel pagi dibatalkan. Hari ini kegiatan apel pagi dilaksanakan di lapangan utama. Kesimpulan yang sah adalah...",
      options: [
        "Hari ini cuaca cerah sepanjang hari.",
        "Hari ini hujan turun rintik-rintik.",
        "Hari ini hujan tidak turun deras.",
        "Apel pagi tetap dilaksanakan meski hujan deras.",
        "Tidak ada kesimpulan yang sah."
      ],
      answer: 2,
      explanation: "Modus Tollens: Premis 1 (p → q), Premis 2 (~q), maka kesimpulan (~p): Hari ini hujan tidak turun deras."
    },
    {
      id: 6,
      subtest: "TWK - Nasionalisme",
      question: "Peristiwa Rengasdengklok pada 16 Agustus 1945 dilatarbelakangi oleh perbedaan pendapat antara golongan tua dan golongan muda mengenai...",
      options: [
        "Isi teks Proklamasi Kemerdekaan",
        "Lokasi pembacaan teks Proklamasi",
        "Waktu dan cara pelaksanaan Proklamasi Kemerdekaan",
        "Susunan kabinet pertama Republik Indonesia",
        "Bentuk negara kesatuan atau serikat"
      ],
      answer: 2,
      explanation: "Golongan muda menginginkan proklamasi segera dilakukan tanpa menunggu persetujuan PPKI (bentukan Jepang), sedangkan golongan tua menginginkan musyawarah melalui PPKI."
    },
    {
      id: 7,
      subtest: "TIU - Pecahan & Persentase",
      question: "Nilai dari 37,5% dari 640 ditambah 0,25 dari 320 adalah...",
      options: ["280", "300", "320", "340", "360"],
      answer: 2,
      explanation: "37,5% = 3/8, maka (3/8) × 640 = 240. Lalu 0,25 × 320 = 80. Total = 240 + 80 = 320."
    },
    {
      id: 8,
      subtest: "TKP - Pelayanan Publik",
      question: "Saat jam pelayanan hampir berakhir, datang seorang lansia dari desa terpencil dengan berkas permohonan yang belum lengkap. Tindakan paling tepat yang Anda lakukan sebagai petugas layanan adalah...",
      options: [
        "Memintanya pulang dan kembali lagi minggu depan agar jam pulang tidak terganggu.",
        "Menolak berkas secara langsung karena tidak sesuai SOP loket.",
        "Menerima sementara berkasnya dan menyuruhnya menitip ke calo agar cepat.",
        "Menjelaskan kekurangan berkas dengan ramah, mencatat kontak beliau, dan membantu mengecek alternatif dokumen pengganti yang sah.",
        "Mengabaikannya karena antrean nomor sudah ditutup sistem."
      ],
      answer: 3,
      explanation: "Aspek Pelayanan Publik menuntut empati, keramahan, solusi efektif, dan kepatuhan pada prosedur tanpa merugikan masyarakat."
    },
    {
      id: 9,
      subtest: "TKP - Jejaring Kerja & TIK",
      question: "Instansi Anda meluncurkan sistem pengarsipan digital baru, namun beberapa rekan senior kesulitan mengoperasikannya sehingga pekerjaan tim melambat. Sikap Anda adalah...",
      options: [
        "Fokus menyelesaikan bagian pekerjaan sendiri agar target pribadi tercapai.",
        "Melaporkan rekan tersebut ke atasan agar segera dimutasi.",
        "Mengambil alih seluruh pekerjaan rekan senior setiap hari.",
        "Membuat panduan ringkas langkah demi langkah dan meluangkan waktu mendampingi mereka berlatih.",
        "Mengusulkan agar instansi kembali menggunakan arsip kertas manual."
      ],
      answer: 3,
      explanation: "Kolaborasi tim dan adaptasi teknologi diwujudkan dengan memberdayakan rekan kerja melalui panduan praktis dan pendampingan."
    },
    {
      id: 10,
      subtest: "TWK - Bela Negara",
      question: "Salah satu bentuk implementasi nilai Bela Negara bagi mahasiswa dan pelajar di era digital saat ini adalah...",
      options: [
        "Mengikuti wajib militer secara penuh waktu",
        "Menyaring informasi dan melawan penyebaran hoaks yang memecah belah persatuan",
        "Membatasi penggunaan internet untuk akses pendidikan luar negeri",
        "Menghindari seluruh diskusi publik di media sosial",
        "Hanya menggunakan produk buatan daerah sendiri"
      ],
      answer: 1,
      explanation: "Literasi digital, menjaga ruang siber dari disinformasi/hoaks, dan merawat persatuan merupakan wujud nyata bela negara non-fisik sesuai profesi pelajar."
    }
  ],

  akademik_umum: [
    {
      id: 1,
      subtest: "Penalaran Matematika (UTBK)",
      question: "Diketahui fungsi kuadrat f(x) = x² - 6x + 5. Koordinat titik puncak grafik fungsi tersebut adalah...",
      options: ["(3, -4)", "(3, 4)", "(-3, -4)", "(6, 5)", "(-3, 4)"],
      answer: 0,
      explanation: "x_p = -b/(2a) = 6/2 = 3. Substitusi x = 3: y_p = 3² - 6(3) + 5 = 9 - 18 + 5 = -4. Titik puncak = (3, -4)."
    },
    {
      id: 2,
      subtest: "Kimia SMA - Stoikiometri",
      question: "Sebanyak 5,4 gram logam Aluminium (Ar Al = 27) direaksikan dengan larutan HCl berlebih menurut reaksi: 2Al(s) + 6HCl(aq) → 2AlCl₃(aq) + 3H₂(g). Volume gas H₂ yang dihasilkan pada keadaan STP (0°C, 1 atm) adalah...",
      options: ["2,24 liter", "3,36 liter", "4,48 liter", "6,72 liter", "8,96 liter"],
      answer: 3,
      explanation: "Mol Al = 5,4 / 27 = 0,2 mol. Mol H₂ = (3/2) × 0,2 = 0,3 mol. Volume STP = 0,3 × 22,4 = 6,72 liter."
    },
    {
      id: 3,
      subtest: "Fisika SMA - Dinamika",
      question: "Sebuah balok bermassa 4 kg berada di atas lantai licin dan ditarik oleh gaya mendatar sebesar 20 N. Jika balok mula-mula diam, jarak yang ditempuh balok setelah 3 detik adalah...",
      options: ["15,0 meter", "22,5 meter", "30,0 meter", "45,0 meter", "60,0 meter"],
      answer: 1,
      explanation: "Percepatan a = F/m = 20/4 = 5 m/s². Jarak s = v₀t + ½at² = 0 + ½(5)(3²) = 22,5 meter."
    },
    {
      id: 4,
      subtest: "Pengetahuan Kuantitatif",
      question: "Jika log 2 = 0,301 dan log 3 = 0,477, maka nilai dari log 18 adalah...",
      options: ["1,079", "1,155", "1,255", "1,355", "1,431"],
      answer: 2,
      explanation: "log 18 = log(2 × 3²) = log 2 + 2 log 3 = 0,301 + 2(0,477) = 0,301 + 0,954 = 1,255."
    },
    {
      id: 5,
      subtest: "Kimia SMA - Larutan Asam Basa",
      question: "Nilai pH dari 100 mL larutan H₂SO₄ 0,005 M adalah...",
      options: ["2 - log 5", "2", "3 - log 5", "3", "5 - log 2"],
      answer: 1,
      explanation: "H₂SO₄ adalah asam kuat bervalensi 2. [H⁺] = M × valensi = 0,005 × 2 = 0,01 M = 10⁻² M. Maka pH = -log(10⁻²) = 2."
    },
    {
      id: 6,
      subtest: "Penalaran Umum (UTBK)",
      question: "Peneliti menemukan bahwa tanaman yang diberi pupuk lepas lambat berbasis pori mineral mengalami peningkatan efisiensi serapan nitrogen sebesar 35% dibanding pupuk konvensional. Manakah pernyataan yang paling memperlemah temuan tersebut?",
      options: [
        "Pupuk lepas lambat mengurangi frekuensi pemupukan di lahan pertanian.",
        "Peningkatan serapan nitrogen terjadi karena lahan uji coba menggunakan sistem irigasi tetes otomatis yang tidak dipasang pada lahan pupuk konvensional.",
        "Biaya produksi pupuk mineral lebih terjangkau dalam skala industri.",
        "Struktur pori mineral mampu menahan kelembapan tanah lebih lama.",
        "Petani membutuhkan pelatihan singkat untuk mengatur dosis awal."
      ],
      answer: 1,
      explanation: "Adanya variabel perancu (irigasi tetes otomatis yang hanya dipasang pada kelompok uji) memperlemah klaim bahwa peningkatan hasil murni disebabkan oleh jenis pupuk."
    },
    {
      id: 7,
      subtest: "Matematika IPA - Turunan",
      question: "Turunan pertama dari fungsi f(x) = (2x - 1)³ adalah f'(x) = ...",
      options: ["3(2x - 1)²", "6(2x - 1)²", "2(2x - 1)²", "6(2x - 1)", "3(2x - 1)"],
      answer: 1,
      explanation: "Aturan rantai: f'(x) = 3(2x - 1)² · d/dx(2x - 1) = 3(2x - 1)² · 2 = 6(2x - 1)²."
    },
    {
      id: 8,
      subtest: "Literasi Bahasa Inggris",
      question: "Despite the rapid adoption of automated learning platforms, personalized mentorship remains irreplaceable because human tutors can adapt to students' emotional barriers and cognitive blind spots in real time. The main idea of the sentence is...",
      options: [
        "Automated learning platforms are ineffective for modern students.",
        "Human tutors are irreplaceable due to their real-time adaptability to students' emotional and cognitive needs.",
        "Students prefer emotional support over academic mastery.",
        "Technology will soon replace conventional tutoring.",
        "Cognitive blind spots can only be solved using automated software."
      ],
      answer: 1,
      explanation: "Gagasan utama kalimat menekankan bahwa pendampingan manusia tetap tak tergantikan karena kemampuan beradaptasi secara langsung terhadap hambatan emosional dan kognitif siswa."
    },
    {
      id: 9,
      subtest: "Fisika SMA - Listrik Dinamis",
      question: "Dua buah hambatan masing-masing 6 Ω dan 3 Ω disusun secara paralel, kemudian dihubungkan dengan sumber tegangan 12 Volt. Kuat arus total yang mengalir pada rangkaian adalah...",
      options: ["2 Ampere", "4 Ampere", "6 Ampere", "8 Ampere", "9 Ampere"],
      answer: 2,
      explanation: "1/R_p = 1/6 + 1/3 = 3/6 => R_p = 2 Ω. Arus total I = V / R_p = 12 / 2 = 6 Ampere."
    },
    {
      id: 10,
      subtest: "Statistika & Peluang",
      question: "Rata-rata nilai ulangan 8 siswa adalah 75. Setelah 2 siswa mengikuti ujian susulan, rata-rata nilai seluruh siswa menjadi 78. Rata-rata nilai kedua siswa yang mengikuti ujian susulan tersebut adalah...",
      options: ["85", "88", "90", "92", "95"],
      answer: 2,
      explanation: "Total nilai awal = 8 × 75 = 600. Total nilai baru = 10 × 78 = 780. Jumlah nilai 2 siswa = 780 - 600 = 180. Rata-rata 2 siswa = 180 / 2 = 90."
    }
  ]
};

// GET: Mengambil soal TANPA kunci jawaban & pembahasan
export async function onRequestGet(context) {
  const url = new URL(context.request.url);
  const kategori = url.searchParams.get("kategori");

  if (!kategori || !BANK_SOAL[kategori]) {
    return new Response(JSON.stringify({ error: "Kategori try out tidak valid." }), {
      status: 400,
      headers: { "Content-Type": "application/json" }
    });
  }

  // Filter hanya kirim id, subtest, question, options (answer & explanation disembunyikan di server!)
  const soalTanpaKunci = BANK_SOAL[kategori].map(({ id, subtest, question, options }) => ({
    id,
    subtest,
    question,
    options
  }));

  return new Response(JSON.stringify({ kategori, questions: soalTanpaKunci }), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store"
    }
  });
}

// POST: Mengoreksi jawaban user di server & mengembalikan skor + pembahasan
export async function onRequestPost(context) {
  try {
    const body = await context.request.json();
    const { kategori, answers } = body; // answers berbentuk array index jawaban user, misal [1, 2, null, ...]

    if (!kategori || !BANK_SOAL[kategori] || !Array.isArray(answers)) {
      return new Response(JSON.stringify({ error: "Format pengiriman jawaban tidak valid." }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }

    const daftarSoal = BANK_SOAL[kategori];
    let jumlahBenar = 0;

    const hasilDetail = daftarSoal.map((soal, index) => {
      const jawabanUser = answers[index];
      const isCorrect = jawabanUser === soal.answer;
      if (isCorrect) jumlahBenar++;

      return {
        id: soal.id,
        subtest: soal.subtest,
        question: soal.question,
        options: soal.options,
        userAnswer: jawabanUser,
        correctAnswer: soal.answer,
        isCorrect,
        explanation: soal.explanation
      };
    });

    const skor = Math.round((jumlahBenar / daftarSoal.length) * 100);

    return new Response(JSON.stringify({
      kategori,
      skor,
      jumlahBenar,
      totalSoal: daftarSoal.length,
      details: hasilDetail
    }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: "Terjadi kesalahan saat memproses jawaban." }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}
