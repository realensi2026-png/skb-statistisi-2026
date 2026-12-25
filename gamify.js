// SKB Statistisi Ahli Pertama 2026 — Isolated Gamification Engine (XP, 6 Ranks, 9 Tiered Badges x 4 = 36 Medals & 16 Daily Challenges)
(function () {
  const DAILY_KEY = "skb_stat_daily_challenge_v1";
  const LIB_KEY = "skb_stat_master_library_v1";
  const DRILL_KEY = "skb_stat_drill_refleks_v1";
  const MINI_HIST_KEY = "skb_stat_mini_to_history_v1";

  const RANKS = [
    { lv: 1, minXp: 0,    name: "Calon Pejuang SKB",          badge: "🌱" },
    { lv: 2, minXp: 250,  name: "Asisten Pengolah Data",      badge: "📘" },
    { lv: 3, minXp: 700,  name: "Analis Survei Lapangan",     badge: "📊" },
    { lv: 4, minXp: 1500, name: "Pemburu Skor 400+ SKB",      badge: "🎯" },
    { lv: 5, minXp: 2800, name: "Master Metodologi BPS",      badge: "🔥" },
    { lv: 6, minXp: 4500, name: "Statistisi Ahli Pertama RI", badge: "🏆" }
  ];

  const TIER_META = [
    { lv: 0, label: "Belum",    icon: "🔒", cls: "border-[var(--border)] bg-[var(--bg)] opacity-75", bar: "bg-[var(--muted)]" },
    { lv: 1, label: "Perunggu", icon: "🥉", cls: "border-amber-700/45 bg-amber-700/8",                 bar: "bg-amber-700" },
    { lv: 2, label: "Perak",    icon: "🥈", cls: "border-slate-400/60 bg-slate-400/10",                bar: "bg-slate-400" },
    { lv: 3, label: "Emas",     icon: "🥇", cls: "border-yellow-500/60 bg-yellow-500/10",              bar: "bg-yellow-500" },
    { lv: 4, label: "Berlian",  icon: "💎", cls: "border-teal-500/65 bg-teal-500/12",                  bar: "bg-teal-500" }
  ];

  // 16 rotating 60-second anti-mager daily challenges (FR SKB Statistisi Ahli Pertama 2024-2026)
  const DAILY_POOL = [
    { sub: "PROSES", q: "Dari 1.000 rumah tangga sampel survei BPS, 50 bangunan kosong (tidak layak cacah) dan 855 berhasil dicacah. Berapa Response Rate survei tersebut?", opts: ["90,0%", "85,5%", "95,0%", "89,5%"], ans: 0, exp: "Penyebut Response Rate adalah unit LAYAK DICACAH (eligible) = 1.000 − 50 = 950. Jadi 855 ÷ 950 × 100% = 90,0% (bukan 85,5%!)." },
    { sub: "UMUM", q: "Suhu ruangan 0°C tidak berarti tidak ada suhu sama sekali, sehingga 40°C bukan 2× lebih panas dari 20°C. Variabel suhu Celcius berskala...", opts: ["Interval", "Rasio", "Ordinal", "Nominal"], ans: 0, exp: "Skala Interval memiliki jarak konsisten tetapi TIDAK punya nol mutlak (°C, °F, tahun kalender, IQ). Hanya Kelvin yang berskala Rasio." },
    { sub: "ANALISIS", q: "Untuk mengukur laju pertumbuhan ekonomi (PDB/PDRB) riil dari tahun ke tahun agar bebas pengaruh inflasi, BPS menggunakan dasar harga...", opts: ["Atas Dasar Harga Konstan (ADHK)", "Atas Dasar Harga Berlaku (ADHB)", "Harga Produsen Nominal", "Indeks Harga Konsumen Berjalan"], ans: 0, exp: "Pertumbuhan ekonomi riil WAJIB memakai ADHK (menghilangkan efek perubahan harga). ADHB dipakai untuk melihat struktur/distribusi ekonomi." },
    { sub: "REGULASI", q: "Menurut UU No. 16 Tahun 1997 Pasal 5, penyelenggaraan pengumpulan data statistik dilakukan dengan 4 cara resmi, KECUALI...", opts: ["Wawancara terstruktur", "Sensus", "Survei", "Kompilasi produk administrasi"], ans: 0, exp: "Pasal 5 UU 16/1997 menyebut 4 cara: Sensus, Survei, Kompilasi Produk Administrasi, dan cara lain sesuai perkembangan IPTEK. Wawancara adalah teknik, bukan cara Pasal 5." },
    { sub: "ANALISIS", q: "Pada indikator Kemiskinan BPS, jika P0 turun tetapi P2 (Indeks Keparahan Kemiskinan) meningkat, interpretasi yang paling tepat adalah...", opts: ["Ketimpangan pengeluaran di antara sesama penduduk miskin makin melebar", "Jumlah penduduk miskin bertambah secara absolut", "Garis Kemiskinan makanan diturunkan di bawah 2.100 kkal", "Seluruh penduduk miskin kini merata mendekati Garis Kemiskinan"], ans: 0, exp: "P0 = persentase miskin, P1 = rata-rata jarak ke GK (kedalaman), P2 = sebaran/ketimpangan antar penduduk miskin (keparahan)." },
    { sub: "UMUM", q: "Sebuah peneliti ingin membandingkan rata-rata skor kepuasan pelayanan dari 4 kabupaten sekaligus (data normal & varians homogen). Uji paling tepat adalah...", opts: ["One-Way ANOVA (Uji F)", "Uji t dua sampel independen", "Uji Chi-Square Independensi", "Korelasi Spearman"], ans: 0, exp: "Membandingkan rata-rata ≥3 kelompok independen berdistribusi normal & homogen menggunakan One-Way ANOVA (non-parametriknya: Kruskal-Wallis)." },
    { sub: "PROSES", q: "Dalam GSBPM v5.1, kegiatan penyuntingan (editing), pengkodean (coding), imputasi data hilang, dan penghitungan penimbang (weighting) berada pada fase...", opts: ["Fase 5 · Process (Pengolahan)", "Fase 4 · Collect (Pengumpulan)", "Fase 6 · Analyse (Analisis)", "Fase 3 · Build (Pembangunan)"], ans: 0, exp: "Editing, coding, validasi mikro, imputasi, dan weighting adalah inti Fase 5 (Process). SDC/disclosure control ada di Fase 6 (Analyse)." },
    { sub: "ANALISIS", q: "Sejak Januari 2024, penghitungan IHK/Inflasi resmi BPS menggunakan tahun dasar baru dan cakupan wilayah hasil SBH 2022 sebanyak...", opts: ["Tahun dasar 2022=100 · 150 kab/kota · 11 kelompok", "Tahun dasar 2018=100 · 90 kota · 11 kelompok", "Tahun dasar 2022=100 · 90 kota · 7 kelompok", "Tahun dasar 2020=100 · 150 kab/kota · 10 kelompok"], ans: 0, exp: "Mulai Jan 2024 BPS resmi beralih ke SBH 2022 (2022=100), 150 kab/kota (38 kota provinsi + 112 kab/kota), 847 komoditas, 11 kelompok COICOP." },
    { sub: "UMUM", q: "Dalam uji hipotesis, peneliti menyimpulkan obat baru efektif (menolak H0), padahal sebenarnya obat tersebut tidak berbeda dengan plasebo (H0 benar). Ini adalah...", opts: ["Galat Tipe I (α)", "Galat Tipe II (β)", "Kuasa Uji (1 − β)", "Bias Sampling Sistematis"], ans: 0, exp: "Menolak H0 padahal H0 benar = Galat Tipe I (α / False Positive). Gagal menolak H0 padahal H0 salah = Galat Tipe II (β)." },
    { sub: "REGULASI", q: "Berdasarkan Perpres No. 39 Tahun 2019 (Satu Data Indonesia), peran BPS pada tingkat pusat dalam tata kelola data statistik nasional adalah sebagai...", opts: ["Pembina Data Statistik", "Walidata Utama Kementerian", "Produsen Data Tunggal Daerah", "Auditor Independen Big Data"], ans: 0, exp: "Dalam SDI: BPS = Pembina Data Statistik; BIG = Pembina Data Geospasial; Kemenkeu = Pembina Data Keuangan; Diskominfo = Walidata; OPD = Produsen Data." },
    { sub: "ANALISIS", q: "Pada Sakernas BPS, diketahui penduduk usia kerja (15+) = 1.000 orang, Angkatan Kerja = 700 orang (Bekerja 665, Pengangguran 35). Berapa TPT?", opts: ["5,0%", "3,5%", "7,0%", "5,26%"], ans: 0, exp: "TPT = (Pengangguran ÷ Angkatan Kerja) × 100% = (35 ÷ 700) × 100% = 5,0%! (Jebakan: JANGAN dibagi 1.000 penduduk usia kerja!)." },
    { sub: "UMUM", q: "Jika suatu timbangan selalu menampilkan berat 1,5 kg lebih berat setiap kali menimbang benda yang sama berulang kali, maka timbangan tersebut bersifat...", opts: ["Reliabel tetapi tidak valid", "Valid tetapi tidak reliabel", "Valid sekaligus reliabel", "Tidak valid dan tidak reliabel"], ans: 0, exp: "Hasilnya konsisten/stabil saat diulang (Reliabel), namun meleset sistematis +1,5 kg dari nilai sebenarnya (Tidak Valid)." },
    { sub: "ANALISIS", q: "Mengapa metode baru IPM BPS menggunakan rata-rata geometrik (akar pangkat tiga perkalian 3 indeks dimensi) alih-alih rata-rata aritmetika?", opts: ["Agar capaian rendah di 1 dimensi tidak bisa ditutupi penuh oleh dimensi lain", "Agar angka IPM selalu lebih tinggi dibanding metode lama", "Karena indikator RLS dan HLS berskala nominal", "Untuk menghilangkan dimensi pengeluaran per kapita"], ans: 0, exp: "Rata-rata geometrik mencegah kompensasi penuh antardimensi: pembangunan kesehatan, pendidikan, dan ekonomi harus berjalan seimbang." },
    { sub: "REGULASI", q: "Menurut PerBPS No. 3 Tahun 2022 tentang EPSS, kerangka evaluasi statistik sektoral terdiri atas berapa Domain, Aspek, dan Indikator?", opts: ["5 Domain · 19 Aspek · 38 Indikator", "4 Domain · 16 Aspek · 32 Indikator", "5 Domain · 15 Aspek · 30 Indikator", "6 Domain · 19 Aspek · 40 Indikator"], ans: 0, exp: "EPSS resmi terdiri atas 5 Domain (Prinsip SDI, Kualitas Data, Proses Bisnis, Kelembagaan, Statistik Nasional), 19 Aspek, dan 38 Indikator menghasilkan nilai IPS 1–5." },
    { sub: "UMUM", q: "Seorang mahasiswa mengunduh tabel kemiskinan resmi dari situs web bps.go.id untuk skripsinya. Bagi mahasiswa tersebut, data BPS itu tergolong...", opts: ["Data sekunder", "Data primer", "Data sensus langsung", "Data eksperimen lapangan"], ans: 0, exp: "Primer vs Sekunder dilihat dari sudut pandang pengguna! Bagi BPS yang mencacah langsung = primer; bagi mahasiswa yang mengunduh dari BPS = data sekunder." },
    { sub: "PROSES", q: "Dalam penarikan sampel, populasi yang sangat heterogen dibagi dulu menjadi kelompok-kelompok yang homogen di dalamnya (misal desa vs kota), lalu diambil acak dari setiap kelompok. Ini adalah...", opts: ["Stratified Random Sampling", "Cluster Random Sampling", "Systematic Random Sampling", "Snowball Sampling"], ans: 0, exp: "Stratified: homogen di dalam strata, heterogen antar strata, SEMUA strata diambil sampelnya. Cluster: heterogen di dalam klaster, hanya SEBAGIAN klaster dipilih!" }
  ];

  function readJson(k, fb) { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch { return fb; } }
  function writeJson(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch {}
    if (window.SKB_STAT_CLOUD && window.SKB_STAT_CLOUD.schedulePush) window.SKB_STAT_CLOUD.schedulePush();
  }
  function todayIso() { return new Date().toISOString().slice(0, 10); }

  function getDailyStore() {
    const raw = readJson(DAILY_KEY, null);
    return (raw && typeof raw === "object" && raw.done) ? raw : { done: {}, updatedAt: "" };
  }

  function getTodayChallenge() {
    const iso = todayIso();
    const dayNum = Math.floor(new Date(iso + "T00:00:00Z").getTime() / 86400000);
    const base = DAILY_POOL[Math.abs(dayNum) % DAILY_POOL.length];
    const st = getDailyStore();
    return { iso, item: base, record: st.done[iso] || null };
  }

  function submitTodayChallenge(pickedIdx) {
    const { iso, item } = getTodayChallenge();
    const ok = pickedIdx === item.ans;
    const st = getDailyStore();
    st.done[iso] = { pickedIdx, ok, ts: new Date().toISOString(), xp: ok ? 30 : 10 };
    st.updatedAt = new Date().toISOString();
    writeJson(DAILY_KEY, st);
    return st.done[iso];
  }

  function buildTieredBadge(id, icon, name, desc, unit, value, tiers, extraNote) {
    let tierLv = 0;
    for (let i = 0; i < tiers.length; i++) if (value >= tiers[i]) tierLv = i + 1;
    const meta = TIER_META[tierLv];
    const nextTarget = tierLv < tiers.length ? tiers[tierLv] : tiers[tiers.length - 1];
    const prevTarget = tierLv > 0 ? tiers[tierLv - 1] : 0;
    const pct = tierLv >= tiers.length ? 100 : Math.max(0, Math.min(100, Math.round(((value - prevTarget) / Math.max(1, nextTarget - prevTarget)) * 100)));
    const nextMeta = tierLv < tiers.length ? TIER_META[tierLv + 1] : null;
    const shortProg = tierLv >= tiers.length ? `MAX 💎` : `${value}/${nextTarget} ${unit}`;
    return {
      id, icon, name, desc, unit, value, tiers, tierLv,
      tierLabel: meta.label, tierIcon: meta.icon, tierCls: meta.cls, barCls: meta.bar,
      nextTarget, nextTierLabel: nextMeta ? nextMeta.label : "MAX", nextTierIcon: nextMeta ? nextMeta.icon : "💎",
      pct, shortProg, unlocked: tierLv > 0, extraNote: extraNote || ""
    };
  }

  function computeProfile() {
    const lib = readJson(LIB_KEY, { chapters: {} });
    const drill = readJson(DRILL_KEY, { sessions: [] });
    const miniHist = readJson(MINI_HIST_KEY, []);
    const daily = getDailyStore();
    const trk = (window.SKB_STAT_AUTO && window.SKB_STAT_AUTO.readTracker) ? window.SKB_STAT_AUTO.readTracker() : { errors: [], studyLogs: [] };

    let sureItems = 0, lessonsRead = 0, masteredBabs = 0;
    const activeDays = new Set();
    const subuhDays = new Set();
    let lastSubuhClock = "";

    function checkSubuhTs(ts) {
      if (!ts) return;
      try {
        const d = new Date(ts);
        const h = d.getHours();
        if (h >= 4 && h < 6) {
          subuhDays.add(String(ts).slice(0, 10));
          const clk = `${String(h).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")} WIB`;
          if (!lastSubuhClock) lastSubuhClock = clk;
        }
      } catch {}
    }

    Object.values(lib.chapters || {}).forEach(c => {
      const items = Object.values(c.items || {});
      const ok = items.filter(it => it.quad === "correct_sure").length;
      sureItems += ok;
      if (ok >= 17) masteredBabs++;
      lessonsRead += ((c.kitabProgress && c.kitabProgress.lessonsSeen) || []).length;
      if (c.lastTouch) { activeDays.add(String(c.lastTouch).slice(0, 10)); checkSubuhTs(c.lastTouch); }
    });

    let drillRight = 0, fastDrillCount = 0;
    (drill.sessions || []).forEach(s => {
      drillRight += Number(s.right) || 0;
      if (s.date) activeDays.add(s.date);
      if ((s.total || 0) >= 6 && (s.avgSec || 99) <= 15 && (s.acc || 0) >= 80) fastDrillCount++;
      checkSubuhTs(s.ts);
    });

    let miniCount = 0, bestMiniProj = 0, mini400 = false;
    (miniHist || []).forEach(h => {
      miniCount++;
      if (h.finishedAt) { activeDays.add(String(h.finishedAt).slice(0, 10)); checkSubuhTs(h.finishedAt); }
      if ((h.projTotal || 0) > bestMiniProj) bestMiniProj = h.projTotal || 0;
      if ((h.projTotal || 0) >= 400) mini400 = true;
    });

    const graduatedErrors = (trk.errors || []).filter(e => e && e.mastered).length;
    const dailyEntries = Object.entries(daily.done || {});
    const dailyCount = dailyEntries.length;
    const dailyXp = dailyEntries.reduce((s, [, d]) => {
      if (d && d.ts) checkSubuhTs(d.ts);
      return s + (Number(d && d.xp) || 0);
    }, 0);
    dailyEntries.forEach(([d]) => activeDays.add(d));

    let streak = 0;
    const cur = new Date();
    for (let i = 0; i < 60; i++) {
      const iso = cur.toISOString().slice(0, 10);
      if (activeDays.has(iso)) streak++;
      else if (i > 0) break;
      cur.setDate(cur.getDate() - 1);
    }

    const totalXp = (sureItems * 10) + (lessonsRead * 15) + (drillRight * 5) + (miniCount * 50) + (mini400 ? 40 : 0) + (graduatedErrors * 25) + dailyXp;

    let rank = RANKS[0], nextRank = RANKS[1];
    for (let i = 0; i < RANKS.length; i++) {
      if (totalXp >= RANKS[i].minXp) { rank = RANKS[i]; nextRank = RANKS[i + 1] || null; }
    }
    const pctToNext = nextRank ? Math.min(100, Math.round(((totalXp - rank.minXp) / (nextRank.minXp - rank.minXp)) * 100)) : 100;

    const badges = [
      buildTieredBadge("subuh",   "🦉", "Pejuang Subuh SKB",  "Belajar nyata SKB Statistisi di jam 04.00–05.59 WIB.", "hari", subuhDays.size, [1, 5, 15, 30], lastSubuhClock ? `Tercatat ${lastSubuhClock}` : ""),
      buildTieredBadge("streak",  "🔥", "Api Konsistensi",    "Belajar rutin berturut-turut tanpa putus.", "hr", streak, [2, 7, 14, 30]),
      buildTieredBadge("speed",   "⚡", "Refleks Statistisi", "Tuntaskan Drill Refleks ≤15d/soal dengan akurasi ≥80%.", "sesi", fastDrillCount, [1, 5, 15, 30]),
      buildTieredBadge("minito",  "🎯", "Penembak Mini TO",   "Tuntaskan Mini TO / Custom TO steril SKB secara rutin.", "sesi", miniCount, [1, 5, 15, 30]),
      buildTieredBadge("bps400",  "🏅", "Zona Aman 400+ SKB", "Naikkan proyeksi skor Mini TO menuju Zona Aman 400+/500.", "poin", bestMiniProj, [280, 340, 380, 400]),
      buildTieredBadge("trap",    "🧹", "Pembasmi Jebakan",   "Luluskan soal dari Buku Salah FSRS (Benar & Yakin ≤75d).", "soal", graduatedErrors, [1, 5, 15, 30]),
      buildTieredBadge("kitab",   "📘", "Kutu Kitab BPS A–Z", "Baca & selesaikan pelajaran Materi A–Z lintas 16 bab.", "materi", lessonsRead, [5, 20, 45, 80]),
      buildTieredBadge("master",  "🏆", "Penguasa 16 Bab",    "Kuasai bab Perpustakaan dengan skor ≥17/20 Benar & Yakin.", "bab", masteredBabs, [1, 4, 10, 16]),
      buildTieredBadge("daily",   "⚔️", "Penakluk Harian",    "Selesaikan Tantangan 1 Soal Cepat SKB di Beranda tiap hari.", "hari", dailyCount, [1, 5, 15, 30])
    ];

    const totalMedals = badges.reduce((s, b) => s + b.tierLv, 0);
    const maxMedals = badges.length * 4;
    const xpBreakdown = [
      { label: "Soal Bab Benar & Yakin",    unit: "+10 XP/soal",             count: sureItems,       xp: sureItems * 10 },
      { label: "Pelajaran Materi A–Z",      unit: "+15 XP/pelajaran",        count: lessonsRead,     xp: lessonsRead * 15 },
      { label: "Soal Drill Refleks Benar",  unit: "+5 XP/soal",              count: drillRight,      xp: drillRight * 5 },
      { label: "Mini TO SKB Tuntas",        unit: "+50 XP (+40 bonus 400+)", count: miniCount,       xp: miniCount * 50 + (mini400 ? 40 : 0) },
      { label: "Lulus dari Buku Salah",     unit: "+25 XP/soal",             count: graduatedErrors, xp: graduatedErrors * 25 },
      { label: "Tantangan 1 Soal Harian",   unit: "+30 XP/hari",             count: dailyCount,      xp: dailyXp }
    ];

    return {
      totalXp, rank, nextRank, pctToNext, streak,
      badges, totalMedals, maxMedals,
      unlockedCount: badges.filter(b => b.unlocked).length,
      xpBreakdown
    };
  }

  window.SKB_STAT_GAMIFY = { computeProfile, getTodayChallenge, submitTodayChallenge, RANKS, TIER_META };
})();
