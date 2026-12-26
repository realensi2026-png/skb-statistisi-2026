window.SKB_STAT_MINI_BANK_REGISTER("PROSES", [
  {
    "babId": "proses_01",
    "babCode": "KK 1",
    "babTitle": "Persiapan Kegiatan Statistik, GSBPM Fase 1–3 & Kerangka Sampel",
    "sub": "PROSES",
    "id": "MP_P1_01",
    "topic": "GSBPM 1.5 Cek Ketersediaan Data",
    "stem": "Sebelum merancang kuesioner dan menarik sampel survei baru mengenai cakupan vaksinasi balita, seorang Statistisi Ahli Pertama memeriksa terlebih dahulu apakah Kementerian Kesehatan sudah memiliki data registrasi imunisasi yang memadai dan mutakhir. Berdasarkan GSBPM v5.1, langkah ini merupakan implementasi sub-proses...",
    "options": [
      {
        "key": "A",
        "text": "1.5 Check Data Availability (Fase Specify Needs) untuk mencegah duplikasi survei dan menekan beban responden"
      },
      {
        "key": "B",
        "text": "2.4 Design Frame and Sample (Fase Design) untuk menghitung ukuran sampel minimum"
      },
      {
        "key": "C",
        "text": "3.5 Test Production System (Fase Build) untuk menguji aplikasi CAPI"
      },
      {
        "key": "D",
        "text": "4.3 Run Collection (Fase Collect) untuk mengumpulkan data dari puskesmas"
      },
      {
        "key": "E",
        "text": "5.1 Integrate Data (Fase Process) untuk menggabungkan tabel hasil survei"
      }
    ],
    "answer": "A",
    "humanSummary": "Memeriksa ketersediaan data eksisting/administrasi sebelum memulai survei baru adalah sub-proses 1.5 Check Data Availability di Fase 1 (Specify Needs).",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Aktivitas soal",
                  "why": "Mengecek apakah Kemenkes sudah memiliki data registrasi imunisasi sebelum bikin survei baru"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Posisi GSBPM v5.1",
                  "why": "Fase 1 (Specify Needs) → sub-proses 1.5 Check Data Availability"
                },
                {
                  "eq": "Tujuan",
                  "why": "Menghindari duplikasi pengumpulan data, menghemat anggaran negara, dan mengurangi beban responden"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Sub-proses 1.5 Check Data Availability (Fase 1 Specify Needs)",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>GSBPM 1.5 Cek Ketersedia</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Memeriksa ketersediaan data eksisting/administrasi sebelum memulai survei baru adalah sub-proses 1.5 Check Data Availability di Fase 1 (Specify Needs).</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Cek data yang sudah ada di K/L lain sebelum survei = GSBPM 1.5 Check Data Availability!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Sub-proses 1.5 Check Data Availability (Fase 1 Specify Needs)",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>GSBPM 1.5 Cek Ketersedia</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Memeriksa ketersediaan data eksisting/administrasi sebelum memulai survei baru adalah sub-proses 1.5 Check Data Availability di Fase 1 (Specify Needs).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>1.5 Check Data Availability (Fase Specify Needs) untuk mencegah duplikasi survei dan menekan beban responden</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! Sub-proses 1.5 berada di Fase 1 Specify Needs untuk memastikan survei baru benar-benar perlu.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>2.4 Design Frame and Sample (Fase Design) untuk menghitung ukuran sampel minimum</div></div><div class='text-xs text-[var(--muted-foreground)]'>Sub-proses 2.4 baru dijalankan setelah diputuskan bahwa pengumpulan data baru memang diperlukan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>3.5 Test Production System (Fase Build) untuk menguji aplikasi CAPI</div></div><div class='text-xs text-[var(--muted-foreground)]'>Sub-proses 3.5 adalah uji coba sistem/pilot survey di Fase Build.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>4.3 Run Collection (Fase Collect) untuk mengumpulkan data dari puskesmas</div></div><div class='text-xs text-[var(--muted-foreground)]'>Sub-proses 4.3 adalah pelaksanaan pencacahan lapangan di Fase Collect.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>5.1 Integrate Data (Fase Process) untuk menggabungkan tabel hasil survei</div></div><div class='text-xs text-[var(--muted-foreground)]'>Sub-proses 5.1 terjadi di Fase Process setelah data terkumpul.</div></div></div>"
  },
  {
    "babId": "proses_01",
    "babCode": "KK 1",
    "babTitle": "Persiapan Kegiatan Statistik, GSBPM Fase 1–3 & Kerangka Sampel",
    "sub": "PROSES",
    "id": "MP_P1_02",
    "topic": "Unit Sampel vs Unit Analisis",
    "stem": "Dinas Pendidikan memilih secara acak <strong>40 SMP</strong> di satu provinsi, lalu seluruh <strong>siswa kelas VIII</strong> pada 40 SMP terpilih tersebut mengikuti tes literasi numerasi untuk menghitung rata-rata skor kemampuan siswa kelas VIII se-provinsi. Dalam desain ini, <strong>SMP terpilih</strong> dan <strong>siswa kelas VIII</strong> berturut-turut berperan sebagai...",
    "options": [
      {
        "key": "A",
        "text": "Unit analisis dan unit sampel"
      },
      {
        "key": "B",
        "text": "Unit sampel (sampling unit) dan unit observasi sekaligus unit analisis"
      },
      {
        "key": "C",
        "text": "Unit pelaporan dan kerangka sampel"
      },
      {
        "key": "D",
        "text": "Populasi target dan unit pelaporan"
      },
      {
        "key": "E",
        "text": "Strata dan unit pelaporan"
      }
    ],
    "answer": "B",
    "humanSummary": "Yang dipilih acak dari kerangka daftar adalah 40 SMP (Unit Sampel), sedangkan yang dites langsung dan dihitung rata-rata skornya adalah siswa kelas VIII (Unit Observasi & Unit Analisis).",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Yang ditarik acak",
                  "why": "40 SMP → Unit Sampel (Sampling Unit / Klaster)"
                },
                {
                  "eq": "Yang dites & dianalisis rata-rata skornya",
                  "why": "Siswa kelas VIII → Unit Observasi & Unit Analisis"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Cocokkan urutan",
                  "why": "SMP = Unit Sampel; Siswa kelas VIII = Unit Observasi sekaligus Unit Analisis"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "SMP = Unit Sampel; Siswa kelas VIII = Unit Observasi & Unit Analisis",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Unit Sampel vs Unit Anal</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Yang dipilih acak dari kerangka daftar adalah 40 SMP (Unit Sampel), sedangkan yang dites langsung dan dihitung rata-rata skornya adalah siswa kelas VIII (Unit Observasi & Unit Analisis).</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Yang ditarik dari daftar = Unit Sampel (SMP); yang diukur & disajikan rata-ratanya = Unit Observasi & Analisis (Siswa)!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "SMP = Unit Sampel; Siswa kelas VIII = Unit Observasi & Unit Analisis",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Unit Sampel vs Unit Anal</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Yang dipilih acak dari kerangka daftar adalah 40 SMP (Unit Sampel), sedangkan yang dites langsung dan dihitung rata-rata skornya adalah siswa kelas VIII (Unit Observasi & Unit Analisis).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Unit analisis dan unit sampel</div></div><div class='text-xs text-[var(--muted-foreground)]'>Terbalik total antara unit sampel dan unit analisis.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Unit sampel (sampling unit) dan unit observasi sekaligus unit analisis</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! SMP adalah unit yang ditarik (sampling unit), sedangkan siswa kelas VIII diukur dan dianalisis skornya.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Unit pelaporan dan kerangka sampel</div></div><div class='text-xs text-[var(--muted-foreground)]'>SMP bukan unit pelaporan dan siswa bukan kerangka sampel.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Populasi target dan unit pelaporan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Populasi target adalah seluruh siswa kelas VIII se-provinsi, bukan hanya SMP terpilih.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Strata dan unit pelaporan</div></div><div class='text-xs text-[var(--muted-foreground)]'>SMP di sini berfungsi sebagai klaster/unit sampel, bukan strata.</div></div></div>"
  },
  {
    "babId": "proses_01",
    "babCode": "KK 1",
    "babTitle": "Persiapan Kegiatan Statistik, GSBPM Fase 1–3 & Kerangka Sampel",
    "sub": "PROSES",
    "id": "MP_P1_03",
    "topic": "Validitas Kriteria (Prediktif)",
    "stem": "Sebuah tim riset SDM mengembangkan instrumen tes potensi analisis statistik bagi calon pegawai baru. Untuk membuktikan validitasnya, skor tes tersebut dikorelasikan dengan <strong>nilai evaluasi kinerja aktual</strong> pegawai yang sama satu tahun setelah mereka bekerja. Jenis validitas yang sedang diuji adalah...",
    "options": [
      {
        "key": "A",
        "text": "Validitas wajah (face validity)"
      },
      {
        "key": "B",
        "text": "Validitas isi (content validity)"
      },
      {
        "key": "C",
        "text": "Validitas kriteria (predictive criterion validity)"
      },
      {
        "key": "D",
        "text": "Reliabilitas konsistensi internal"
      },
      {
        "key": "E",
        "text": "Reliabilitas antar-penilai (inter-rater reliability)"
      }
    ],
    "answer": "C",
    "humanSummary": "Menguji sejauh mana skor instrumen mampu memprediksi ukuran/tolok ukur eksternal di masa depan (kinerja aktual 1 tahun kemudian) adalah Validitas Kriteria (Predictive Validity).",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Instrumen diuji",
                  "why": "Skor tes potensi analisis statistik saat rekrutmen"
                },
                {
                  "eq": "Tolok ukur eksternal (kriteria)",
                  "why": "Evaluasi kinerja aktual 1 tahun kemudian"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Identifikasi jenis validitas",
                  "why": "Perbandingan skor tes dengan kriteria eksternal di masa depan = Predictive Criterion Validity"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Validitas Kriteria (Predictive Validity)",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Validitas Kriteria (Pred</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Menguji sejauh mana skor instrumen mampu memprediksi ukuran/tolok ukur eksternal di masa depan (kinerja aktual 1 tahun kemudian) adalah Validitas Kriteria (Predictive Validity).</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Membandingkan skor tes dengan tolok ukur nyata masa depan (kinerja 1 tahun lagi) = Validitas Kriteria (Prediktif)!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Validitas Kriteria (Predictive Validity)",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Validitas Kriteria (Pred</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Menguji sejauh mana skor instrumen mampu memprediksi ukuran/tolok ukur eksternal di masa depan (kinerja aktual 1 tahun kemudian) adalah Validitas Kriteria (Predictive Validity).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Validitas wajah (face validity)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Face validity hanya menilai tampilan luar instrumen secara sekilas.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Validitas isi (content validity)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Content validity dinilai oleh panel pakar terhadap kesesuaian cakupan materi kisi-kisi.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Validitas kriteria (predictive criterion validity)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! Validitas kriteria prediktif membandingkan hasil alat ukur dengan kinerja/kriteria eksternal di masa depan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Reliabilitas konsistensi internal</div></div><div class='text-xs text-[var(--muted-foreground)]'>Konsistensi internal (Cronbach's Alpha) mengukur reliabilitas antar-butir, bukan daya prediksi terhadap kinerja eksternal.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Reliabilitas antar-penilai (inter-rater reliability)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Inter-rater reliability mengukur kesepakatan antar dua penilai atau lebih.</div></div></div>"
  },
  {
    "babId": "proses_01",
    "babCode": "KK 1",
    "babTitle": "Persiapan Kegiatan Statistik, GSBPM Fase 1–3 & Kerangka Sampel",
    "sub": "PROSES",
    "id": "MP_P1_04",
    "topic": "Uji Reliabilitas Test-Retest",
    "stem": "Untuk menguji stabilitas instrumen survei literasi keuangan, peneliti membagikan kuesioner yang sama kepada 40 responden identik pada <strong>pekan pertama</strong>, kemudian mengulangi pengukuran dengan instrumen yang sama kepada 40 responden tersebut pada <strong>pekan ketiga</strong> dan menghitung koefisien korelasi antara kedua skor. Metode uji reliabilitas ini disebut...",
    "options": [
      {
        "key": "A",
        "text": "Split-half reliability"
      },
      {
        "key": "B",
        "text": "Cronbach's Alpha"
      },
      {
        "key": "C",
        "text": "Inter-rater reliability"
      },
      {
        "key": "D",
        "text": "Test-retest reliability"
      },
      {
        "key": "E",
        "text": "Parallel-forms reliability"
      }
    ],
    "answer": "D",
    "humanSummary": "Mengukur instrumen yang sama pada responden yang sama di dua titik waktu berbeda (pekan 1 & pekan 3) untuk menguji kestabilan hasil adalah Test-Retest Reliability.",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Prosedur",
                  "why": "Instrumen SAMA, responden SAMA, diulang pada 2 waktu berbeda (pekan 1 & pekan 3)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Identifikasi metode",
                  "why": "Korelasi antar dua pengukuran ulang pada kelompok sama = Test-Retest Reliability (mengukur stability over time)"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "Test-Retest Reliability",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Uji Reliabilitas Test-Re</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Mengukur instrumen yang sama pada responden yang sama di dua titik waktu berbeda (pekan 1 & pekan 3) untuk menguji kestabilan hasil adalah Test-Retest Reliability.</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Satu instrumen dites 2 kali di waktu berbeda pada orang yang sama = Test-Retest!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Test-Retest Reliability",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Uji Reliabilitas Test-Re</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Mengukur instrumen yang sama pada responden yang sama di dua titik waktu berbeda (pekan 1 & pekan 3) untuk menguji kestabilan hasil adalah Test-Retest Reliability.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Split-half reliability</div></div><div class='text-xs text-[var(--muted-foreground)]'>Split-half membagi butir kuesioner menjadi dua paruhan dalam satu kali pengukuran.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Cronbach's Alpha</div></div><div class='text-xs text-[var(--muted-foreground)]'>Cronbach's Alpha mengukur konsistensi internal antar-butir dari satu kali pemberian kuesioner.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Inter-rater reliability</div></div><div class='text-xs text-[var(--muted-foreground)]'>Inter-rater mengukur kesepakatan antar-pengamat/penilai berbeda.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Test-retest reliability</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! Test-retest mengukur stabilitas instrumen dari waktu ke waktu.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Parallel-forms reliability</div></div><div class='text-xs text-[var(--muted-foreground)]'>Parallel-forms menggunakan dua versi instrumen berbeda yang setara, bukan instrumen identik.</div></div></div>"
  },
  {
    "babId": "proses_01",
    "babCode": "KK 1",
    "babTitle": "Persiapan Kegiatan Statistik, GSBPM Fase 1–3 & Kerangka Sampel",
    "sub": "PROSES",
    "id": "MP_P1_05",
    "topic": "Bias Undercoverage pada Proporsi",
    "stem": "Kerangka sampel survei rumah tangga suatu provinsi mencakup <strong>75%</strong> populasi rumah tangga (dengan proporsi akses internet <strong>80%</strong>), sedangkan <strong>25%</strong> rumah tangga di wilayah kepulauan terluar tidak masuk kerangka sampel (proporsi akses internet sebenarnya hanya <strong>40%</strong>). Jika sampel ditarik acak dari kerangka tersebut, berapakah <strong>bias undercoverage</strong> pada estimasi proporsi akses internet provinsi?",
    "options": [
      {
        "key": "A",
        "text": "Underestimate sebesar 10 poin persentase"
      },
      {
        "key": "B",
        "text": "Overestimate sebesar 40 poin persentase"
      },
      {
        "key": "C",
        "text": "Underestimate sebesar 30 poin persentase"
      },
      {
        "key": "D",
        "text": "Tidak ada bias karena 75% cakupan sudah mayoritas"
      },
      {
        "key": "E",
        "text": "Overestimate sebesar 10 poin persentase"
      }
    ],
    "answer": "E",
    "humanSummary": "Proporsi sebenarnya = 0,75(80%) + 0,25(40%) = 60% + 10% = 70%. Estimasi dari kerangka = 80% → Bias = 80% − 70% = +10 poin persentase (Overestimate 10 poin persentase)!",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Tercakup (75%)",
                  "why": "Akses internet P_C = 80%"
                },
                {
                  "eq": "Tak tercakup (25%)",
                  "why": "Akses internet P_U = 40%"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Proporsi populasi sebenarnya",
                  "why": "P = 0,75(80%) + 0,25(40%) = 60% + 10% = 70%"
                },
                {
                  "eq": "Hitung bias",
                  "why": "Bias = P_C − P = 80% − 70% = +10 poin persentase (atau 0,25 × (80% − 40%) = +10%)"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi E",
              "color": "green",
              "lines": [
                {
                  "eq": "Overestimate sebesar 10 poin persentase",
                  "why": "Kunci sahih: Opsi E"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Bias Undercoverage pada </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Proporsi sebenarnya = 0,75(80%) + 0,25(40%) = 60% + 10% = 70%. Estimasi dari kerangka = 80% → Bias = 80% − 70% = +10 poin persentase (Overestimate 10 poin persentase)!</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Bias = Proporsi Hilang × (Tercakup − Hilang) = 0,25 × (80% − 40%) = +10% (Overestimate 10 poin persentase)!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Overestimate sebesar 10 poin persentase",
                  "why": "Opsi E ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Bias Undercoverage pada </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Proporsi sebenarnya = 0,75(80%) + 0,25(40%) = 60% + 10% = 70%. Estimasi dari kerangka = 80% → Bias = 80% − 70% = +10 poin persentase (Overestimate 10 poin persentase)!</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Underestimate sebesar 10 poin persentase</div></div><div class='text-xs text-[var(--muted-foreground)]'>Arah terbalik; daerah terpencil berakses rendah (40%) tertinggal sehingga estimasi jadi terlalu TINGGI (overestimate).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Overestimate sebesar 40 poin persentase</div></div><div class='text-xs text-[var(--muted-foreground)]'>40% adalah selisih mentah (80% − 40%), belum dikalikan proporsi hilang 25%.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Underestimate sebesar 30 poin persentase</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah hitung (memakai 0,75 × 40% = 30%).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Tidak ada bias karena 75% cakupan sudah mayoritas</div></div><div class='text-xs text-[var(--muted-foreground)]'>Cakupan 75% tetap menimbulkan bias besar bila 25% yang hilang berkarakter jauh berbeda.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>E &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Overestimate sebesar 10 poin persentase</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! Estimasi 80% lebih tinggi 10 poin persentase dari angka sebenarnya 70%.</div></div></div>"
  },
  {
    "babId": "proses_01",
    "babCode": "KK 1",
    "babTitle": "Persiapan Kegiatan Statistik, GSBPM Fase 1–3 & Kerangka Sampel",
    "sub": "PROSES",
    "id": "MP_P1_06",
    "topic": "Teknik Urutan Funneling Kuesioner",
    "stem": "Dalam menyusun urutan pertanyaan kuesioner survei persepsi kebijakan publik, seorang perancang memulai dari pertanyaan umum yang ringan mengenai kondisi lingkungan sekitar, lalu mengerucut bertahap menuju pertanyaan spesifik mengenai evaluasi kinerja instansi dan penghasilan rumah tangga di bagian akhir. Teknik penataan alur kuesioner ini disebut...",
    "options": [
      {
        "key": "A",
        "text": "Funneling (teknik corong)"
      },
      {
        "key": "B",
        "text": "Reverse coding"
      },
      {
        "key": "C",
        "text": "Randomization block"
      },
      {
        "key": "D",
        "text": "Double-barreled sequencing"
      },
      {
        "key": "E",
        "text": "Snowball structuring"
      }
    ],
    "answer": "A",
    "humanSummary": "Mengurutkan pertanyaan dari topik umum & ringan menuju topik spesifik/sensitif disebut teknik Funneling (corong) untuk membangun kenyamanan responden dan mencegah bias urutan.",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Pola alur",
                  "why": "Umum & ringan di awal → spesifik & sensitif di akhir"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Identifikasi kaidah desain",
                  "why": "Bentuk corong (lebar/umum ke sempit/khusus) = Funneling"
                },
                {
                  "eq": "Manfaat",
                  "why": "Membangun rapor (trust) dan mencegah penolakan wawancara di menit-menit awal"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Teknik urutan = Funneling (corong)",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Teknik Urutan Funneling </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Mengurutkan pertanyaan dari topik umum & ringan menuju topik spesifik/sensitif disebut teknik Funneling (corong) untuk membangun kenyamanan responden dan mencegah bias urutan.</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Umum/ringan dulu baru mengerucut ke khusus/sensitif seperti corong = Funneling!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Teknik urutan = Funneling (corong)",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Teknik Urutan Funneling </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Mengurutkan pertanyaan dari topik umum & ringan menuju topik spesifik/sensitif disebut teknik Funneling (corong) untuk membangun kenyamanan responden dan mencegah bias urutan.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Funneling (teknik corong)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! Funneling adalah praktik standar baku penyusunan urutan blok kuesioner.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Reverse coding</div></div><div class='text-xs text-[var(--muted-foreground)]'>Reverse coding adalah pembalikan skor item negatif saat pengolahan data.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Randomization block</div></div><div class='text-xs text-[var(--muted-foreground)]'>Randomization block adalah pengacakan urutan pertanyaan/eksperimen.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Double-barreled sequencing</div></div><div class='text-xs text-[var(--muted-foreground)]'>Double-barreled adalah cacat menggabungkan dua pertanyaan dalam satu kalimat.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Snowball structuring</div></div><div class='text-xs text-[var(--muted-foreground)]'>Bukan istilah desain urutan kuesioner.</div></div></div>"
  },
  {
    "babId": "proses_01",
    "babCode": "KK 1",
    "babTitle": "Persiapan Kegiatan Statistik, GSBPM Fase 1–3 & Kerangka Sampel",
    "sub": "PROSES",
    "id": "MP_P1_07",
    "topic": "Audit Redaksi Loaded Question",
    "stem": "Perhatikan butir pertanyaan berikut: <em>\"Apakah Anda mendukung <strong>pemborosan anggaran daerah</strong> untuk membangun gedung serbaguna baru tahun ini?\"</em>. Cacat redaksi paling mencolok pada pertanyaan tersebut adalah...",
    "options": [
      {
        "key": "A",
        "text": "Menggunakan terlalu banyak pilihan kategori jawaban"
      },
      {
        "key": "B",
        "text": "Loaded / emotionally charged question yang menyisipkan istilah bermuatan negatif untuk menggiring jawaban menolak"
      },
      {
        "key": "C",
        "text": "Double-barreled question karena menanyakan dua proyek sekaligus"
      },
      {
        "key": "D",
        "text": "Skip pattern error karena tidak ada pertanyaan filter"
      },
      {
        "key": "E",
        "text": "Pelanggaran prinsip collectively exhaustive"
      }
    ],
    "answer": "B",
    "humanSummary": "Frasa emosional 'pemborosan anggaran daerah' memuat penilaian negatif sepihak (loaded/leading wording) yang memaksa responden menjawab Tidak Setuju.",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Frasa bermuatan emosi",
                  "why": "'pemborosan anggaran daerah' (label negatif sebelum responden menilai sendiri)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Diagnosis",
                  "why": "Loaded / Leading Question → merusak netralitas pengukuran sikap"
                },
                {
                  "eq": "Perbaikan",
                  "why": "Ubah netral: 'Bagaimana pendapat Anda mengenai rencana alokasi anggaran pembangunan gedung serbaguna baru?'"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Cacat redaksi = Loaded / Leading Question",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Audit Redaksi Loaded Que</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Frasa emosional 'pemborosan anggaran daerah' memuat penilaian negatif sepihak (loaded/leading wording) yang memaksa responden menjawab Tidak Setuju.</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Kata bermuatan emosi ('pemborosan', 'korup', 'hebat') dalam pertanyaan = Loaded / Leading Question!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Cacat redaksi = Loaded / Leading Question",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Audit Redaksi Loaded Que</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Frasa emosional 'pemborosan anggaran daerah' memuat penilaian negatif sepihak (loaded/leading wording) yang memaksa responden menjawab Tidak Setuju.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Menggunakan terlalu banyak pilihan kategori jawaban</div></div><div class='text-xs text-[var(--muted-foreground)]'>Masalah utamanya ada pada kata 'pemborosan', bukan jumlah opsi jawaban.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Loaded / emotionally charged question yang menyisipkan istilah bermuatan negatif untuk menggiring jawaban menolak</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! Penggunaan diksi bermuatan emosi ('pemborosan') adalah bentuk klasik loaded question.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Double-barreled question karena menanyakan dua proyek sekaligus</div></div><div class='text-xs text-[var(--muted-foreground)]'>Hanya menanyakan satu isu (pembangunan gedung serbaguna), bukan dua isu berbeda.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Skip pattern error karena tidak ada pertanyaan filter</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tidak terkait aturan lompatan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Pelanggaran prinsip collectively exhaustive</div></div><div class='text-xs text-[var(--muted-foreground)]'>Bukan masalah kelengkapan opsi jawaban.</div></div></div>"
  },
  {
    "babId": "proses_01",
    "babCode": "KK 1",
    "babTitle": "Persiapan Kegiatan Statistik, GSBPM Fase 1–3 & Kerangka Sampel",
    "sub": "PROSES",
    "id": "MP_P1_08",
    "topic": "Pemilihan Area Frame vs List Frame",
    "stem": "Kapan penggunaan <strong>Area Frame (kerangka wilayah geografis)</strong> lebih direkomendasikan daripada <em>List Frame (daftar nama/alamat)</em> dalam merancang survei probabilitas?",
    "options": [
      {
        "key": "A",
        "text": "Ketika daftar seluruh perusahaan besar sudah 100% lengkap, mutakhir, dan unik"
      },
      {
        "key": "B",
        "text": "Ketika survei hanya menargetkan 50 BUMN besar yang kantornya terdaftar resmi"
      },
      {
        "key": "C",
        "text": "Ketika populasi target sangat dinamis atau informal sehingga tidak tersedia daftar nama/alamat yang lengkap dan mutakhir"
      },
      {
        "key": "D",
        "text": "Ketika peneliti ingin menghindari seluruh kegiatan pemutakhiran lapangan (listing)"
      },
      {
        "key": "E",
        "text": "Ketika survei dilakukan dengan metode convenience sampling di media sosial"
      }
    ],
    "answer": "C",
    "humanSummary": "Area Frame (peta wilayah/Blok Sensus/SLS) unggul saat tidak ada list frame yang lengkap/mutakhir—seperti populasi rumah tangga baru atau pelaku ekonomi informal—karena seluruh wilayah geografis tercakup 100%.",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Kelebihan Area Frame",
                  "why": "Mencakup 100% luas geografis sehingga anti-undercoverage meski belum ada daftar nama penduduk/usaha baru"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Konteks ideal",
                  "why": "Populasi dinamis/informal tanpa list frame mutakhir (diikuti listing pada wilayah terpilih)"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Digunakan saat populasi dinamis/informal tanpa daftar lengkap & mutakhir",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Pemilihan Area Frame vs </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Area Frame (peta wilayah/Blok Sensus/SLS) unggul saat tidak ada list frame yang lengkap/mutakhir—seperti populasi rumah tangga baru atau pelaku ekonomi informal—karena seluruh wilayah geografis tercakup 100%.</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "List frame tidak ada/usang pada populasi dinamis/informal → pakai Area Frame (peta wilayah/SLS)!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Digunakan saat populasi dinamis/informal tanpa daftar lengkap & mutakhir",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Pemilihan Area Frame vs </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Area Frame (peta wilayah/Blok Sensus/SLS) unggul saat tidak ada list frame yang lengkap/mutakhir—seperti populasi rumah tangga baru atau pelaku ekonomi informal—karena seluruh wilayah geografis tercakup 100%.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Ketika daftar seluruh perusahaan besar sudah 100% lengkap, mutakhir, dan unik</div></div><div class='text-xs text-[var(--muted-foreground)]'>Jika list frame sudah 100% lengkap & mutakhir (mis. 50 BUMN), list frame langsung jauh lebih efisien.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Ketika survei hanya menargetkan 50 BUMN besar yang kantornya terdaftar resmi</div></div><div class='text-xs text-[var(--muted-foreground)]'>Untuk 50 BUMN terdaftar, list frame/sensus penuh jauh lebih tepat daripada area frame.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Ketika populasi target sangat dinamis atau informal sehingga tidak tersedia daftar nama/alamat yang lengkap dan mutakhir</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! Area frame mengatasi ketiadaan list frame mutakhir pada populasi dinamis/informal.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Ketika peneliti ingin menghindari seluruh kegiatan pemutakhiran lapangan (listing)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Area frame justru tetap memerlukan listing pada blok/wilayah terpilih di tahap berikutnya.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Ketika survei dilakukan dengan metode convenience sampling di media sosial</div></div><div class='text-xs text-[var(--muted-foreground)]'>Convenience sampling tidak menggunakan kerangka sampel probabilitas.</div></div></div>"
  },
  {
    "babId": "proses_01",
    "babCode": "KK 1",
    "babTitle": "Persiapan Kegiatan Statistik, GSBPM Fase 1–3 & Kerangka Sampel",
    "sub": "PROSES",
    "id": "MP_P1_09",
    "topic": "Aktivitas GSBPM Fase 3 (Build)",
    "stem": "Tim TI dan metodologi BPS sedang membangun kuesioner elektronik pada aplikasi FASIH, menulis skrip validasi konsistensi otomatis, menguji alur pengiriman data ke server pusat, serta menjalankan uji coba skala terbatas di dua kabupaten. Seluruh rangkaian aktivitas tersebut termasuk dalam GSBPM v5.1 fase...",
    "options": [
      {
        "key": "A",
        "text": "Fase 1 (Specify Needs)"
      },
      {
        "key": "B",
        "text": "Fase 2 (Design)"
      },
      {
        "key": "C",
        "text": "Fase 4 (Collect)"
      },
      {
        "key": "D",
        "text": "Fase 3 (Build)"
      },
      {
        "key": "E",
        "text": "Fase 5 (Process)"
      }
    ],
    "answer": "D",
    "humanSummary": "Membangun instrumen/aplikasi CAPI (3.1), membangun komponen proses (3.2), menguji sistem (3.4), dan uji coba produksi/pilot survey (3.5) merupakan isi inti Fase 3 (Build).",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Aktivitas soal",
                  "why": "Membangun aplikasi FASIH (3.1), skrip validasi (3.2), uji server (3.4), pilot survey (3.5)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Pemetaan GSBPM",
                  "why": "Fase 2 baru merancang di atas kertas; Fase 3 (Build) mewujudkan sistem dan mengujinya sebelum lapangan penuh!"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "Termasuk GSBPM Fase 3 (Build)",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Aktivitas GSBPM Fase 3 (</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Membangun instrumen/aplikasi CAPI (3.1), membangun komponen proses (3.2), menguji sistem (3.4), dan uji coba produksi/pilot survey (3.5) merupakan isi inti Fase 3 (Build).</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Kata kerja 'membangun aplikasi, memprogram validasi, menguji sistem & pilot survey' = Fase 3 BUILD!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Termasuk GSBPM Fase 3 (Build)",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Aktivitas GSBPM Fase 3 (</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Membangun instrumen/aplikasi CAPI (3.1), membangun komponen proses (3.2), menguji sistem (3.4), dan uji coba produksi/pilot survey (3.5) merupakan isi inti Fase 3 (Build).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Fase 1 (Specify Needs)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Fase 1 fokus pada identifikasi kebutuhan, tujuan, dan KAK.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Fase 2 (Design)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Fase 2 fokus pada perancangan konseptual (variabel, desain kuesioner, desain sampling), belum memprogram & menguji sistem.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Fase 4 (Collect)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Fase 4 adalah penarikan sampel aktual dan pencacahan lapangan penuh.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Fase 3 (Build)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! Seluruh aktivitas pembuatan instrumen dan pengujiannya merupakan Fase 3 (Build).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Fase 5 (Process)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Fase 5 mengolah data hasil pencacahan penuh setelah Fase 4 selesai.</div></div></div>"
  },
  {
    "babId": "proses_01",
    "babCode": "KK 1",
    "babTitle": "Persiapan Kegiatan Statistik, GSBPM Fase 1–3 & Kerangka Sampel",
    "sub": "PROSES",
    "id": "MP_P1_10",
    "topic": "Rekonsiliasi Kerangka Sampel Peternak",
    "stem": "Direktori awal peternak sapi potong di suatu kabupaten memuat <strong>5.000 baris catatan</strong>. Sebelum penarikan sampel, dilakukan verifikasi dan pemutakhiran yang menemukan <strong>250 baris duplikat berlebih</strong>, <strong>450 peternak sudah berhenti usaha</strong> (<em>overcoverage</em>), serta <strong>300 peternak aktif baru</strong> yang belum tercatat di direktori awal. Berapakah jumlah unit pada kerangka sampel bersih siap pakai?",
    "options": [
      {
        "key": "A",
        "text": "4.000 peternak"
      },
      {
        "key": "B",
        "text": "4.300 peternak"
      },
      {
        "key": "C",
        "text": "4.850 peternak"
      },
      {
        "key": "D",
        "text": "5.300 peternak"
      },
      {
        "key": "E",
        "text": "4.600 peternak"
      }
    ],
    "answer": "E",
    "humanSummary": "Kerangka bersih = 5.000 − 250 (duplikat) − 450 (tutup/overcoverage) + 300 (peternak baru) = 4.600 peternak.",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Direktori awal",
                  "why": "5.000 baris"
                },
                {
                  "eq": "Pengurang",
                  "why": "250 duplikat + 450 berhenti usaha = −700"
                },
                {
                  "eq": "Penambah",
                  "why": "+300 peternak aktif baru"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Hitung bersih",
                  "why": "5.000 − 700 + 300 = 4.600 peternak aktif unik"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi E",
              "color": "green",
              "lines": [
                {
                  "eq": "Kerangka sampel bersih = 4.600 peternak",
                  "why": "Kunci sahih: Opsi E"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Rekonsiliasi Kerangka Sa</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Kerangka bersih = 5.000 − 250 (duplikat) − 450 (tutup/overcoverage) + 300 (peternak baru) = 4.600 peternak.</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Kurangkan cacat daftar (−250 − 450 = −700), lalu tambahkan peternak baru (+300): 5.000 − 700 + 300 = 4.600!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kerangka sampel bersih = 4.600 peternak",
                  "why": "Opsi E ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Rekonsiliasi Kerangka Sa</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Kerangka bersih = 5.000 − 250 (duplikat) − 450 (tutup/overcoverage) + 300 (peternak baru) = 4.600 peternak.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>4.000 peternak</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; 4.000 keliru ikut mengurangkan 300 peternak baru.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>4.300 peternak</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; 4.300 lupa menambahkan 300 peternak aktif baru.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>4.850 peternak</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; 4.850 lupa membuang 250 baris duplikat.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>5.300 peternak</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; 5.300 tidak membersihkan duplikat dan overcoverage.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>E &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>4.600 peternak</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! 5.000 − 250 − 450 + 300 = 4.600 peternak.</div></div></div>"
  },
  {
    "babId": "proses_02",
    "babCode": "KK 2",
    "babTitle": "Teknik Penarikan Sampel Probabilitas, Non-Probabilitas & DEFF",
    "sub": "PROSES",
    "id": "MP_P2_01",
    "topic": "Circular Systematic Sampling",
    "stem": "Tim audit menguji <strong>N = 100 berkas faktur pajak</strong> (bernomor urut 1 sampai 100) dengan mengambil <strong>n = 4 berkas</strong> menggunakan metode <em>Circular Systematic Sampling</em> (interval k = 25). Apabila angka acak pertama jatuh pada <strong>berkas nomor 88</strong>, maka tiga nomor berkas berikutnya yang terpilih secara melingkar adalah...",
    "options": [
      {
        "key": "A",
        "text": "12, 37, dan 62"
      },
      {
        "key": "B",
        "text": "13, 38, dan 63"
      },
      {
        "key": "C",
        "text": "14, 39, dan 64"
      },
      {
        "key": "D",
        "text": "25, 50, dan 75"
      },
      {
        "key": "E",
        "text": "89, 90, dan 91"
      }
    ],
    "answer": "B",
    "humanSummary": "Pada Circular Systematic Sampling (N=100, k=25, awal=88): setelah 88, langkah berikutnya 88+25=113 → melingkar dikurangi 100 menjadi 13, lalu 13+25=38, dan 38+25=63!",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Parameter Circular Systematic",
                  "why": "N = 100; n = 4; interval k = 25; awal r = 88"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Berkas ke-2",
                  "why": "88 + 25 = 113 > 100 → 113 − 100 = 13"
                },
                {
                  "eq": "Berkas ke-3 & ke-4",
                  "why": "13 + 25 = 38; lalu 38 + 25 = 63 (semua berjarak 25 secara melingkar ✓)"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Tiga nomor berkas berikutnya = 13, 38, dan 63",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Circular Systematic Samp</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada Circular Systematic Sampling (N=100, k=25, awal=88): setelah 88, langkah berikutnya 88+25=113 → melingkar dikurangi 100 menjadi 13, lalu 13+25=38, dan 38+25=63!</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "88 + 25 = 113; karena mentok di 100, kurangi 100 → 13! Lalu tambah 25 terus: 13 → 38 → 63!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Tiga nomor berkas berikutnya = 13, 38, dan 63",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Circular Systematic Samp</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada Circular Systematic Sampling (N=100, k=25, awal=88): setelah 88, langkah berikutnya 88+25=113 → melingkar dikurangi 100 menjadi 13, lalu 13+25=38, dan 38+25=63!</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>12, 37, dan 62</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah kurangi 1; 88 + 25 − 100 = 13, bukan 12.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>13, 38, dan 63</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! Urutan melingkar berjarak 25 adalah 88, 13, 38, dan 63.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>14, 39, dan 64</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah hitung; kelebihan 1 angka.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>25, 50, dan 75</div></div><div class='text-xs text-[var(--muted-foreground)]'>25, 50, 75 mengabaikan angka acak awal 88.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>89, 90, dan 91</div></div><div class='text-xs text-[var(--muted-foreground)]'>Hanya menambah +1 bukannya interval k = 25.</div></div></div>"
  },
  {
    "babId": "proses_02",
    "babCode": "KK 2",
    "babTitle": "Teknik Penarikan Sampel Probabilitas, Non-Probabilitas & DEFF",
    "sub": "PROSES",
    "id": "MP_P2_02",
    "topic": "Alokasi Proporsional 3 Strata",
    "stem": "Populasi koperasi aktif di suatu provinsi berjumlah <strong>N = 2.000 unit</strong> terdiri atas Koperasi Simpan Pinjam (<strong>N<sub>1</sub> = 400</strong>), Koperasi Konsumen (<strong>N<sub>2</sub> = 1.000</strong>), dan Koperasi Produsen (<strong>N<sub>3</sub> = 600</strong>). Jika akan diambil total sampel <strong>n = 150 koperasi</strong> menggunakan <strong>Alokasi Proporsional</strong>, berapakah jumlah sampel masing-masing strata secara berurutan?",
    "options": [
      {
        "key": "A",
        "text": "50, 50, 50"
      },
      {
        "key": "B",
        "text": "20, 80, 50"
      },
      {
        "key": "C",
        "text": "30, 75, 45"
      },
      {
        "key": "D",
        "text": "40, 70, 40"
      },
      {
        "key": "E",
        "text": "35, 75, 40"
      }
    ],
    "answer": "C",
    "humanSummary": "Fraksi sampling f = 150 / 2.000 = 0,075 (7,5%). Maka n₁ = 0,075×400 = 30; n₂ = 0,075×1.000 = 75; n₃ = 0,075×600 = 45 (total = 150).",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Fraksi sampling",
                  "why": "f = n / N = 150 / 2.000 = 7,5% (0,075)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "n₁ (Simpan Pinjam)",
                  "why": "0,075 × 400 = 30"
                },
                {
                  "eq": "n₂ (Konsumen)",
                  "why": "0,075 × 1.000 = 75"
                },
                {
                  "eq": "n₃ (Produsen)",
                  "why": "0,075 × 600 = 45 (cek: 30+75+45 = 150 ✓)"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "n₁ = 30, n₂ = 75, n₃ = 45",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Alokasi Proporsional 3 S</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Fraksi sampling f = 150 / 2.000 = 0,075 (7,5%). Maka n₁ = 0,075×400 = 30; n₂ = 0,075×1.000 = 75; n₃ = 0,075×600 = 45 (total = 150).</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Strata 2 persis 50% populasi → pasti dapat 50% dari 150 = 75! Strata 1 = 20% × 150 = 30; Strata 3 = 30% × 150 = 45!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "n₁ = 30, n₂ = 75, n₃ = 45",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Alokasi Proporsional 3 S</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Fraksi sampling f = 150 / 2.000 = 0,075 (7,5%). Maka n₁ = 0,075×400 = 30; n₂ = 0,075×1.000 = 75; n₃ = 0,075×600 = 45 (total = 150).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>50, 50, 50</div></div><div class='text-xs text-[var(--muted-foreground)]'>50, 50, 50 adalah alokasi sama, bukan proporsional.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>20, 80, 50</div></div><div class='text-xs text-[var(--muted-foreground)]'>Proporsi 20:80:50 tidak sesuai 20%:50%:30%.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>30, 75, 45</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! 30 (20%), 75 (50%), dan 45 (30%) berjumlah tepat 150.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>40, 70, 40</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah proporsi; strata 2 seharusnya 75 bukan 70.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>35, 75, 40</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah proporsi pada strata 1 dan 3.</div></div></div>"
  },
  {
    "babId": "proses_02",
    "babCode": "KK 2",
    "babTitle": "Teknik Penarikan Sampel Probabilitas, Non-Probabilitas & DEFF",
    "sub": "PROSES",
    "id": "MP_P2_03",
    "topic": "Alokasi Optimum Neyman",
    "stem": "Suatu populasi industri terdiri atas 2 strata: Strata I (<strong>N<sub>1</sub> = 500</strong>, simpangan baku <strong>S<sub>1</sub> = 4</strong>) dan Strata II (<strong>N<sub>2</sub> = 300</strong>, simpangan baku <strong>S<sub>2</sub> = 10</strong>). Untuk total sampel <strong>n = 100 unit</strong> dengan biaya cacah per unit identik, alokasi <strong>Optimum Neyman</strong> menghasilkan (n<sub>1</sub>, n<sub>2</sub>) sebesar...",
    "options": [
      {
        "key": "A",
        "text": "n<sub>1</sub> = 62 dan n<sub>2</sub> = 38"
      },
      {
        "key": "B",
        "text": "n<sub>1</sub> = 50 dan n<sub>2</sub> = 50"
      },
      {
        "key": "C",
        "text": "n<sub>1</sub> = 29 dan n<sub>2</sub> = 71"
      },
      {
        "key": "D",
        "text": "n<sub>1</sub> = 40 dan n<sub>2</sub> = 60"
      },
      {
        "key": "E",
        "text": "n<sub>1</sub> = 60 dan n<sub>2</sub> = 40"
      }
    ],
    "answer": "D",
    "humanSummary": "Hitung N_h S_h: Strata I = 500×4 = 2.000; Strata II = 300×10 = 3.000 (Total = 5.000). Maka n₁ = 100×(2.000/5.000) = 40 dan n₂ = 100×(3.000/5.000) = 60!",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Strata I",
                  "why": "N₁S₁ = 500 × 4 = 2.000"
                },
                {
                  "eq": "Strata II",
                  "why": "N₂S₂ = 300 × 10 = 3.000"
                },
                {
                  "eq": "Total bobot",
                  "why": "Σ(N_j S_j) = 5.000; n = 100"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Hitung n₁ & n₂",
                  "why": "n₁ = 100 × (2.000/5.000) = 40; n₂ = 100 × (3.000/5.000) = 60"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "n₁ = 40 dan n₂ = 60",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Alokasi Optimum Neyman</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Hitung N_h S_h: Strata I = 500×4 = 2.000; Strata II = 300×10 = 3.000 (Total = 5.000). Maka n₁ = 100×(2.000/5.000) = 40 dan n₂ = 100×(3.000/5.000) = 60!</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Kalikan N×S: 2.000 vs 3.000 (rasio 2:3)! Dari n=100, rasio 2:3 langsung jadi 40 dan 60!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "n₁ = 40 dan n₂ = 60",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Alokasi Optimum Neyman</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Hitung N_h S_h: Strata I = 500×4 = 2.000; Strata II = 300×10 = 3.000 (Total = 5.000). Maka n₁ = 100×(2.000/5.000) = 40 dan n₂ = 100×(3.000/5.000) = 60!</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>n<sub>1</sub> = 62 dan n<sub>2</sub> = 38</div></div><div class='text-xs text-[var(--muted-foreground)]'>62 dan 38 mendekati alokasi proporsional (500:300) yang mengabaikan simpangan baku S.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>n<sub>1</sub> = 50 dan n<sub>2</sub> = 50</div></div><div class='text-xs text-[var(--muted-foreground)]'>50 dan 50 adalah alokasi sama.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>n<sub>1</sub> = 29 dan n<sub>2</sub> = 71</div></div><div class='text-xs text-[var(--muted-foreground)]'>29 dan 71 hanya memakai rasio S (4:10) tanpa mengalikan N.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>n<sub>1</sub> = 40 dan n<sub>2</sub> = 60</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! Meskipun N₂ lebih kecil, ragamnya S₂=10 jauh lebih besar sehingga Neyman memberi 60 sampel ke Strata II.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>n<sub>1</sub> = 60 dan n<sub>2</sub> = 40</div></div><div class='text-xs text-[var(--muted-foreground)]'>Terbalik antara n₁ dan n₂.</div></div></div>"
  },
  {
    "babId": "proses_02",
    "babCode": "KK 2",
    "babTitle": "Teknik Penarikan Sampel Probabilitas, Non-Probabilitas & DEFF",
    "sub": "PROSES",
    "id": "MP_P2_04",
    "topic": "DEFF dan Effective Sample Size",
    "stem": "Sebuah survei klaster mengambil total <strong>n = 1.000 responden</strong> yang tersebar pada klaster-klaster berukuran rata-rata <strong>m&#772; = 16 responden per klaster</strong>. Jika koefisien korelasi intraklaster (ICC) adalah <strong>&rho; = 0,10</strong>, berapakah nilai <strong>DEFF</strong> dan <strong>Effective Sample Size (n<sub>eff</sub>)</strong> survei tersebut?",
    "options": [
      {
        "key": "A",
        "text": "DEFF = 1,60; n<sub>eff</sub> = 625"
      },
      {
        "key": "B",
        "text": "DEFF = 2,60; n<sub>eff</sub> = 385"
      },
      {
        "key": "C",
        "text": "DEFF = 1,10; n<sub>eff</sub> = 909"
      },
      {
        "key": "D",
        "text": "DEFF = 2,50; n<sub>eff</sub> = 2.500"
      },
      {
        "key": "E",
        "text": "DEFF = 2,50; n<sub>eff</sub> = 400"
      }
    ],
    "answer": "E",
    "humanSummary": "DEFF = 1 + (16 − 1)(0,10) = 1 + 1,50 = 2,50. Effective Sample Size n<sub>eff</sub> = n / DEFF = 1.000 / 2,50 = 400 responden!",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Diketahui",
                  "why": "n = 1.000; m̄ = 16; ρ = 0,10"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Hitung DEFF",
                  "why": "DEFF = 1 + (16 − 1) × 0,10 = 1 + 15 × 0,10 = 2,50"
                },
                {
                  "eq": "Hitung n<sub>eff</sub>",
                  "why": "n<sub>eff</sub> = 1.000 / 2,50 = 400"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi E",
              "color": "green",
              "lines": [
                {
                  "eq": "DEFF = 2,50; n<sub>eff</sub> = 400",
                  "why": "Kunci sahih: Opsi E"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>DEFF dan Effective Sampl</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>DEFF = 1 + (16 − 1)(0,10) = 1 + 1,50 = 2,50. Effective Sample Size n<sub>eff</sub> = n / DEFF = 1.000 / 2,50 = 400 responden!</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "DEFF = 1 + 15(0,1) = 2,5. Lalu 1.000 ÷ 2,5 = 400! (Ingat: n<sub>eff</sub> selalu LEBIH KECIL dari n saat DEFF > 1!)",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "DEFF = 2,50; n<sub>eff</sub> = 400",
                  "why": "Opsi E ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>DEFF dan Effective Sampl</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>DEFF = 1 + (16 − 1)(0,10) = 1 + 1,50 = 2,50. Effective Sample Size n<sub>eff</sub> = n / DEFF = 1.000 / 2,50 = 400 responden!</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>DEFF = 1,60; n<sub>eff</sub> = 625</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah hitung DEFF.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>DEFF = 2,60; n<sub>eff</sub> = 385</div></div><div class='text-xs text-[var(--muted-foreground)]'>Jebakan: lupa mengurangi 1 pada m̄ (menghitung 1 + 16×0,1 = 2,60).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>DEFF = 1,10; n<sub>eff</sub> = 909</div></div><div class='text-xs text-[var(--muted-foreground)]'>Lupa mengalikan ρ dengan (m̄ − 1) = 15.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>DEFF = 2,50; n<sub>eff</sub> = 2.500</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah mengalikan 1.000 × 2,50; n<sub>eff</sub> harus dibagi DEFF, bukan dikali!</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>E &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>DEFF = 2,50; n<sub>eff</sub> = 400</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! DEFF = 2,50 sehingga 1.000 responden klaster setara presisinya dengan 400 responden SRS.</div></div></div>"
  },
  {
    "babId": "proses_02",
    "babCode": "KK 2",
    "babTitle": "Teknik Penarikan Sampel Probabilitas, Non-Probabilitas & DEFF",
    "sub": "PROSES",
    "id": "MP_P2_05",
    "topic": "Non-Probability: Purposive Sampling",
    "stem": "Untuk menyusun buku studi praktik baik (<em>best practices</em>), tim evaluasi memilih secara sengaja <strong>10 kepala dinas kesehatan kabupaten</strong> yang telah memenuhi kriteria khusus yaitu berhasil menurunkan prevalensi stunting di atas 5 poin persentase dalam dua tahun berturut-turut. Teknik penarikan sampel yang digunakan adalah...",
    "options": [
      {
        "key": "A",
        "text": "Purposive (Judgmental) Sampling"
      },
      {
        "key": "B",
        "text": "Simple Random Sampling"
      },
      {
        "key": "C",
        "text": "Snowball Sampling"
      },
      {
        "key": "D",
        "text": "Systematic Random Sampling"
      },
      {
        "key": "E",
        "text": "Probability Proportional to Size (PPS)"
      }
    ],
    "answer": "A",
    "humanSummary": "Memilih unit secara sengaja berdasarkan pertimbangan/kriteria tertentu yang ditetapkan peneliti untuk tujuan spesifik = Purposive (Judgmental) Sampling.",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Ciri pemilihan",
                  "why": "Dipilih sengaja berdasarkan kriteria kinerja khusus (penurunan stunting > 5 poin)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Klasifikasi",
                  "why": "Teknik Non-Probability berbasis penilaian/kriteria peneliti = Purposive / Judgmental Sampling"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Teknik sampling = Purposive (Judgmental) Sampling",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Non-Probability: Purposi</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Memilih unit secara sengaja berdasarkan pertimbangan/kriteria tertentu yang ditetapkan peneliti untuk tujuan spesifik = Purposive (Judgmental) Sampling.</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Kata kunci 'memilih secara sengaja berdasarkan kriteria khusus peneliti' = Purposive / Judgmental Sampling!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Teknik sampling = Purposive (Judgmental) Sampling",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Non-Probability: Purposi</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Memilih unit secara sengaja berdasarkan pertimbangan/kriteria tertentu yang ditetapkan peneliti untuk tujuan spesifik = Purposive (Judgmental) Sampling.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Purposive (Judgmental) Sampling</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! Purposive sampling digunakan ketika peneliti sengaja memilih subjek dengan karakteristik/keahlian tertentu.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Simple Random Sampling</div></div><div class='text-xs text-[var(--muted-foreground)]'>SRS memilih acak tanpa syarat kriteria prestasi khusus.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Snowball Sampling</div></div><div class='text-xs text-[var(--muted-foreground)]'>Snowball mengandalkan rujukan berantai dari responden awal.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Systematic Random Sampling</div></div><div class='text-xs text-[var(--muted-foreground)]'>Systematic memilih berkala dengan interval k dari daftar berurutan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Probability Proportional to Size (PPS)</div></div><div class='text-xs text-[var(--muted-foreground)]'>PPS adalah teknik probabilitas berdasar ukuran populasi/unit.</div></div></div>"
  },
  {
    "babId": "proses_02",
    "babCode": "KK 2",
    "babTitle": "Teknik Penarikan Sampel Probabilitas, Non-Probabilitas & DEFF",
    "sub": "PROSES",
    "id": "MP_P2_06",
    "topic": "Eksekusi PPS Sistematik",
    "stem": "Empat desa di satu kecamatan memiliki jumlah rumah tangga (M<sub>i</sub>):<br>&bull; Desa 1: 150 RT (Kumulatif 1–150)<br>&bull; Desa 2: 200 RT (Kumulatif 151–350)<br>&bull; Desa 3: 350 RT (Kumulatif 351–700)<br>&bull; Desa 4: 300 RT (Kumulatif 701–1.000)<br>Akan dipilih <strong>n = 2 desa</strong> secara <strong>PPS Sistematik</strong> dengan <em>random start</em> <strong>r = 210</strong>. Desa manakah yang terpilih?",
    "options": [
      {
        "key": "A",
        "text": "Desa 1 dan Desa 3"
      },
      {
        "key": "B",
        "text": "Desa 2 dan Desa 4"
      },
      {
        "key": "C",
        "text": "Desa 2 dan Desa 3"
      },
      {
        "key": "D",
        "text": "Desa 1 dan Desa 4"
      },
      {
        "key": "E",
        "text": "Desa 3 dan Desa 4"
      }
    ],
    "answer": "B",
    "humanSummary": "Total M₀ = 1.000, n = 2 → Interval I = 500. Angka terpilih: 210 (masuk 151–350 = Desa 2) dan 210 + 500 = 710 (masuk 701–1.000 = Desa 4)!",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Interval PPS",
                  "why": "I = 1.000 / 2 = 500; random start r = 210"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Angka 1 = 210",
                  "why": "Rentang 151–350 → Desa 2"
                },
                {
                  "eq": "Angka 2 = 210 + 500 = 710",
                  "why": "Rentang 701–1.000 → Desa 4"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Desa terpilih = Desa 2 dan Desa 4",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Eksekusi PPS Sistematik</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Total M₀ = 1.000, n = 2 → Interval I = 500. Angka terpilih: 210 (masuk 151–350 = Desa 2) dan 210 + 500 = 710 (masuk 701–1.000 = Desa 4)!</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "I = 1.000/2 = 500 → cek 210 (Desa 2) dan 710 (Desa 4)!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Desa terpilih = Desa 2 dan Desa 4",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Eksekusi PPS Sistematik</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Total M₀ = 1.000, n = 2 → Interval I = 500. Angka terpilih: 210 (masuk 151–350 = Desa 2) dan 210 + 500 = 710 (masuk 701–1.000 = Desa 4)!</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Desa 1 dan Desa 3</div></div><div class='text-xs text-[var(--muted-foreground)]'>210 sudah lewat Desa 1 (1–150), dan 710 sudah lewat Desa 3 (351–700).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Desa 2 dan Desa 4</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! 210 jatuh pada Desa 2 dan 710 jatuh pada Desa 4.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Desa 2 dan Desa 3</div></div><div class='text-xs text-[var(--muted-foreground)]'>710 melampaui batas atas Desa 3 (700).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Desa 1 dan Desa 4</div></div><div class='text-xs text-[var(--muted-foreground)]'>210 tidak berada di Desa 1.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Desa 3 dan Desa 4</div></div><div class='text-xs text-[var(--muted-foreground)]'>210 jatuh pada Desa 2, bukan Desa 3.</div></div></div>"
  },
  {
    "babId": "proses_02",
    "babCode": "KK 2",
    "babTitle": "Teknik Penarikan Sampel Probabilitas, Non-Probabilitas & DEFF",
    "sub": "PROSES",
    "id": "MP_P2_07",
    "topic": "Hitung Standard Error dengan FPC",
    "stem": "Dari populasi terbatas berisi <strong>N = 100 usaha</strong>, ditarik sampel acak tanpa pengembalian (SRSWOR) berukuran <strong>n = 36 usaha</strong> dengan simpangan baku sampel <strong>s = 12</strong>. Dengan memasukkan Faktor Koreksi Populasi Terbatas (FPC = &radic;((N&minus;n)/N)), berapakah nilai <strong>Standard Error rata-rata sampel</strong>?",
    "options": [
      {
        "key": "A",
        "text": "2,00"
      },
      {
        "key": "B",
        "text": "1,28"
      },
      {
        "key": "C",
        "text": "1,60"
      },
      {
        "key": "D",
        "text": "0,80"
      },
      {
        "key": "E",
        "text": "2,50"
      }
    ],
    "answer": "C",
    "humanSummary": "SE tanpa FPC = 12 / √36 = 12 / 6 = 2,00. Faktor FPC = √((100 − 36)/100) = √0,64 = 0,80. Jadi SE_SRSWOR = 2,00 × 0,80 = 1,60!",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Diketahui",
                  "why": "N = 100; n = 36 (√n = 6); s = 12"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "SE dasar (s/√n)",
                  "why": "12 / 6 = 2,00"
                },
                {
                  "eq": "Hitung akar FPC",
                  "why": "√((100 − 36)/100) = √(64/100) = 0,80"
                },
                {
                  "eq": "SE akhir",
                  "why": "2,00 × 0,80 = 1,60"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Standard Error dengan FPC = 1,60",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Hitung Standard Error de</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>SE tanpa FPC = 12 / √36 = 12 / 6 = 2,00. Faktor FPC = √((100 − 36)/100) = √0,64 = 0,80. Jadi SE_SRSWOR = 2,00 × 0,80 = 1,60!</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "SE dasar = 12/6 = 2. Akar FPC = √0,64 = 0,8. Kalikan: 2 × 0,8 = 1,60!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Standard Error dengan FPC = 1,60",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Hitung Standard Error de</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>SE tanpa FPC = 12 / √36 = 12 / 6 = 2,00. Faktor FPC = √((100 − 36)/100) = √0,64 = 0,80. Jadi SE_SRSWOR = 2,00 × 0,80 = 1,60!</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>2,00</div></div><div class='text-xs text-[var(--muted-foreground)]'>2,00 adalah SE tanpa memasukkan faktor koreksi FPC (seolah-olah SRSWR / populasi tak hingga).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>1,28</div></div><div class='text-xs text-[var(--muted-foreground)]'>1,28 salah mengalikan 2 × 0,64 (lupa menarik akar kuadrat pada FPC!).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>1,60</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! SE = (12/6) × √(64/100) = 2 × 0,8 = 1,60.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>0,80</div></div><div class='text-xs text-[var(--muted-foreground)]'>0,80 hanyalah nilai faktor √FPC saja.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>2,50</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah membagi 2 / 0,8 = 2,50.</div></div></div>"
  },
  {
    "babId": "proses_02",
    "babCode": "KK 2",
    "babTitle": "Teknik Penarikan Sampel Probabilitas, Non-Probabilitas & DEFF",
    "sub": "PROSES",
    "id": "MP_P2_08",
    "topic": "Mean Gabungan Stratified Tak Proporsional",
    "stem": "Sebuah kawasan industri memiliki <strong>1.000 perusahaan</strong> yang terbagi atas Strata Besar (<strong>N<sub>1</sub> = 200</strong>) dan Strata Kecil (<strong>N<sub>2</sub> = 800</strong>). Peneliti mengambil sampel sama besar n<sub>1</sub> = 40 (rata-rata omzet <strong>Rp50 juta</strong>) dan n<sub>2</sub> = 40 (rata-rata omzet <strong>Rp10 juta</strong>). Berapakah taksiran tak bias rata-rata omzet seluruh perusahaan di kawasan tersebut?",
    "options": [
      {
        "key": "A",
        "text": "Rp30 juta"
      },
      {
        "key": "B",
        "text": "Rp42 juta"
      },
      {
        "key": "C",
        "text": "Rp25 juta"
      },
      {
        "key": "D",
        "text": "Rp18 juta"
      },
      {
        "key": "E",
        "text": "Rp20 juta"
      }
    ],
    "answer": "D",
    "humanSummary": "Bobot populasi: W₁ = 200/1.000 = 0,20 dan W₂ = 800/1.000 = 0,80. Rata-rata tertimbang: ȳ_st = 0,20(50) + 0,80(10) = 10 + 8 = Rp18 juta!",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Bobot populasi",
                  "why": "W₁ = 0,20; W₂ = 0,80"
                },
                {
                  "eq": "Rata-rata strata",
                  "why": "ȳ₁ = 50 juta; ȳ₂ = 10 juta"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Hitung ȳ_st",
                  "why": "ȳ_st = 0,20(50) + 0,80(10) = 10 + 8 = Rp18 juta"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "Taksiran tak bias rata-rata omzet = Rp18 juta",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Mean Gabungan Stratified</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Bobot populasi: W₁ = 200/1.000 = 0,20 dan W₂ = 800/1.000 = 0,80. Rata-rata tertimbang: ȳ_st = 0,20(50) + 0,80(10) = 10 + 8 = Rp18 juta!</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Jangan (50+10)/2 = 30! Bobot pakai N_h/N: 0,2(50) + 0,8(10) = 10 + 8 = Rp18 juta!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Taksiran tak bias rata-rata omzet = Rp18 juta",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Mean Gabungan Stratified</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Bobot populasi: W₁ = 200/1.000 = 0,20 dan W₂ = 800/1.000 = 0,80. Rata-rata tertimbang: ȳ_st = 0,20(50) + 0,80(10) = 10 + 8 = Rp18 juta!</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Rp30 juta</div></div><div class='text-xs text-[var(--muted-foreground)]'>Jebakan klasik: Rp30 juta adalah rata-rata polos (50+10)/2 tanpa bobot populasi.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Rp42 juta</div></div><div class='text-xs text-[var(--muted-foreground)]'>Rp42 juta muncul jika bobot terbalik (0,8×50 + 0,2×10).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Rp25 juta</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah hitung aritmetika.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Rp18 juta</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! 0,20(50) + 0,80(10) = Rp18 juta.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Rp20 juta</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah hitung aritmetika.</div></div></div>"
  },
  {
    "babId": "proses_02",
    "babCode": "KK 2",
    "babTitle": "Teknik Penarikan Sampel Probabilitas, Non-Probabilitas & DEFF",
    "sub": "PROSES",
    "id": "MP_P2_09",
    "topic": "Cluster Sampling 1-Tahap vs 2-Tahap",
    "stem": "Perbedaan mendasar antara <strong>One-Stage Cluster Sampling</strong> dan <strong>Two-Stage Cluster Sampling</strong> terletak pada...",
    "options": [
      {
        "key": "A",
        "text": "One-stage memilih semua klaster di populasi, sedangkan two-stage hanya memilih sebagian klaster"
      },
      {
        "key": "B",
        "text": "One-stage termasuk non-probability sampling, sedangkan two-stage termasuk probability sampling"
      },
      {
        "key": "C",
        "text": "One-stage selalu memiliki DEFF < 1, sedangkan two-stage memiliki DEFF = 1"
      },
      {
        "key": "D",
        "text": "Two-stage tidak memerlukan kerangka sampel pada tahap pertama"
      },
      {
        "key": "E",
        "text": "Pada one-stage seluruh elemen di dalam klaster terpilih dicacah semua, sedangkan pada two-stage hanya sebagian elemen di dalam klaster terpilih yang ditarik kembali sebagai sampel"
      }
    ],
    "answer": "E",
    "humanSummary": "Pada Cluster 1-Tahap, semua anggota dalam klaster terpilih dicacah penuh; pada Cluster 2-Tahap (subsampling), dilakukan penarikan sampel lagi di dalam klaster terpilih (misal 10 RT per Blok Sensus).",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "One-Stage Cluster",
                  "why": "Tahap 1 pilih sebagian klaster → cacah 100% elemen di dalam klaster terpilih"
                },
                {
                  "eq": "Two-Stage Cluster",
                  "why": "Tahap 1 pilih sebagian klaster (PSU) → Tahap 2 pilih sebagian elemen (SSU) di dalam klaster terpilih"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Keunggulan 2-Stage",
                  "why": "Mencegah ukuran klaster m̄ terlalu besar sehingga DEFF lebih terkendali & jangkauan klaster lebih luas"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi E",
              "color": "green",
              "lines": [
                {
                  "eq": "1-Tahap: cacah semua elemen dalam klaster terpilih; 2-Tahap: tarik subsampel dalam klaster terpilih",
                  "why": "Kunci sahih: Opsi E"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Cluster Sampling 1-Tahap</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada Cluster 1-Tahap, semua anggota dalam klaster terpilih dicacah penuh; pada Cluster 2-Tahap (subsampling), dilakukan penarikan sampel lagi di dalam klaster terpilih (misal 10 RT per Blok Sensus).</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "1-Tahap = borong SEMUA isi klaster terpilih; 2-Tahap = ambil SEBAGIAN (subsampel) isi klaster terpilih!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "1-Tahap: cacah semua elemen dalam klaster terpilih; 2-Tahap: tarik subsampel dalam klaster terpilih",
                  "why": "Opsi E ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Cluster Sampling 1-Tahap</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada Cluster 1-Tahap, semua anggota dalam klaster terpilih dicacah penuh; pada Cluster 2-Tahap (subsampling), dilakukan penarikan sampel lagi di dalam klaster terpilih (misal 10 RT per Blok Sensus).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>One-stage memilih semua klaster di populasi, sedangkan two-stage hanya memilih sebagian klaster</div></div><div class='text-xs text-[var(--muted-foreground)]'>Memilih semua klaster/kelompok adalah Stratified Sampling, bukan Cluster Sampling.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>One-stage termasuk non-probability sampling, sedangkan two-stage termasuk probability sampling</div></div><div class='text-xs text-[var(--muted-foreground)]'>Keduanya sama-sama termasuk Probability Sampling.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>One-stage selalu memiliki DEFF < 1, sedangkan two-stage memiliki DEFF = 1</div></div><div class='text-xs text-[var(--muted-foreground)]'>Keduanya umumnya memiliki DEFF > 1 bila ICC ρ > 0.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Two-stage tidak memerlukan kerangka sampel pada tahap pertama</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tahap pertama tetap memerlukan kerangka daftar klaster (misal peta/daftar Blok Sensus).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>E &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Pada one-stage seluruh elemen di dalam klaster terpilih dicacah semua, sedangkan pada two-stage hanya sebagian elemen di dalam klaster terpilih yang ditarik kembali sebagai sampel</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! Subsampling pada tahap kedua adalah pembeda utama 2-stage dari 1-stage cluster sampling.</div></div></div>"
  },
  {
    "babId": "proses_02",
    "babCode": "KK 2",
    "babTitle": "Teknik Penarikan Sampel Probabilitas, Non-Probabilitas & DEFF",
    "sub": "PROSES",
    "id": "MP_P2_10",
    "topic": "Hubungan Ukuran Sampel n dan Sampling Error",
    "stem": "Pada desain Simple Random Sampling (populasi sangat besar), apabila tim metodologi memutuskan untuk <strong>menaikkan ukuran sampel menjadi 4 kali lipat</strong> (misal dari n = 400 menjadi n = 1.600), bagaimana pengaruhnya terhadap <strong>Standard Error (Sampling Error)</strong> estimasi rata-rata?",
    "options": [
      {
        "key": "A",
        "text": "Menurun menjadi setengahnya (berkurang 50%) karena Standard Error berbanding terbalik dengan akar kuadrat n"
      },
      {
        "key": "B",
        "text": "Menurun menjadi seperempatnya (berkurang 75%) secara linear terhadap n"
      },
      {
        "key": "C",
        "text": "Menjadi nol karena ukuran sampel sudah di atas 1.000"
      },
      {
        "key": "D",
        "text": "Meningkat dua kali lipat karena lebih banyak data yang bervariasi"
      },
      {
        "key": "E",
        "text": "Tidak berubah karena simpangan baku populasi tetap sama"
      }
    ],
    "answer": "A",
    "humanSummary": "SE = σ / √n. Saat n naik 4× lipat, penyebut √(4n) = 2√n, sehingga SE baru = 1/2 × SE lama (turun 50%)!",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Rumus SE",
                  "why": "SE = σ / √n"
                },
                {
                  "eq": "Perubahan n",
                  "why": "n_baru = 4n → √(4n) = 2√n"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Rasio SE baru / SE lama",
                  "why": "SE_baru / SE_lama = 1 / √4 = 1 / 2 (turun 50%)"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "SE turun menjadi setengahnya (berkurang 50%)",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Hubungan Ukuran Sampel n</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>SE = σ / √n. Saat n naik 4× lipat, penyebut √(4n) = 2√n, sehingga SE baru = 1/2 × SE lama (turun 50%)!</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Hukum akar kuadrat: untuk memangkas SE jadi 1/2, sampel harus naik 2² = 4× lipat!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "SE turun menjadi setengahnya (berkurang 50%)",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Hubungan Ukuran Sampel n</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>SE = σ / √n. Saat n naik 4× lipat, penyebut √(4n) = 2√n, sehingga SE baru = 1/2 × SE lama (turun 50%)!</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Menurun menjadi setengahnya (berkurang 50%) karena Standard Error berbanding terbalik dengan akar kuadrat n</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! Karena hukum √n, melipatempatkan n hanya membelah dua Standard Error (diminishing marginal return).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Menurun menjadi seperempatnya (berkurang 75%) secara linear terhadap n</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; yang turun menjadi 1/4 adalah VARIANS estimator (σ²/n), bukan Standard Error (σ/√n)!</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Menjadi nol karena ukuran sampel sudah di atas 1.000</div></div><div class='text-xs text-[var(--muted-foreground)]'>Sampling error baru bernilai 0 jika dilakukan sensus penuh (n = N).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Meningkat dua kali lipat karena lebih banyak data yang bervariasi</div></div><div class='text-xs text-[var(--muted-foreground)]'>Justru makin besar n, SE makin kecil (presisi makin tinggi).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Tidak berubah karena simpangan baku populasi tetap sama</div></div><div class='text-xs text-[var(--muted-foreground)]'>Simpangan baku populasi memang tetap, tetapi pembagi √n membesar sehingga SE mengecil.</div></div></div>"
  },
  {
    "babId": "proses_03",
    "babCode": "KK 3",
    "babTitle": "Pengumpulan Data Lapangan, Moda Pencacahan & Quality Assurance",
    "sub": "PROSES",
    "id": "MP_P3_01",
    "topic": "Hitungan Response Rate Agen Logistik",
    "stem": "Target pendataan triwulanan di sebuah kawasan pelabuhan terdiri atas <strong>500 agen ekspedisi</strong>. Setelah pengecekan lapangan, <strong>40 agen</strong> sudah gulung tikar permanen dan <strong>60 agen</strong> ternyata hanyalah gudang pribadi yang tidak melayani pengiriman umum. Dari sisanya, <strong>352 agen</strong> menuntaskan pengisian kuesioner secara penuh, 36 menolak berpartisipasi, dan 12 kantor tidak pernah berhasil ditemui. Persentase capaian respons (<em>Response Rate</em>) kegiatan tersebut adalah...",
    "options": [
      {
        "key": "A",
        "text": "70,4%"
      },
      {
        "key": "B",
        "text": "76,5%"
      },
      {
        "key": "C",
        "text": "88,0%"
      },
      {
        "key": "D",
        "text": "90,7%"
      },
      {
        "key": "E",
        "text": "82,0%"
      }
    ],
    "answer": "C",
    "humanSummary": "Unit non-eligible = 40 (gulung tikar) + 60 (gudang pribadi/out-of-scope) = 100. Unit layak dicacah (eligible) = 500 − 100 = 400 (cek: 352 + 36 + 12 = 400 ✓). Response Rate = 352 / 400 × 100% = 88,0%!",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Non-eligible (keluarkan)",
                  "why": "40 gulung tikar + 60 gudang pribadi = 100 agen"
                },
                {
                  "eq": "Unit Eligible",
                  "why": "500 − 100 = 400 agen (352 selesai + 36 menolak + 12 tak ditemui)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Hitung RR",
                  "why": "RR = (352 / 400) × 100% = (352 ÷ 4)% = 88,0%"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Response Rate = 88,0%",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Hitungan Response Rate A</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Unit non-eligible = 40 (gulung tikar) + 60 (gudang pribadi/out-of-scope) = 100. Unit layak dicacah (eligible) = 500 − 100 = 400 (cek: 352 + 36 + 12 = 400 ✓). Response Rate = 352 / 400 × 100% = 88,0%!</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Buang 40 + 60 = 100 non-eligible → penyebut tinggal 400! Jadi 352 ÷ 4 = 88,0%!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Response Rate = 88,0%",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Hitungan Response Rate A</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Unit non-eligible = 40 (gulung tikar) + 60 (gudang pribadi/out-of-scope) = 100. Unit layak dicacah (eligible) = 500 − 100 = 400 (cek: 352 + 36 + 12 = 400 ✓). Response Rate = 352 / 400 × 100% = 88,0%!</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>70,4%</div></div><div class='text-xs text-[var(--muted-foreground)]'>70,4% salah membagi 352 dengan 500 tanpa mengeluarkan 100 unit non-eligible.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>76,5%</div></div><div class='text-xs text-[var(--muted-foreground)]'>76,5% hanya mengeluarkan 40 agen gulung tikar (352/460) dan lupa mengeluarkan 60 gudang pribadi.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>88,0%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! 352 / (500 − 100) × 100% = 88,0%.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>90,7%</div></div><div class='text-xs text-[var(--muted-foreground)]'>90,7% keliru mengeluarkan 12 agen 'tidak ditemui' dari penyebut (padahal tetap eligible!).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>82,0%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah hitung aritmetika.</div></div></div>"
  },
  {
    "babId": "proses_03",
    "babCode": "KK 3",
    "babTitle": "Pengumpulan Data Lapangan, Moda Pencacahan & Quality Assurance",
    "sub": "PROSES",
    "id": "MP_P3_02",
    "topic": "Karakteristik Moda CATI",
    "stem": "Lembaga statistik ingin melakukan jajak pendapat cepat berskala nasional yang hanya berisi 10 pertanyaan singkat dan membutuhkan pengawasan kualitas pewawancara secara terpusat di ruang kendali dalam 3 hari. Moda yang paling cocok beserta keterbatasan utama yang harus diantisipasi adalah...",
    "options": [
      {
        "key": "A",
        "text": "PAPI; keterbatasan utama: tidak memerlukan biaya percetakan"
      },
      {
        "key": "B",
        "text": "CAPI; keterbatasan utama: pewawancara tidak dapat mendatangi responden"
      },
      {
        "key": "C",
        "text": "Mail Survey; keterbatasan utama: selesai terlalu cepat dalam 1 hari"
      },
      {
        "key": "D",
        "text": "CATI (Computer-Assisted Telephone Interviewing); keterbatasan utama: durasi wawancara harus singkat, tidak mendukung alat bantu visual, dan berisiko bias cakupan pada penduduk tanpa nomor telepon valid"
      },
      {
        "key": "E",
        "text": "CAWI; keterbatasan utama: tingginya interviewer bias dari suara petugas"
      }
    ],
    "answer": "D",
    "humanSummary": "CATI (wawancara telepon terpusat) unggul untuk survei singkat berdurasi cepat dengan supervisi sentral ketat, tetapi terbatas pada durasi pendek, tanpa visual show-card, dan butuh daftar nomor telepon valid.",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Kebutuhan",
                  "why": "10 pertanyaan singkat, cepat (3 hari), supervisi terpusat di ruang kendali → CATI"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Keterbatasan CATI",
                  "why": "Durasi terbatas (responden cepat menutup telepon), tak bisa tunjukkan kartu visual, dan non-coverage bagi tanpa telepon"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "Moda CATI; keterbatasan: durasi singkat, tanpa visual & cakupan nomor telepon",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Karakteristik Moda CATI</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>CATI (wawancara telepon terpusat) unggul untuk survei singkat berdurasi cepat dengan supervisi sentral ketat, tetapi terbatas pada durasi pendek, tanpa visual show-card, dan butuh daftar nomor telepon valid.</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Supervisi terpusat di ruang kendali + pertanyaan singkat cepat = CATI (Telepon)!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Moda CATI; keterbatasan: durasi singkat, tanpa visual & cakupan nomor telepon",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Karakteristik Moda CATI</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>CATI (wawancara telepon terpusat) unggul untuk survei singkat berdurasi cepat dengan supervisi sentral ketat, tetapi terbatas pada durasi pendek, tanpa visual show-card, dan butuh daftar nomor telepon valid.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>PAPI; keterbatasan utama: tidak memerlukan biaya percetakan</div></div><div class='text-xs text-[var(--muted-foreground)]'>PAPI lambat dan butuh biaya cetak/distribusi besar.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>CAPI; keterbatasan utama: pewawancara tidak dapat mendatangi responden</div></div><div class='text-xs text-[var(--muted-foreground)]'>CAPI justru tatap muka dan tidak cocok untuk penyelesaian 3 hari terpusat.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Mail Survey; keterbatasan utama: selesai terlalu cepat dalam 1 hari</div></div><div class='text-xs text-[var(--muted-foreground)]'>Mail survey sangat lambat (berminggu-minggu) dan rendah responsnya.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>CATI (Computer-Assisted Telephone Interviewing); keterbatasan utama: durasi wawancara harus singkat, tidak mendukung alat bantu visual, dan berisiko bias cakupan pada penduduk tanpa nomor telepon valid</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! Menjelaskan keunggulan operasional sekaligus batas metodologis CATI secara akurat.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>CAWI; keterbatasan utama: tingginya interviewer bias dari suara petugas</div></div><div class='text-xs text-[var(--muted-foreground)]'>CAWI tidak menggunakan pewawancara sehingga tidak ada interviewer bias.</div></div></div>"
  },
  {
    "babId": "proses_03",
    "babCode": "KK 3",
    "babTitle": "Pengumpulan Data Lapangan, Moda Pencacahan & Quality Assurance",
    "sub": "PROSES",
    "id": "MP_P3_03",
    "topic": "GSBPM 4.2 Set up Collection",
    "stem": "Dalam GSBPM v5.1 Fase 4 (Collect), setelah sampel selesai ditarik pada sub-proses 4.1, tim BPS menyelenggarakan pelatihan berjenjang (Instruktur Nasional &rarr; Instruktur Daerah &rarr; Petugas PPL/PML), menyiapkan akun aplikasi FASIH, serta mengirim surat pemberitahuan resmi kepada pemerintah daerah. Seluruh kegiatan ini merupakan sub-proses...",
    "options": [
      {
        "key": "A",
        "text": "4.1 Create Frame and Select Sample"
      },
      {
        "key": "B",
        "text": "4.3 Run Collection"
      },
      {
        "key": "C",
        "text": "4.4 Finalise Collection"
      },
      {
        "key": "D",
        "text": "3.1 Build Collection Instrument"
      },
      {
        "key": "E",
        "text": "4.2 Set up Collection"
      }
    ],
    "answer": "E",
    "humanSummary": "Pelatihan petugas, persiapan logistik/akun sistem, dan sosialisasi lapangan sebelum pencacahan dimulai adalah sub-proses 4.2 Set up Collection.",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Urutan Fase 4 Collect",
                  "why": "4.1 Frame & Select Sample → 4.2 Set up Collection (pelatihan & logistik) → 4.3 Run Collection (pencacahan) → 4.4 Finalise Collection"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Aktivitas soal",
                  "why": "Pelatihan PPL/PML, penyiapan akun FASIH, sosialisasi → 4.2 Set up Collection"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi E",
              "color": "green",
              "lines": [
                {
                  "eq": "Sub-proses 4.2 Set up Collection",
                  "why": "Kunci sahih: Opsi E"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>GSBPM 4.2 Set up Collect</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pelatihan petugas, persiapan logistik/akun sistem, dan sosialisasi lapangan sebelum pencacahan dimulai adalah sub-proses 4.2 Set up Collection.</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Pelatihan petugas + distribusi logistik sebelum turun lapangan = 4.2 Set up Collection!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Sub-proses 4.2 Set up Collection",
                  "why": "Opsi E ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>GSBPM 4.2 Set up Collect</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pelatihan petugas, persiapan logistik/akun sistem, dan sosialisasi lapangan sebelum pencacahan dimulai adalah sub-proses 4.2 Set up Collection.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>4.1 Create Frame and Select Sample</div></div><div class='text-xs text-[var(--muted-foreground)]'>4.1 adalah pembentukan kerangka operasional dan penarikan sampel.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>4.3 Run Collection</div></div><div class='text-xs text-[var(--muted-foreground)]'>4.3 adalah pelaksanaan pencacahan lapangan dan supervisinya.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>4.4 Finalise Collection</div></div><div class='text-xs text-[var(--muted-foreground)]'>4.4 adalah finalisasi dan penyimpanan data mentah untuk diserahkan ke Fase Process.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>3.1 Build Collection Instrument</div></div><div class='text-xs text-[var(--muted-foreground)]'>3.1 adalah pembuatan kuesioner/aplikasi di Fase Build.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>E &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>4.2 Set up Collection</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! 4.2 Set up Collection mempersiapkan seluruh sumber daya manusia dan logistik sebelum pencacahan.</div></div></div>"
  },
  {
    "babId": "proses_03",
    "babCode": "KK 3",
    "babTitle": "Pengumpulan Data Lapangan, Moda Pencacahan & Quality Assurance",
    "sub": "PROSES",
    "id": "MP_P3_04",
    "topic": "Data Sekunder & Kompromin",
    "stem": "Dalam menyusun publikasi tahunan <em>Kabupaten Dalam Angka</em>, BPS Kabupaten menghimpun tabel jumlah kendaraan bermotor dari Samsat, jumlah tenaga medis dari Dinas Kesehatan, dan realisasi APBD dari BPKAD. Ditinjau dari <strong>sumber data</strong> bagi BPS Kabupaten dan <strong>cara pengumpulan data</strong> Pasal 5 UU 16/1997, kegiatan ini adalah...",
    "options": [
      {
        "key": "A",
        "text": "Data sekunder melalui cara Kompilasi Produk Administrasi (Kompromin)"
      },
      {
        "key": "B",
        "text": "Data primer melalui cara Sensus"
      },
      {
        "key": "C",
        "text": "Data primer melalui cara Survei sampel"
      },
      {
        "key": "D",
        "text": "Data sekunder melalui cara Big Data / MPD"
      },
      {
        "key": "E",
        "text": "Data primer melalui teknik wawancara tatap muka CAPI"
      }
    ],
    "answer": "A",
    "humanSummary": "Data dikumpulkan dari catatan administrasi instansi lain (Samsat, Dinkes, BPKAD) → menurut sumber bagi BPS = Data Sekunder; menurut cara Pasal 5 UU 16/1997 = Kompilasi Produk Administrasi (Kompromin).",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Sumber bagi BPS",
                  "why": "Berasal dari instansi lain (Samsat/Dinkes/BPKAD) → Data Sekunder"
                },
                {
                  "eq": "Cara Pasal 5 UU 16/1997",
                  "why": "Menghimpun catatan administrasi K/L/OPD → Kompilasi Produk Administrasi (Kompromin)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Gabungkan",
                  "why": "Data sekunder + Kompromin"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Data sekunder melalui Kompilasi Produk Administrasi (Kompromin)",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Data Sekunder & Kompromi</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Data dikumpulkan dari catatan administrasi instansi lain (Samsat, Dinkes, BPKAD) → menurut sumber bagi BPS = Data Sekunder; menurut cara Pasal 5 UU 16/1997 = Kompilasi Produk Administrasi (Kompromin).</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Menghimpun tabel rutin dari OPD/Dinas untuk 'Dalam Angka' = Data Sekunder + Kompromin!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Data sekunder melalui Kompilasi Produk Administrasi (Kompromin)",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Data Sekunder & Kompromi</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Data dikumpulkan dari catatan administrasi instansi lain (Samsat, Dinkes, BPKAD) → menurut sumber bagi BPS = Data Sekunder; menurut cara Pasal 5 UU 16/1997 = Kompilasi Produk Administrasi (Kompromin).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Data sekunder melalui cara Kompilasi Produk Administrasi (Kompromin)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! Publikasi Daerah Dalam Angka (DDA) adalah contoh utama Kompromin data sekunder dari OPD.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Data primer melalui cara Sensus</div></div><div class='text-xs text-[var(--muted-foreground)]'>Bukan data primer dan bukan sensus langsung oleh BPS.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Data primer melalui cara Survei sampel</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tidak dilakukan penarikan sampel survei lapangan oleh BPS.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Data sekunder melalui cara Big Data / MPD</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tabel administrasi dinas adalah Kompromin, bukan Big Data/MPD.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Data primer melalui teknik wawancara tatap muka CAPI</div></div><div class='text-xs text-[var(--muted-foreground)]'>Bukan pencacahan primer CAPI.</div></div></div>"
  },
  {
    "babId": "proses_03",
    "babCode": "KK 3",
    "babTitle": "Pengumpulan Data Lapangan, Moda Pencacahan & Quality Assurance",
    "sub": "PROSES",
    "id": "MP_P3_05",
    "topic": "Efek Telescoping pada Pengumpulan Data",
    "stem": "Ketika petugas menanyakan jumlah pembelian peralatan elektronik rumah tangga dalam <strong>12 bulan terakhir</strong>, banyak responden tanpa sadar ikut melaporkan televisi yang sebenarnya dibeli <strong>15 bulan lalu</strong> karena masih terasa baru. Fenomena kesalahan memori yang menggeser kejadian di luar periode referensi masuk ke dalam periode referensi ini disebut...",
    "options": [
      {
        "key": "A",
        "text": "Social desirability bias"
      },
      {
        "key": "B",
        "text": "Forward telescoping (bagian dari recall/memory error)"
      },
      {
        "key": "C",
        "text": "Proxy respondent bias"
      },
      {
        "key": "D",
        "text": "Interviewer variance"
      },
      {
        "key": "E",
        "text": "Undercoverage error"
      }
    ],
    "answer": "B",
    "humanSummary": "Menggeser kejadian masa lalu (15 bulan lalu) maju ke dalam jendela periode referensi (12 bulan terakhir) disebut Forward Telescoping — menyebabkan overestimate kejadian/belanja!",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Periode referensi",
                  "why": "12 bulan terakhir"
                },
                {
                  "eq": "Kesalahan responden",
                  "why": "Memasukkan kejadian 15 bulan lalu (menggeser maju ke dalam jendela referensi)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Identifikasi fenomena",
                  "why": "Pergeseran batas waktu ingatan = Telescoping (Forward Telescoping → overestimate)"
                },
                {
                  "eq": "Mitigasi",
                  "why": "Gunakan bounded recall / penanda kalender kejadian penting (mis. sejak Lebaran lalu)"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Forward Telescoping (bagian dari recall/memory error)",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Efek Telescoping pada Pe</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Menggeser kejadian masa lalu (15 bulan lalu) maju ke dalam jendela periode referensi (12 bulan terakhir) disebut Forward Telescoping — menyebabkan overestimate kejadian/belanja!</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Kejadian di luar periode ikut 'tertarik masuk' seperti dilihat lewat teleskop = Forward Telescoping!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Forward Telescoping (bagian dari recall/memory error)",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Efek Telescoping pada Pe</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Menggeser kejadian masa lalu (15 bulan lalu) maju ke dalam jendela periode referensi (12 bulan terakhir) disebut Forward Telescoping — menyebabkan overestimate kejadian/belanja!</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Social desirability bias</div></div><div class='text-xs text-[var(--muted-foreground)]'>Social desirability terkait keengganan mengaku hal tabu/sensitif.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Forward telescoping (bagian dari recall/memory error)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! Forward telescoping menarik kejadian lampau masuk ke periode referensi sehingga memicu overestimate.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Proxy respondent bias</div></div><div class='text-xs text-[var(--muted-foreground)]'>Proxy bias terjadi saat menjawab mewakili anggota rumah tangga lain.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Interviewer variance</div></div><div class='text-xs text-[var(--muted-foreground)]'>Interviewer variance dipicu perilaku pewawancara, bukan ilusi waktu responden.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Undercoverage error</div></div><div class='text-xs text-[var(--muted-foreground)]'>Undercoverage adalah masalah kerangka sampel.</div></div></div>"
  },
  {
    "babId": "proses_03",
    "babCode": "KK 3",
    "babTitle": "Pengumpulan Data Lapangan, Moda Pencacahan & Quality Assurance",
    "sub": "PROSES",
    "id": "MP_P3_06",
    "topic": "Acquiescence Bias (Yea-Saying)",
    "stem": "Pada survei kepuasan dengan 80 butir pernyataan skala Likert yang seluruhnya berkalimat positif, responden mulai tampak lelah di menit ke-40 dan secara otomatis menjawab <strong>'Setuju' pada hampir semua sisa pertanyaan</strong> tanpa membaca isinya dengan cermat. Bias respons ini dikenal sebagai...",
    "options": [
      {
        "key": "A",
        "text": "Sampling bias"
      },
      {
        "key": "B",
        "text": "Telescoping bias"
      },
      {
        "key": "C",
        "text": "Acquiescence bias (yea-saying / straightlining)"
      },
      {
        "key": "D",
        "text": "Overcoverage bias"
      },
      {
        "key": "E",
        "text": "Mode effect"
      }
    ],
    "answer": "C",
    "humanSummary": "Kecenderungan responden menyetujui semua pernyataan secara otomatis (apalagi saat lelah/kuesioner terlalu panjang) disebut Acquiescence Bias (yea-saying / straightlining).",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Gejala",
                  "why": "Responden lelah lalu asal menjawab 'Setuju' terus-menerus pada seluruh pernyataan"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Identifikasi",
                  "why": "Acquiescence Bias (yea-saying)"
                },
                {
                  "eq": "Pencegahan",
                  "why": "Ringkaskan kuesioner agar tidak memicu respondent fatigue + seimbangkan butir berarah positif/negatif atau gunakan pilihan berpasangan"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Acquiescence Bias (yea-saying)",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Acquiescence Bias (Yea-S</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Kecenderungan responden menyetujui semua pernyataan secara otomatis (apalagi saat lelah/kuesioner terlalu panjang) disebut Acquiescence Bias (yea-saying / straightlining).</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Asal bilang 'Ya/Setuju' terus karena lelah = Acquiescence Bias (yea-saying)!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Acquiescence Bias (yea-saying)",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Acquiescence Bias (Yea-S</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Kecenderungan responden menyetujui semua pernyataan secara otomatis (apalagi saat lelah/kuesioner terlalu panjang) disebut Acquiescence Bias (yea-saying / straightlining).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Sampling bias</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tidak berkaitan dengan penarikan sampel.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Telescoping bias</div></div><div class='text-xs text-[var(--muted-foreground)]'>Telescoping terkait salah ingat tanggal/waktu kejadian.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Acquiescence bias (yea-saying / straightlining)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! Acquiescence bias sering muncul bersama kelelahan responden (respondent fatigue) pada kuesioner panjang.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Overcoverage bias</div></div><div class='text-xs text-[var(--muted-foreground)]'>Overcoverage adalah cacat kerangka sampel.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Mode effect</div></div><div class='text-xs text-[var(--muted-foreground)]'>Mode effect adalah perbedaan pola jawaban antar dua moda berbeda (mis. web vs tatap muka).</div></div></div>"
  },
  {
    "babId": "proses_03",
    "babCode": "KK 3",
    "babTitle": "Pengumpulan Data Lapangan, Moda Pencacahan & Quality Assurance",
    "sub": "PROSES",
    "id": "MP_P3_07",
    "topic": "Peran Spot-Check Lapangan",
    "stem": "Di tengah masa pencacahan survei lapangan, seorang PML mendatangi wilayah kerja PPL secara <strong>mendadak tanpa pemberitahuan sebelumnya</strong> guna memastikan PPL benar-benar mengunjungi rumah tangga sampel yang sesuai daftar serta mematuhi tata cara wawancara baku. Kegiatan penjaminan mutu ini disebut...",
    "options": [
      {
        "key": "A",
        "text": "Pilot Survey"
      },
      {
        "key": "B",
        "text": "Post-Enumeration Survey"
      },
      {
        "key": "C",
        "text": "Cognitive Interviewing"
      },
      {
        "key": "D",
        "text": "Spot-Check"
      },
      {
        "key": "E",
        "text": "Post-Stratification"
      }
    ],
    "answer": "D",
    "humanSummary": "Kunjungan inspeksi mendadak tanpa pemberitahuan sebelumnya untuk memverifikasi pelaksanaan pencacahan di lapangan sesuai SOP adalah Spot-Check.",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Ciri kunci",
                  "why": "Inspeksi mendadak saat pencacahan berlangsung untuk mengecek kepatuhan SOP & kehadiran PPL di lokasi"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Identifikasi QA",
                  "why": "Sidak pengawasan lapangan = Spot-Check"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "Kegiatan QA = Spot-Check",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Peran Spot-Check Lapanga</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Kunjungan inspeksi mendadak tanpa pemberitahuan sebelumnya untuk memverifikasi pelaksanaan pencacahan di lapangan sesuai SOP adalah Spot-Check.</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Inspeksi mendadak ke lokasi cacah tanpa pemberitahuan = Spot-Check!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kegiatan QA = Spot-Check",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Peran Spot-Check Lapanga</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Kunjungan inspeksi mendadak tanpa pemberitahuan sebelumnya untuk memverifikasi pelaksanaan pencacahan di lapangan sesuai SOP adalah Spot-Check.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Pilot Survey</div></div><div class='text-xs text-[var(--muted-foreground)]'>Pilot survey dilakukan sebelum pencacahan penuh (Fase 3 Build).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Post-Enumeration Survey</div></div><div class='text-xs text-[var(--muted-foreground)]'>PES dilakukan setelah seluruh sensus selesai.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Cognitive Interviewing</div></div><div class='text-xs text-[var(--muted-foreground)]'>Cognitive interviewing adalah pre-testing pemahaman kuesioner.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Spot-Check</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! Spot-check mendeteksi penyimpangan operasional dan mencegah kecurangan sejak dini.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Post-Stratification</div></div><div class='text-xs text-[var(--muted-foreground)]'>Post-stratification adalah kalibrasi bobot di Fase Process.</div></div></div>"
  },
  {
    "babId": "proses_03",
    "babCode": "KK 3",
    "babTitle": "Pengumpulan Data Lapangan, Moda Pencacahan & Quality Assurance",
    "sub": "PROSES",
    "id": "MP_P3_08",
    "topic": "Hitungan Dual System Estimation (PES)",
    "stem": "Pada evaluasi pasca-sensus suatu blok sampel, Sensus mencatat <strong>N<sub>1</sub> = 1.140 penduduk</strong>, <em>Post-Enumeration Survey</em> (PES) independen mencatat <strong>N<sub>2</sub> = 1.000 penduduk</strong>, dan hasil pencocokan menemukan <strong>M = 950 penduduk</strong> tercatat di keduanya. Menggunakan <em>Dual System Estimation</em>, berapakah estimasi populasi sebenarnya dan persentase <strong>undercount</strong> sensus tersebut?",
    "options": [
      {
        "key": "A",
        "text": "1.190 penduduk; undercount 4,2%"
      },
      {
        "key": "B",
        "text": "1.200 penduduk; undercount 16,7%"
      },
      {
        "key": "C",
        "text": "1.140 penduduk; undercount 0%"
      },
      {
        "key": "D",
        "text": "2.140 penduduk; undercount 46,7%"
      },
      {
        "key": "E",
        "text": "1.200 penduduk; undercount 5,0%"
      }
    ],
    "answer": "E",
    "humanSummary": "N̂ = (1.140 × 1.000) / 950 = 1,2 × 1.000 = 1.200 penduduk. Undercount sensus = (1.200 − 1.140) / 1.200 = 60 / 1.200 = 5,0%!",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Data DSE",
                  "why": "N₁ = 1.140; N₂ = 1.000; M = 950"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Hitung N̂",
                  "why": "N̂ = (1.140 × 1.000) / 950 = (114 / 95) × 1.000 = 1,2 × 1.000 = 1.200"
                },
                {
                  "eq": "Hitung Undercount Sensus",
                  "why": "(1.200 − 1.140) / 1.200 × 100% = 60 / 1.200 × 100% = 5,0%"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi E",
              "color": "green",
              "lines": [
                {
                  "eq": "N̂ = 1.200 penduduk; undercount = 5,0%",
                  "why": "Kunci sahih: Opsi E"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Hitungan Dual System Est</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>N̂ = (1.140 × 1.000) / 950 = 1,2 × 1.000 = 1.200 penduduk. Undercount sensus = (1.200 − 1.140) / 1.200 = 60 / 1.200 = 5,0%!</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "1140 ÷ 950 = 1,2 → × 1.000 = 1.200! Selisih 1.200 − 1.140 = 60 → 60/1.200 = 5,0%!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "N̂ = 1.200 penduduk; undercount = 5,0%",
                  "why": "Opsi E ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Hitungan Dual System Est</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>N̂ = (1.140 × 1.000) / 950 = 1,2 × 1.000 = 1.200 penduduk. Undercount sensus = (1.200 − 1.140) / 1.200 = 60 / 1.200 = 5,0%!</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>1.190 penduduk; undercount 4,2%</div></div><div class='text-xs text-[var(--muted-foreground)]'>1.190 adalah gabungan N₁+N₂−M, belum memperhitungkan 10 orang yang terlewat di keduanya.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>1.200 penduduk; undercount 16,7%</div></div><div class='text-xs text-[var(--muted-foreground)]'>16,7% adalah undercount milik PES (200/1.200), bukan milik Sensus (60/1.200)!</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>1.140 penduduk; undercount 0%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; PES menemukan 50 orang yang tidak tercatat di Sensus.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>2.140 penduduk; undercount 46,7%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah menjumlahkan N₁+N₂ mentah tanpa membuang irisan M.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>E &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>1.200 penduduk; undercount 5,0%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! Estimasi populasi 1.200 dan tingkat undercount sensus sebesar 5,0%.</div></div></div>"
  },
  {
    "babId": "proses_03",
    "babCode": "KK 3",
    "babTitle": "Pengumpulan Data Lapangan, Moda Pencacahan & Quality Assurance",
    "sub": "PROSES",
    "id": "MP_P3_09",
    "topic": "Hitungan Non-Response Bias",
    "stem": "Survei pengeluaran rumah tangga di kota X (500 unit eligible) mencatat <em>Response Rate</em> <strong>80%</strong> dengan rata-rata pengeluaran responden sebesar <strong>Rp4,5 juta</strong>. Jika 20% rumah tangga non-responden sebenarnya memiliki rata-rata pengeluaran <strong>Rp7,0 juta</strong>, berapakah besar <strong>Non-Response Bias</strong> pada estimasi rata-rata pengeluaran kota tanpa koreksi?",
    "options": [
      {
        "key": "A",
        "text": "Underestimate sebesar Rp500 ribu"
      },
      {
        "key": "B",
        "text": "Overestimate sebesar Rp500 ribu"
      },
      {
        "key": "C",
        "text": "Underestimate sebesar Rp2,5 juta"
      },
      {
        "key": "D",
        "text": "Underestimate sebesar Rp2,0 juta"
      },
      {
        "key": "E",
        "text": "Tidak ada bias karena Response Rate sudah mencapai 80%"
      }
    ],
    "answer": "A",
    "humanSummary": "Mean sebenarnya = 0,80(4,5) + 0,20(7,0) = 3,6 + 1,4 = Rp5,0 juta. Estimasi responden Rp4,5 juta → Bias = 4,5 − 5,0 = −Rp0,5 juta (underestimate Rp500 ribu)!",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Responden (80%)",
                  "why": "ȳ_R = Rp4,5 juta"
                },
                {
                  "eq": "Non-responden (20%)",
                  "why": "ȳ_NR = Rp7,0 juta"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Hitung Bias NR",
                  "why": "Bias = W_NR × (ȳ_R − ȳ_NR) = 0,20 × (4,5 − 7,0) = 0,20 × (−2,5) = −Rp0,5 juta (underestimate Rp500 ribu)"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Underestimate sebesar Rp500 ribu",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Hitungan Non-Response Bi</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Mean sebenarnya = 0,80(4,5) + 0,20(7,0) = 3,6 + 1,4 = Rp5,0 juta. Estimasi responden Rp4,5 juta → Bias = 4,5 − 5,0 = −Rp0,5 juta (underestimate Rp500 ribu)!</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Bias NR = 0,20 × (4,5 − 7,0) = −0,5 juta = Underestimate Rp500 ribu!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Underestimate sebesar Rp500 ribu",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Hitungan Non-Response Bi</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Mean sebenarnya = 0,80(4,5) + 0,20(7,0) = 3,6 + 1,4 = Rp5,0 juta. Estimasi responden Rp4,5 juta → Bias = 4,5 − 5,0 = −Rp0,5 juta (underestimate Rp500 ribu)!</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Underestimate sebesar Rp500 ribu</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! Estimasi Rp4,5 juta lebih rendah Rp500 ribu dari rata-rata populasi sebenarnya Rp5,0 juta.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Overestimate sebesar Rp500 ribu</div></div><div class='text-xs text-[var(--muted-foreground)]'>Arah terbalik; rumah tangga berpengeluaran tinggi (Rp7 juta) tidak merespons sehingga hasil survei terlalu rendah.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Underestimate sebesar Rp2,5 juta</div></div><div class='text-xs text-[var(--muted-foreground)]'>Rp2,5 juta adalah selisih mentah (7,0 − 4,5) sebelum dikalikan proporsi non-responden 20%.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Underestimate sebesar Rp2,0 juta</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah memakai proporsi 80% × 2,5 = Rp2,0 juta.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Tidak ada bias karena Response Rate sudah mencapai 80%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Response rate 80% tetap menyisakan bias Rp500 ribu karena 20% non-responden berbeda tajam.</div></div></div>"
  },
  {
    "babId": "proses_03",
    "babCode": "KK 3",
    "babTitle": "Pengumpulan Data Lapangan, Moda Pencacahan & Quality Assurance",
    "sub": "PROSES",
    "id": "MP_P3_10",
    "topic": "Strategi Sah Meningkatkan Response Rate",
    "stem": "Pada pekan pertama pencacahan survei rumah tangga di kawasan apartemen kelas menengah-atas, banyak penghuni sulit ditemui pada jam kerja dan enggan membuka pintu. Strategi lapangan paling tepat dan <strong>sahih secara metodologis</strong> untuk meningkatkan <em>Response Rate</em> adalah...",
    "options": [
      {
        "key": "A",
        "text": "Mengganti unit apartemen yang sulit ditemui dengan rumah tangga di perkampungan sekitar yang lebih ramah"
      },
      {
        "key": "B",
        "text": "Mengirim surat pemberitahuan resmi (advance letter) melalui pengelola gedung, menjadwalkan ulang kunjungan (callback) pada sore/akhir pekan, dan menegaskan jaminan kerahasiaan Pasal 21 UU 16/1997"
      },
      {
        "key": "C",
        "text": "Mengisi sendiri kuesioner penghuni apartemen berdasarkan perkiraan petugas keamanan gedung"
      },
      {
        "key": "D",
        "text": "Menghapus seluruh blok apartemen dari penyebut dengan melabelinya sebagai bangunan kosong"
      },
      {
        "key": "E",
        "text": "Memaksa responden menjawab di tempat tanpa penjelasan tujuan survei"
      }
    ],
    "answer": "B",
    "humanSummary": "Meningkatkan Response Rate secara sahih dilakukan melalui advance letter, koordinasi pengelola, callback di luar jam kerja/akhir pekan, opsi mixed-mode/janji temu, dan jaminan kerahasiaan UU 16/1997.",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Masalah",
                  "why": "Sulit ditemui pada jam kerja (not-at-home) & kekhawatiran privasi di apartemen"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Solusi sahih BPS",
                  "why": "Advance letter resmi + izin pengelola + penjadwalan callback sore/akhir pekan + jaminan kerahasiaan Pasal 21 UU 16/1997"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Advance letter + callback sore/akhir pekan + jaminan kerahasiaan UU 16/1997",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Strategi Sah Meningkatka</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Meningkatkan Response Rate secara sahih dilakukan melalui advance letter, koordinasi pengelola, callback di luar jam kerja/akhir pekan, opsi mixed-mode/janji temu, dan jaminan kerahasiaan UU 16/1997.</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Jangan pernah ganti sampel dengan tetangga/kampung sebelah atau palsukan non-eligible! Obatnya = Advance letter + Callback + Jaminan Kerahasiaan!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Advance letter + callback sore/akhir pekan + jaminan kerahasiaan UU 16/1997",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Strategi Sah Meningkatka</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Meningkatkan Response Rate secara sahih dilakukan melalui advance letter, koordinasi pengelola, callback di luar jam kerja/akhir pekan, opsi mixed-mode/janji temu, dan jaminan kerahasiaan UU 16/1997.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Mengganti unit apartemen yang sulit ditemui dengan rumah tangga di perkampungan sekitar yang lebih ramah</div></div><div class='text-xs text-[var(--muted-foreground)]'>Penggantian sampel lintas karakteristik menghancurkan desain probabilitas dan memicu bias seleksi parah.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Mengirim surat pemberitahuan resmi (advance letter) melalui pengelola gedung, menjadwalkan ulang kunjungan (callback) pada sore/akhir pekan, dan menegaskan jaminan kerahasiaan Pasal 21 UU 16/1997</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! Seluruh langkah tersebut merupakan praktik baku peningkatan response rate tanpa merusak validitas probabilitas.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Mengisi sendiri kuesioner penghuni apartemen berdasarkan perkiraan petugas keamanan gedung</div></div><div class='text-xs text-[var(--muted-foreground)]'>Mengisi sendiri dari tebakan satpam adalah bentuk fabrikasi/proxy tidak sah.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Menghapus seluruh blok apartemen dari penyebut dengan melabelinya sebagai bangunan kosong</div></div><div class='text-xs text-[var(--muted-foreground)]'>Melabeli unit berpenghuni sebagai 'kosong' adalah manipulasi angka Response Rate.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Memaksa responden menjawab di tempat tanpa penjelasan tujuan survei</div></div><div class='text-xs text-[var(--muted-foreground)]'>Melanggar etika pendataan dan justru memicu penolakan keras.</div></div></div>"
  },
  {
    "babId": "proses_04",
    "babCode": "KK 4",
    "babTitle": "Pengolahan Data, Validasi, Imputasi, Penimbangan & Klasifikasi Baku",
    "sub": "PROSES",
    "id": "MP_P4_01",
    "topic": "Range Check pada Validasi Data",
    "stem": "Saat proses perekaman data survei kesehatan, sistem validasi otomatis langsung menolak entri <strong>'umur = 185 tahun'</strong> dan <strong>'jumlah jam kerja seminggu = 210 jam'</strong> karena melampaui batas nilai wajar maksimum masing-masing variabel tersebut. Jenis validasi otomatis yang bekerja adalah...",
    "options": [
      {
        "key": "A",
        "text": "Skip / Routing Check"
      },
      {
        "key": "B",
        "text": "Consistency Check antar-variabel"
      },
      {
        "key": "C",
        "text": "Post-Stratification Check"
      },
      {
        "key": "D",
        "text": "Range Check"
      },
      {
        "key": "E",
        "text": "Duplication Check"
      }
    ],
    "answer": "D",
    "humanSummary": "Memeriksa apakah nilai SATU variabel tunggal berada di dalam batas minimum–maksimum yang logis (mis. umur 0–120, jam kerja/minggu ≤ 168 jam) adalah Range Check.",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Anomali",
                  "why": "Umur 185 (>120) dan jam kerja 210 (>168 jam total dalam seminggu)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Identifikasi validasi",
                  "why": "Pemeriksaan batas bawah/atas pada satu variabel tunggal = Range Check"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "Jenis validasi = Range Check",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Range Check pada Validas</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Memeriksa apakah nilai SATU variabel tunggal berada di dalam batas minimum–maksimum yang logis (mis. umur 0–120, jam kerja/minggu ≤ 168 jam) adalah Range Check.</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "1 variabel melampaui batas logis min–maks (umur 185, jam kerja > 168 jam/minggu) = RANGE Check!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Jenis validasi = Range Check",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Range Check pada Validas</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Memeriksa apakah nilai SATU variabel tunggal berada di dalam batas minimum–maksimum yang logis (mis. umur 0–120, jam kerja/minggu ≤ 168 jam) adalah Range Check.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Skip / Routing Check</div></div><div class='text-xs text-[var(--muted-foreground)]'>Skip check memeriksa kesesuaian alur lompatan dari pertanyaan filter.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Consistency Check antar-variabel</div></div><div class='text-xs text-[var(--muted-foreground)]'>Consistency check membandingkan kecocokan logis antar DUA variabel atau lebih.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Post-Stratification Check</div></div><div class='text-xs text-[var(--muted-foreground)]'>Post-stratification adalah kalibrasi bobot, bukan aturan validasi isian tunggal.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Range Check</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! Range check menangkap nilai mustahil yang berada di luar rentang sahih satu variabel.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Duplication Check</div></div><div class='text-xs text-[var(--muted-foreground)]'>Duplication check mendeteksi nomor identitas/baris yang tercatat ganda.</div></div></div>"
  },
  {
    "babId": "proses_04",
    "babCode": "KK 4",
    "babTitle": "Pengolahan Data, Validasi, Imputasi, Penimbangan & Klasifikasi Baku",
    "sub": "PROSES",
    "id": "MP_P4_02",
    "topic": "Outlier Ringan vs Outlier Ekstrem (IQR)",
    "stem": "Distribusi biaya logistik per pengiriman (dalam ribu rupiah) memiliki kuartil <strong>Q<sub>1</sub> = 24</strong> dan <strong>Q<sub>3</sub> = 44</strong>. Menurut kaidah pagar Tukey, nilai di atas Q<sub>3</sub> + 1,5&times;IQR adalah <em>mild outlier</em>, sedangkan di atas <strong>Q<sub>3</sub> + 3&times;IQR</strong> adalah <strong>extreme outlier</strong>. Manakah nilai berikut yang sudah tergolong <strong>extreme outlier</strong>?",
    "options": [
      {
        "key": "A",
        "text": "65"
      },
      {
        "key": "B",
        "text": "74"
      },
      {
        "key": "C",
        "text": "85"
      },
      {
        "key": "D",
        "text": "100"
      },
      {
        "key": "E",
        "text": "110"
      }
    ],
    "answer": "E",
    "humanSummary": "IQR = 44 − 24 = 20. Batas mild outlier atas = 44 + 1,5(20) = 74. Batas extreme outlier atas = 44 + 3(20) = 44 + 60 = 104. Hanya nilai 110 (> 104) yang termasuk extreme outlier!",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Diketahui",
                  "why": "Q₁ = 24; Q₃ = 44 → IQR = 44 − 24 = 20"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Batas mild outlier",
                  "why": "44 + 1,5(20) = 74"
                },
                {
                  "eq": "Batas extreme outlier",
                  "why": "44 + 3(20) = 44 + 60 = 104 → cek opsi: hanya 110 > 104!"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi E",
              "color": "green",
              "lines": [
                {
                  "eq": "Extreme outlier = 110 (melewati batas 104)",
                  "why": "Kunci sahih: Opsi E"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Outlier Ringan vs Outlie</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>IQR = 44 − 24 = 20. Batas mild outlier atas = 44 + 1,5(20) = 74. Batas extreme outlier atas = 44 + 3(20) = 44 + 60 = 104. Hanya nilai 110 (> 104) yang termasuk extreme outlier!</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "IQR = 20 → Extreme fence = Q₃ + 3(20) = 44 + 60 = 104! Cari opsi > 104 → 110!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Extreme outlier = 110 (melewati batas 104)",
                  "why": "Opsi E ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Outlier Ringan vs Outlie</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>IQR = 44 − 24 = 20. Batas mild outlier atas = 44 + 1,5(20) = 74. Batas extreme outlier atas = 44 + 3(20) = 44 + 60 = 104. Hanya nilai 110 (> 104) yang termasuk extreme outlier!</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>65</div></div><div class='text-xs text-[var(--muted-foreground)]'>65 masih di dalam rentang normal (≤ 74).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>74</div></div><div class='text-xs text-[var(--muted-foreground)]'>74 tepat pada batas atas pagar mild outlier.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>85</div></div><div class='text-xs text-[var(--muted-foreground)]'>85 hanya mild outlier (antara 74 dan 104).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>100</div></div><div class='text-xs text-[var(--muted-foreground)]'>100 masih mild outlier karena belum melewati 104.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>E &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>110</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! 110 > 104 sehingga masuk kategori extreme outlier.</div></div></div>"
  },
  {
    "babId": "proses_04",
    "babCode": "KK 4",
    "babTitle": "Pengolahan Data, Validasi, Imputasi, Penimbangan & Klasifikasi Baku",
    "sub": "PROSES",
    "id": "MP_P4_03",
    "topic": "Deteksi Outlier Bawah dengan Z-Score",
    "stem": "Data produktivitas padi (kuintal/hektare) suatu kabupaten berdistribusi mendekati simetris dengan rata-rata <strong>x&#772; = 120</strong> dan simpangan baku <strong>s = 15</strong>. Satu petak ubinan mencatat angka <strong>69</strong>. Nilai Z-score petak tersebut serta status deteksinya terhadap ambang |Z| &gt; 3 adalah...",
    "options": [
      {
        "key": "A",
        "text": "Z = &minus;3,4; terdeteksi sebagai kandidat outlier bawah yang perlu diverifikasi"
      },
      {
        "key": "B",
        "text": "Z = +3,4; terdeteksi sebagai kandidat outlier atas"
      },
      {
        "key": "C",
        "text": "Z = &minus;2,4; masih dalam rentang normal"
      },
      {
        "key": "D",
        "text": "Z = &minus;4,6; terdeteksi sebagai kandidat outlier bawah"
      },
      {
        "key": "E",
        "text": "Z = &minus;3,4; langsung dibuang tanpa perlu cek dokumen ubinan"
      }
    ],
    "answer": "A",
    "humanSummary": "Z = (69 − 120) / 15 = −51 / 15 = −3,4. Karena |−3,4| = 3,4 > 3 dan bertanda negatif, terdeteksi sebagai kandidat outlier bawah yang wajib diverifikasi terlebih dahulu!",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Diketahui",
                  "why": "x = 69; x̄ = 120; s = 15"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Hitung Z-score",
                  "why": "Z = (69 − 120) / 15 = −51 / 15 = −3,4"
                },
                {
                  "eq": "Status & SOP",
                  "why": "|Z| = 3,4 > 3 (negatif → outlier bawah) → verifikasi catatan lapangan (bisa gagal panen nyata atau salah timbang!)"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Z = −3,4 → kandidat outlier bawah, wajib diverifikasi",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Deteksi Outlier Bawah de</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Z = (69 − 120) / 15 = −51 / 15 = −3,4. Karena |−3,4| = 3,4 > 3 dan bertanda negatif, terdeteksi sebagai kandidat outlier bawah yang wajib diverifikasi terlebih dahulu!</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "(69 − 120)/15 = −51/15 = −3,4! Karena < −3 → kandidat outlier bawah + wajib VERIFIKASI (jangan langsung buang)!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Z = −3,4 → kandidat outlier bawah, wajib diverifikasi",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Deteksi Outlier Bawah de</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Z = (69 − 120) / 15 = −51 / 15 = −3,4. Karena |−3,4| = 3,4 > 3 dan bertanda negatif, terdeteksi sebagai kandidat outlier bawah yang wajib diverifikasi terlebih dahulu!</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Z = &minus;3,4; terdeteksi sebagai kandidat outlier bawah yang perlu diverifikasi</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! Z = −3,4 mengindikasikan outlier bawah dan harus diverifikasi (misal cek apakah terjadi puso/serangan hama atau salah input).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Z = +3,4; terdeteksi sebagai kandidat outlier atas</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tanda salah; 69 berada di bawah rata-rata 120 sehingga Z negatif.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Z = &minus;2,4; masih dalam rentang normal</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah hitung aritmetika; −51/15 = −3,4 bukan −2,4.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Z = &minus;4,6; terdeteksi sebagai kandidat outlier bawah</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah hitung aritmetika.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Z = &minus;3,4; langsung dibuang tanpa perlu cek dokumen ubinan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Nilai Z benar −3,4, tetapi membuang langsung tanpa verifikasi melanggar SOP pengolahan data.</div></div></div>"
  },
  {
    "babId": "proses_04",
    "babCode": "KK 4",
    "babTitle": "Pengolahan Data, Validasi, Imputasi, Penimbangan & Klasifikasi Baku",
    "sub": "PROSES",
    "id": "MP_P4_04",
    "topic": "Mekanisme Missing Data: MCAR",
    "stem": "Dalam pemindaian (<em>scanning</em>) 2.000 dokumen kuesioner kertas, terjadi gangguan mekanis sesaat pada mesin pemindai yang menyebabkan <strong>40 lembar kuesioner tersangkut dan rusak</strong> secara acak murni tanpa kaitan sedikit pun dengan lokasi, pendapatan, atau karakteristik responden. Menurut taksonomi Little & Rubin, mekanisme data hilang ini adalah...",
    "options": [
      {
        "key": "A",
        "text": "MAR (Missing at Random)"
      },
      {
        "key": "B",
        "text": "MCAR (Missing Completely at Random)"
      },
      {
        "key": "C",
        "text": "MNAR (Missing Not at Random)"
      },
      {
        "key": "D",
        "text": "Systematic Missingness"
      },
      {
        "key": "E",
        "text": "Structural Missingness"
      }
    ],
    "answer": "B",
    "humanSummary": "Gangguan mekanis acak murni yang tidak bergantung baik pada variabel teramati maupun pada nilai yang hilang itu sendiri = MCAR (Missing Completely at Random).",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Penyebab hilang",
                  "why": "Kerusakan mekanis mesin pemindai secara kebetulan murni"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Cek Little & Rubin",
                  "why": "Tidak terkait variabel lain (bukan MAR) dan tidak terkait nilai hilang itu sendiri (bukan MNAR) → MCAR!"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Mekanisme data hilang = MCAR",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Mekanisme Missing Data: </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Gangguan mekanis acak murni yang tidak bergantung baik pada variabel teramati maupun pada nilai yang hilang itu sendiri = MCAR (Missing Completely at Random).</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Hilang karena musibah/kerusakan acak murni (mesin macet, kertas ketumpahan kopi acak) = MCAR!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Mekanisme data hilang = MCAR",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Mekanisme Missing Data: </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Gangguan mekanis acak murni yang tidak bergantung baik pada variabel teramati maupun pada nilai yang hilang itu sendiri = MCAR (Missing Completely at Random).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>MAR (Missing at Random)</div></div><div class='text-xs text-[var(--muted-foreground)]'>MAR terjadi bila peluang hilang bergantung pada variabel teramati lain (mis. umur/wilayah).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>MCAR (Missing Completely at Random)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! Kejadian acak murni tanpa ketergantungan pada data apa pun adalah definisi MCAR.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>MNAR (Missing Not at Random)</div></div><div class='text-xs text-[var(--muted-foreground)]'>MNAR terjadi bila peluang hilang bergantung pada nilai variabel yang hilang itu sendiri.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Systematic Missingness</div></div><div class='text-xs text-[var(--muted-foreground)]'>Hilangnya data tidak sistematis terhadap karakteristik responden.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Structural Missingness</div></div><div class='text-xs text-[var(--muted-foreground)]'>Structural missingness terjadi karena aturan lompatan (mis. pertanyaan kehamilan pada responden laki-laki).</div></div></div>"
  },
  {
    "babId": "proses_04",
    "babCode": "KK 4",
    "babTitle": "Pengolahan Data, Validasi, Imputasi, Penimbangan & Klasifikasi Baku",
    "sub": "PROSES",
    "id": "MP_P4_05",
    "topic": "Cold-Deck Imputation",
    "stem": "Pada pengolahan Survei Industri Tahunan 2026, rincian nilai bahan baku milik Perusahaan M kosong. Karena Perusahaan M merupakan responden panel yang juga dicacah pada tahun sebelumnya, petugas mengisi nilai kosong tersebut menggunakan data dari <strong>hasil Survei Industri tahun 2025</strong> (sumber eksternal/periode terdahulu yang telah tersimpan). Metode ini disebut...",
    "options": [
      {
        "key": "A",
        "text": "Hot-Deck Imputation"
      },
      {
        "key": "B",
        "text": "Mean Imputation"
      },
      {
        "key": "C",
        "text": "Cold-Deck Imputation"
      },
      {
        "key": "D",
        "text": "Multiple Imputation"
      },
      {
        "key": "E",
        "text": "Pairwise Deletion"
      }
    ],
    "answer": "C",
    "humanSummary": "Mengambil nilai donor dari sumber eksternal atau survei periode sebelumnya ('dingin'/tidak berasal dari survei berjalan) adalah Cold-Deck Imputation.",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Sumber nilai pengganti",
                  "why": "Survei Industri tahun 2025 (periode lalu / file historis eksternal)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Identifikasi metode",
                  "why": "Donor dari file eksternal/survei periode lalu = Cold-Deck Imputation"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Metode imputasi = Cold-Deck Imputation",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Cold-Deck Imputation</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Mengambil nilai donor dari sumber eksternal atau survei periode sebelumnya ('dingin'/tidak berasal dari survei berjalan) adalah Cold-Deck Imputation.</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Donor dari survei SEKARANG = Hot-Deck; Donor dari survei TAHUN LALU / sumber eksternal = COLD-Deck!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Metode imputasi = Cold-Deck Imputation",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Cold-Deck Imputation</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Mengambil nilai donor dari sumber eksternal atau survei periode sebelumnya ('dingin'/tidak berasal dari survei berjalan) adalah Cold-Deck Imputation.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Hot-Deck Imputation</div></div><div class='text-xs text-[var(--muted-foreground)]'>Hot-Deck mengambil nilai donor dari responden lain pada survei yang sedang berjalan saat ini.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Mean Imputation</div></div><div class='text-xs text-[var(--muted-foreground)]'>Mean imputation menggunakan rata-rata variabel survei berjalan.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Cold-Deck Imputation</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! Pemanfaatan nilai donor dari survei periode sebelumnya/eksternal adalah Cold-Deck Imputation.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Multiple Imputation</div></div><div class='text-xs text-[var(--muted-foreground)]'>Multiple imputation membangkitkan m dataset terimputasi secara stokastik.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Pairwise Deletion</div></div><div class='text-xs text-[var(--muted-foreground)]'>Pairwise deletion tidak mengimputasi, melainkan mengecualikan kasus kosong per pasangan analisis.</div></div></div>"
  },
  {
    "babId": "proses_04",
    "babCode": "KK 4",
    "babTitle": "Pengolahan Data, Validasi, Imputasi, Penimbangan & Klasifikasi Baku",
    "sub": "PROSES",
    "id": "MP_P4_06",
    "topic": "Stochastic vs Deterministic Regression Imputation",
    "stem": "Ketika mengimputasi data pendapatan yang hilang menggunakan model regresi (berdasarkan pendidikan dan jam kerja), mengapa metode <strong>Stochastic Regression Imputation</strong> (menambahkan komponen galat acak &epsilon; pada nilai prediksi) lebih dianjurkan daripada <em>Deterministic Regression Imputation</em>?",
    "options": [
      {
        "key": "A",
        "text": "Karena stochastic regression membuat seluruh data jatuh persis di garis lurus regresi sehingga R&sup2; = 1"
      },
      {
        "key": "B",
        "text": "Karena deterministic regression tidak memerlukan variabel prediktor"
      },
      {
        "key": "C",
        "text": "Karena stochastic regression selalu menghapus seluruh outlier secara otomatis"
      },
      {
        "key": "D",
        "text": "Karena penambahan komponen galat acak mencegah penyusutan varians secara artifisial dan mencegah penggelembungan korelasi/R&sup2; semu"
      },
      {
        "key": "E",
        "text": "Karena stochastic regression tidak memerlukan data lengkap pada variabel prediktor"
      }
    ],
    "answer": "D",
    "humanSummary": "Pada regresi deterministik, semua nilai imputasi menempel persis di garis prediksi (residual = 0) sehingga varians menyusut dan korelasi/R² menggelembung semu; menambahkan galat acak (stochastic) memulihkan sebaran alami data!",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Deterministic Regression",
                  "why": "ŷ_i = b₀ + b₁x_i (residual = 0 → terlalu rapi di garis → varians ciut & R² membengkak palsu)"
                },
                {
                  "eq": "Stochastic Regression",
                  "why": "ŷ_i = b₀ + b₁x_i + e_i (e_i acak dari distribusi residual → menjaga varians & korelasi alami!)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Kesimpulan",
                  "why": "Stochastic regression mencegah penyusutan varians & inflasi korelasi/R² semu"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "Mencegah penyusutan varians artifisial & inflasi korelasi/R² semu",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Stochastic vs Determinis</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada regresi deterministik, semua nilai imputasi menempel persis di garis prediksi (residual = 0) sehingga varians menyusut dan korelasi/R² menggelembung semu; menambahkan galat acak (stochastic) memulihkan sebaran alami data!</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Regresi polos = semua titik nempel di garis (varians ciut, R² palsu tinggi) → tambah galat acak (Stochastic) biar varians natural!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Mencegah penyusutan varians artifisial & inflasi korelasi/R² semu",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Stochastic vs Determinis</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada regresi deterministik, semua nilai imputasi menempel persis di garis prediksi (residual = 0) sehingga varians menyusut dan korelasi/R² menggelembung semu; menambahkan galat acak (stochastic) memulihkan sebaran alami data!</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Karena stochastic regression membuat seluruh data jatuh persis di garis lurus regresi sehingga R&sup2; = 1</div></div><div class='text-xs text-[var(--muted-foreground)]'>Justru kebalikannya: menempel persis di garis lurus adalah kelemahan deterministic regression.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Karena deterministic regression tidak memerlukan variabel prediktor</div></div><div class='text-xs text-[var(--muted-foreground)]'>Kedua metode regresi sama-sama membutuhkan variabel prediktor.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Karena stochastic regression selalu menghapus seluruh outlier secara otomatis</div></div><div class='text-xs text-[var(--muted-foreground)]'>Stochastic regression adalah metode imputasi, bukan penghapusan outlier.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Karena penambahan komponen galat acak mencegah penyusutan varians secara artifisial dan mencegah penggelembungan korelasi/R&sup2; semu</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! Menambahkan noise/residual acak mempertahankan momen kedua (varians dan korelasi) dari distribusi asli.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Karena stochastic regression tidak memerlukan data lengkap pada variabel prediktor</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tetap membutuhkan nilai variabel prediktor untuk menghitung bagian prediksi b₀ + b₁x_i.</div></div></div>"
  },
  {
    "babId": "proses_04",
    "babCode": "KK 4",
    "babTitle": "Pengolahan Data, Validasi, Imputasi, Penimbangan & Klasifikasi Baku",
    "sub": "PROSES",
    "id": "MP_P4_07",
    "topic": "Hitungan Weighting Berantai 3 Lapis",
    "stem": "Pada suatu kelas penimbang survei rumah tangga, diketahui peluang inklusi unit sampel <strong>&pi;<sub>i</sub> = 0,0025</strong>, tingkat respons (<em>Response Rate</em>) di kelas tersebut sebesar <strong>80%</strong>, dan faktor kalibrasi <em>post-stratification</em> terhadap proyeksi penduduk adalah <strong>g = 1,04</strong>. Berapakah <strong>bobot akhir (w<sub>final</sub>)</strong> tiap responden pada kelas tersebut?",
    "options": [
      {
        "key": "A",
        "text": "400"
      },
      {
        "key": "B",
        "text": "416"
      },
      {
        "key": "C",
        "text": "500"
      },
      {
        "key": "D",
        "text": "332,8"
      },
      {
        "key": "E",
        "text": "520"
      }
    ],
    "answer": "E",
    "humanSummary": "Base weight w₀ = 1 / 0,0025 = 400. Koreksi non-respons: w_nr = 400 / 0,80 = 500. Kalibrasi post-stratifikasi: w_final = 500 × 1,04 = 520!",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Tahap 1: Base Weight",
                  "why": "w₀ = 1 / 0,0025 = 10.000 / 25 = 400"
                },
                {
                  "eq": "Tahap 2: NR Adjustment",
                  "why": "w_nr = 400 / 0,80 = 500"
                },
                {
                  "eq": "Tahap 3: Kalibrasi",
                  "why": "w_final = 500 × 1,04 = 520"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Verifikasi cepat",
                  "why": "500 + 4%(500) = 500 + 20 = 520 ✓"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi E",
              "color": "green",
              "lines": [
                {
                  "eq": "Bobot akhir (w_final) = 520",
                  "why": "Kunci sahih: Opsi E"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Hitungan Weighting Beran</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Base weight w₀ = 1 / 0,0025 = 400. Koreksi non-respons: w_nr = 400 / 0,80 = 500. Kalibrasi post-stratifikasi: w_final = 500 × 1,04 = 520!</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "1/0,0025 = 400 → bagi 0,8 = 500 → kali 1,04 = 500 + 20 = 520!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Bobot akhir (w_final) = 520",
                  "why": "Opsi E ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Hitungan Weighting Beran</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Base weight w₀ = 1 / 0,0025 = 400. Koreksi non-respons: w_nr = 400 / 0,80 = 500. Kalibrasi post-stratifikasi: w_final = 500 × 1,04 = 520!</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>400</div></div><div class='text-xs text-[var(--muted-foreground)]'>400 baru sampai tahap base weight (w₀).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>416</div></div><div class='text-xs text-[var(--muted-foreground)]'>416 lupa memasukkan penyesuaian non-respons (400 × 1,04).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>500</div></div><div class='text-xs text-[var(--muted-foreground)]'>500 baru sampai tahap non-response adjustment, belum dikalikan g = 1,04.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>332,8</div></div><div class='text-xs text-[var(--muted-foreground)]'>332,8 salah mengalikan dengan 0,80 (400 × 0,80 × 1,04) alih-alih membagi 0,80.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>E &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>520</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! 400 × (1/0,80) × 1,04 = 520.</div></div></div>"
  },
  {
    "babId": "proses_04",
    "babCode": "KK 4",
    "babTitle": "Pengolahan Data, Validasi, Imputasi, Penimbangan & Klasifikasi Baku",
    "sub": "PROSES",
    "id": "MP_P4_08",
    "topic": "Jebakan KBLI vs KBJI pada Profesi di Perusahaan",
    "stem": "Pak Budi bekerja sebagai pegawai tetap dengan jabatan <strong>Pengemudi Truk Pengangkut Logistik</strong> di sebuah <strong>Perusahaan Pertambangan Batu Bara</strong>. Pada tahap <em>coding</em> Sakernas BPS, pengkodean <strong>KBLI</strong> dan <strong>KBJI</strong> untuk Pak Budi secara berurutan mengacu pada...",
    "options": [
      {
        "key": "A",
        "text": "KBLI: Pertambangan Batu Bara; KBJI: Pengemudi Truk"
      },
      {
        "key": "B",
        "text": "KBLI: Pengangkutan dan Pergudangan; KBJI: Pertambangan Batu Bara"
      },
      {
        "key": "C",
        "text": "KBLI: Pengemudi Truk; KBJI: Pertambangan Batu Bara"
      },
      {
        "key": "D",
        "text": "KBLI: Pengangkutan dan Pergudangan; KBJI: Pengemudi Truk"
      },
      {
        "key": "E",
        "text": "KBLI: Industri Pengolahan; KBJI: Operator Mesin Tambang"
      }
    ],
    "answer": "A",
    "humanSummary": "KBLI mengode LAPANGAN USAHA tempat bekerja (Perusahaan Pertambangan Batu Bara), sedangkan KBJI mengode JABATAN/PROFESI individu Pak Budi (Pengemudi Truk)!",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Institusi tempat bekerja",
                  "why": "Perusahaan Pertambangan Batu Bara → KBLI (Kategori B: Pertambangan dan Penggalian)"
                },
                {
                  "eq": "Pekerjaan/jabatan individu",
                  "why": "Pengemudi Truk → KBJI"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Ingat jebakan FR BPS",
                  "why": "KBLI mengikuti sektor usaha utama perusahaan/unit tempat ia digaji, BUKAN tugas harian individunya!"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "KBLI = Pertambangan Batu Bara; KBJI = Pengemudi Truk",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Jebakan KBLI vs KBJI pad</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>KBLI mengode LAPANGAN USAHA tempat bekerja (Perusahaan Pertambangan Batu Bara), sedangkan KBJI mengode JABATAN/PROFESI individu Pak Budi (Pengemudi Truk)!</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Sopir di perusahaan tambang → KBLI ikut KANTORNYA (Tambang Batu Bara), KBJI ikut PROFESI ORANGNYA (Pengemudi Truk)!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "KBLI = Pertambangan Batu Bara; KBJI = Pengemudi Truk",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Jebakan KBLI vs KBJI pad</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>KBLI mengode LAPANGAN USAHA tempat bekerja (Perusahaan Pertambangan Batu Bara), sedangkan KBJI mengode JABATAN/PROFESI individu Pak Budi (Pengemudi Truk)!</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>KBLI: Pertambangan Batu Bara; KBJI: Pengemudi Truk</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! KBLI memotret sektor institusi (Pertambangan Batu Bara), KBJI memotret profesi individu (Pengemudi Truk).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>KBLI: Pengangkutan dan Pergudangan; KBJI: Pertambangan Batu Bara</div></div><div class='text-xs text-[var(--muted-foreground)]'>Terbalik dan salah kategori KBLI.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>KBLI: Pengemudi Truk; KBJI: Pertambangan Batu Bara</div></div><div class='text-xs text-[var(--muted-foreground)]'>Terbalik total antara KBLI dan KBJI.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>KBLI: Pengangkutan dan Pergudangan; KBJI: Pengemudi Truk</div></div><div class='text-xs text-[var(--muted-foreground)]'>Jebakan klasik! Karena Pak Budi pegawai tetap perusahaan tambang (bukan perusahaan jasa ekspedisi), KBLI-nya tetap Pertambangan Batu Bara.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>KBLI: Industri Pengolahan; KBJI: Operator Mesin Tambang</div></div><div class='text-xs text-[var(--muted-foreground)]'>Keduanya tidak sesuai deskripsi pekerjaan maupun sektor usaha.</div></div></div>"
  },
  {
    "babId": "proses_04",
    "babCode": "KK 4",
    "babTitle": "Pengolahan Data, Validasi, Imputasi, Penimbangan & Klasifikasi Baku",
    "sub": "PROSES",
    "id": "MP_P4_09",
    "topic": "Penerapan Klasifikasi Baku KBKI",
    "stem": "Dalam penyusunan Tabel Penyediaan dan Penggunaan (<em>Supply and Use Tables</em>) serta Survei Harga Produsen, BPS mengklasifikasikan produk barang dan jasa yang dihasilkan perekonomian seperti <em>\"Beras Medium\"</em>, <em>\"Minyak Kelapa Sawit Mentah (CPO)\"</em>, dan <em>\"Jasa Angkutan Kereta Api\"</em> berdasarkan standar internasional CPC (<em>Central Product Classification</em>). Klasifikasi baku BPS tersebut adalah...",
    "options": [
      {
        "key": "A",
        "text": "KBLI"
      },
      {
        "key": "B",
        "text": "KBKI (Klasifikasi Baku Komoditas Indonesia)"
      },
      {
        "key": "C",
        "text": "KBJI"
      },
      {
        "key": "D",
        "text": "MFD (Master File Desa)"
      },
      {
        "key": "E",
        "text": "ISCO"
      }
    ],
    "answer": "B",
    "humanSummary": "Klasifikasi baku produk barang dan jasa di Indonesia yang mengacu pada standar internasional CPC (Central Product Classification) adalah KBKI (Klasifikasi Baku Komoditas Indonesia).",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Objek dikode",
                  "why": "Produk barang & jasa (Beras, CPO, Jasa Kereta Api)"
                },
                {
                  "eq": "Rujukan internasional",
                  "why": "CPC (Central Product Classification)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Padanan BPS",
                  "why": "CPC → KBKI (Klasifikasi Baku Komoditas Indonesia)"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Klasifikasi baku = KBKI",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Penerapan Klasifikasi Ba</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Klasifikasi baku produk barang dan jasa di Indonesia yang mengacu pada standar internasional CPC (Central Product Classification) adalah KBKI (Klasifikasi Baku Komoditas Indonesia).</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Barang & Jasa (CPC) = KB[K]I (Komoditas)! Ingat trio: ISIC→KBLI, ISCO→KBJI, CPC→KBKI!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Klasifikasi baku = KBKI",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Penerapan Klasifikasi Ba</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Klasifikasi baku produk barang dan jasa di Indonesia yang mengacu pada standar internasional CPC (Central Product Classification) adalah KBKI (Klasifikasi Baku Komoditas Indonesia).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>KBLI</div></div><div class='text-xs text-[var(--muted-foreground)]'>KBLI (ISIC) mengklasifikasikan lapangan usaha/kegiatan ekonomi institusi, bukan rincian komoditas.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>KBKI (Klasifikasi Baku Komoditas Indonesia)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! KBKI adalah adaptasi nasional CPC untuk mengode seluruh komoditas barang dan jasa.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>KBJI</div></div><div class='text-xs text-[var(--muted-foreground)]'>KBJI (ISCO) mengklasifikasikan jabatan/profesi pekerja.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>MFD (Master File Desa)</div></div><div class='text-xs text-[var(--muted-foreground)]'>MFD adalah daftar kode wilayah administrasi desa/kelurahan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>ISCO</div></div><div class='text-xs text-[var(--muted-foreground)]'>ISCO adalah standar internasional untuk jabatan (induk dari KBJI).</div></div></div>"
  },
  {
    "babId": "proses_04",
    "babCode": "KK 4",
    "babTitle": "Pengolahan Data, Validasi, Imputasi, Penimbangan & Klasifikasi Baku",
    "sub": "PROSES",
    "id": "MP_P4_10",
    "topic": "GSBPM 5.5 Derive New Variables & Units",
    "stem": "Pada tahap pengolahan Susenas, dari data mentah pengeluaran makanan seminggu terakhir, pengeluaran non-makanan sebulan terakhir, dan jumlah anggota rumah tangga, program komputer menghitung variabel baru yaitu <strong>'Pengeluaran per Kapita Sebulan'</strong> serta <strong>'Kategori Status Kemiskinan Rumah Tangga'</strong>. Menurut GSBPM v5.1, aktivitas ini merupakan sub-proses...",
    "options": [
      {
        "key": "A",
        "text": "5.2 Classify and Code"
      },
      {
        "key": "B",
        "text": "5.4 Edit and Impute"
      },
      {
        "key": "C",
        "text": "5.5 Derive New Variables and Units"
      },
      {
        "key": "D",
        "text": "5.6 Calculate Weights"
      },
      {
        "key": "E",
        "text": "6.4 Apply Disclosure Control"
      }
    ],
    "answer": "C",
    "humanSummary": "Menghitung variabel turunan baru (seperti pengeluaran per kapita sebulan & status miskin) dari variabel mentah yang sudah bersih adalah sub-proses 5.5 Derive New Variables and Units (Fase 5 Process).",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Input mentah",
                  "why": "Pengeluaran makanan 7 hari, non-makanan sebulan, jumlah ART"
                },
                {
                  "eq": "Output baru",
                  "why": "Variabel turunan 'Pengeluaran per Kapita Sebulan' & 'Status Kemiskinan'"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Posisi GSBPM Fase 5",
                  "why": "5.1 Integrate → 5.2 Classify & Code → 5.3 Review & Validate → 5.4 Edit & Impute → 5.5 Derive New Variables & Units → 5.6 Weights → 5.7 Aggregates → 5.8 Finalise"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Sub-proses 5.5 Derive New Variables and Units",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>GSBPM 5.5 Derive New Var</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Menghitung variabel turunan baru (seperti pengeluaran per kapita sebulan & status miskin) dari variabel mentah yang sudah bersih adalah sub-proses 5.5 Derive New Variables and Units (Fase 5 Process).</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Membuat variabel turunan baru (pengeluaran per kapita / status miskin) dari data mentah = 5.5 Derive New Variables!",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Sub-proses 5.5 Derive New Variables and Units",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>GSBPM 5.5 Derive New Var</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Menghitung variabel turunan baru (seperti pengeluaran per kapita sebulan & status miskin) dari variabel mentah yang sudah bersih adalah sub-proses 5.5 Derive New Variables and Units (Fase 5 Process).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>5.2 Classify and Code</div></div><div class='text-xs text-[var(--muted-foreground)]'>5.2 adalah pengkodean teks ke klasifikasi baku seperti KBLI/KBJI.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>5.4 Edit and Impute</div></div><div class='text-xs text-[var(--muted-foreground)]'>5.4 adalah perbaikan data salah dan imputasi data hilang.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>5.5 Derive New Variables and Units</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat! 5.5 Derive New Variables and Units membentuk variabel/unit turunan untuk analisis.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>5.6 Calculate Weights</div></div><div class='text-xs text-[var(--muted-foreground)]'>5.6 adalah penghitungan bobot/penimbang (weighting).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>6.4 Apply Disclosure Control</div></div><div class='text-xs text-[var(--muted-foreground)]'>6.4 adalah penjagaan kerahasiaan data (SDC) di Fase 6 Analyse.</div></div></div>"
  },
  {
    "babId": "proses_01",
    "babCode": "KK 1",
    "babTitle": "Persiapan Statistik & GSBPM 1–3",
    "sub": "PROSES",
    "id": "MP41",
    "topic": "GSBPM Fase 2 (Design) vs Fase 3 (Build)",
    "stem": "Tim metodologi BPS menyusun konsep kuesioner, definisi variabel, serta merancang desain penarikan sampel sebelum aplikasi FASIH mulai diprogram. Aktivitas perancangan tersebut berada pada GSBPM v5.1 fase ...",
    "options": [
      {
        "key": "A",
        "text": "Fase 1 · Specify Needs"
      },
      {
        "key": "B",
        "text": "Fase 2 · Design"
      },
      {
        "key": "C",
        "text": "Fase 3 · Build"
      },
      {
        "key": "D",
        "text": "Fase 4 · Collect"
      },
      {
        "key": "E",
        "text": "Fase 5 · Process"
      }
    ],
    "answer": "B",
    "humanSummary": "Perancangan variabel, kuesioner, kerangka sampel, dan metodologi pengumpulan berada pada GSBPM Fase 2 (Design); pemrograman aplikasi CAPI/FASIH ada di Fase 3 (Build).",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Aktivitas: desain kuesioner, variabel, dan metodologi sampling",
                  "why": "Belum masuk tahap bangun software/uji coba"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "GSBPM 2 (Design) = cetak biru metodologi & kuesioner",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Fase 2 · Design (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>GSBPM Fase 2 (Design) vs F</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Perancangan variabel, kuesioner, kerangka sampel, dan metodologi pengumpulan berada pada GSBPM Fase 2 (Design); pemrograman aplikasi CAPI/FASIH ada di Fase 3 (Build).</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Merancang kuesioner/metodologi = Fase 2 (Design) -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Fase 2 · Design",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>GSBPM Fase 2 (Design) vs F</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Perancangan variabel, kuesioner, kerangka sampel, dan metodologi pengumpulan berada pada GSBPM Fase 2 (Design); pemrograman aplikasi CAPI/FASIH ada di Fase 3 (Build).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Fase 1 · Specify Needs</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Fase 1 adalah identifikasi kebutuhan pengguna data.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Fase 2 · Design</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Desain output, variabel, kuesioner, dan metodologi adalah inti Fase 2 (Design).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Fase 3 · Build</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Fase 3 (Build) adalah membangun instrumen/aplikasi CAPI dan uji coba.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Fase 4 · Collect</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Fase 4 (Collect) adalah memilih sampel, pelatihan, dan pencacahan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Fase 5 · Process</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Fase 5 (Process) adalah editing, coding, imputasi, dan weighting.</div></div></div>"
  },
  {
    "babId": "proses_01",
    "babCode": "KK 1",
    "babTitle": "Persiapan Statistik & GSBPM 1–3",
    "sub": "PROSES",
    "id": "MP42",
    "topic": "Unit Sampel vs Pelaporan vs Observasi",
    "stem": "Pada survei gizi anak, BPS memilih acak 500 Rumah Tangga, mewawancarai Ibu Rumah Tangga, lalu menimbang berat badan seluruh Balita di rumah tangga tersebut. Dalam terminologi survei, 'Balita' berperan sebagai ...",
    "options": [
      {
        "key": "A",
        "text": "Kerangka Sampel"
      },
      {
        "key": "B",
        "text": "Unit Pelaporan (Reporting Unit)"
      },
      {
        "key": "C",
        "text": "Unit Observasi / Analisis"
      },
      {
        "key": "D",
        "text": "Unit Sampling Primer (PSU)"
      },
      {
        "key": "E",
        "text": "Strata Geografis"
      }
    ],
    "answer": "C",
    "humanSummary": "Rumah tangga = Unit Sampel, Ibu = Unit Pelaporan (yang diwawancarai), dan Balita yang diukur berat badannya = Unit Observasi / Analisis.",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "RT = Unit Sampel; Ibu = Unit Pelaporan; Balita = objek yang diukur",
                  "why": "Bedakan 3 peran unit survei"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Objek tempat karakteristik (berat badan) diukur = Unit Observasi/Analisis",
                  "why": "Kunci Opsi C"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Unit Observasi / Analisis (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Unit Sampel vs Pelaporan v</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Rumah tangga = Unit Sampel, Ibu = Unit Pelaporan (yang diwawancarai), dan Balita yang diukur berat badannya = Unit Observasi / Analisis.</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Objek yang diukur langsung datanya = Unit Observasi -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — Unit Observasi / Analisis",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Unit Sampel vs Pelaporan v</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Rumah tangga = Unit Sampel, Ibu = Unit Pelaporan (yang diwawancarai), dan Balita yang diukur berat badannya = Unit Observasi / Analisis.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Kerangka Sampel</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Kerangka sampel adalah daftar seluruh rumah tangga populasi.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Unit Pelaporan (Reporting Unit)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Unit pelaporan adalah Ibu yang menjawab wawancara.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Unit Observasi / Analisis</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Balita adalah objek yang diukur karakteristiknya (Unit Observasi/Analisis).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Unit Sampling Primer (PSU)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. PSU adalah unit tahap pertama pada multistage (mis. blok sensus).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Strata Geografis</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Strata geografis adalah pengelompokan wilayah.</div></div></div>"
  },
  {
    "babId": "proses_01",
    "babCode": "KK 1",
    "babTitle": "Persiapan Statistik & GSBPM 1–3",
    "sub": "PROSES",
    "id": "MP43",
    "topic": "Penyakit Kerangka Sampel (Undercoverage)",
    "stem": "Daftar direktori perusahaan industri yang dipakai sebagai kerangka sampel terakhir diperbarui 5 tahun lalu sehingga puluhan pabrik baru yang berdiri dua tahun terakhir tidak tercantum sama sekali. Kondisi ini menyebabkan galat kerangka berupa ...",
    "options": [
      {
        "key": "A",
        "text": "Overcoverage"
      },
      {
        "key": "B",
        "text": "Undercoverage"
      },
      {
        "key": "C",
        "text": "Duplikasi Frame"
      },
      {
        "key": "D",
        "text": "Non-Response Bias"
      },
      {
        "key": "E",
        "text": "Sampling Variance"
      }
    ],
    "answer": "B",
    "humanSummary": "Unit populasi sasaran yang seharusnya ada namun tidak tercatat di kerangka sampel disebut Undercoverage.",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Pabrik baru (target populasi) hilang dari daftar direktori",
                  "why": "Cakupan frame kurang dari populasi"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Target tidak tercatat di frame → Undercoverage",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Undercoverage (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Penyakit Kerangka Sampel (</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Unit populasi sasaran yang seharusnya ada namun tidak tercatat di kerangka sampel disebut Undercoverage.</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Target populasi tidak masuk daftar frame = Undercoverage -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Undercoverage",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Penyakit Kerangka Sampel (</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Unit populasi sasaran yang seharusnya ada namun tidak tercatat di kerangka sampel disebut Undercoverage.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Overcoverage</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Overcoverage adalah unit tidak layak/tutup yang masih tercatat di frame.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Undercoverage</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Hilangnya pabrik baru dari kerangka sampel adalah Undercoverage.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Duplikasi Frame</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Duplikasi berarti satu pabrik tercatat dua kali.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Non-Response Bias</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Non-response terjadi saat unit terpilih menolak diwawancarai.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Sampling Variance</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Sampling variance adalah variasi acak penarikan sampel.</div></div></div>"
  },
  {
    "babId": "proses_01",
    "babCode": "KK 1",
    "babTitle": "Persiapan Statistik & GSBPM 1–3",
    "sub": "PROSES",
    "id": "MP44",
    "topic": "Pertanyaan Kuesioner Double-Barreled",
    "stem": "Dalam kuesioner evaluasi layanan publik tertulis pertanyaan: 'Apakah petugas BPS ramah dan waktu tunggu pelayanan sudah cepat? (Ya/Tidak)'. Kelemahan desain kuesioner pada pertanyaan tersebut adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Pertanyaan mengarahkan (Leading Question)"
      },
      {
        "key": "B",
        "text": "Pertanyaan berganda (Double-Barreled Question)"
      },
      {
        "key": "C",
        "text": "Pertanyaan terlalu sensitif (Social Desirability)"
      },
      {
        "key": "D",
        "text": "Pertanyaan terbuka tanpa kategori baku"
      },
      {
        "key": "E",
        "text": "Pertanyaan hipotetis jangka panjang"
      }
    ],
    "answer": "B",
    "humanSummary": "Menggabungkan dua isu berbeda ('petugas ramah' DAN 'waktu tunggu cepat') dalam satu pertanyaan Ya/Tidak disebut Double-Barreled Question karena responden bisa setuju satu hal tetapi tidak setuju hal lainnya.",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "2 hal digabung jadi 1: 'ramah' DAN 'waktu tunggu cepat'",
                  "why": "Bingung jawab jika ramah tapi lambat"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "2 pertanyaan dalam 1 item = Double-Barreled Question",
                  "why": "Harus dipecah menjadi 2 pertanyaan terpisah"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Pertanyaan berganda (Double-Barreled Question) (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Pertanyaan Kuesioner Doubl</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Menggabungkan dua isu berbeda ('petugas ramah' DAN 'waktu tunggu cepat') dalam satu pertanyaan Ya/Tidak disebut Double-Barreled Question karena responden bisa setuju satu hal tetapi tidak setuju hal lainnya.</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "2 pertanyaan digabung jadi 1 item = Double-Barreled -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Pertanyaan berganda (Double-Barreled Question)",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Pertanyaan Kuesioner Doubl</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Menggabungkan dua isu berbeda ('petugas ramah' DAN 'waktu tunggu cepat') dalam satu pertanyaan Ya/Tidak disebut Double-Barreled Question karena responden bisa setuju satu hal tetapi tidak setuju hal lainnya.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Pertanyaan mengarahkan (Leading Question)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Leading question menggiring opini ke jawaban tertentu.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Pertanyaan berganda (Double-Barreled Question)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Menggabungkan dua dimensi terpisah dalam satu pertanyaan adalah Double-Barreled.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Pertanyaan terlalu sensitif (Social Desirability)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Topik keramahan/waktu tunggu bukan pertanyaan sensitif pribadi.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Pertanyaan terbuka tanpa kategori baku</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Opsi Ya/Tidak adalah pertanyaan tertutup, bukan terbuka.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Pertanyaan hipotetis jangka panjang</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Ini menanyakan pengalaman nyata, bukan skenario hipotetis.</div></div></div>"
  },
  {
    "babId": "proses_01",
    "babCode": "KK 1",
    "babTitle": "Persiapan Statistik & GSBPM 1–3",
    "sub": "PROSES",
    "id": "MP45",
    "topic": "Validitas vs Reliabilitas Instrumen",
    "stem": "Sebuah alat ukur panjang selalu menghasilkan angka 5 cm lebih pendek dari panjang sebenarnya di setiap kali pengukuran ulang. Secara metodologis, alat ukur tersebut bersifat ...",
    "options": [
      {
        "key": "A",
        "text": "Valid dan Reliabel"
      },
      {
        "key": "B",
        "text": "Valid tetapi Tidak Reliabel"
      },
      {
        "key": "C",
        "text": "Reliabel tetapi Tidak Valid"
      },
      {
        "key": "D",
        "text": "Tidak Valid dan Tidak Reliabel"
      },
      {
        "key": "E",
        "text": "Valid secara konstruk namun rendah akurasinya"
      }
    ],
    "answer": "C",
    "humanSummary": "Hasil yang konsisten/stabil di setiap pengulangan berarti Reliabel, tetapi karena meleset secara sistematis −5 cm dari nilai sejati maka Tidak Valid.",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Selalu konsisten (−5 cm terus) → Reliabel",
                  "why": "Presisi/stabil"
                },
                {
                  "eq": "Meleset dari nilai asli → Tidak Valid",
                  "why": "Bias sistematis"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Konsisten tapi bias = Reliabel tetapi Tidak Valid",
                  "why": "Kunci Opsi C"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Reliabel tetapi Tidak Valid (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Validitas vs Reliabilitas </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Hasil yang konsisten/stabil di setiap pengulangan berarti Reliabel, tetapi karena meleset secara sistematis −5 cm dari nilai sejati maka Tidak Valid.</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Stabil tapi meleset konsisten = Reliabel tapi Tidak Valid -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — Reliabel tetapi Tidak Valid",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Validitas vs Reliabilitas </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Hasil yang konsisten/stabil di setiap pengulangan berarti Reliabel, tetapi karena meleset secara sistematis −5 cm dari nilai sejati maka Tidak Valid.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Valid dan Reliabel</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tidak valid karena ada bias sistematis −5 cm.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Valid tetapi Tidak Reliabel</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tidak mungkin valid tanpa reliabel.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Reliabel tetapi Tidak Valid</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Pengukuran konsisten (reliabel) namun tidak tepat sasaran (tidak valid).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Tidak Valid dan Tidak Reliabel</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Alat masih konsisten (reliabel).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Valid secara konstruk namun rendah akurasinya</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tidak valid secara pengukuran.</div></div></div>"
  },
  {
    "babId": "proses_02",
    "babCode": "KK 2",
    "babTitle": "Teknik Sampling & Galat Survei",
    "sub": "PROSES",
    "id": "MP46",
    "topic": "Stratified vs Cluster Sampling",
    "stem": "Sebuah survei ingin menaksir rata-rata omzet usaha mikro, kecil, dan menengah yang sangat berbeda jauh antar skala usaha. Agar varians penduga sekecil mungkin, peneliti membagi populasi ke 3 kelompok homogen (Mikro, Kecil, Menengah) lalu mengambil sampel acak dari KETIGA kelompok tersebut. Teknik ini disebut ...",
    "options": [
      {
        "key": "A",
        "text": "Cluster Random Sampling"
      },
      {
        "key": "B",
        "text": "Stratified Random Sampling"
      },
      {
        "key": "C",
        "text": "Systematic Sampling"
      },
      {
        "key": "D",
        "text": "Purposive Sampling"
      },
      {
        "key": "E",
        "text": "Snowball Sampling"
      }
    ],
    "answer": "B",
    "humanSummary": "Membagi populasi menjadi sub-kelompok yang homogen di dalam (strata) lalu mengambil sampel dari SEMUA strata untuk memperkecil varians adalah Stratified Random Sampling.",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Kelompok homogen di dalam (Mikro, Kecil, Menengah)",
                  "why": "Strata"
                },
                {
                  "eq": "Diambil sampel dari SEMUA kelompok",
                  "why": "Ciri mutlak Stratified"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Homogen dalam kelompok + ambil semua strata = Stratified Random Sampling",
                  "why": "DEFF < 1 (efisien)"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Stratified Random Sampling (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Stratified vs Cluster Samp</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Membagi populasi menjadi sub-kelompok yang homogen di dalam (strata) lalu mengambil sampel dari SEMUA strata untuk memperkecil varians adalah Stratified Random Sampling.</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Homogen dalam grup + ambil SEMUA grup = Stratified -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Stratified Random Sampling",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Stratified vs Cluster Samp</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Membagi populasi menjadi sub-kelompok yang homogen di dalam (strata) lalu mengambil sampel dari SEMUA strata untuk memperkecil varians adalah Stratified Random Sampling.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Cluster Random Sampling</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Cluster memilih SEBAGIAN kelompok yang isinya heterogen.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Stratified Random Sampling</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Stratified membagi ke strata homogen dan mengambil sampel dari seluruh strata.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Systematic Sampling</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Systematic memilih tiap interval ke-k.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Purposive Sampling</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Purposive adalah non-probabilitas berdasarkan pertimbangan subjektif.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Snowball Sampling</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Snowball adalah non-probabilitas berantai.</div></div></div>"
  },
  {
    "babId": "proses_02",
    "babCode": "KK 2",
    "babTitle": "Teknik Sampling & Galat Survei",
    "sub": "PROSES",
    "id": "MP47",
    "topic": "Systematic Random Sampling",
    "stem": "Dari daftar urut N = 1.200 rumah tangga di suatu desa, akan diambil sampel n = 60 rumah tangga menggunakan Systematic Random Sampling. Jika angka acak awal terpilih adalah nomor urut 7, maka tiga rumah tangga sampel pertama adalah nomor urut ...",
    "options": [
      {
        "key": "A",
        "text": "7, 17, 27"
      },
      {
        "key": "B",
        "text": "7, 27, 47"
      },
      {
        "key": "C",
        "text": "7, 20, 40"
      },
      {
        "key": "D",
        "text": "7, 67, 127"
      },
      {
        "key": "E",
        "text": "7, 14, 21"
      }
    ],
    "answer": "B",
    "humanSummary": "Interval sampling k = N ÷ n = 1.200 ÷ 60 = 20. Dimulai dari 7, maka sampel berikutnya adalah 7, 7+20 = 27, 27+20 = 47.",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "N = 1.200, n = 60 → interval k = 1.200 ÷ 60 = 20",
                  "why": "Jarak antar sampel"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Mulai r = 7 → 7, (7+20)=27, (27+20)=47",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "7, 27, 47 (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Systematic Random Sampling</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Interval sampling k = N ÷ n = 1.200 ÷ 60 = 20. Dimulai dari 7, maka sampel berikutnya adalah 7, 7+20 = 27, 27+20 = 47.</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "k = 1200/60 = 20 → 7, 27, 47 -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — 7, 27, 47",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Systematic Random Sampling</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Interval sampling k = N ÷ n = 1.200 ÷ 60 = 20. Dimulai dari 7, maka sampel berikutnya adalah 7, 7+20 = 27, 27+20 = 47.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>7, 17, 27</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Interval 10 keliru (seharusnya 20).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>7, 27, 47</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. k = 20 sehingga urutan sampelnya 7, 27, 47.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>7, 20, 40</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Setelah 7 bukan 20, melainkan 7 + 20 = 27.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>7, 67, 127</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Interval 60 keliru memakai nilai n.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>7, 14, 21</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Interval 7 keliru memakai angka awal.</div></div></div>"
  },
  {
    "babId": "proses_02",
    "babCode": "KK 2",
    "babTitle": "Teknik Sampling & Galat Survei",
    "sub": "PROSES",
    "id": "MP48",
    "topic": "Probability Proportional to Size (PPS)",
    "stem": "Dalam survei pertanian nasional, desa dengan jumlah petani 5 kali lebih banyak diberi peluang terpilih 5 kali lebih besar pada tahap pertama pemilihan sampel. Teknik penarikan sampel ini disebut ...",
    "options": [
      {
        "key": "A",
        "text": "Simple Random Sampling (SRS)"
      },
      {
        "key": "B",
        "text": "Probability Proportional to Size (PPS)"
      },
      {
        "key": "C",
        "text": "Quota Sampling"
      },
      {
        "key": "D",
        "text": "Convenience Sampling"
      },
      {
        "key": "E",
        "text": "Equal Probability Selection"
      }
    ],
    "answer": "B",
    "humanSummary": "Memberikan peluang terpilih sebanding dengan ukuran unit (jumlah petani/rumah tangga) adalah definisi Probability Proportional to Size (PPS).",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Ukuran desa 5× lebih besar → peluang terpilih 5× lebih besar",
                  "why": "Proporsional terhadap ukuran (Size)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Peluang terpilih ∝ ukuran unit = PPS Sampling",
                  "why": "Standar tahap 1 survei rumah tangga BPS"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Probability Proportional to Size (PPS) (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Probability Proportional t</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Memberikan peluang terpilih sebanding dengan ukuran unit (jumlah petani/rumah tangga) adalah definisi Probability Proportional to Size (PPS).</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Peluang sebanding ukuran (Size) = PPS -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Probability Proportional to Size (PPS)",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Probability Proportional t</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Memberikan peluang terpilih sebanding dengan ukuran unit (jumlah petani/rumah tangga) adalah definisi Probability Proportional to Size (PPS).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Simple Random Sampling (SRS)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. SRS memberi peluang sama besar bagi setiap unit.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Probability Proportional to Size (PPS)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. PPS memberi peluang terpilih proporsional terhadap ukuran unit.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Quota Sampling</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Quota sampling adalah teknik non-probabilitas.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Convenience Sampling</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Convenience sampling adalah teknik non-probabilitas.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Equal Probability Selection</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Equal probability memberi peluang seragam, bukan proporsional ukuran.</div></div></div>"
  },
  {
    "babId": "proses_02",
    "babCode": "KK 2",
    "babTitle": "Teknik Sampling & Galat Survei",
    "sub": "PROSES",
    "id": "MP49",
    "topic": "Design Effect (DEFF)",
    "stem": "Suatu desain Cluster Sampling menghasilkan Design Effect (DEFF) = 2,0. Arti statistik dari nilai DEFF = 2,0 tersebut adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Varians penduga desain klaster 2 kali lebih besar daripada SRS pada ukuran sampel n yang sama"
      },
      {
        "key": "B",
        "text": "Ukuran sampel klaster cukup setengah dari ukuran sampel SRS untuk presisi sama"
      },
      {
        "key": "C",
        "text": "Desain klaster dua kali lebih presisi daripada Stratified Random Sampling"
      },
      {
        "key": "D",
        "text": "Biaya pencacahan klaster dua kali lebih mahal daripada SRS"
      },
      {
        "key": "E",
        "text": "Sampling error desain klaster bernilai tepat nol"
      }
    ],
    "answer": "A",
    "humanSummary": "DEFF = Var(Desain) ÷ Var(SRS). Nilai DEFF = 2,0 berarti varians desain klaster 2× lebih besar dibanding SRS pada n yang sama (butuh sampel 2× lipat untuk presisi setara SRS).",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "DEFF = Var(Cluster) / Var(SRS) = 2,0",
                  "why": "Rasio varians terhadap SRS"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "DEFF > 1 → varians lebih besar 2× daripada SRS pada n sama",
                  "why": "Kunci Opsi A"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Varians penduga desain klaster 2 kali lebih besar daripada SRS pada ukuran sampel n yang sama (Opsi A).",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Design Effect (DEFF)</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>DEFF = Var(Desain) ÷ Var(SRS). Nilai DEFF = 2,0 berarti varians desain klaster 2× lebih besar dibanding SRS pada n yang sama (butuh sampel 2× lipat untuk presisi setara SRS).</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "DEFF = 2 → Varians 2× lebih besar dari SRS -> A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi A — Varians penduga desain klaster 2 kali lebih besar daripada SRS pada ukuran sampel n yang sama",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Design Effect (DEFF)</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>DEFF = Var(Desain) ÷ Var(SRS). Nilai DEFF = 2,0 berarti varians desain klaster 2× lebih besar dibanding SRS pada n yang sama (butuh sampel 2× lipat untuk presisi setara SRS).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Varians penduga desain klaster 2 kali lebih besar daripada SRS pada ukuran sampel n yang sama</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. DEFF = 2 berarti varians penduga 2× lebih besar dibandingkan SRS pada n yang sama.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Ukuran sampel klaster cukup setengah dari ukuran sampel SRS untuk presisi sama</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Justru butuh sampel 2× lebih besar untuk menyamai presisi SRS.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Desain klaster dua kali lebih presisi daripada Stratified Random Sampling</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. DEFF > 1 berarti kurang presisi dibanding SRS.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Biaya pencacahan klaster dua kali lebih mahal daripada SRS</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. DEFF mengukur rasio varians, bukan rasio biaya.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Sampling error desain klaster bernilai tepat nol</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Sampling error hanya nol pada sensus.</div></div></div>"
  },
  {
    "babId": "proses_02",
    "babCode": "KK 2",
    "babTitle": "Teknik Sampling & Galat Survei",
    "sub": "PROSES",
    "id": "MP50",
    "topic": "Sampling Error vs Non-Sampling Error pada Sensus",
    "stem": "Pernyataan yang paling akurat mengenai perbandingan galat pada Sensus Penduduk dibandingkan Survei Sampel adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Sensus bebas dari Sampling Error maupun Non-Sampling Error"
      },
      {
        "key": "B",
        "text": "Sensus memiliki Sampling Error = 0, tetapi tetap memiliki Non-Sampling Error"
      },
      {
        "key": "C",
        "text": "Sensus memiliki Sampling Error lebih besar karena populasinya jauh lebih banyak"
      },
      {
        "key": "D",
        "text": "Non-Sampling Error hanya muncul pada survei yang menggunakan kuesioner kertas"
      },
      {
        "key": "E",
        "text": "Menambah ukuran sampel selalu menghilangkan seluruh Non-Sampling Error"
      }
    ],
    "answer": "B",
    "humanSummary": "Karena seluruh populasi dicacah, Sensus memiliki Sampling Error = 0, namun Non-Sampling Error (salah cacah, undercoverage, salah entri) tetap ada bahkan bisa lebih besar!",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Sensus: n = N → Sampling Error = 0",
                  "why": "Tidak ada proses penarikan sampel"
                },
                {
                  "eq": "Kesalahan lapangan/entri tetap terjadi → Non-Sampling Error > 0",
                  "why": "Jebakan klasik FR BPS"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Sensus: Sampling Error = 0, Non-Sampling Error tetap ada",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Sensus memiliki Sampling Error = 0, tetapi tetap memiliki Non-Sampling Error (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Sampling Error vs Non-Samp</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Karena seluruh populasi dicacah, Sensus memiliki Sampling Error = 0, namun Non-Sampling Error (salah cacah, undercoverage, salah entri) tetap ada bahkan bisa lebih besar!</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Sensus: Sampling Error = 0, Non-Sampling Error TETAP ADA -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Sensus memiliki Sampling Error = 0, tetapi tetap memiliki Non-Sampling Error",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Sampling Error vs Non-Samp</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Karena seluruh populasi dicacah, Sensus memiliki Sampling Error = 0, namun Non-Sampling Error (salah cacah, undercoverage, salah entri) tetap ada bahkan bisa lebih besar!</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Sensus bebas dari Sampling Error maupun Non-Sampling Error</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tidak ada kegiatan statistik yang 100% bebas Non-Sampling Error.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Sensus memiliki Sampling Error = 0, tetapi tetap memiliki Non-Sampling Error</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Sensus meniadakan sampling error, namun tetap menghadapi non-sampling error.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Sensus memiliki Sampling Error lebih besar karena populasinya jauh lebih banyak</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Sensus tidak menarik sampel sehingga sampling error = 0.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Non-Sampling Error hanya muncul pada survei yang menggunakan kuesioner kertas</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. CAPI/CAWI juga tetap bisa memiliki non-sampling error.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Menambah ukuran sampel selalu menghilangkan seluruh Non-Sampling Error</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Menambah sampel mengecilkan sampling error, bukan otomatis menghilangkan non-sampling error.</div></div></div>"
  },
  {
    "babId": "proses_03",
    "babCode": "KK 3",
    "babTitle": "Pengumpulan Data & Mutu Lapangan",
    "sub": "PROSES",
    "id": "MP51",
    "topic": "Hitung Response Rate FR BPS",
    "stem": "Dalam Survei Industri, dari 500 perusahaan sampel awal, ditemukan 20 perusahaan sudah tutup permanen (non-eligible) dan 30 perusahaan menolak diwawancarai, sisanya berhasil dicacah lengkap. Berapakah Response Rate survei tersebut?",
    "options": [
      {
        "key": "A",
        "text": "90,0%"
      },
      {
        "key": "B",
        "text": "93,75%"
      },
      {
        "key": "C",
        "text": "94,0%"
      },
      {
        "key": "D",
        "text": "96,0%"
      },
      {
        "key": "E",
        "text": "88,0%"
      }
    ],
    "answer": "B",
    "humanSummary": "Eligible = 500 − 20 = 480. Berhasil dicacah = 480 − 30 = 450. Response Rate = (450 ÷ 480) × 100% = 93,75%.",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Sampel = 500; Tutup (non-eligible) = 20 → Eligible = 480",
                  "why": "Buang non-eligible dari penyebut!"
                },
                {
                  "eq": "Menolak = 30 → Berhasil dicacah = 480 − 30 = 450",
                  "why": "Pembilang Response Rate"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "RR = 450 ÷ 480 = 15 ÷ 16 = 0,9375 = 93,75%",
                  "why": "Jangan dibagi 500 (90% adalah jebakan)!"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "93,75% (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Hitung Response Rate FR BP</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Eligible = 500 − 20 = 480. Berhasil dicacah = 480 − 30 = 450. Response Rate = (450 ÷ 480) × 100% = 93,75%.</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "(450 / 480) × 100% = 15/16 = 93,75% -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — 93,75%",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Hitung Response Rate FR BP</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Eligible = 500 − 20 = 480. Berhasil dicacah = 480 − 30 = 450. Response Rate = (450 ÷ 480) × 100% = 93,75%.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>90,0%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 90,0% = 450/500 (jebakan lupa membuang 20 usaha tutup!).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>93,75%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Unit eligible = 480, tercacah = 450 → 450/480 = 93,75%.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>94,0%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 94,0% = 470/500 keliru.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>96,0%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 96,0% = 480/500 adalah persentase eligible, bukan Response Rate.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>88,0%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Perhitungan keliru.</div></div></div>"
  },
  {
    "babId": "proses_03",
    "babCode": "KK 3",
    "babTitle": "Pengumpulan Data & Mutu Lapangan",
    "sub": "PROSES",
    "id": "MP52",
    "topic": "Kompilasi Produk Administrasi (Kompromin)",
    "stem": "BPS menyusun statistik ekspor-impor bulanan Indonesia dengan mengolah dokumen Pemberitahuan Ekspor Barang (PEB) dan Pemberitahuan Impor Barang (PIB) dari Direktorat Jenderal Bea dan Cukai. Cara pengumpulan data menurut Pasal 5 UU 16/1997 ini adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Sensus Ekonomi"
      },
      {
        "key": "B",
        "text": "Survei Khusus Perdagangan"
      },
      {
        "key": "C",
        "text": "Kompilasi Produk Administrasi (Kompromin)"
      },
      {
        "key": "D",
        "text": "Wawancara CAPI Berbasis FASIH"
      },
      {
        "key": "E",
        "text": "Observasi Partisipatif"
      }
    ],
    "answer": "C",
    "humanSummary": "Mengolah catatan/dokumen administratif rutin milik instansi lain (seperti PEB/PIB Bea Cukai) merupakan cara pengumpulan data Kompilasi Produk Administrasi (Kompromin).",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Sumber: dokumen PEB/PIB rutin Bea Cukai",
                  "why": "Produk administrasi instansi lain"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Pasal 5 UU 16/1997: Sensus, Survei, Kompromin, Cara lain IPTEK",
                  "why": "Dokumen Bea Cukai = Kompromin"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Kompilasi Produk Administrasi (Kompromin) (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Kompilasi Produk Administr</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Mengolah catatan/dokumen administratif rutin milik instansi lain (seperti PEB/PIB Bea Cukai) merupakan cara pengumpulan data Kompilasi Produk Administrasi (Kompromin).</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Olah dokumen PEB/PIB Bea Cukai = Kompromin -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — Kompilasi Produk Administrasi (Kompromin)",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Kompilasi Produk Administr</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Mengolah catatan/dokumen administratif rutin milik instansi lain (seperti PEB/PIB Bea Cukai) merupakan cara pengumpulan data Kompilasi Produk Administrasi (Kompromin).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Sensus Ekonomi</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Bukan sensus lapangan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Survei Khusus Perdagangan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Bukan survei sampel.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Kompilasi Produk Administrasi (Kompromin)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Mengolah dokumen administrasi instansi lain adalah Kompromin.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Wawancara CAPI Berbasis FASIH</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tidak mencacah pakai CAPI.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Observasi Partisipatif</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Observasi adalah teknik, bukan 4 cara resmi Pasal 5.</div></div></div>"
  },
  {
    "babId": "proses_03",
    "babCode": "KK 3",
    "babTitle": "Pengumpulan Data & Mutu Lapangan",
    "sub": "PROSES",
    "id": "MP53",
    "topic": "Keunggulan Utama Moda CAPI (FASIH)",
    "stem": "Alasan metodologis paling utama BPS beralih dari PAPI (kertas) ke CAPI (aplikasi FASIH di HP/tablet) dalam pencacahan lapangan adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Menghilangkan seluruh Sampling Error pada survei sampel"
      },
      {
        "key": "B",
        "text": "Memungkinkan validasi konsistensi otomatis saat wawancara, skip-pattern otomatis, dan pencatatan paradata/GPS"
      },
      {
        "key": "C",
        "text": "Menghapus kebutuhan pelatihan petugas pencacah lapangan"
      },
      {
        "key": "D",
        "text": "Membuat seluruh responden wajib mengisi sendiri tanpa petugas"
      },
      {
        "key": "E",
        "text": "Menjamin 100% responden tidak akan pernah menolak survei"
      }
    ],
    "answer": "B",
    "humanSummary": "CAPI (FASIH) menerapkan validasi aturan logika seketika (real-time edit), lompatan pertanyaan otomatis (skip-pattern), serta merekam GPS/paradata untuk menjaga mutu lapangan.",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "CAPI = Computer-Assisted Personal Interviewing (FASIH BPS)",
                  "why": "Petugas tetap mewawancarai responden"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Keunggulan: validasi otomatis real-time, skip-pattern, GPS/paradata",
                  "why": "Menekan non-sampling error sejak di lapangan"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Memungkinkan validasi konsistensi otomatis saat wawancara, skip-pattern otomatis, dan pencatatan paradata/GPS (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Keunggulan Utama Moda CAPI</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>CAPI (FASIH) menerapkan validasi aturan logika seketika (real-time edit), lompatan pertanyaan otomatis (skip-pattern), serta merekam GPS/paradata untuk menjaga mutu lapangan.</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "CAPI (FASIH) = validasi otomatis real-time + skip-pattern + GPS/paradata -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Memungkinkan validasi konsistensi otomatis saat wawancara, skip-pattern otomatis, dan pencatatan paradata/GPS",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Keunggulan Utama Moda CAPI</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>CAPI (FASIH) menerapkan validasi aturan logika seketika (real-time edit), lompatan pertanyaan otomatis (skip-pattern), serta merekam GPS/paradata untuk menjaga mutu lapangan.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Menghilangkan seluruh Sampling Error pada survei sampel</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Moda wawancara tidak menghilangkan sampling error.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Memungkinkan validasi konsistensi otomatis saat wawancara, skip-pattern otomatis, dan pencatatan paradata/GPS</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. CAPI memvalidasi isian seketika, mengatur lompatan pertanyaan, dan merekam paradata.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Menghapus kebutuhan pelatihan petugas pencacah lapangan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Petugas tetap wajib dilatih konsep dan definisi.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Membuat seluruh responden wajib mengisi sendiri tanpa petugas</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Isi sendiri oleh responden adalah CAWI, bukan CAPI.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Menjamin 100% responden tidak akan pernah menolak survei</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Penolakan responden tetap mungkin terjadi.</div></div></div>"
  },
  {
    "babId": "proses_03",
    "babCode": "KK 3",
    "babTitle": "Pengumpulan Data & Mutu Lapangan",
    "sub": "PROSES",
    "id": "MP54",
    "topic": "Recall Bias vs Proxy Bias",
    "stem": "Seorang petugas survei menanyakan rincian belanja makan harian selama 1 bulan terakhir kepada anak remaja karena ibunya sedang bekerja di luar rumah. Dua potensi bias lapangan yang paling rawan muncul bersamaan pada skenario ini adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Undercoverage dan Duplikasi"
      },
      {
        "key": "B",
        "text": "Proxy Bias dan Recall Bias"
      },
      {
        "key": "C",
        "text": "Interviewer Bias dan Coverage Error"
      },
      {
        "key": "D",
        "text": "Attrition Bias dan Survivorship Bias"
      },
      {
        "key": "E",
        "text": "Selection Bias dan Publication Bias"
      }
    ],
    "answer": "B",
    "humanSummary": "Diwakili orang lain yang bukan pengelola belanja (anak mewakili ibu) menimbulkan Proxy Bias, sedangkan mengingat rincian belanja harian 1 bulan penuh menimbulkan Recall Bias (bias daya ingat).",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Diwakili anak (bukan ibu) → Proxy Bias",
                  "why": "Jawaban perwakilan kurang akurat"
                },
                {
                  "eq": "Mengingat belanja harian 1 bulan lalu → Recall Bias",
                  "why": "Lupa detail konsumsi lama"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Gabungan keduanya = Proxy Bias dan Recall Bias",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Proxy Bias dan Recall Bias (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Recall Bias vs Proxy Bias</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Diwakili orang lain yang bukan pengelola belanja (anak mewakili ibu) menimbulkan Proxy Bias, sedangkan mengingat rincian belanja harian 1 bulan penuh menimbulkan Recall Bias (bias daya ingat).</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Diwakili orang lain = Proxy Bias; lupa belanja lama = Recall Bias -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Proxy Bias dan Recall Bias",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Recall Bias vs Proxy Bias</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Diwakili orang lain yang bukan pengelola belanja (anak mewakili ibu) menimbulkan Proxy Bias, sedangkan mengingat rincian belanja harian 1 bulan penuh menimbulkan Recall Bias (bias daya ingat).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Undercoverage dan Duplikasi</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Undercoverage/duplikasi adalah galat kerangka sampel.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Proxy Bias dan Recall Bias</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Diwakili anggota lain = Proxy Bias; mengingat rincian 1 bulan lalu = Recall Bias.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Interviewer Bias dan Coverage Error</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tidak terkait coverage kerangka sampel.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Attrition Bias dan Survivorship Bias</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Attrition adalah hilangnya responden pada survei panel.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Selection Bias dan Publication Bias</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Publication bias terkait publikasi riset ilmiah.</div></div></div>"
  },
  {
    "babId": "proses_03",
    "babCode": "KK 3",
    "babTitle": "Pengumpulan Data & Mutu Lapangan",
    "sub": "PROSES",
    "id": "MP55",
    "topic": "Fungsi Post Enumeration Survey (PES)",
    "stem": "Segera setelah Sensus Penduduk selesai dilaksanakan, BPS menggelar survei sampel independen pada sejumlah blok sensus terpilih untuk mengukur tingkat cakupan (undercoverage) dan kualitas isian sensus. Kegiatan ini dikenal sebagai ...",
    "options": [
      {
        "key": "A",
        "text": "Pilot Survey"
      },
      {
        "key": "B",
        "text": "Post Enumeration Survey (PES)"
      },
      {
        "key": "C",
        "text": "Pre-test Kuesioner"
      },
      {
        "key": "D",
        "text": "Spot-Check Administratif"
      },
      {
        "key": "E",
        "text": "Updating Kerangka Sampel"
      }
    ],
    "answer": "B",
    "humanSummary": "Survei evaluasi independen pascasensus untuk mengukur akurasi cakupan (net coverage error) dan kualitas isian sensus disebut Post Enumeration Survey (PES).",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Dilakukan SETELAH sensus selesai untuk ukur cakupan & kualitas",
                  "why": "Evaluasi pascasensus"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Survei pascasensus independen = Post Enumeration Survey (PES)",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Post Enumeration Survey (PES) (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Fungsi Post Enumeration Su</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Survei evaluasi independen pascasensus untuk mengukur akurasi cakupan (net coverage error) dan kualitas isian sensus disebut Post Enumeration Survey (PES).</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Survei cek cakupan & kualitas pascasensus = PES -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Post Enumeration Survey (PES)",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Fungsi Post Enumeration Su</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Survei evaluasi independen pascasensus untuk mengukur akurasi cakupan (net coverage error) dan kualitas isian sensus disebut Post Enumeration Survey (PES).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Pilot Survey</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Pilot survey dilakukan SEBELUM survei utama.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Post Enumeration Survey (PES)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. PES adalah survei independen pascasensus untuk evaluasi cakupan dan isi.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Pre-test Kuesioner</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Pre-test dilakukan di fase Build sebelum pencacahan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Spot-Check Administratif</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Spot-check dilakukan selama pencacahan berlangsung.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Updating Kerangka Sampel</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Updating dilakukan sebelum pemilihan sampel.</div></div></div>"
  },
  {
    "babId": "proses_04",
    "babCode": "KK 4",
    "babTitle": "Pengolahan, Cleaning, Imputasi & Weighting",
    "sub": "PROSES",
    "id": "MP56",
    "topic": "Mekanisme Missing Data (MNAR)",
    "stem": "Dalam survei pendapatan, kelompok responden berpenghasilan sangat tinggi (>Rp50 juta/bulan) cenderung sengaja mengosongkan pertanyaan total pendapatan karena khawatir masalah pajak. Mekanisme data hilang ini tergolong ...",
    "options": [
      {
        "key": "A",
        "text": "MCAR (Missing Completely At Random)"
      },
      {
        "key": "B",
        "text": "MAR (Missing At Random)"
      },
      {
        "key": "C",
        "text": "MNAR (Missing Not At Random)"
      },
      {
        "key": "D",
        "text": "Random Censoring"
      },
      {
        "key": "E",
        "text": "Item Truncation Acak"
      }
    ],
    "answer": "C",
    "humanSummary": "Karena peluang kosongnya data pendapatan bergantung langsung pada besarnya nilai pendapatan itu sendiri yang hilang, mekanismenya adalah MNAR (Missing Not At Random).",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Kosongnya pendapatan disebabkan oleh tingginya pendapatan itu sendiri",
                  "why": "Tergantung pada nilai yang tidak teramati"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Hilang tergantung nilai itu sendiri = MNAR",
                  "why": "Paling sulit ditangani & rawan bias besar"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "MNAR (Missing Not At Random) (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Mekanisme Missing Data (MN</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Karena peluang kosongnya data pendapatan bergantung langsung pada besarnya nilai pendapatan itu sendiri yang hilang, mekanismenya adalah MNAR (Missing Not At Random).</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Orang kaya sengaja tak isi gaji = tergantung nilai yang hilang = MNAR -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — MNAR (Missing Not At Random)",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Mekanisme Missing Data (MN</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Karena peluang kosongnya data pendapatan bergantung langsung pada besarnya nilai pendapatan itu sendiri yang hilang, mekanismenya adalah MNAR (Missing Not At Random).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>MCAR (Missing Completely At Random)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. MCAR jika hilang murni acak tanpa pola.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>MAR (Missing At Random)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. MAR jika hilangnya hanya terkait variabel lain yang teramati.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>MNAR (Missing Not At Random)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Hilangnya nilai bergantung langsung pada nilai hilang itu sendiri (MNAR).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Random Censoring</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Bukan censoring acak.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Item Truncation Acak</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Bukan truncation acak.</div></div></div>"
  },
  {
    "babId": "proses_04",
    "babCode": "KK 4",
    "babTitle": "Pengolahan, Cleaning, Imputasi & Weighting",
    "sub": "PROSES",
    "id": "MP57",
    "topic": "Imputasi Hot-Deck vs Mean Imputation",
    "stem": "Metode imputasi yang mengganti nilai hilang milik suatu responden dengan mengambil nilai milik responden lain (donor) yang masih ada dalam survei yang sama dan memiliki kemiripan karakteristik (misal wilayah & skala usaha sama) disebut ...",
    "options": [
      {
        "key": "A",
        "text": "Mean Imputation"
      },
      {
        "key": "B",
        "text": "Hot-Deck Imputation"
      },
      {
        "key": "C",
        "text": "Cold-Deck Imputation"
      },
      {
        "key": "D",
        "text": "Listwise Deletion"
      },
      {
        "key": "E",
        "text": "Zero Imputation"
      }
    ],
    "answer": "B",
    "humanSummary": "Mengambil nilai donor dari responden mirip di dalam survei yang SAMA disebut Hot-Deck Imputation (jika dari survei lain/lama disebut Cold-Deck).",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Donor berasal dari responden mirip di survei yang SAMA",
                  "why": "Hot = data segar survei berjalan"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Donor dari survei sama = Hot-Deck Imputation",
                  "why": "Menjaga sebaran/varians lebih baik dari Mean Imputation"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Hot-Deck Imputation (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Imputasi Hot-Deck vs Mean </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Mengambil nilai donor dari responden mirip di dalam survei yang SAMA disebut Hot-Deck Imputation (jika dari survei lain/lama disebut Cold-Deck).</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Donor dari responden mirip di survei yang SAMA = Hot-Deck -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Hot-Deck Imputation",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Imputasi Hot-Deck vs Mean </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Mengambil nilai donor dari responden mirip di dalam survei yang SAMA disebut Hot-Deck Imputation (jika dari survei lain/lama disebut Cold-Deck).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Mean Imputation</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Mean imputation mengganti dengan rata-rata (mengecilkan varians secara semu).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Hot-Deck Imputation</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Hot-Deck mengambil nilai dari donor serupa pada dataset survei yang sama.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Cold-Deck Imputation</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Cold-Deck mengambil nilai dari sumber/survei eksternal lain.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Listwise Deletion</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Listwise deletion membuang baris, bukan mengimputasi.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Zero Imputation</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Zero imputation mengganti dengan 0 yang sangat bias.</div></div></div>"
  },
  {
    "babId": "proses_04",
    "babCode": "KK 4",
    "babTitle": "Pengolahan, Cleaning, Imputasi & Weighting",
    "sub": "PROSES",
    "id": "MP58",
    "topic": "Penanganan Outlier yang Sahih",
    "stem": "Saat tahap editing data survei usaha mikro, editor menemukan satu warung tercatat beromzet Rp950 juta/bulan padahal warung lainnya Rp5–15 juta/bulan. Tindakan pertama yang paling profesional sesuai kaidah pengolahan data BPS adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Langsung menghapus baris data tersebut agar rata-rata tidak naik"
      },
      {
        "key": "B",
        "text": "Langsung menggantinya dengan rata-rata seluruh warung lainnya"
      },
      {
        "key": "C",
        "text": "Melakukan verifikasi ulang ke dokumen/petugas lapangan untuk memastikan apakah salah ketik nol atau memang nilai valid"
      },
      {
        "key": "D",
        "text": "Mengubah angkanya menjadi Rp15 juta agar masuk batas pagar Tukey"
      },
      {
        "key": "E",
        "text": "Membiarkannya tanpa dicek karena semua angka lapangan haram diperiksa"
      }
    ],
    "answer": "C",
    "humanSummary": "Outlier tidak boleh langsung dihapus atau diubah sembarangan! Langkah pertama wajib verifikasi/konfirmasi lapangan untuk membedakan kesalahan entri (salah ketik nol) vs nilai ekstrem yang memang nyata.",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Temuan: 1 angka ekstrem Rp950 jt vs mayoritas Rp5–15 jt",
                  "why": "Bisa salah ketik Rp9,5 jt atau memang agen besar"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Kaidah editing BPS: verifikasi/konfirmasi dulu sebelum koreksi/imputasi",
                  "why": "Kunci Opsi C"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Melakukan verifikasi ulang ke dokumen/petugas lapangan untuk memastikan apakah salah ketik nol atau memang nilai valid (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Penanganan Outlier yang Sa</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Outlier tidak boleh langsung dihapus atau diubah sembarangan! Langkah pertama wajib verifikasi/konfirmasi lapangan untuk membedakan kesalahan entri (salah ketik nol) vs nilai ekstrem yang memang nyata.</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Temukan outlier → JANGAN langsung hapus, VERIFIKASI dulu -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — Melakukan verifikasi ulang ke dokumen/petugas lapangan untuk memastikan apakah salah ketik nol atau memang nilai valid",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Penanganan Outlier yang Sa</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Outlier tidak boleh langsung dihapus atau diubah sembarangan! Langkah pertama wajib verifikasi/konfirmasi lapangan untuk membedakan kesalahan entri (salah ketik nol) vs nilai ekstrem yang memang nyata.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Langsung menghapus baris data tersebut agar rata-rata tidak naik</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Menghapus tanpa cek merusak representativitas jika datanya valid.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Langsung menggantinya dengan rata-rata seluruh warung lainnya</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Mengganti dengan mean tanpa cek merusak data asli.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Melakukan verifikasi ulang ke dokumen/petugas lapangan untuk memastikan apakah salah ketik nol atau memang nilai valid</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Wajib verifikasi ulang dulu apakah salah entri atau nilai ekstrem valid.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Mengubah angkanya menjadi Rp15 juta agar masuk batas pagar Tukey</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Memanipulasi angka agar masuk batas adalah pelanggaran integritas data.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Membiarkannya tanpa dicek karena semua angka lapangan haram diperiksa</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Editing wajib memeriksa anomali ekstrem.</div></div></div>"
  },
  {
    "babId": "proses_04",
    "babCode": "KK 4",
    "babTitle": "Pengolahan, Cleaning, Imputasi & Weighting",
    "sub": "PROSES",
    "id": "MP59",
    "topic": "Penimbang Dasar (Design Weight)",
    "stem": "Dalam suatu strata desa yang berisi 2.000 rumah tangga, BPS memilih 40 rumah tangga secara Simple Random Sampling. Berapakah bobot dasar (Design Weight) setiap rumah tangga terpilih?",
    "options": [
      {
        "key": "A",
        "text": "20"
      },
      {
        "key": "B",
        "text": "40"
      },
      {
        "key": "C",
        "text": "50"
      },
      {
        "key": "D",
        "text": "80"
      },
      {
        "key": "E",
        "text": "200"
      }
    ],
    "answer": "C",
    "humanSummary": "Peluang terpilih π_i = 40 / 2.000 = 1/50. Maka Design Weight d_i = 1 / π_i = 2.000 ÷ 40 = 50 (1 rumah tangga sampel mewakili 50 rumah tangga populasi).",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "N_h = 2.000, n_h = 40",
                  "why": "Design weight = N_h / n_h"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "d_i = 2.000 ÷ 40 = 50",
                  "why": "Setiap sampel mewakili 50 RT"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "50 (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Penimbang Dasar (Design We</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Peluang terpilih π_i = 40 / 2.000 = 1/50. Maka Design Weight d_i = 1 / π_i = 2.000 ÷ 40 = 50 (1 rumah tangga sampel mewakili 50 rumah tangga populasi).</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Design Weight = N/n = 2000/40 = 50 -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — 50",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Penimbang Dasar (Design We</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Peluang terpilih π_i = 40 / 2.000 = 1/50. Maka Design Weight d_i = 1 / π_i = 2.000 ÷ 40 = 50 (1 rumah tangga sampel mewakili 50 rumah tangga populasi).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>20</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 20 adalah setengah dari hasil benar.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>40</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 40 adalah ukuran sampel n.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>50</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. d_i = 1/π_i = 2.000/40 = 50.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>80</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Perhitungan pembagian keliru.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>200</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Salah menggeser nol.</div></div></div>"
  },
  {
    "babId": "proses_04",
    "babCode": "KK 4",
    "babTitle": "Pengolahan, Cleaning, Imputasi & Weighting",
    "sub": "PROSES",
    "id": "MP60",
    "topic": "Klasifikasi Baku KBLI vs KBJI vs KBKI",
    "stem": "Pada pengolahan kuesioner Sakernas, petugas memberi kode kategori usaha tempat responden bekerja (misal 'Perdagangan Eceran') dan kode jenis jabatannya (misal 'Kasir'). Dua buku klasifikasi baku BPS yang digunakan secara berurutan adalah ...",
    "options": [
      {
        "key": "A",
        "text": "KBJI dan KBLI"
      },
      {
        "key": "B",
        "text": "KBLI dan KBJI"
      },
      {
        "key": "C",
        "text": "KBKI dan KBLI"
      },
      {
        "key": "D",
        "text": "KBLI dan KBKI"
      },
      {
        "key": "E",
        "text": "KBJI dan KBKI"
      }
    ],
    "answer": "B",
    "humanSummary": "Lapangan Usaha/Industri menggunakan KBLI (Klasifikasi Baku Lapangan Usaha Indonesia), sedangkan jenis pekerjaan/jabatan menggunakan KBJI (Klasifikasi Baku Jabatan Indonesia).",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "(1) Lapangan Usaha ('Perdagangan Eceran') → KBLI",
                  "why": "L = Lapangan Usaha"
                },
                {
                  "eq": "(2) Jabatan ('Kasir') → KBJI",
                  "why": "J = Jabatan"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Urutan: KBLI lalu KBJI",
                  "why": "KBKI untuk Komoditas (K = Komoditas)"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "KBLI dan KBJI (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Klasifikasi Baku KBLI vs K</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Lapangan Usaha/Industri menggunakan KBLI (Klasifikasi Baku Lapangan Usaha Indonesia), sedangkan jenis pekerjaan/jabatan menggunakan KBJI (Klasifikasi Baku Jabatan Indonesia).</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Usaha = KBLI; Jabatan = KBJI; Barang = KBKI -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — KBLI dan KBJI",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Klasifikasi Baku KBLI vs K</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Lapangan Usaha/Industri menggunakan KBLI (Klasifikasi Baku Lapangan Usaha Indonesia), sedangkan jenis pekerjaan/jabatan menggunakan KBJI (Klasifikasi Baku Jabatan Indonesia).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>KBJI dan KBLI</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Urutannya terbalik.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>KBLI dan KBJI</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Lapangan usaha memakai KBLI dan jabatan memakai KBJI.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>KBKI dan KBLI</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. KBKI untuk komoditas barang/jasa.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>KBLI dan KBKI</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Jabatan bukan KBKI.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>KBJI dan KBKI</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Usaha bukan KBJI dan jabatan bukan KBKI.</div></div></div>"
  },
  {
    "babId": "proses_01",
    "babCode": "KK 1",
    "babTitle": "Persiapan Statistik & GSBPM 1–3",
    "sub": "PROSES",
    "id": "MP61",
    "topic": "GSBPM Fase 3 (Build) vs Fase 4 (Collect)",
    "stem": "Pembangunan aplikasi entri FASIH, pengujian alur validasi kuesioner (pre-test), dan persiapan alur kerja lapangan sebelum penarikan sampel resmi dilakukan berada pada GSBPM v5.1 fase ...",
    "options": [
      {
        "key": "A",
        "text": "Fase 1 · Specify Needs"
      },
      {
        "key": "B",
        "text": "Fase 2 · Design"
      },
      {
        "key": "C",
        "text": "Fase 3 · Build"
      },
      {
        "key": "D",
        "text": "Fase 4 · Collect"
      },
      {
        "key": "E",
        "text": "Fase 5 · Process"
      }
    ],
    "answer": "C",
    "humanSummary": "Membangun instrumen/aplikasi pengumpulan (CAPI/CAWI), menguji sistem dan kuesioner (uji coba), serta mengonfigurasi workflow sebelum pencacahan adalah inti GSBPM Fase 3 (Build).",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Aktivitas: bangun aplikasi FASIH + uji coba sistem (pre-test)",
                  "why": "Membangun alat sebelum turun lapangan"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "GSBPM Fase 3 (Build) = bangun instrumen, software & uji coba",
                  "why": "Kunci Opsi C"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Fase 3 · Build (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>GSBPM Fase 3 (Build) vs Fa</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Membangun instrumen/aplikasi pengumpulan (CAPI/CAWI), menguji sistem dan kuesioner (uji coba), serta mengonfigurasi workflow sebelum pencacahan adalah inti GSBPM Fase 3 (Build).</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Bangun aplikasi CAPI & uji coba sistem = Fase 3 (Build) -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — Fase 3 · Build",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>GSBPM Fase 3 (Build) vs Fa</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Membangun instrumen/aplikasi pengumpulan (CAPI/CAWI), menguji sistem dan kuesioner (uji coba), serta mengonfigurasi workflow sebelum pencacahan adalah inti GSBPM Fase 3 (Build).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Fase 1 · Specify Needs</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Fase 1 adalah identifikasi kebutuhan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Fase 2 · Design</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Fase 2 adalah perancangan metodologi/konsep di atas kertas.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Fase 3 · Build</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Pembuatan aplikasi/instrumen dan uji coba sistem adalah Fase 3 (Build).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Fase 4 · Collect</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Fase 4 adalah pemilihan sampel, pelatihan, dan pencacahan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Fase 5 · Process</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Fase 5 adalah pengolahan hasil cacah.</div></div></div>"
  },
  {
    "babId": "proses_01",
    "babCode": "KK 1",
    "babTitle": "Persiapan Statistik & GSBPM 1–3",
    "sub": "PROSES",
    "id": "MP62",
    "topic": "Penyakit Kerangka Sampel (Overcoverage)",
    "stem": "Pada kerangka sampel Survei Usaha Restoran, ditemukan 120 nama usaha yang ternyata sudah bangkrut/tutup permanen dan 30 alamat ternyata adalah rumah tinggal biasa (bukan restoran). Cacat kerangka sampel ini disebut ...",
    "options": [
      {
        "key": "A",
        "text": "Undercoverage"
      },
      {
        "key": "B",
        "text": "Overcoverage"
      },
      {
        "key": "C",
        "text": "Non-Response Error"
      },
      {
        "key": "D",
        "text": "Sampling Bias"
      },
      {
        "key": "E",
        "text": "Measurement Error"
      }
    ],
    "answer": "B",
    "humanSummary": "Masuknya unit-unit di luar populasi target (usaha tutup permanen atau rumah tinggal biasa) ke dalam kerangka sampel disebut Overcoverage.",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Unit non-target (tutup permanen & rumah biasa) ikut masuk daftar",
                  "why": "Frame melebihi populasi target"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Unit tak layak masuk frame = Overcoverage",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Overcoverage (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Penyakit Kerangka Sampel (</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Masuknya unit-unit di luar populasi target (usaha tutup permanen atau rumah tinggal biasa) ke dalam kerangka sampel disebut Overcoverage.</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Unit kosong/tutup/bukan target masuk daftar frame = Overcoverage -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Overcoverage",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Penyakit Kerangka Sampel (</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Masuknya unit-unit di luar populasi target (usaha tutup permanen atau rumah tinggal biasa) ke dalam kerangka sampel disebut Overcoverage.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Undercoverage</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Undercoverage adalah unit target yang tidak tercatat di frame.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Overcoverage</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Keberadaan unit non-target dalam kerangka sampel adalah Overcoverage.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Non-Response Error</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Non-response adalah unit layak yang menolak diwawancarai.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Sampling Bias</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Bukan sampling bias.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Measurement Error</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Measurement error terjadi saat proses wawancara.</div></div></div>"
  },
  {
    "babId": "proses_01",
    "babCode": "KK 1",
    "babTitle": "Persiapan Statistik & GSBPM 1–3",
    "sub": "PROSES",
    "id": "MP63",
    "topic": "Cronbach's Alpha untuk Reliabilitas",
    "stem": "Dalam uji coba instrumen kuesioner sikap berskala Likert (10 item pernyataan), peneliti menghitung koefisien Cronbach's Alpha untuk mengevaluasi ...",
    "options": [
      {
        "key": "A",
        "text": "Normalitas sebaran residual"
      },
      {
        "key": "B",
        "text": "Reliabilitas konsistensi internal antar item pertanyaan (umumnya layak bila ≥ 0,70)"
      },
      {
        "key": "C",
        "text": "Multikolinearitas antar variabel makro"
      },
      {
        "key": "D",
        "text": "Besaran Design Effect sampling klaster"
      },
      {
        "key": "E",
        "text": "Ketimpangan pendapatan responden"
      }
    ],
    "answer": "B",
    "humanSummary": "Cronbach's Alpha (rentang 0–1, ambang umum ≥ 0,70) adalah ukuran baku untuk menguji Reliabilitas Konsistensi Internal kuesioner multi-item.",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Cronbach's Alpha pada 10 item kuesioner Likert",
                  "why": "Uji keandalan instrumen"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Cronbach's Alpha = Reliabilitas konsistensi internal (target ≥ 0,70)",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Reliabilitas konsistensi internal antar item pertanyaan (umumnya layak bila ≥ 0,70) (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Cronbach's Alpha untuk Rel</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Cronbach's Alpha (rentang 0–1, ambang umum ≥ 0,70) adalah ukuran baku untuk menguji Reliabilitas Konsistensi Internal kuesioner multi-item.</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Cronbach's Alpha = Reliabilitas konsistensi internal (≥ 0,70) -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Reliabilitas konsistensi internal antar item pertanyaan (umumnya layak bila ≥ 0,70)",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Cronbach's Alpha untuk Rel</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Cronbach's Alpha (rentang 0–1, ambang umum ≥ 0,70) adalah ukuran baku untuk menguji Reliabilitas Konsistensi Internal kuesioner multi-item.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Normalitas sebaran residual</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Normalitas diuji dengan Shapiro-Wilk/KS.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Reliabilitas konsistensi internal antar item pertanyaan (umumnya layak bila ≥ 0,70)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Cronbach's Alpha mengukur reliabilitas konsistensi internal antar butir kuesioner.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Multikolinearitas antar variabel makro</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Multikolinearitas diuji dengan VIF.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Besaran Design Effect sampling klaster</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. DEFF dihitung dari rasio varians sampling.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Ketimpangan pendapatan responden</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Ketimpangan diukur dengan Gini Ratio.</div></div></div>"
  },
  {
    "babId": "proses_01",
    "babCode": "KK 1",
    "babTitle": "Persiapan Statistik & GSBPM 1–3",
    "sub": "PROSES",
    "id": "MP64",
    "topic": "Jebakan Leading Question pada Kuesioner",
    "stem": "Pertanyaan kuesioner berbunyi: 'Bukankah harga pupuk saat ini sangat memberatkan petani kecil seperti Bapak? (Ya/Tidak)'. Cacat utama pertanyaan ini adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Leading Question (mengarahkan jawaban responden)"
      },
      {
        "key": "B",
        "text": "Double-Barreled Question"
      },
      {
        "key": "C",
        "text": "Pertanyaan terlalu teknis"
      },
      {
        "key": "D",
        "text": "Tidak memiliki pilihan jawaban"
      },
      {
        "key": "E",
        "text": "Recall period terlalu panjang"
      }
    ],
    "answer": "A",
    "humanSummary": "Kata 'Bukankah ... sangat memberatkan ...' secara emosional menggiring responden untuk menjawab 'Ya', sehingga termasuk Leading Question (pertanyaan mengarahkan) yang melanggar netralitas survei.",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Kalimat 'Bukankah ... sangat memberatkan' menggiring opini",
                  "why": "Tidak netral"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Menggiring responden ke satu jawaban = Leading Question",
                  "why": "Kunci Opsi A"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Leading Question (mengarahkan jawaban responden) (Opsi A).",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Jebakan Leading Question p</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Kata 'Bukankah ... sangat memberatkan ...' secara emosional menggiring responden untuk menjawab 'Ya', sehingga termasuk Leading Question (pertanyaan mengarahkan) yang melanggar netralitas survei.</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Kalimat menggiring ('Bukankah ...') = Leading Question -> A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi A — Leading Question (mengarahkan jawaban responden)",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Jebakan Leading Question p</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Kata 'Bukankah ... sangat memberatkan ...' secara emosional menggiring responden untuk menjawab 'Ya', sehingga termasuk Leading Question (pertanyaan mengarahkan) yang melanggar netralitas survei.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Leading Question (mengarahkan jawaban responden)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Redaksi mengarahkan responden untuk setuju (Leading Question).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Double-Barreled Question</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Hanya menanyakan satu isu, bukan dua isu digabung.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Pertanyaan terlalu teknis</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Bahasanya sederhana, bukan teknis.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Tidak memiliki pilihan jawaban</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Sudah ada pilihan Ya/Tidak.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Recall period terlalu panjang</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Menanyakan kondisi saat ini, bukan masa lalu.</div></div></div>"
  },
  {
    "babId": "proses_01",
    "babCode": "KK 1",
    "babTitle": "Persiapan Statistik & GSBPM 1–3",
    "sub": "PROSES",
    "id": "MP65",
    "topic": "Validitas Isi vs Validitas Konstruk",
    "stem": "Sebelum kuesioner indeks literasi statistik digunakan, BPS meminta panel 5 pakar metodologi dan akademisi untuk menilai apakah seluruh butir pertanyaan sudah mewakili seluruh dimensi konsep yang hendak diukur. Pengujian ini disebut ...",
    "options": [
      {
        "key": "A",
        "text": "Validitas Isi (Content Validity)"
      },
      {
        "key": "B",
        "text": "Reliabilitas Test-Retest"
      },
      {
        "key": "C",
        "text": "Validitas Eksternal Populasi"
      },
      {
        "key": "D",
        "text": "Uji Homoskedastisitas"
      },
      {
        "key": "E",
        "text": "Uji Independensi Chi-Square"
      }
    ],
    "answer": "A",
    "humanSummary": "Penilaian oleh panel ahli (expert judgment) untuk memastikan butir kuesioner telah mencakup seluruh cakupan dimensi konsep yang diukur adalah Validitas Isi (Content Validity).",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Panel 5 pakar menilai kelengkapan cakupan butir kuesioner",
                  "why": "Expert judgment"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Penilaian cakupan butir oleh pakar = Validitas Isi (Content Validity)",
                  "why": "Kunci Opsi A"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Validitas Isi (Content Validity) (Opsi A).",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Validitas Isi vs Validitas</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Penilaian oleh panel ahli (expert judgment) untuk memastikan butir kuesioner telah mencakup seluruh cakupan dimensi konsep yang diukur adalah Validitas Isi (Content Validity).</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Panel pakar cek kelengkapan butir kuesioner = Validitas Isi -> A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi A — Validitas Isi (Content Validity)",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 1</div><div class='vblock-sub'>Validitas Isi vs Validitas</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Penilaian oleh panel ahli (expert judgment) untuk memastikan butir kuesioner telah mencakup seluruh cakupan dimensi konsep yang diukur adalah Validitas Isi (Content Validity).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Validitas Isi (Content Validity)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Validitas Isi dievaluasi melalui telaah pakar terhadap cakupan domain pertanyaan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Reliabilitas Test-Retest</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Test-retest mengukur stabilitas hasil pada 2 waktu berbeda.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Validitas Eksternal Populasi</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Validitas eksternal terkait generalisasi ke populasi.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Uji Homoskedastisitas</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Homoskedastisitas adalah asumsi regresi.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Uji Independensi Chi-Square</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Chi-Square untuk tabel frekuensi kategori.</div></div></div>"
  },
  {
    "babId": "proses_02",
    "babCode": "KK 2",
    "babTitle": "Teknik Sampling & Galat Survei",
    "sub": "PROSES",
    "id": "MP66",
    "topic": "Alokasi Proporsional Stratified Sampling",
    "stem": "Sebuah kabupaten memiliki 3 strata kecamatan: Strata A (2.000 RT), Strata B (3.000 RT), dan Strata C (5.000 RT). Jika akan diambil total sampel n = 200 RT menggunakan Alokasi Proporsional, jumlah sampel dari Strata B adalah ...",
    "options": [
      {
        "key": "A",
        "text": "40 RT"
      },
      {
        "key": "B",
        "text": "50 RT"
      },
      {
        "key": "C",
        "text": "60 RT"
      },
      {
        "key": "D",
        "text": "80 RT"
      },
      {
        "key": "E",
        "text": "100 RT"
      }
    ],
    "answer": "C",
    "humanSummary": "Total N = 2.000 + 3.000 + 5.000 = 10.000 RT. Proporsi Strata B = 3.000 / 10.000 = 30%. Maka n_B = 30% × 200 = 60 RT.",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "N = 2.000 + 3.000 + 5.000 = 10.000; n = 200",
                  "why": "Fraksi sampling = 200/10.000 = 2%"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "n_B = (3.000 ÷ 10.000) × 200 = 0,30 × 200 = 60 RT",
                  "why": "Strata A = 40, Strata B = 60, Strata C = 100"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "60 RT (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Alokasi Proporsional Strat</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Total N = 2.000 + 3.000 + 5.000 = 10.000 RT. Proporsi Strata B = 3.000 / 10.000 = 30%. Maka n_B = 30% × 200 = 60 RT.</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "(3000 / 10000) × 200 = 60 RT -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — 60 RT",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Alokasi Proporsional Strat</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Total N = 2.000 + 3.000 + 5.000 = 10.000 RT. Proporsi Strata B = 3.000 / 10.000 = 30%. Maka n_B = 30% × 200 = 60 RT.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>40 RT</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 40 RT adalah jatah Strata A.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>50 RT</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Pembagian tidak proporsional.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>60 RT</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. 30% × 200 = 60 RT.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>80 RT</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Terlalu besar untuk Strata B.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>100 RT</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 100 RT adalah jatah Strata C.</div></div></div>"
  },
  {
    "babId": "proses_02",
    "babCode": "KK 2",
    "babTitle": "Teknik Sampling & Galat Survei",
    "sub": "PROSES",
    "id": "MP67",
    "topic": "Alokasi Neyman (Optimal) Stratified",
    "stem": "Berbeda dengan Alokasi Proporsional yang hanya melihat ukuran populasi (N_h), Alokasi Neyman dalam Stratified Random Sampling mengalokasikan ukuran sampel n_h lebih besar pada strata yang memiliki ...",
    "options": [
      {
        "key": "A",
        "text": "Biaya perjalanan termurah saja"
      },
      {
        "key": "B",
        "text": "Ukuran populasi (N_h) besar DAN simpangan baku internal (S_h) yang besar"
      },
      {
        "key": "C",
        "text": "Rata-rata pendapatan paling rendah"
      },
      {
        "key": "D",
        "text": "Jarak terdekat dari kantor BPS kabupaten"
      },
      {
        "key": "E",
        "text": "Simpangan baku internal (S_h) sama dengan nol"
      }
    ],
    "answer": "B",
    "humanSummary": "Rumus Alokasi Neyman: n_h ∝ N_h · S_h. Strata yang populasinya besar sekaligus lebih beragam (S_h besar) diberi sampel lebih banyak agar varians total penduga minimum.",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Rumus Neyman: n_h = n × (N_h·S_h) / Σ(N_i·S_i)",
                  "why": "Mempertimbangkan ukuran N_h dan keragaman S_h"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Strata dengan N_h besar dan S_h besar mendapat alokasi sampel lebih besar",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Ukuran populasi (N_h) besar DAN simpangan baku internal (S_h) yang besar (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Alokasi Neyman (Optimal) S</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Rumus Alokasi Neyman: n_h ∝ N_h · S_h. Strata yang populasinya besar sekaligus lebih beragam (S_h besar) diberi sampel lebih banyak agar varians total penduga minimum.</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Alokasi Neyman = sebanding N_h × S_h (ukuran & ragam besar) -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Ukuran populasi (N_h) besar DAN simpangan baku internal (S_h) yang besar",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Alokasi Neyman (Optimal) S</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Rumus Alokasi Neyman: n_h ∝ N_h · S_h. Strata yang populasinya besar sekaligus lebih beragam (S_h besar) diberi sampel lebih banyak agar varians total penduga minimum.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Biaya perjalanan termurah saja</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Memasukkan biaya per unit adalah Alokasi Optimum (Tschuprow/biaya).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Ukuran populasi (N_h) besar DAN simpangan baku internal (S_h) yang besar</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Neyman mengalokasikan sampel proporsional terhadap N_h · S_h.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Rata-rata pendapatan paling rendah</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Bukan berdasarkan nilai rata-rata terkecil.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Jarak terdekat dari kantor BPS kabupaten</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Jarak geografis tidak menentukan alokasi Neyman.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Simpangan baku internal (S_h) sama dengan nol</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Jika S_h = 0 (identik semua), cukup 1 sampel saja!</div></div></div>"
  },
  {
    "babId": "proses_02",
    "babCode": "KK 2",
    "babTitle": "Teknik Sampling & Galat Survei",
    "sub": "PROSES",
    "id": "MP68",
    "topic": "Teknik Sampling Non-Probabilitas (Snowball)",
    "stem": "Untuk meneliti populasi tersembunyi (hard-to-reach population) seperti pekerja migran informal tanpa daftar alamat resmi, peneliti mewawancarai 3 informan awal lalu meminta mereka merekomendasikan kenalan lain yang memenuhi kriteria. Teknik ini adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Stratified Random Sampling"
      },
      {
        "key": "B",
        "text": "Snowball Sampling"
      },
      {
        "key": "C",
        "text": "Cluster Random Sampling"
      },
      {
        "key": "D",
        "text": "Systematic Sampling"
      },
      {
        "key": "E",
        "text": "Multistage Random Sampling"
      }
    ],
    "answer": "B",
    "humanSummary": "Penarikan sampel berantai melalui rujukan dari responden awal ke responden berikutnya (khas untuk populasi tersembunyi tanpa sampling frame) disebut Snowball Sampling (non-probabilitas).",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Populasi tersembunyi tanpa frame → rekrut berantai via rekomendasi responden",
                  "why": "Bola salju menggelinding"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Rujukan berantai responden = Snowball Sampling (Non-Probabilitas)",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Snowball Sampling (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Teknik Sampling Non-Probab</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Penarikan sampel berantai melalui rujukan dari responden awal ke responden berikutnya (khas untuk populasi tersembunyi tanpa sampling frame) disebut Snowball Sampling (non-probabilitas).</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Rekrut berantai via rekomendasi responden = Snowball Sampling -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Snowball Sampling",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Teknik Sampling Non-Probab</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Penarikan sampel berantai melalui rujukan dari responden awal ke responden berikutnya (khas untuk populasi tersembunyi tanpa sampling frame) disebut Snowball Sampling (non-probabilitas).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Stratified Random Sampling</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Stratified butuh sampling frame lengkap.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Snowball Sampling</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Snowball Sampling mengandalkan rujukan berantai untuk populasi tersembunyi.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Cluster Random Sampling</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Cluster adalah probabilitas berbasis klaster wilayah.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Systematic Sampling</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Systematic butuh daftar urut kerangka sampel.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Multistage Random Sampling</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Multistage adalah teknik probabilitas bertahap.</div></div></div>"
  },
  {
    "babId": "proses_02",
    "babCode": "KK 2",
    "babTitle": "Teknik Sampling & Galat Survei",
    "sub": "PROSES",
    "id": "MP69",
    "topic": "Kapan Cluster Sampling Paling Dipilih",
    "stem": "Meskipun varians penduga Cluster Sampling umumnya lebih besar daripada Stratified Sampling (DEFF > 1), alasan operasional utama BPS tetap menggunakan Cluster/Multistage Sampling pada survei nasional (seperti Susenas) adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Untuk menghapus seluruh Non-Sampling Error di lapangan"
      },
      {
        "key": "B",
        "text": "Efisiensi biaya perjalanan & operasional karena pencacahan terkonsentrasi pada sebagian blok sensus terpilih, serta tidak perlu daftar rumah tangga se-Indonesia di awal"
      },
      {
        "key": "C",
        "text": "Karena Cluster Sampling tidak memerlukan penimbang (weight)"
      },
      {
        "key": "D",
        "text": "Agar setiap blok sensus di Indonesia pasti dicacah semua"
      },
      {
        "key": "E",
        "text": "Karena teknik SRS secara matematis selalu bias"
      }
    ],
    "answer": "B",
    "humanSummary": "Cluster/Multistage sangat menghemat biaya & waktu transportasi lapangan serta cukup menyusun listing rumah tangga di blok sensus terpilih saja (tidak perlu listing 70 juta RT se-Indonesia di awal).",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Survei nasional se-Indonesia: SRS langsung butuh daftar seluruh RT & biaya keliling raksasa",
                  "why": "Kendala biaya & kerangka sampel"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Cluster/Multistage = hemat biaya perjalanan + cukup listing di blok sensus terpilih",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Efisiensi biaya perjalanan & operasional karena pencacahan terkonsentrasi pada sebagian blok sensus terpilih, serta tidak perlu daftar rumah tangga se-Indonesia di awal (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Kapan Cluster Sampling Pal</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Cluster/Multistage sangat menghemat biaya & waktu transportasi lapangan serta cukup menyusun listing rumah tangga di blok sensus terpilih saja (tidak perlu listing 70 juta RT se-Indonesia di awal).</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Keunggulan Cluster/Multistage = hemat ongkos lapangan & tak perlu frame RT nasional -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Efisiensi biaya perjalanan & operasional karena pencacahan terkonsentrasi pada sebagian blok sensus terpilih, serta tidak perlu daftar rumah tangga se-Indonesia di awal",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Kapan Cluster Sampling Pal</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Cluster/Multistage sangat menghemat biaya & waktu transportasi lapangan serta cukup menyusun listing rumah tangga di blok sensus terpilih saja (tidak perlu listing 70 juta RT se-Indonesia di awal).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Untuk menghapus seluruh Non-Sampling Error di lapangan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Cluster tidak menghapus non-sampling error.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Efisiensi biaya perjalanan & operasional karena pencacahan terkonsentrasi pada sebagian blok sensus terpilih, serta tidak perlu daftar rumah tangga se-Indonesia di awal</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Efisiensi biaya transportasi dan efisiensi penyusunan kerangka sampel lokal.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Karena Cluster Sampling tidak memerlukan penimbang (weight)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Desain kompleks justru wajib memakai penimbang (weight).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Agar setiap blok sensus di Indonesia pasti dicacah semua</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Cluster hanya memilih SEBAGIAN klaster/blok sensus.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Karena teknik SRS secara matematis selalu bias</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. SRS secara matematis tak bias.</div></div></div>"
  },
  {
    "babId": "proses_02",
    "babCode": "KK 2",
    "babTitle": "Teknik Sampling & Galat Survei",
    "sub": "PROSES",
    "id": "MP70",
    "topic": "Jebakan Systematic Sampling (Periodisitas)",
    "stem": "Kelemahan utama Systematic Random Sampling (memilih tiap interval ke-k) yang dapat menimbulkan bias parah terjadi apabila ...",
    "options": [
      {
        "key": "A",
        "text": "Ukuran populasi sangat besar"
      },
      {
        "key": "B",
        "text": "Daftar kerangka sampel memiliki pola berulang (periodisitas) yang kebetulan sejajar dengan interval k"
      },
      {
        "key": "C",
        "text": "Angka acak awal dipilih antara 1 sampai k"
      },
      {
        "key": "D",
        "text": "Jumlah sampel merupakan bilangan genap"
      },
      {
        "key": "E",
        "text": "Data yang diukur berskala rasio"
      }
    ],
    "answer": "B",
    "humanSummary": "Jika urutan kerangka sampel berpola periodik yang bertepatan dengan interval k (misal tiap rumah ke-10 selalu rumah sudut yang luas), sampel sistematis akan bias ekstrem.",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Pola berulang di daftar sejajar interval k (mis. tiap unit ke-k selalu tipe sama)",
                  "why": "Periodicity bias"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Periodisitas sejajar interval k = bahaya utama Systematic Sampling",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Daftar kerangka sampel memiliki pola berulang (periodisitas) yang kebetulan sejajar dengan interval k (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Jebakan Systematic Samplin</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Jika urutan kerangka sampel berpola periodik yang bertepatan dengan interval k (misal tiap rumah ke-10 selalu rumah sudut yang luas), sampel sistematis akan bias ekstrem.</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Bahaya Systematic Sampling = pola berulang (periodisitas) sejajar interval k -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Daftar kerangka sampel memiliki pola berulang (periodisitas) yang kebetulan sejajar dengan interval k",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 2</div><div class='vblock-sub'>Jebakan Systematic Samplin</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Jika urutan kerangka sampel berpola periodik yang bertepatan dengan interval k (misal tiap rumah ke-10 selalu rumah sudut yang luas), sampel sistematis akan bias ekstrem.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Ukuran populasi sangat besar</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Systematic justru sangat praktis pada populasi besar.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Daftar kerangka sampel memiliki pola berulang (periodisitas) yang kebetulan sejajar dengan interval k</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Periodisitas dalam daftar yang sejajar dengan k merusak keterwakilan sampel.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Angka acak awal dipilih antara 1 sampai k</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Memilih r antara 1–k justru prosedur standar yang benar.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Jumlah sampel merupakan bilangan genap</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Genap/ganjil tidak menimbulkan bias.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Data yang diukur berskala rasio</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Berlaku untuk semua skala data.</div></div></div>"
  },
  {
    "babId": "proses_03",
    "babCode": "KK 3",
    "babTitle": "Pengumpulan Data & Mutu Lapangan",
    "sub": "PROSES",
    "id": "MP71",
    "topic": "Peran PML vs PPL di Lapangan BPS",
    "stem": "Dalam struktur organisasi lapangan survei BPS, tugas utama Pengawas/Pemeriksa Lapangan (PML) dibandingkan Petugas Pendataan Lapangan (PPL) adalah ...",
    "options": [
      {
        "key": "A",
        "text": "PML melakukan wawancara ke seluruh responden, sedangkan PPL hanya mengantar surat"
      },
      {
        "key": "B",
        "text": "PML mengawasi jadwal, memeriksa konsistensi isian kuesioner hasil cacah PPL, melakukan spot-check/re-interview, serta meng-approve data di FASIH"
      },
      {
        "key": "C",
        "text": "PML hanya bertugas mencetak publikasi Berita Resmi Statistik"
      },
      {
        "key": "D",
        "text": "PML merancang rumus penimbang nasional di BPS Pusat"
      },
      {
        "key": "E",
        "text": "PML menggantikan responden yang menolak diwawancarai"
      }
    ],
    "answer": "B",
    "humanSummary": "PPL bertugas mencacah langsung responden; PML mengawasi mutu lapangan, mengecek konsistensi isian PPL, melakukan spot-check, dan melakukan approval di FASIH.",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "PPL = pencacah responden; PML = pengawas/pemeriksa mutu lapangan",
                  "why": "Struktur QA lapangan BPS"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Tugas PML: supervisi, cek konsistensi, spot-check & approve data FASIH",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "PML mengawasi jadwal, memeriksa konsistensi isian kuesioner hasil cacah PPL, melakukan spot-check/re-interview, serta meng-approve data di FASIH (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Peran PML vs PPL di Lapang</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>PPL bertugas mencacah langsung responden; PML mengawasi mutu lapangan, mengecek konsistensi isian PPL, melakukan spot-check, dan melakukan approval di FASIH.</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "PPL = cacah; PML = awasi, cek isian, spot-check & approve FASIH -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — PML mengawasi jadwal, memeriksa konsistensi isian kuesioner hasil cacah PPL, melakukan spot-check/re-interview, serta meng-approve data di FASIH",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Peran PML vs PPL di Lapang</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>PPL bertugas mencacah langsung responden; PML mengawasi mutu lapangan, mengecek konsistensi isian PPL, melakukan spot-check, dan melakukan approval di FASIH.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>PML melakukan wawancara ke seluruh responden, sedangkan PPL hanya mengantar surat</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Wawancara utama dilakukan PPL, bukan PML.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>PML mengawasi jadwal, memeriksa konsistensi isian kuesioner hasil cacah PPL, melakukan spot-check/re-interview, serta meng-approve data di FASIH</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. PML bertanggung jawab atas supervisi, pemeriksaan mutu, spot-check, dan approval.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>PML hanya bertugas mencetak publikasi Berita Resmi Statistik</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. BRS disusun tim diseminasi/analisis.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>PML merancang rumus penimbang nasional di BPS Pusat</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Penimbang dirancang tim metodologi.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>PML menggantikan responden yang menolak diwawancarai</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tidak boleh menggantikan jawaban responden.</div></div></div>"
  },
  {
    "babId": "proses_03",
    "babCode": "KK 3",
    "babTitle": "Pengumpulan Data & Mutu Lapangan",
    "sub": "PROSES",
    "id": "MP72",
    "topic": "Social Desirability Bias",
    "stem": "Saat diwawancarai tatap muka (CAPI), banyak responden mengaku tidak pernah membuang sampah sembarangan atau selalu menyisihkan sedekah padahal perilaku sebenarnya berbeda karena ingin tampak baik di depan petugas. Bias ini disebut ...",
    "options": [
      {
        "key": "A",
        "text": "Recall Bias"
      },
      {
        "key": "B",
        "text": "Social Desirability Bias"
      },
      {
        "key": "C",
        "text": "Undercoverage Bias"
      },
      {
        "key": "D",
        "text": "Non-Response Bias"
      },
      {
        "key": "E",
        "text": "Attrition Bias"
      }
    ],
    "answer": "B",
    "humanSummary": "Kecenderungan responden menjawab sesuai norma sosial agar tampak baik di hadapan pewawancara disebut Social Desirability Bias (sering ditekan lewat moda pengisian mandiri seperti CAWI).",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Responden menjawab hal yang 'bagus secara sosial' agar tidak malu di depan petugas",
                  "why": "Efek kehadiran pewawancara"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Jawab agar tampak baik secara sosial = Social Desirability Bias",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Social Desirability Bias (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Social Desirability Bias</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Kecenderungan responden menjawab sesuai norma sosial agar tampak baik di hadapan pewawancara disebut Social Desirability Bias (sering ditekan lewat moda pengisian mandiri seperti CAWI).</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Jawab biar kelihatan baik di depan petugas = Social Desirability Bias -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Social Desirability Bias",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Social Desirability Bias</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Kecenderungan responden menjawab sesuai norma sosial agar tampak baik di hadapan pewawancara disebut Social Desirability Bias (sering ditekan lewat moda pengisian mandiri seperti CAWI).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Recall Bias</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Recall bias adalah kesalahan daya ingat masa lalu.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Social Desirability Bias</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Menjawab sesuai ekspektasi sosial agar tampak baik adalah Social Desirability Bias.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Undercoverage Bias</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Undercoverage adalah galat kerangka sampel.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Non-Response Bias</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Non-response adalah penolakan/tidak terhubung.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Attrition Bias</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Attrition adalah hilangnya responden panel.</div></div></div>"
  },
  {
    "babId": "proses_03",
    "babCode": "KK 3",
    "babTitle": "Pengumpulan Data & Mutu Lapangan",
    "sub": "PROSES",
    "id": "MP73",
    "topic": "Deteksi Kecurangan Lapangan via Paradata",
    "stem": "Melalui dashboard monitoring FASIH, PML melihat seorang PPL menyelesaikan 15 wawancara Susenas panjang masing-masing hanya dalam waktu 2 menit pada titik koordinat GPS yang persis sama di sebuah kafe. Data jejak digital yang dipakai PML mendeteksi anomali ini disebut ...",
    "options": [
      {
        "key": "A",
        "text": "Metadata Indikator"
      },
      {
        "key": "B",
        "text": "Paradata"
      },
      {
        "key": "C",
        "text": "Mikrodata Agregat"
      },
      {
        "key": "D",
        "text": "Cold-Deck Data"
      },
      {
        "key": "E",
        "text": "Data Panel"
      }
    ],
    "answer": "B",
    "humanSummary": "Data proses/jejak digital otomatis saat wawancara (durasi klik, timestamp, lokasi GPS, jumlah koreksi) disebut Paradata — instrumen vital QA untuk mendeteksi pemalsuan wawancara (curbstoning).",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Jejak digital: durasi 2 menit + koordinat GPS identik di kafe",
                  "why": "Data tentang proses pengumpulan data"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Jejak durasi & GPS aplikasi CAPI = Paradata",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Paradata (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Deteksi Kecurangan Lapanga</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Data proses/jejak digital otomatis saat wawancara (durasi klik, timestamp, lokasi GPS, jumlah koreksi) disebut Paradata — instrumen vital QA untuk mendeteksi pemalsuan wawancara (curbstoning).</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Jejak GPS, durasi klik & timestamp CAPI = Paradata -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Paradata",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Deteksi Kecurangan Lapanga</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Data proses/jejak digital otomatis saat wawancara (durasi klik, timestamp, lokasi GPS, jumlah koreksi) disebut Paradata — instrumen vital QA untuk mendeteksi pemalsuan wawancara (curbstoning).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Metadata Indikator</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Metadata indikator menjelaskan definisi indikator publikasi.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Paradata</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Paradata adalah data proses (GPS, durasi, timestamp) untuk pengawasan mutu lapangan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Mikrodata Agregat</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Bukan data agregat.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Cold-Deck Data</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Cold-deck adalah metode imputasi.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Data Panel</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Data panel adalah struktur data lintas waktu.</div></div></div>"
  },
  {
    "babId": "proses_03",
    "babCode": "KK 3",
    "babTitle": "Pengumpulan Data & Mutu Lapangan",
    "sub": "PROSES",
    "id": "MP74",
    "topic": "Mixed-Mode Data Collection (SP2020)",
    "stem": "Pada Sensus Penduduk 2020 (SP2020), BPS membuka tahap Sensus Penduduk Online (CAWI) terlebih dahulu, lalu penduduk yang belum berpartisipasi didatangi petugas lapangan (CAPI/PAPI). Strategi kombinasi ini disebut ...",
    "options": [
      {
        "key": "A",
        "text": "Single-Mode Enumeration"
      },
      {
        "key": "B",
        "text": "Sequential Mixed-Mode Data Collection"
      },
      {
        "key": "C",
        "text": "Pure Administrative Compilation"
      },
      {
        "key": "D",
        "text": "Snowball Enumeration"
      },
      {
        "key": "E",
        "text": "Passive Big Data Scraping"
      }
    ],
    "answer": "B",
    "humanSummary": "Menggunakan satu moda hemat biaya terlebih dahulu (CAWI online) lalu menindaklanjuti non-responden dengan moda wawancara tatap muka (CAPI/PAPI) disebut Sequential Mixed-Mode.",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Tahap 1: CAWI (Online) → Tahap 2: CAPI/PAPI bagi yang belum isi",
                  "why": "Berurutan (sequential)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Kombinasi moda berurutan untuk hemat biaya & jaga cakupan = Sequential Mixed-Mode",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Sequential Mixed-Mode Data Collection (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Mixed-Mode Data Collection</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Menggunakan satu moda hemat biaya terlebih dahulu (CAWI online) lalu menindaklanjuti non-responden dengan moda wawancara tatap muka (CAPI/PAPI) disebut Sequential Mixed-Mode.</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "CAWI dulu lalu lanjut CAPI/PAPI = Sequential Mixed-Mode -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Sequential Mixed-Mode Data Collection",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Mixed-Mode Data Collection</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Menggunakan satu moda hemat biaya terlebih dahulu (CAWI online) lalu menindaklanjuti non-responden dengan moda wawancara tatap muka (CAPI/PAPI) disebut Sequential Mixed-Mode.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Single-Mode Enumeration</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Menggunakan lebih dari satu moda.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Sequential Mixed-Mode Data Collection</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Kombinasi CAWI diikuti CAPI/PAPI adalah Sequential Mixed-Mode.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Pure Administrative Compilation</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tetap melibatkan pencacahan langsung, bukan murni kompromin.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Snowball Enumeration</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Sensus tidak memakai snowball.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Passive Big Data Scraping</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Bukan web scraping.</div></div></div>"
  },
  {
    "babId": "proses_03",
    "babCode": "KK 3",
    "babTitle": "Pengumpulan Data & Mutu Lapangan",
    "sub": "PROSES",
    "id": "MP75",
    "topic": "Unit Non-Response vs Item Non-Response",
    "stem": "Seorang responden rumah tangga bersedia diwawancarai hingga selesai, namun khusus pada Blok Pengeluaran untuk pertanyaan 'total tabungan', ia menolak menjawab sehingga 1 kolom kosong. Kasus ini disebut ...",
    "options": [
      {
        "key": "A",
        "text": "Unit Non-Response"
      },
      {
        "key": "B",
        "text": "Item Non-Response"
      },
      {
        "key": "C",
        "text": "Overcoverage"
      },
      {
        "key": "D",
        "text": "Undercoverage"
      },
      {
        "key": "E",
        "text": "Sampling Error"
      }
    ],
    "answer": "B",
    "humanSummary": "Unit Non-Response = seluruh kuesioner responden gagal diperoleh (ditangani dengan penyesuaian bobot/weighting); Item Non-Response = hanya sebagian pertanyaan kosong (ditangani dengan imputasi).",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Responden ikut survei, tapi 1 pertanyaan ('tabungan') kosong",
                  "why": "Sebagian item saja yang hilang"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Hilang sebagian variabel = Item Non-Response (solusi: Imputasi)",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Item Non-Response (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Unit Non-Response vs Item </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Unit Non-Response = seluruh kuesioner responden gagal diperoleh (ditangani dengan penyesuaian bobot/weighting); Item Non-Response = hanya sebagian pertanyaan kosong (ditangani dengan imputasi).</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Cuma 1–2 pertanyaan kosong = Item Non-Response (solusi Imputasi) -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Item Non-Response",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 3</div><div class='vblock-sub'>Unit Non-Response vs Item </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Unit Non-Response = seluruh kuesioner responden gagal diperoleh (ditangani dengan penyesuaian bobot/weighting); Item Non-Response = hanya sebagian pertanyaan kosong (ditangani dengan imputasi).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Unit Non-Response</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Unit non-response jika seluruh kuesioner responden gagal dicacah.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Item Non-Response</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Kekosongan pada butir pertanyaan tertentu saja adalah Item Non-Response.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Overcoverage</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Overcoverage adalah galat kerangka sampel.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Undercoverage</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Undercoverage adalah galat kerangka sampel.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Sampling Error</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Non-response termasuk Non-Sampling Error.</div></div></div>"
  },
  {
    "babId": "proses_04",
    "babCode": "KK 4",
    "babTitle": "Pengolahan, Cleaning, Imputasi & Weighting",
    "sub": "PROSES",
    "id": "MP76",
    "topic": "4 Jenis Validasi Editing (Range vs Consistency Check)",
    "stem": "Aturan validasi di FASIH yang memunculkan peringatan error saat petugas menginput usia anak = 10 tahun namun status perkawinannya terisi 'Cerai Hidup' merupakan contoh ...",
    "options": [
      {
        "key": "A",
        "text": "Range Check (cek rentang satu variabel)"
      },
      {
        "key": "B",
        "text": "Consistency / Relational Check (cek konsistensi logis antar variabel)"
      },
      {
        "key": "C",
        "text": "Format Check"
      },
      {
        "key": "D",
        "text": "Duplicate Key Check"
      },
      {
        "key": "E",
        "text": "Post-Stratification Check"
      }
    ],
    "answer": "B",
    "humanSummary": "Memeriksa keselarasan logika antara dua variabel atau lebih (umur vs status kawin, umur vs jenjang sekolah) disebut Consistency / Relational Check; Range Check hanya mengecek batas satu variabel (mis. umur 0–120).",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Membandingkan 2 variabel: Umur (10 th) vs Status Kawin (Cerai Hidup)",
                  "why": "Konflik logika antar kolom"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Cek logika antar variabel = Consistency / Relational Check",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Consistency / Relational Check (cek konsistensi logis antar variabel) (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>4 Jenis Validasi Editing (</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Memeriksa keselarasan logika antara dua variabel atau lebih (umur vs status kawin, umur vs jenjang sekolah) disebut Consistency / Relational Check; Range Check hanya mengecek batas satu variabel (mis. umur 0–120).</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Cek logika silang 2 variabel (umur vs kawin) = Consistency Check -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Consistency / Relational Check (cek konsistensi logis antar variabel)",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>4 Jenis Validasi Editing (</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Memeriksa keselarasan logika antara dua variabel atau lebih (umur vs status kawin, umur vs jenjang sekolah) disebut Consistency / Relational Check; Range Check hanya mengecek batas satu variabel (mis. umur 0–120).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Range Check (cek rentang satu variabel)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Range check hanya mengecek apakah 1 angka di luar batas min–max (mis. umur = 250).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Consistency / Relational Check (cek konsistensi logis antar variabel)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Memeriksa kewajaran hubungan dua variabel adalah Consistency/Relational Check.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Format Check</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Format check memeriksa tipe teks/angka/tanggal.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Duplicate Key Check</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Duplicate check memeriksa ID ganda.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Post-Stratification Check</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Post-stratification adalah kalibrasi bobot.</div></div></div>"
  },
  {
    "babId": "proses_04",
    "babCode": "KK 4",
    "babTitle": "Pengolahan, Cleaning, Imputasi & Weighting",
    "sub": "PROSES",
    "id": "MP77",
    "topic": "Penyesuaian Bobot Non-Response",
    "stem": "Di suatu strata desa, bobot dasar (Design Weight) tiap rumah tangga terpilih adalah 40. Karena hanya 80% rumah tangga eligible yang berhasil dicacah (Response Rate = 0,80), berapakah bobot baru setelah penyesuaian Non-Response?",
    "options": [
      {
        "key": "A",
        "text": "32"
      },
      {
        "key": "B",
        "text": "40"
      },
      {
        "key": "C",
        "text": "48"
      },
      {
        "key": "D",
        "text": "50"
      },
      {
        "key": "E",
        "text": "80"
      }
    ],
    "answer": "D",
    "humanSummary": "Bobot setelah penyesuaian non-response = Design Weight ÷ Response Rate = 40 ÷ 0,80 = 50 (responden yang berhasil dicacah menanggung porsi responden yang gagal dicacah).",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Design Weight = 40; Response Rate = 0,80",
                  "why": "Rumus: w_adj = d / RR"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "w_adj = 40 ÷ 0,80 = 50",
                  "why": "Bobot pasti MEMBESAR karena sampel efektif berkurang!"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "50 (Opsi D).",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Penyesuaian Bobot Non-Resp</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Bobot setelah penyesuaian non-response = Design Weight ÷ Response Rate = 40 ÷ 0,80 = 50 (responden yang berhasil dicacah menanggung porsi responden yang gagal dicacah).</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Bobot baru = 40 / 0,80 = 50 (jangan dikali 0,80!) -> D.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi D — 50",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Penyesuaian Bobot Non-Resp</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Bobot setelah penyesuaian non-response = Design Weight ÷ Response Rate = 40 ÷ 0,80 = 50 (responden yang berhasil dicacah menanggung porsi responden yang gagal dicacah).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>32</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 32 = 40 × 0,80 (terbalik! Bobot seharusnya naik, bukan turun).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>40</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Belum disesuaikan dengan non-response.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>48</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Menambah 20% bukan rumus eksak 40/0,80.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>50</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. 40 ÷ 0,80 = 50.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>80</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Perhitungan keliru.</div></div></div>"
  },
  {
    "babId": "proses_04",
    "babCode": "KK 4",
    "babTitle": "Pengolahan, Cleaning, Imputasi & Weighting",
    "sub": "PROSES",
    "id": "MP78",
    "topic": "Post-Stratification / Kalibrasi Bobot",
    "stem": "Setelah bobot survei disesuaikan terhadap non-response, total proyeksi penduduk hasil sampel masih sedikit berbeda dari angka Proyeksi Penduduk Resmi BPS menurut kelompok umur dan jenis kelamin. Tahap penyelarasan bobot agar cocok dengan total populasi resmi disebut ...",
    "options": [
      {
        "key": "A",
        "text": "Listwise Deletion"
      },
      {
        "key": "B",
        "text": "Post-Stratification / Kalibrasi Bobot (Benchmarking)"
      },
      {
        "key": "C",
        "text": "Top-Coding"
      },
      {
        "key": "D",
        "text": "Cell Suppression"
      },
      {
        "key": "E",
        "text": "Data Imputation"
      }
    ],
    "answer": "B",
    "humanSummary": "Menyesuaikan bobot akhir survei agar jumlah tertimbangnya tepat selaras dengan total populasi eksternal yang diketahui (proyeksi penduduk menurut umur/gender) disebut Post-Stratification / Kalibrasi.",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Menyamakan total tertimbang sampel dengan total Proyeksi Penduduk Resmi",
                  "why": "Benchmarking eksternal"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Penyelarasan bobot ke total eksternal = Post-Stratification / Kalibrasi",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Post-Stratification / Kalibrasi Bobot (Benchmarking) (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Post-Stratification / Kali</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Menyesuaikan bobot akhir survei agar jumlah tertimbangnya tepat selaras dengan total populasi eksternal yang diketahui (proyeksi penduduk menurut umur/gender) disebut Post-Stratification / Kalibrasi.</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Samakan bobot akhir dengan proyeksi penduduk resmi = Post-Stratification -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Post-Stratification / Kalibrasi Bobot (Benchmarking)",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Post-Stratification / Kali</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Menyesuaikan bobot akhir survei agar jumlah tertimbangnya tepat selaras dengan total populasi eksternal yang diketahui (proyeksi penduduk menurut umur/gender) disebut Post-Stratification / Kalibrasi.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Listwise Deletion</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Listwise deletion membuang baris yang kosong.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Post-Stratification / Kalibrasi Bobot (Benchmarking)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Post-Stratification/Kalibrasi menyelaraskan bobot dengan total populasi eksternal.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Top-Coding</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Top-coding adalah teknik SDC membatasi nilai ekstrem atas.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Cell Suppression</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Cell suppression adalah penyensoran sel sensitif SDC.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Data Imputation</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Imputasi mengisi nilai kosong, bukan menyelaraskan total populasi.</div></div></div>"
  },
  {
    "babId": "proses_04",
    "babCode": "KK 4",
    "babTitle": "Pengolahan, Cleaning, Imputasi & Weighting",
    "sub": "PROSES",
    "id": "MP79",
    "topic": "Kode Wilayah Kerja Statistik (10 Digit BPS)",
    "stem": "Dalam sistem kode wilayah kerja statistik baku BPS (misal 3204010005), susunan 10 digit tersebut dari kiri ke kanan secara berurutan mewakili ...",
    "options": [
      {
        "key": "A",
        "text": "2 digit Provinsi · 2 digit Kab/Kota · 3 digit Kecamatan · 3 digit Desa/Kelurahan"
      },
      {
        "key": "B",
        "text": "3 digit Provinsi · 2 digit Kab/Kota · 2 digit Kecamatan · 3 digit Desa/Kelurahan"
      },
      {
        "key": "C",
        "text": "2 digit Pulau · 2 digit Provinsi · 3 digit Kab/Kota · 3 digit Desa"
      },
      {
        "key": "D",
        "text": "4 digit Provinsi · 3 digit Kecamatan · 3 digit RT/RW"
      },
      {
        "key": "E",
        "text": "2 digit Negara · 2 digit Provinsi · 2 digit Kab/Kota · 4 digit Blok Sensus"
      }
    ],
    "answer": "A",
    "humanSummary": "Kode wilayah baku 10 digit BPS: 2 digit Provinsi (mis. 32 = Jabar) + 2 digit Kab/Kota (04) + 3 digit Kecamatan (010) + 3 digit Desa/Kelurahan (005).",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Contoh: 32 | 04 | 010 | 005 → 2 + 2 + 3 + 3 = 10 digit",
                  "why": "Kode wilayah statistik BPS"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "2 Provinsi · 2 Kab/Kota · 3 Kecamatan · 3 Desa/Kelurahan",
                  "why": "Kunci Opsi A"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "2 digit Provinsi · 2 digit Kab/Kota · 3 digit Kecamatan · 3 digit Desa/Kelurahan (Opsi A).",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Kode Wilayah Kerja Statist</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Kode wilayah baku 10 digit BPS: 2 digit Provinsi (mis. 32 = Jabar) + 2 digit Kab/Kota (04) + 3 digit Kecamatan (010) + 3 digit Desa/Kelurahan (005).</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Kode Wilayah BPS 10 digit = 2 Prov · 2 Kab · 3 Kec · 3 Desa -> A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi A — 2 digit Provinsi · 2 digit Kab/Kota · 3 digit Kecamatan · 3 digit Desa/Kelurahan",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Kode Wilayah Kerja Statist</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Kode wilayah baku 10 digit BPS: 2 digit Provinsi (mis. 32 = Jabar) + 2 digit Kab/Kota (04) + 3 digit Kecamatan (010) + 3 digit Desa/Kelurahan (005).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>2 digit Provinsi · 2 digit Kab/Kota · 3 digit Kecamatan · 3 digit Desa/Kelurahan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Susunan resmi 10 digit BPS adalah 2-2-3-3 (Prov-Kab/Kota-Kec-Desa).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>3 digit Provinsi · 2 digit Kab/Kota · 2 digit Kecamatan · 3 digit Desa/Kelurahan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Provinsi hanya 2 digit (11 s.d. 96).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>2 digit Pulau · 2 digit Provinsi · 3 digit Kab/Kota · 3 digit Desa</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tidak ada 2 digit kode pulau di awal.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>4 digit Provinsi · 3 digit Kecamatan · 3 digit RT/RW</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Provinsi 2 digit, bukan 4 digit.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>2 digit Negara · 2 digit Provinsi · 2 digit Kab/Kota · 4 digit Blok Sensus</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tidak diawali kode negara.</div></div></div>"
  },
  {
    "babId": "proses_04",
    "babCode": "KK 4",
    "babTitle": "Pengolahan, Cleaning, Imputasi & Weighting",
    "sub": "PROSES",
    "id": "MP80",
    "topic": "Bahaya Mean Imputation",
    "stem": "Kelemahan statistik utama apabila seluruh nilai hilang (missing values) pada variabel pendapatan langsung diganti dengan nilai rata-rata (Mean Imputation) adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Rata-rata sampel berubah sangat drastis"
      },
      {
        "key": "B",
        "text": "Varians dan simpangan baku data menjadi tertekan terlalu kecil secara semu (underestimate varians) serta merusak korelasi antar variabel"
      },
      {
        "key": "C",
        "text": "Seluruh data berubah menjadi skala nominal"
      },
      {
        "key": "D",
        "text": "Ukuran sampel berkurang setengahnya"
      },
      {
        "key": "E",
        "text": "Membuat seluruh nilai menjadi negatif"
      }
    ],
    "answer": "B",
    "humanSummary": "Menumpuk banyak nilai imputasi tepat di angka rata-rata (Mean Imputation) memang mempertahankan Mean, tetapi menekan Varians/SD secara semu dan melemahkan korelasi antar variabel.",
    "methods": [
      {
        "label": "Cara Dasar: Papan Kerja Utuh (A → Z)",
        "tier": "normal",
        "speedTag": "~40d",
        "fullWork": {
          "stages": [
            {
              "label": "Tahap 1 · Modal Soal & Identifikasi",
              "color": "blue",
              "lines": [
                {
                  "eq": "Banyak titik baru ditaruh persis di tengah (x̄)",
                  "why": "Jarak ke mean = 0 untuk semua data imputasi"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Mean tetap, tetapi Varians/SD mengecil semu & korelasi terdistorsi",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Varians dan simpangan baku data menjadi tertekan terlalu kecil secara semu (underestimate varians) serta merusak korelasi antar variabel (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Bahaya Mean Imputation</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Menumpuk banyak nilai imputasi tepat di angka rata-rata (Mean Imputation) memang mempertahankan Mean, tetapi menekan Varians/SD secara semu dan melemahkan korelasi antar variabel.</div></div>"
        }
      },
      {
        "label": "Cara Cepat Mentor BPS (<20 Detik)",
        "tier": "master",
        "speedTag": "~15d",
        "fullWork": {
          "stages": [
            {
              "label": "Jurus Kilat & Kunci",
              "color": "green",
              "lines": [
                {
                  "eq": "Mean Imputation = menekan Varians/SD terlalu kecil & merusak korelasi -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Varians dan simpangan baku data menjadi tertekan terlalu kecil secara semu (underestimate varians) serta merusak korelasi antar variabel",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 4</div><div class='vblock-sub'>Bahaya Mean Imputation</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Menumpuk banyak nilai imputasi tepat di angka rata-rata (Mean Imputation) memang mempertahankan Mean, tetapi menekan Varians/SD secara semu dan melemahkan korelasi antar variabel.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Rata-rata sampel berubah sangat drastis</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Mean justru tidak berubah pada Mean Imputation.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Varians dan simpangan baku data menjadi tertekan terlalu kecil secara semu (underestimate varians) serta merusak korelasi antar variabel</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Menumpuk nilai di rata-rata mengecilkan varians secara semu dan mendistorsi korelasi.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Seluruh data berubah menjadi skala nominal</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Skala tetap rasio.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Ukuran sampel berkurang setengahnya</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Ukuran sampel tetap utuh (tidak dibuang).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Membuat seluruh nilai menjadi negatif</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tidak membuat nilai menjadi negatif.</div></div></div>"
  }
]);
