window.SKB_STAT_MINI_BANK_REGISTER("UMUM", [
  {
    "babId": "umum_01",
    "babCode": "KU 1",
    "babTitle": "Konsep Dasar & Skala Data",
    "sub": "UMUM",
    "id": "MU01",
    "topic": "Skala Nomor Kamar vs Kelas Bintang Hotel",
    "stem": "Pada Survei Tingkat Penghunian Kamar (VHT-S) BPS, kuesioner mencatat dua kolom: (1) Nomor registrasi kamar hotel (misal 101, 205, 312) dan (2) Klasifikasi bintang hotel (Bintang 1 hingga Bintang 5). Skala pengukuran yang tepat untuk kolom (1) dan kolom (2) secara berurutan adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Nominal dan Ordinal"
      },
      {
        "key": "B",
        "text": "Ordinal dan Interval"
      },
      {
        "key": "C",
        "text": "Nominal dan Rasio"
      },
      {
        "key": "D",
        "text": "Interval dan Ordinal"
      },
      {
        "key": "E",
        "text": "Rasio dan Ordinal"
      }
    ],
    "answer": "A",
    "humanSummary": "Nomor kamar (101, 205) hanya berfungsi sebagai label identitas lokasi (Nominal), sedangkan klasifikasi Bintang 1–5 menunjukkan jenjang kualitas berurutan tanpa jarak pasti (Ordinal).",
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
                  "eq": "(1) Nomor kamar 101, 205, 312",
                  "why": "Angka label identitas lokasi kamar"
                },
                {
                  "eq": "(2) Kelas Bintang 1 s.d. Bintang 5",
                  "why": "Tingkatan mutu fasilitas berjenjang"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Nomor kamar tidak bermakna hitung atau urutan mutu → Skala Nominal",
                  "why": "Bukan interval/rasio"
                },
                {
                  "eq": "Bintang 5 > Bintang 4 > ... > Bintang 1 namun selisih mutu tidak seragam → Skala Ordinal",
                  "why": "Pasangan Nominal dan Ordinal"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Pasangan skala pengukuran adalah Nominal dan Ordinal (Opsi A).",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 1</div><div class='vblock-sub'>Skala Nomor Kamar vs Kel</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Nomor kamar (101, 205) hanya berfungsi sebagai label identitas lokasi (Nominal), sedangkan klasifikasi Bintang 1–5 menunjukkan jenjang kualitas berurutan tanpa jarak pasti (Ordinal).</div></div>"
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
                  "eq": "Nomor identitas = Nominal; peringkat bintang 1–5 = Ordinal -> A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Pasangan skala pengukuran adalah Nominal dan Ordinal (Opsi A).",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 1</div><div class='vblock-sub'>Skala Nomor Kamar vs Kel</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Nomor kamar (101, 205) hanya berfungsi sebagai label identitas lokasi (Nominal), sedangkan klasifikasi Bintang 1–5 menunjukkan jenjang kualitas berurutan tanpa jarak pasti (Ordinal).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Nominal dan Ordinal</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Nomor kamar adalah label identitas (Nominal) dan kelas bintang adalah peringkat fasilitas (Ordinal).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Ordinal dan Interval</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Nomor kamar bukan ordinal dan kelas bintang tidak memiliki jarak seragam (bukan interval).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Nominal dan Rasio</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Kelas bintang hotel tidak memiliki nol mutlak maupun perbandingan rasio kelipatan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Interval dan Ordinal</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Nomor kamar tidak memiliki jarak kuantitatif (bukan interval).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Rasio dan Ordinal</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Nomor kamar tidak berskala rasio.</div></div></div>"
  },
  {
    "babId": "umum_01",
    "babCode": "KU 1",
    "babTitle": "Konsep Dasar & Skala Data",
    "sub": "UMUM",
    "id": "MU02",
    "topic": "Sumber Data Primer vs Sekunder (Instansi Kesehatan)",
    "stem": "Petugas Dinas Kesehatan turun ke lapangan mengukur tekanan darah warga desa secara langsung dan mencatatnya ke buku register. Dua bulan kemudian, BPS Kabupaten meminta rekapitulasi jumlah penderita hipertensi dari register Dinas Kesehatan tersebut untuk dimasukkan ke buku 'Kecamatan Dalam Angka'. Status data tersebut adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Sekunder bagi Dinas Kesehatan dan primer bagi BPS Kabupaten"
      },
      {
        "key": "B",
        "text": "Primer bagi Dinas Kesehatan dan sekunder bagi BPS Kabupaten"
      },
      {
        "key": "C",
        "text": "Primer bagi kedua instansi karena sama-sama merupakan lembaga pemerintah"
      },
      {
        "key": "D",
        "text": "Sekunder bagi kedua instansi karena dicatat dalam buku register administrasi"
      },
      {
        "key": "E",
        "text": "Data eksperimen bagi Dinas Kesehatan dan data sensus bagi BPS Kabupaten"
      }
    ],
    "answer": "B",
    "humanSummary": "Dinas Kesehatan mengukur langsung di lapangan sehingga baginya data bersifat Primer; BPS Kabupaten mengutip dari register Dinas Kesehatan sehingga bagi BPS data tersebut adalah Sekunder (Kompromin).",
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
                  "eq": "Dinas Kesehatan: mengukur langsung tekanan darah warga",
                  "why": "Pengumpul pertama = Data Primer"
                },
                {
                  "eq": "BPS Kabupaten: menghimpun rekap dari register Dinas Kesehatan",
                  "why": "Mengambil dari pihak lain = Data Sekunder"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Bandingkan perspektif kedua instansi: Primer (Dinkes) vs Sekunder (BPS)",
                  "why": "Status selalu relatif terhadap siapa yang mengumpulkan langsung"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Data primer bagi Dinas Kesehatan dan data sekunder bagi BPS Kabupaten (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 1</div><div class='vblock-sub'>Sumber Data Primer vs Se</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Dinas Kesehatan mengukur langsung di lapangan sehingga baginya data bersifat Primer; BPS Kabupaten mengutip dari register Dinas Kesehatan sehingga bagi BPS data tersebut adalah Sekunder (Kompromin).</div></div>"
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
                  "eq": "Siapa yang turun ukur langsung = Primer (Dinkes); siapa yang ambil rekapnya = Sekunder (BPS) -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Data primer bagi Dinas Kesehatan dan data sekunder bagi BPS Kabupaten (Opsi B).",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 1</div><div class='vblock-sub'>Sumber Data Primer vs Se</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Dinas Kesehatan mengukur langsung di lapangan sehingga baginya data bersifat Primer; BPS Kabupaten mengutip dari register Dinas Kesehatan sehingga bagi BPS data tersebut adalah Sekunder (Kompromin).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Sekunder bagi Dinas Kesehatan dan primer bagi BPS Kabupaten</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Perspektif kedua instansi terbalik.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Primer bagi Dinas Kesehatan dan sekunder bagi BPS Kabupaten</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Dinas Kesehatan mengumpulkan langsung (primer), sedangkan BPS mengompilasi dari pihak lain (sekunder).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Primer bagi kedua instansi karena sama-sama merupakan lembaga pemerintah</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Status sesama instansi pemerintah tidak membuat data pihak lain menjadi data primer.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Sekunder bagi kedua instansi karena dicatat dalam buku register administrasi</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Pencatatan langsung ke register oleh pengumpulnya tetap merupakan data primer baginya.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Data eksperimen bagi Dinas Kesehatan dan data sensus bagi BPS Kabupaten</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Pengukuran observasional bukan eksperimen, dan pengutipan register bukan sensus lapangan BPS.</div></div></div>"
  },
  {
    "babId": "umum_01",
    "babCode": "KU 1",
    "babTitle": "Konsep Dasar & Skala Data",
    "sub": "UMUM",
    "id": "MU03",
    "topic": "Sensus Penuh: Sampling Error vs Non-Sampling Error",
    "stem": "Apabila sebuah lembaga statistik melaksanakan pencacahan lengkap (Sensus) terhadap 100% unit populasi tanpa melewatkan satu pun target, pernyataan yang paling akurat mengenai jenis galat dan status angka hasilnya adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Seluruh jenis galat (sampling maupun non-sampling error) otomatis menjadi tepat nol"
      },
      {
        "key": "B",
        "text": "Angka hasilnya tetap disebut statistik sampel karena masih ada risiko salah input"
      },
      {
        "key": "C",
        "text": "Sampling error menjadi nol karena seluruh populasi dicacah, namun non-sampling error tetap mungkin terjadi"
      },
      {
        "key": "D",
        "text": "Non-sampling error menjadi nol, tetapi sampling error tetap membesar seiring jumlah responden"
      },
      {
        "key": "E",
        "text": "Standard Error rata-rata meningkat tajam karena faktor koreksi populasi terbatas bernilai satu"
      }
    ],
    "answer": "C",
    "humanSummary": "Pada sensus penuh (n = N), sampling error = 0 karena tidak ada proses pemilihan sampel, tetapi kesalahan pencatatan, salah paham pertanyaan, atau entri data (non-sampling error) tetap dapat terjadi.",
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
                  "eq": "Sensus = pencacahan seluruh N unit populasi (n = N)",
                  "why": "Tidak ada ketidakpastian penarikan sampel"
                },
                {
                  "eq": "Namun interaksi manusia/instrumen di lapangan tetap luas",
                  "why": "Risiko salah jawab, salah kode, atau salah entri"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Sampling error = 0 (FPC = √[(N−N)/(N−1)] = 0)",
                  "why": "Bebas sampling error"
                },
                {
                  "eq": "Non-sampling error tetap ada (bahkan sering lebih sulit dikontrol pada sensus berskala besar)",
                  "why": "Kunci C"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Sampling error = 0, tetapi non-sampling error tetap mungkin terjadi (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 1</div><div class='vblock-sub'>Sensus Penuh: Sampling E</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada sensus penuh (n = N), sampling error = 0 karena tidak ada proses pemilihan sampel, tetapi kesalahan pencatatan, salah paham pertanyaan, atau entri data (non-sampling error) tetap dapat terjadi.</div></div>"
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
                  "eq": "Sensus penuh hapus sampling error (jadi 0), tapi TIDAK pernah otomatis menghapus non-sampling error -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Sampling error = 0, tetapi non-sampling error tetap mungkin terjadi (Opsi C).",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 1</div><div class='vblock-sub'>Sensus Penuh: Sampling E</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada sensus penuh (n = N), sampling error = 0 karena tidak ada proses pemilihan sampel, tetapi kesalahan pencatatan, salah paham pertanyaan, atau entri data (non-sampling error) tetap dapat terjadi.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Seluruh jenis galat (sampling maupun non-sampling error) otomatis menjadi tepat nol</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Non-sampling error (salah entri, responden lupa, bias pewawancara) tetap dapat terjadi pada sensus.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Angka hasilnya tetap disebut statistik sampel karena masih ada risiko salah input</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Hasil sensus lengkap populasi menghasilkan parameter populasi (bukan statistik sampel).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Sampling error menjadi nol karena seluruh populasi dicacah, namun non-sampling error tetap mungkin terjadi</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Sensus meniadakan sampling error, sementara non-sampling error tetap perlu dikendalikan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Non-sampling error menjadi nol, tetapi sampling error tetap membesar seiring jumlah responden</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Kebalikan total dari definisi sampling dan non-sampling error.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Standard Error rata-rata meningkat tajam karena faktor koreksi populasi terbatas bernilai satu</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Pada sensus (n = N), FPC = 0 sehingga Standard Error = 0.</div></div></div>"
  },
  {
    "babId": "umum_01",
    "babCode": "KU 1",
    "babTitle": "Konsep Dasar & Skala Data",
    "sub": "UMUM",
    "id": "MU04",
    "topic": "Variabel Rasio Diskrit vs Rasio Kontinu",
    "stem": "Dalam pendataan akomodasi hotel, manakah pasangan variabel yang secara berurutan mewakili data Rasio Diskrit dan Rasio Kontinu?",
    "options": [
      {
        "key": "A",
        "text": "Kategori bintang hotel dan suhu AC kamar dalam derajat Celcius"
      },
      {
        "key": "B",
        "text": "Luas lantai kamar (m²) dan jumlah resepsionis yang bertugas"
      },
      {
        "key": "C",
        "text": "Kode pos lokasi hotel dan pendapatan sewa kamar bulanan (Rupiah)"
      },
      {
        "key": "D",
        "text": "Jumlah kamar yang terisi pada malam tertentu dan rata-rata durasi menginap tamu (jam)"
      },
      {
        "key": "E",
        "text": "Jenis kelamin manajer hotel dan tahun berdirinya bangunan hotel"
      }
    ],
    "answer": "D",
    "humanSummary": "Jumlah kamar terisi diperoleh dari membilang (bulat, nol mutlak → Rasio Diskrit), sedangkan durasi menginap dalam jam diperoleh dari mengukur waktu (bisa pecahan, nol mutlak → Rasio Kontinu).",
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
                  "eq": "Syarat 1: Rasio Diskrit = nol mutlak + hasil membilang (bulat)",
                  "why": "Jumlah kamar terisi = 0, 1, 2, ..."
                },
                {
                  "eq": "Syarat 2: Rasio Kontinu = nol mutlak + hasil mengukur (pecahan)",
                  "why": "Durasi menginap (jam) = 0, 18,5, 24,25, ..."
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "B menukar urutannya (Kontinu lalu Diskrit); A, C, E memuat variabel Nominal/Ordinal/Interval",
                  "why": "Hanya Opsi D yang tepat berurutan"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "Jumlah kamar terisi (Rasio Diskrit) dan durasi menginap (Rasio Kontinu) (Opsi D).",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 1</div><div class='vblock-sub'>Variabel Rasio Diskrit v</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Jumlah kamar terisi diperoleh dari membilang (bulat, nol mutlak → Rasio Diskrit), sedangkan durasi menginap dalam jam diperoleh dari mengukur waktu (bisa pecahan, nol mutlak → Rasio Kontinu).</div></div>"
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
                  "eq": "Cek urutan: Diskrit (membilang = jumlah kamar) lalu Kontinu (mengukur = durasi jam) -> D.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Jumlah kamar terisi (Rasio Diskrit) dan durasi menginap (Rasio Kontinu) (Opsi D).",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 1</div><div class='vblock-sub'>Variabel Rasio Diskrit v</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Jumlah kamar terisi diperoleh dari membilang (bulat, nol mutlak → Rasio Diskrit), sedangkan durasi menginap dalam jam diperoleh dari mengukur waktu (bisa pecahan, nol mutlak → Rasio Kontinu).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Kategori bintang hotel dan suhu AC kamar dalam derajat Celcius</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Bintang hotel adalah ordinal dan suhu Celcius adalah interval.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Luas lantai kamar (m²) dan jumlah resepsionis yang bertugas</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Urutannya terbalik: luas lantai (m²) adalah kontinu dan jumlah resepsionis adalah diskrit.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Kode pos lokasi hotel dan pendapatan sewa kamar bulanan (Rupiah)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Kode pos berskala nominal, bukan rasio diskrit.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Jumlah kamar yang terisi pada malam tertentu dan rata-rata durasi menginap tamu (jam)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Jumlah kamar terisi = Rasio Diskrit dan durasi menginap = Rasio Kontinu.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Jenis kelamin manajer hotel dan tahun berdirinya bangunan hotel</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Jenis kelamin adalah nominal dan tahun berdiri adalah interval.</div></div></div>"
  },
  {
    "babId": "umum_01",
    "babCode": "KU 1",
    "babTitle": "Konsep Dasar & Skala Data",
    "sub": "UMUM",
    "id": "MU05",
    "topic": "Skala Interval pada Tahun Kalender",
    "stem": "Data sensus mencatat tahun berdirinya dua perusahaan: Perusahaan P berdiri tahun 1980 dan Perusahaan Q berdiri tahun 2000. Pernyataan manakah yang sahih secara statistik berdasarkan skala pengukuran variabel 'Tahun Berdiri'?",
    "options": [
      {
        "key": "A",
        "text": "Tahun berdiri berskala rasio sehingga tahun 2000 tepat 1,01 kali lebih tua dari tahun 1980"
      },
      {
        "key": "B",
        "text": "Tahun berdiri berskala nominal sehingga selisih 2000 − 1980 tidak memiliki makna kuantitatif"
      },
      {
        "key": "C",
        "text": "Tahun berdiri berskala ordinal sehingga kita hanya tahu P lebih dulu berdiri tanpa tahu selisih tahunnya"
      },
      {
        "key": "D",
        "text": "Tahun berdiri berskala rasio diskrit karena tidak pernah bernilai pecahan di kalender"
      },
      {
        "key": "E",
        "text": "Tahun berdiri berskala interval sehingga selisih 20 tahun bermakna, tetapi rasio 2000/1980 tidak bermakna"
      }
    ],
    "answer": "E",
    "humanSummary": "Tahun kalender Masehi memiliki satuan jarak seragam (1 tahun), namun titik nolnya bersifat konvensi (bukan nol mutlak waktu), sehingga berskala Interval: selisih 20 tahun sah, rasio pembagian tidak sah.",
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
                  "eq": "Variabel: Tahun kalender (1980 dan 2000)",
                  "why": "Jarak antar tahun seragam (1 tahun), nol semu"
                },
                {
                  "eq": "Skala: Interval",
                  "why": "Sah operasi selisih (+ / −), haram operasi rasio (÷)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Selisih 2000 − 1980 = 20 tahun (usia P 20 tahun lebih tua dari Q) → SAH",
                  "why": "Rasio 2000 / 1980 = 1,01 → TIDAK SAH"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi E",
              "color": "green",
              "lines": [
                {
                  "eq": "Berskala interval: selisih 20 tahun sah, rasio tidak bermakna (Opsi E).",
                  "why": "Kunci sahih: Opsi E"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 1</div><div class='vblock-sub'>Skala Interval pada Tahu</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Tahun kalender Masehi memiliki satuan jarak seragam (1 tahun), namun titik nolnya bersifat konvensi (bukan nol mutlak waktu), sehingga berskala Interval: selisih 20 tahun sah, rasio pembagian tidak sah.</div></div>"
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
                  "eq": "Tahun kalender = Trio Interval → selisih sah, pembagian rasio tidak sah -> E.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Berskala interval: selisih 20 tahun sah, rasio tidak bermakna (Opsi E).",
                  "why": "Opsi E ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 1</div><div class='vblock-sub'>Skala Interval pada Tahu</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Tahun kalender Masehi memiliki satuan jarak seragam (1 tahun), namun titik nolnya bersifat konvensi (bukan nol mutlak waktu), sehingga berskala Interval: selisih 20 tahun sah, rasio pembagian tidak sah.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Tahun berdiri berskala rasio sehingga tahun 2000 tepat 1,01 kali lebih tua dari tahun 1980</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tahun kalender tidak punya nol mutlak sehingga bukan skala rasio.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Tahun berdiri berskala nominal sehingga selisih 2000 − 1980 tidak memiliki makna kuantitatif</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Selisih 20 tahun jelas memiliki makna kuantitatif yang eksak.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Tahun berdiri berskala ordinal sehingga kita hanya tahu P lebih dulu berdiri tanpa tahu selisih tahunnya</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Jarak 20 tahun diketahui secara pasti sehingga lebih tinggi dari skala ordinal.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Tahun berdiri berskala rasio diskrit karena tidak pernah bernilai pecahan di kalender</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tahun kalender berskala interval (berbeda dengan 'usia perusahaan' yang berskala rasio).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>E &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Tahun berdiri berskala interval sehingga selisih 20 tahun bermakna, tetapi rasio 2000/1980 tidak bermakna</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Skala interval membolehkan selisih tetapi tidak membolehkan perbandingan rasio kelipatan.</div></div></div>"
  },
  {
    "babId": "umum_01",
    "babCode": "KU 1",
    "babTitle": "Konsep Dasar & Skala Data",
    "sub": "UMUM",
    "id": "MU06",
    "topic": "Struktur Time Series Univariat",
    "stem": "BPS Provinsi Jawa Tengah mempublikasikan deretan angka Nilai Tukar Petani (NTP) tingkat Provinsi Jawa Tengah setiap bulan secara berurutan mulai Januari 2018 hingga Desember 2026 (108 observasi bulanan). Struktur data tersebut adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Data deret waktu (time series) univariat"
      },
      {
        "key": "B",
        "text": "Data kerat lintang (cross-section) bulanan"
      },
      {
        "key": "C",
        "text": "Data panel seimbang (balanced panel)"
      },
      {
        "key": "D",
        "text": "Data pooled cross-section pertanian"
      },
      {
        "key": "E",
        "text": "Data spasial multi-wilayah"
      }
    ],
    "answer": "A",
    "humanSummary": "Hanya terdapat satu entitas wilayah (Provinsi Jawa Tengah) dengan satu variabel (NTP) yang diamati berurutan pada 108 periode waktu → Time Series Univariat.",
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
                  "eq": "Jumlah entitas N = 1 (Provinsi Jawa Tengah saja)",
                  "why": "Jumlah variabel = 1 (NTP)"
                },
                {
                  "eq": "Jumlah periode waktu T = 108 bulan berurutan",
                  "why": "Jan 2018 – Des 2026"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Satu unit × banyak waktu × satu variabel = Time Series Univariat",
                  "why": "Bukan Panel karena N = 1"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Struktur data adalah Time Series Univariat (Opsi A).",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 1</div><div class='vblock-sub'>Struktur Time Series Uni</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Hanya terdapat satu entitas wilayah (Provinsi Jawa Tengah) dengan satu variabel (NTP) yang diamati berurutan pada 108 periode waktu → Time Series Univariat.</div></div>"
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
                  "eq": "1 wilayah + 1 variabel + 108 bulan berurut = Time Series Univariat -> A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Struktur data adalah Time Series Univariat (Opsi A).",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 1</div><div class='vblock-sub'>Struktur Time Series Uni</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Hanya terdapat satu entitas wilayah (Provinsi Jawa Tengah) dengan satu variabel (NTP) yang diamati berurutan pada 108 periode waktu → Time Series Univariat.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Data deret waktu (time series) univariat</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Satu objek (Jawa Tengah) dan satu variabel (NTP) diamati berurutan sepanjang 108 bulan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Data kerat lintang (cross-section) bulanan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Cross-section hanya memotret satu titik waktu untuk banyak unit.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Data panel seimbang (balanced panel)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Data panel membutuhkan lebih dari satu unit cross-section (N ≥ 2).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Data pooled cross-section pertanian</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Pooled cross-section menggabungkan sampel unit berbeda lintas waktu.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Data spasial multi-wilayah</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Hanya ada satu wilayah (Jawa Tengah), bukan multi-wilayah.</div></div></div>"
  },
  {
    "babId": "umum_01",
    "babCode": "KU 1",
    "babTitle": "Konsep Dasar & Skala Data",
    "sub": "UMUM",
    "id": "MU07",
    "topic": "Unbalanced Panel Data",
    "stem": "Peneliti melacak laporan keuangan dari 200 perusahaan manufaktur yang SAMA setiap tahun selama periode 2021–2025. Namun, sebanyak 18 perusahaan tutup permanen pada tahun 2024 sehingga hanya memiliki data untuk tahun 2021–2023. Struktur himpunan data yang terbentuk adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Balanced panel data karena dirancang dari 200 perusahaan yang sama"
      },
      {
        "key": "B",
        "text": "Unbalanced panel data karena mengamati entitas sama lintas waktu dengan jumlah periode tak lengkap pada sebagian unit"
      },
      {
        "key": "C",
        "text": "Single cross-section karena tidak semua perusahaan bertahan sampai tahun 2025"
      },
      {
        "key": "D",
        "text": "Time series murni karena perusahaan yang tutup keluar dari catatan tahunan"
      },
      {
        "key": "E",
        "text": "Pooled cross-section karena perusahaan yang diamati pada 2024 berbeda dari 2021"
      }
    ],
    "answer": "B",
    "humanSummary": "Karena rancangan tetap melacak entitas yang sama lintas waktu tetapi sebagian unit tidak hadir di seluruh periode (akibat tutup/atrisi), datanya disebut Unbalanced Panel Data.",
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
                  "eq": "Entitas: 200 perusahaan yang SAMA dilacak 2021–2025",
                  "why": "Merupakan Data Panel"
                },
                {
                  "eq": "18 perusahaan hanya teramati 3 tahun (2021–2023), 182 perusahaan lengkap 5 tahun",
                  "why": "Jumlah T tidak seragam antar unit"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Panel dengan jumlah periode T tidak sama untuk semua unit = Unbalanced Panel",
                  "why": "Bukan Pooled karena tidak mengundi sampel baru tiap tahun"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Struktur data adalah Unbalanced Panel Data (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 1</div><div class='vblock-sub'>Unbalanced Panel Data</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Karena rancangan tetap melacak entitas yang sama lintas waktu tetapi sebagian unit tidak hadir di seluruh periode (akibat tutup/atrisi), datanya disebut Unbalanced Panel Data.</div></div>"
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
                  "eq": "Entitas sama dilacak lintas tahun + ada yang berhenti di tengah (atrisi) = Unbalanced Panel -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Struktur data adalah Unbalanced Panel Data (Opsi B).",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 1</div><div class='vblock-sub'>Unbalanced Panel Data</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Karena rancangan tetap melacak entitas yang sama lintas waktu tetapi sebagian unit tidak hadir di seluruh periode (akibat tutup/atrisi), datanya disebut Unbalanced Panel Data.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Balanced panel data karena dirancang dari 200 perusahaan yang sama</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Balanced panel menuntut setiap unit memiliki kelengkapan periode waktu yang persis sama.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Unbalanced panel data karena mengamati entitas sama lintas waktu dengan jumlah periode tak lengkap pada sebagian unit</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Pelacakan entitas sama lintas waktu dengan kelengkapan periode berbeda membentuk unbalanced panel.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Single cross-section karena tidak semua perusahaan bertahan sampai tahun 2025</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Data mencakup lima periode waktu, bukan satu titik waktu.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Time series murni karena perusahaan yang tutup keluar dari catatan tahunan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Melibatkan ratusan perusahaan (N = 200), bukan satu entitas tunggal.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Pooled cross-section karena perusahaan yang diamati pada 2024 berbeda dari 2021</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Pooled cross-section muncul dari penarikan sampel acak baru setiap tahun, bukan atrisi dari panel yang sama.</div></div></div>"
  },
  {
    "babId": "umum_01",
    "babCode": "KU 1",
    "babTitle": "Konsep Dasar & Skala Data",
    "sub": "UMUM",
    "id": "MU08",
    "topic": "Konversi Skala Interval ke Rasio (Suhu Kelvin)",
    "stem": "Dalam suatu penelitian iklim dan efisiensi energi, peneliti ingin menghitung rasio perbandingan suhu mutlak dan Koefisien Variasi suhu ruang penyimpanan. Suhu awal tercatat dalam derajat Celcius (°C). Transformasi yang secara sahih mengubah skala data tersebut dari Interval menjadi Rasio adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Mengubah satuan suhu ke derajat Fahrenheit dengan rumus F = 1,8C + 32"
      },
      {
        "key": "B",
        "text": "Menstandarkan seluruh data suhu Celcius menjadi skor baku Z = (C − C̄)/s"
      },
      {
        "key": "C",
        "text": "Mengubah satuan suhu ke Kelvin dengan rumus K = C + 273,15 agar memiliki titik nol mutlak"
      },
      {
        "key": "D",
        "text": "Mengelompokkan suhu Celcius menjadi tiga kategori: Dingin, Sejuk, dan Panas"
      },
      {
        "key": "E",
        "text": "Mengalikan seluruh nilai suhu Celcius dengan konstanta 10 agar bebas angka desimal"
      }
    ],
    "answer": "C",
    "humanSummary": "Menambahkan 273,15 mengonversi Celcius ke skala Kelvin di mana 0 K adalah nol mutlak termodinamika (ketiadaan energi kinetik termal), sehingga skalanya naik dari Interval ke Rasio.",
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
                  "eq": "Suhu Celcius (°C): nol semu (0°C = air membeku) → Skala Interval",
                  "why": "Belum sah dihitung rasio atau CV"
                },
                {
                  "eq": "Konversi ke Kelvin: K = °C + 273,15 → 0 K adalah nol mutlak fisis",
                  "why": "Skala menjadi Rasio"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Fahrenheit & Z-score tetap berskala Interval (nol semu)",
                  "why": "Kategori Dingin/Sejuk/Panas menurunkan ke Ordinal"
                },
                {
                  "eq": "Hanya Kelvin (Opsi C) yang membawa data ke skala Rasio",
                  "why": "Kunci C"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Konversi ke Kelvin (K = C + 273,15) mengubah skala menjadi Rasio (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 1</div><div class='vblock-sub'>Konversi Skala Interval </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Menambahkan 273,15 mengonversi Celcius ke skala Kelvin di mana 0 K adalah nol mutlak termodinamika (ketiadaan energi kinetik termal), sehingga skalanya naik dari Interval ke Rasio.</div></div>"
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
                  "eq": "Satu-satunya skala suhu berskala Rasio (punya nol mutlak) adalah Kelvin (+273,15) -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Konversi ke Kelvin (K = C + 273,15) mengubah skala menjadi Rasio (Opsi C).",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 1</div><div class='vblock-sub'>Konversi Skala Interval </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Menambahkan 273,15 mengonversi Celcius ke skala Kelvin di mana 0 K adalah nol mutlak termodinamika (ketiadaan energi kinetik termal), sehingga skalanya naik dari Interval ke Rasio.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Mengubah satuan suhu ke derajat Fahrenheit dengan rumus F = 1,8C + 32</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Fahrenheit tetap memiliki titik nol semu sehingga tetap berskala interval.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Menstandarkan seluruh data suhu Celcius menjadi skor baku Z = (C − C̄)/s</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Skor baku Z berpusat di rata-rata (Z = 0 adalah rata-rata, bukan ketiadaan mutlak) sehingga berskala interval.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Mengubah satuan suhu ke Kelvin dengan rumus K = C + 273,15 agar memiliki titik nol mutlak</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Skala Kelvin memiliki titik nol mutlak (0 K) sehingga operasi rasio dan CV sahih dilakukan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Mengelompokkan suhu Celcius menjadi tiga kategori: Dingin, Sejuk, dan Panas</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Pengelompokan justru menurunkan skala menjadi ordinal.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Mengalikan seluruh nilai suhu Celcius dengan konstanta 10 agar bebas angka desimal</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Mengalikan Celcius dengan 10 tetap mempertahankan 0°C sebagai titik beku (nol semu).</div></div></div>"
  },
  {
    "babId": "umum_01",
    "babCode": "KU 1",
    "babTitle": "Konsep Dasar & Skala Data",
    "sub": "UMUM",
    "id": "MU09",
    "topic": "Identifikasi Aktivitas Statistika Inferensia",
    "stem": "Dari lima aktivitas kerja harian seorang Statistisi Ahli Pertama berikut, manakah yang secara tegas tergolong aktivitas Statistika Inferensia?",
    "options": [
      {
        "key": "A",
        "text": "Menghitung rata-rata dan median pengeluaran rumah tangga dari data Sensus Lengkap sebuah desa"
      },
      {
        "key": "B",
        "text": "Membuat grafik garis perkembangan inflasi bulanan tahun 2020 hingga 2026 dalam publikasi BRS"
      },
      {
        "key": "C",
        "text": "Menyusun tabel silang persentase angkatan kerja menurut pendidikan pada 800 responden sampel"
      },
      {
        "key": "D",
        "text": "Melakukan uji t dua sampel independen pada α = 5% untuk menyimpulkan perbedaan upah populasi buruh tani antarkabupaten dari sampel"
      },
      {
        "key": "E",
        "text": "Menghitung nilai maksimum, minimum, dan jangkauan antarkuartil harga cabai selama 30 hari di pasar induk"
      }
    ],
    "answer": "D",
    "humanSummary": "Uji t pada α = 5% untuk menyimpulkan perbedaan parameter populasi dari data sampel adalah inti Statistika Inferensia (pengujian hipotesis), sedangkan A, B, C, E semata-mata meringkas data (Deskriptif).",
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
                  "eq": "Ciri Statistika Inferensia: generalisasi sampel → populasi melalui estimasi CI atau uji hipotesis",
                  "why": "Ada α = 5% dan kesimpulan populasi"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Opsi A, B, C, E hanya menghitung statistik ringkas/grafik/tabel tanpa inferensi populasi",
                  "why": "Semuanya Deskriptif"
                },
                {
                  "eq": "Opsi D melakukan uji t pada α = 5% untuk menarik kesimpulan populasi",
                  "why": "Kunci D"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "Uji t dua sampel independen pada α = 5% untuk populasi adalah Inferensia (Opsi D).",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 1</div><div class='vblock-sub'>Identifikasi Aktivitas S</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Uji t pada α = 5% untuk menyimpulkan perbedaan parameter populasi dari data sampel adalah inti Statistika Inferensia (pengujian hipotesis), sedangkan A, B, C, E semata-mata meringkas data (Deskriptif).</div></div>"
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
                  "eq": "Cari kata kunci 'uji t / α = 5% / menyimpulkan populasi dari sampel' -> D.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Uji t dua sampel independen pada α = 5% untuk populasi adalah Inferensia (Opsi D).",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 1</div><div class='vblock-sub'>Identifikasi Aktivitas S</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Uji t pada α = 5% untuk menyimpulkan perbedaan parameter populasi dari data sampel adalah inti Statistika Inferensia (pengujian hipotesis), sedangkan A, B, C, E semata-mata meringkas data (Deskriptif).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Menghitung rata-rata dan median pengeluaran rumah tangga dari data Sensus Lengkap sebuah desa</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Meringkas data sensus lengkap menjadi mean dan median adalah statistika deskriptif.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Membuat grafik garis perkembangan inflasi bulanan tahun 2020 hingga 2026 dalam publikasi BRS</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Visualisasi grafik garis data historis adalah statistika deskriptif.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Menyusun tabel silang persentase angkatan kerja menurut pendidikan pada 800 responden sampel</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Menyusun tabel silang sampel tanpa uji Chi-Square adalah statistika deskriptif.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Melakukan uji t dua sampel independen pada α = 5% untuk menyimpulkan perbedaan upah populasi buruh tani antarkabupaten dari sampel</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Pengujian hipotesis (uji t pada α = 5%) untuk menarik kesimpulan populasi adalah statistika inferensia.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Menghitung nilai maksimum, minimum, dan jangkauan antarkuartil harga cabai selama 30 hari di pasar induk</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Menghitung min, maks, dan IQR dari data 30 hari adalah statistika deskriptif.</div></div></div>"
  },
  {
    "babId": "umum_02",
    "babCode": "KU 2",
    "babTitle": "Statistika Deskriptif & Sebaran",
    "sub": "UMUM",
    "id": "MU10",
    "topic": "Mean, Median & Modus Data Genap",
    "stem": "Jumlah dokumen yang diverifikasi seorang pengawas selama 6 hari kerja adalah: 5, 7, 8, 10, 12, 12. Nilai Mean, Median, dan Modus data tersebut secara berurutan adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Mean = 9,0; Median = 8,5; Modus = 12"
      },
      {
        "key": "B",
        "text": "Mean = 8,5; Median = 9,0; Modus = 12"
      },
      {
        "key": "C",
        "text": "Mean = 9,0; Median = 10,0; Modus = 12"
      },
      {
        "key": "D",
        "text": "Mean = 9,0; Median = 9,0; Modus = 10"
      },
      {
        "key": "E",
        "text": "Mean = 9,0; Median = 9,0; Modus = 12"
      }
    ],
    "answer": "E",
    "humanSummary": "Total = 5+7+8+10+12+12 = 54 → Mean = 54/6 = 9,0; karena n = 6 genap, Median = rata-rata data ke-3 dan ke-4 = (8+10)/2 = 9,0; Modus = 12 (muncul 2 kali).",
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
                  "eq": "Data urut (n = 6 genap): 5, 7, 8, 10, 12, 12",
                  "why": "Jumlah total = 54"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Mean = 54 / 6 = 9,0",
                  "why": "Rata-rata eksak"
                },
                {
                  "eq": "Median = (data ke-3 + data ke-4) / 2 = (8 + 10) / 2 = 9,0",
                  "why": "Data genap ambil rata-rata 2 nilai tengah"
                },
                {
                  "eq": "Modus = 12 (frekuensi 2)",
                  "why": "Kunci E"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi E",
              "color": "green",
              "lines": [
                {
                  "eq": "Mean = 9,0; Median = 9,0; Modus = 12 (Opsi E).",
                  "why": "Kunci sahih: Opsi E"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Mean, Median & Modus Dat</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Total = 5+7+8+10+12+12 = 54 → Mean = 54/6 = 9,0; karena n = 6 genap, Median = rata-rata data ke-3 dan ke-4 = (8+10)/2 = 9,0; Modus = 12 (muncul 2 kali).</div></div>"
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
                  "eq": "Jumlah 54/6 = 9; tengah (8+10)/2 = 9; terbanyak = 12 -> E.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Mean = 9,0; Median = 9,0; Modus = 12 (Opsi E).",
                  "why": "Opsi E ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Mean, Median & Modus Dat</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Total = 5+7+8+10+12+12 = 54 → Mean = 54/6 = 9,0; karena n = 6 genap, Median = rata-rata data ke-3 dan ke-4 = (8+10)/2 = 9,0; Modus = 12 (muncul 2 kali).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Mean = 9,0; Median = 8,5; Modus = 12</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Rata-rata 8 dan 10 adalah 9,0, bukan 8,5.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Mean = 8,5; Median = 9,0; Modus = 12</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 54 dibagi 6 adalah 9,0, bukan 8,5.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Mean = 9,0; Median = 10,0; Modus = 12</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Pada n genap, median adalah rata-rata posisi ke-3 dan ke-4 (9,0), bukan hanya data ke-4 (10).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Mean = 9,0; Median = 9,0; Modus = 10</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Nilai terbanyak muncul adalah 12, bukan 10.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>E &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Mean = 9,0; Median = 9,0; Modus = 12</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Mean = 9,0, Median = 9,0, dan Modus = 12.</div></div></div>"
  },
  {
    "babId": "umum_02",
    "babCode": "KU 2",
    "babTitle": "Statistika Deskriptif & Sebaran",
    "sub": "UMUM",
    "id": "MU11",
    "topic": "Varians Populasi Penuh (Pembagi N)",
    "stem": "Sebuah pulau kecil hanya memiliki tepat 4 stasiun pengukur curah hujan (seluruh populasi, N = 4). Catatan curah hujan hari ini (mm) adalah: 10, 14, 18, dan 22. Nilai varians populasi (σ²) dari seluruh data tersebut adalah ...",
    "options": [
      {
        "key": "A",
        "text": "20,00"
      },
      {
        "key": "B",
        "text": "26,67"
      },
      {
        "key": "C",
        "text": "16,00"
      },
      {
        "key": "D",
        "text": "80,00"
      },
      {
        "key": "E",
        "text": "4,47"
      }
    ],
    "answer": "A",
    "humanSummary": "Mean populasi μ = (10+14+18+22)/4 = 16. Kuadrat simpangan = (−6)²+(−2)²+(+2)²+(+6)² = 36+4+4+36 = 80. Karena seluruh populasi (N = 4), σ² = 80 / 4 = 20,00.",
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
                  "eq": "Populasi penuh N = 4: [10, 14, 18, 22]",
                  "why": "μ = 64 / 4 = 16"
                },
                {
                  "eq": "Simpangan terhadap 16: −6, −2, +2, +6",
                  "why": "Kuadratnya: 36, 4, 4, 36 → SS = 80"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Karena ditanya VARIANS POPULASI (seluruh 4 stasiun), bagi dengan N = 4",
                  "why": "σ² = 80 / 4 = 20,00 (bukan 80/3 = 26,67!)"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Nilai varians populasi σ² adalah 20,00 (Opsi A).",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Varians Populasi Penuh (</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Mean populasi μ = (10+14+18+22)/4 = 16. Kuadrat simpangan = (−6)²+(−2)²+(+2)²+(+6)² = 36+4+4+36 = 80. Karena seluruh populasi (N = 4), σ² = 80 / 4 = 20,00.</div></div>"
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
                  "eq": "Hati-hati kebalikan jebakan: soal ini bilang 'seluruh populasi (N = 4)' → bagi N = 4 → 80/4 = 20,00 (jangan pilih B = 26,67 yang dibagi n−1!) -> A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Nilai varians populasi σ² adalah 20,00 (Opsi A).",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Varians Populasi Penuh (</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Mean populasi μ = (10+14+18+22)/4 = 16. Kuadrat simpangan = (−6)²+(−2)²+(+2)²+(+6)² = 36+4+4+36 = 80. Karena seluruh populasi (N = 4), σ² = 80 / 4 = 20,00.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>20,00</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. SS = 36+4+4+36 = 80, lalu dibagi N = 4 → σ² = 20,00.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>26,67</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 26,67 = 80/3 menggunakan pembagi sampel (n − 1), padahal data adalah populasi penuh.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>16,00</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 16,00 adalah nilai rata-rata populasi (μ), bukan varians.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>80,00</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 80,00 adalah jumlah kuadrat simpangan (SS), belum dibagi N = 4.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>4,47</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 4,47 = √20 adalah simpangan baku populasi (σ), bukan varians (σ²).</div></div></div>"
  },
  {
    "babId": "umum_02",
    "babCode": "KU 2",
    "babTitle": "Statistika Deskriptif & Sebaran",
    "sub": "UMUM",
    "id": "MU12",
    "topic": "Transformasi Linear dengan Koefisien Negatif",
    "stem": "Variabel X memiliki rata-rata x̄ = 10 dan simpangan baku s_x = 4. Jika dibentuk variabel baru Y = −3X + 20, berapakah nilai rata-rata (ȳ), simpangan baku (s_y), dan varians (s_y²) dari Y secara berurutan?",
    "options": [
      {
        "key": "A",
        "text": "ȳ = −10; s_y = −12; s_y² = 144"
      },
      {
        "key": "B",
        "text": "ȳ = −10; s_y = 12; s_y² = 144"
      },
      {
        "key": "C",
        "text": "ȳ = −10; s_y = 32; s_y² = 1.024"
      },
      {
        "key": "D",
        "text": "ȳ = 50; s_y = 12; s_y² = 144"
      },
      {
        "key": "E",
        "text": "ȳ = −10; s_y = 12; s_y² = −144"
      }
    ],
    "answer": "B",
    "humanSummary": "ȳ = −3(10) + 20 = −30 + 20 = −10. Simpangan baku selalu NON-NEGATIF: s_y = |−3| × 4 = +12. Varians s_y² = (−3)² × 4² = 9 × 16 = 144.",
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
                  "eq": "Modal: x̄ = 10, s_x = 4, transformasi Y = −3X + 20",
                  "why": "a = −3, b = +20"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "ȳ = −3(10) + 20 = −10",
                  "why": "Tanda minus tetap berlaku pada mean"
                },
                {
                  "eq": "s_y = |a| · s_x = |−3| × 4 = +12 (haram negatif!)",
                  "why": "s_y² = 12² = 144"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "ȳ = −10; s_y = 12; s_y² = 144 (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Transformasi Linear deng</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>ȳ = −3(10) + 20 = −30 + 20 = −10. Simpangan baku selalu NON-NEGATIF: s_y = |−3| × 4 = +12. Varians s_y² = (−3)² × 4² = 9 × 16 = 144.</div></div>"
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
                  "eq": "Awas jebakan Opsi A (s_y = −12): Simpangan Baku dan Varians TIDAK PERNAH BERNILAI NEGATIF! Pakai nilai mutlak |−3| = 3 -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "ȳ = −10; s_y = 12; s_y² = 144 (Opsi B).",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Transformasi Linear deng</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>ȳ = −3(10) + 20 = −30 + 20 = −10. Simpangan baku selalu NON-NEGATIF: s_y = |−3| × 4 = +12. Varians s_y² = (−3)² × 4² = 9 × 16 = 144.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>ȳ = −10; s_y = −12; s_y² = 144</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Simpangan baku tidak mungkin bernilai negatif (−12); harus memakai |−3| = +3.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>ȳ = −10; s_y = 12; s_y² = 144</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. ȳ = −10, s_y = |−3|×4 = 12, dan s_y² = 144.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>ȳ = −10; s_y = 32; s_y² = 1.024</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Keliru menambahkan konstanta +20 ke simpangan baku (12 + 20 = 32).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>ȳ = 50; s_y = 12; s_y² = 144</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Keliru menghitung 3(10) + 20 = 50 (mengabaikan tanda minus pada −3).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>ȳ = −10; s_y = 12; s_y² = −144</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Varians adalah kuadrat simpangan sehingga tidak pernah negatif.</div></div></div>"
  },
  {
    "babId": "umum_02",
    "babCode": "KU 2",
    "babTitle": "Statistika Deskriptif & Sebaran",
    "sub": "UMUM",
    "id": "MU13",
    "topic": "Mean Data Berkelompok",
    "stem": "Distribusi skor kuis 20 peserta pelatihan tersaji dalam 3 kelas interval: kelas 10–19 (f = 4), kelas 20–29 (f = 10), dan kelas 30–39 (f = 6). Menggunakan titik tengah kelas (m_i), nilai rata-rata (Mean) data berkelompok tersebut adalah ...",
    "options": [
      {
        "key": "A",
        "text": "24,5"
      },
      {
        "key": "B",
        "text": "25,0"
      },
      {
        "key": "C",
        "text": "25,5"
      },
      {
        "key": "D",
        "text": "26,0"
      },
      {
        "key": "E",
        "text": "26,5"
      }
    ],
    "answer": "C",
    "humanSummary": "Titik tengah kelas: m₁ = 14,5; m₂ = 24,5; m₃ = 34,5. Σ(f_i·m_i) = 4(14,5) + 10(24,5) + 6(34,5) = 58 + 245 + 207 = 510. Total f = 20 → Mean = 510 / 20 = 25,5.",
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
                  "eq": "Titik tengah: (10+19)/2 = 14,5; (20+29)/2 = 24,5; (30+39)/2 = 34,5",
                  "why": "Total f = 4 + 10 + 6 = 20"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Hitung Σ(f·m) = 58 + 245 + 207 = 510",
                  "why": "Atau metode coding dari 24,5: (−10×4 + 0×10 + 10×6)/20 = +20/20 = +1,0!"
                },
                {
                  "eq": "Mean = 24,5 + 1,0 = 25,5 (cocok dengan 510/20 = 25,5)",
                  "why": "Kunci C"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Nilai Mean data berkelompok adalah 25,5 (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Mean Data Berkelompok</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Titik tengah kelas: m₁ = 14,5; m₂ = 24,5; m₃ = 34,5. Σ(f_i·m_i) = 4(14,5) + 10(24,5) + 6(34,5) = 58 + 245 + 207 = 510. Total f = 20 → Mean = 510 / 20 = 25,5.</div></div>"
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
                  "eq": "Metode coding 5 detik: pilih pusat tengah 24,5 → deviasi = (−10×4 + 10×6)/20 = +20/20 = +1,0 → 24,5 + 1,0 = 25,5 -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Nilai Mean data berkelompok adalah 25,5 (Opsi C).",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Mean Data Berkelompok</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Titik tengah kelas: m₁ = 14,5; m₂ = 24,5; m₃ = 34,5. Σ(f_i·m_i) = 4(14,5) + 10(24,5) + 6(34,5) = 58 + 245 + 207 = 510. Total f = 20 → Mean = 510 / 20 = 25,5.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>24,5</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 24,5 adalah titik tengah kelas median/modus (20–29), belum memperhitungkan berat f₃ = 6 > f₁ = 4.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>25,0</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 25,0 muncul jika keliru mengambil titik tengah bulat 15, 25, 35 tanpa memperhatikan batas 10–19 (seharusnya 25+1=26).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>25,5</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. (4×14,5 + 10×24,5 + 6×34,5)/20 = 510/20 = 25,5.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>26,0</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 26,0 terjadi bila titik tengah keliru diambil 15, 25, 35 ((60+250+210)/20 = 26).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>26,5</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Terlalu tinggi dari hasil pembobotan 510/20.</div></div></div>"
  },
  {
    "babId": "umum_02",
    "babCode": "KU 2",
    "babTitle": "Statistika Deskriptif & Sebaran",
    "sub": "UMUM",
    "id": "MU14",
    "topic": "Menghitung Desil ke-3 (D₃)",
    "stem": "Diberikan 9 data terurut nilai indeks desa membangun: 11, 13, 15, 19, 21, 24, 28, 30, 35. Dengan rumus letak Desil ke-i = i(n + 1)/10, berapakah nilai Desil ke-3 (D₃) dari data tersebut?",
    "options": [
      {
        "key": "A",
        "text": "13"
      },
      {
        "key": "B",
        "text": "14"
      },
      {
        "key": "C",
        "text": "19"
      },
      {
        "key": "D",
        "text": "15"
      },
      {
        "key": "E",
        "text": "21"
      }
    ],
    "answer": "D",
    "humanSummary": "Letak D₃ = 3 × (9 + 1) / 10 = 30 / 10 = data ke-3. Pada data terurut [11, 13, 15, ...], nilai pada urutan ke-3 adalah 15.",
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
                  "eq": "Data urut (n = 9): x₁=11, x₂=13, x₃=15, x₄=19, ..., x₉=35",
                  "why": "Rumus letak D_i = i(n + 1) / 10"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Letak D₃ = 3 × (9 + 1) / 10 = 3 × 10 / 10 = 3",
                  "why": "Tepat di posisi bilangan bulat ke-3"
                },
                {
                  "eq": "Nilai x₃ = 15",
                  "why": "Kunci D"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "Nilai Desil ke-3 (D₃) adalah 15 (Opsi D).",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Menghitung Desil ke-3 (D</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Letak D₃ = 3 × (9 + 1) / 10 = 30 / 10 = data ke-3. Pada data terurut [11, 13, 15, ...], nilai pada urutan ke-3 adalah 15.</div></div>"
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
                  "eq": "Posisi D₃ = 3(9+1)/10 = posisi ke-3 → lihat angka ke-3 = 15 -> D.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Nilai Desil ke-3 (D₃) adalah 15 (Opsi D).",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Menghitung Desil ke-3 (D</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Letak D₃ = 3 × (9 + 1) / 10 = 30 / 10 = data ke-3. Pada data terurut [11, 13, 15, ...], nilai pada urutan ke-3 adalah 15.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>13</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 13 adalah data urutan ke-2 (Desil ke-2).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>14</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tidak perlu interpolasi karena posisi 3(10)/10 tepat bulat ke-3.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>19</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 19 adalah data urutan ke-4 (Desil ke-4).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>15</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Posisi D₃ = 3(9+1)/10 = 3, yaitu nilai 15.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>21</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 21 adalah data urutan ke-5 (Median / Desil ke-5).</div></div></div>"
  },
  {
    "babId": "umum_02",
    "babCode": "KU 2",
    "babTitle": "Statistika Deskriptif & Sebaran",
    "sub": "UMUM",
    "id": "MU15",
    "topic": "Menghitung Nilai Asli dari Skor Baku Z",
    "stem": "Pada distribusi skor ujian kompetensi dengan rata-rata x̄ = 65 dan simpangan baku s = 8, seorang peserta memperoleh skor baku Z = −1,50. Berapakah skor mentah (x) peserta tersebut?",
    "options": [
      {
        "key": "A",
        "text": "77"
      },
      {
        "key": "B",
        "text": "57"
      },
      {
        "key": "C",
        "text": "63,5"
      },
      {
        "key": "D",
        "text": "51"
      },
      {
        "key": "E",
        "text": "53"
      }
    ],
    "answer": "E",
    "humanSummary": "Dari Z = (x − x̄)/s diperoleh x = x̄ + Z·s = 65 + (−1,50)(8) = 65 − 12 = 53.",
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
                  "eq": "Diketahui: x̄ = 65, s = 8, Z = −1,50",
                  "why": "Balik rumus Z = (x − x̄)/s → x = x̄ + Z·s"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Z · s = (−1,50) × 8 = −12",
                  "why": "1,5 SD di bawah rata-rata"
                },
                {
                  "eq": "x = 65 − 12 = 53",
                  "why": "Kunci E"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi E",
              "color": "green",
              "lines": [
                {
                  "eq": "Skor mentah peserta tersebut adalah 53 (Opsi E).",
                  "why": "Kunci sahih: Opsi E"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Menghitung Nilai Asli da</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Dari Z = (x − x̄)/s diperoleh x = x̄ + Z·s = 65 + (−1,50)(8) = 65 − 12 = 53.</div></div>"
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
                  "eq": "Z = −1,5 berarti 1,5 kali SD (1,5 × 8 = 12) di BAWAH 65 → 65 − 12 = 53 -> E.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Skor mentah peserta tersebut adalah 53 (Opsi E).",
                  "why": "Opsi E ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Menghitung Nilai Asli da</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Dari Z = (x − x̄)/s diperoleh x = x̄ + Z·s = 65 + (−1,50)(8) = 65 − 12 = 53.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>77</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 77 = 65 + 12 keliru mengabaikan tanda negatif pada Z = −1,50.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>57</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 57 = 65 − 8 hanya mengurangi 1 SD (Z = −1,0), bukan 1,5 SD.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>63,5</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 63,5 = 65 − 1,5 lupa mengalikan Z dengan s = 8.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>51</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Kesalahan pengurangan 65 − 12.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>E &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>53</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. x = 65 + (−1,5)(8) = 65 − 12 = 53.</div></div></div>"
  },
  {
    "babId": "umum_02",
    "babCode": "KU 2",
    "babTitle": "Statistika Deskriptif & Sebaran",
    "sub": "UMUM",
    "id": "MU16",
    "topic": "Mean Harmonik untuk Kecepatan Rata-rata",
    "stem": "Seorang pengawas BPS menempuh perjalanan pulang-pergi ke kecamatan lokasi survei melewati rute jarak yang sama persis. Saat berangkat kecepatannya 60 km/jam dan saat pulang kecepatannya 40 km/jam. Rata-rata kecepatan sepanjang perjalanan pulang-pergi tersebut (menggunakan Mean Harmonik) adalah ...",
    "options": [
      {
        "key": "A",
        "text": "48,0 km/jam"
      },
      {
        "key": "B",
        "text": "50,0 km/jam"
      },
      {
        "key": "C",
        "text": "49,0 km/jam"
      },
      {
        "key": "D",
        "text": "45,0 km/jam"
      },
      {
        "key": "E",
        "text": "52,0 km/jam"
      }
    ],
    "answer": "A",
    "humanSummary": "Untuk rata-rata laju/kecepatan pada jarak yang sama, wajib memakai Mean Harmonik: HM = 2·v₁·v₂ / (v₁ + v₂) = (2 × 60 × 40) / (60 + 40) = 4.800 / 100 = 48,0 km/jam.",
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
                  "eq": "v₁ = 60 km/jam, v₂ = 40 km/jam, jarak berangkat = jarak pulang",
                  "why": "Rumus Mean Harmonik 2 angka: 2ab/(a+b)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "HM = (2 × 60 × 40) / (60 + 40) = 4.800 / 100 = 48,0 km/jam",
                  "why": "Cek konkret (jarak 120 km): berangkat 2 jam + pulang 3 jam = 240 km / 5 jam = 48 km/jam ✓"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Kecepatan rata-rata perjalanan adalah 48,0 km/jam (Opsi A).",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Mean Harmonik untuk Kece</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Untuk rata-rata laju/kecepatan pada jarak yang sama, wajib memakai Mean Harmonik: HM = 2·v₁·v₂ / (v₁ + v₂) = (2 × 60 × 40) / (60 + 40) = 4.800 / 100 = 48,0 km/jam.</div></div>"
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
                  "eq": "Awas Opsi B (50 km/jam = rata-rata aritmetika!) dan C (49 km/jam = Mean Geometrik √2400). Kecepatan jarak sama = Mean Harmonik = 2ab/(a+b) = 48 -> A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kecepatan rata-rata perjalanan adalah 48,0 km/jam (Opsi A).",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Mean Harmonik untuk Kece</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Untuk rata-rata laju/kecepatan pada jarak yang sama, wajib memakai Mean Harmonik: HM = 2·v₁·v₂ / (v₁ + v₂) = (2 × 60 × 40) / (60 + 40) = 4.800 / 100 = 48,0 km/jam.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>48,0 km/jam</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. HM = (2 × 60 × 40)/(60 + 40) = 48,0 km/jam.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>50,0 km/jam</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 50,0 km/jam adalah mean aritmetika (hanya berlaku bila WAKTU tempuhnya sama, bukan jaraknya).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>49,0 km/jam</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 49,0 km/jam mendekati mean geometrik √(60×40) = 48,99.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>45,0 km/jam</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tidak sesuai hasil 4.800 / 100.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>52,0 km/jam</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Melebihi batas atas mean aritmetika (50); HM selalu ≤ GM ≤ AM.</div></div></div>"
  },
  {
    "babId": "umum_02",
    "babCode": "KU 2",
    "babTitle": "Statistika Deskriptif & Sebaran",
    "sub": "UMUM",
    "id": "MU17",
    "topic": "Distribusi Menceng Kiri (Skewness Negatif)",
    "stem": "Sebuah ujian saringan terasa sangat mudah sehingga mayoritas peserta mendapat nilai 85–95, sementara segelintir peserta yang tidak belajar memperoleh nilai 20–35 (membentuk ekor memanjang ke kiri). Karakteristik kemencengan dan hubungan ukuran pemusatan distribusi tersebut adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Skewness positif dengan urutan Modus < Median < Mean"
      },
      {
        "key": "B",
        "text": "Skewness negatif dengan urutan Mean < Median < Modus"
      },
      {
        "key": "C",
        "text": "Skewness negatif dengan urutan Modus < Median < Mean"
      },
      {
        "key": "D",
        "text": "Skewness nol karena mayoritas peserta berada di rentang 85–95"
      },
      {
        "key": "E",
        "text": "Skewness positif dengan urutan Mean < Median < Modus"
      }
    ],
    "answer": "B",
    "humanSummary": "Ekor memanjang ke kiri berarti distribusi Menceng Kiri (Skewness Negatif). Nilai-nilai rendah ekstrem (20–35) menarik Mean ke kiri paling kecil, sehingga Mean < Median < Modus.",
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
                  "eq": "Puncak data di kanan (85–95), ekor memanjang ke kiri (20–35)",
                  "why": "Arah ekor ke kiri = Skewness Negatif"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Nilai rendah menarik Mean paling kiri (terkecil), Modus di puncak kanan (terbesar)",
                  "why": "Urutan: Mean < Median < Modus"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Skewness negatif dengan urutan Mean < Median < Modus (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Distribusi Menceng Kiri </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Ekor memanjang ke kiri berarti distribusi Menceng Kiri (Skewness Negatif). Nilai-nilai rendah ekstrem (20–35) menarik Mean ke kiri paling kecil, sehingga Mean < Median < Modus.</div></div>"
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
                  "eq": "Ekor kiri panjang = Negatif = Mean tertarik turun paling kecil (Mean < Median < Modus) -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Skewness negatif dengan urutan Mean < Median < Modus (Opsi B).",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Distribusi Menceng Kiri </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Ekor memanjang ke kiri berarti distribusi Menceng Kiri (Skewness Negatif). Nilai-nilai rendah ekstrem (20–35) menarik Mean ke kiri paling kecil, sehingga Mean < Median < Modus.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Skewness positif dengan urutan Modus < Median < Mean</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Itu karakteristik distribusi menceng kanan (positif).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Skewness negatif dengan urutan Mean < Median < Modus</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Ekor kiri panjang = skewness negatif dan nilai rendah menarik Mean paling kecil (Mean < Median < Modus).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Skewness negatif dengan urutan Modus < Median < Mean</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Urutan Modus < Median < Mean adalah kebalikan dari skewness negatif.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Skewness nol karena mayoritas peserta berada di rentang 85–95</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Skewness nol hanya terjadi pada distribusi simetris.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Skewness positif dengan urutan Mean < Median < Modus</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tanda skewness dan urutan pemusatan saling bertentangan.</div></div></div>"
  },
  {
    "babId": "umum_02",
    "babCode": "KU 2",
    "babTitle": "Statistika Deskriptif & Sebaran",
    "sub": "UMUM",
    "id": "MU18",
    "topic": "Sensitivitas Range vs Ketahanan IQR",
    "stem": "Data terurut 7 nilai adalah: 2, 4, 6, 8, 10, 12, 14. Apabila nilai tertinggi 14 salah ketik menjadi 100, bagaimanakah perubahan yang terjadi pada Jangkauan (Range) dan Jangkauan Antarkuartil (IQR)?",
    "options": [
      {
        "key": "A",
        "text": "Range naik dari 12 menjadi 98, dan IQR ikut melonjak dari 8 menjadi 94"
      },
      {
        "key": "B",
        "text": "Range tetap 12, sedangkan IQR naik dari 8 menjadi 98"
      },
      {
        "key": "C",
        "text": "Range melonjak dari 12 menjadi 98, sedangkan IQR tetap 8 tidak berubah"
      },
      {
        "key": "D",
        "text": "Baik Range maupun IQR sama-sama tidak berubah oleh kesalahan ketik satu data"
      },
      {
        "key": "E",
        "text": "Range naik dari 12 menjadi 100, sedangkan IQR turun menjadi 6"
      }
    ],
    "answer": "C",
    "humanSummary": "Awal: Range = 14 − 2 = 12; Q1 (data ke-2) = 4, Q3 (data ke-6) = 12 → IQR = 8. Setelah 14 → 100: Range = 100 − 2 = 98, sedangkan data ke-2 (4) dan ke-6 (12) tetap sama sehingga IQR tetap 8!",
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
                  "eq": "Data awal (n = 7): [2, 4, 6, 8, 10, 12, 14]",
                  "why": "Range = 14 − 2 = 12; Q1 = x₂ = 4, Q3 = x₆ = 12 → IQR = 8"
                },
                {
                  "eq": "Data salah ketik: [2, 4, 6, 8, 10, 12, 100]",
                  "why": "Hanya x₇ yang berubah"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Range baru = 100 − 2 = 98 (melonjak 8×!)",
                  "why": "Range sangat rapuh terhadap outlier"
                },
                {
                  "eq": "Q1 = 4 dan Q3 = 12 tidak tersentuh → IQR baru = 12 − 4 = 8 (tetap)",
                  "why": "IQR kebal outlier ekstrem"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Range melonjak dari 12 menjadi 98, sedangkan IQR tetap 8 (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Sensitivitas Range vs Ke</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Awal: Range = 14 − 2 = 12; Q1 (data ke-2) = 4, Q3 (data ke-6) = 12 → IQR = 8. Setelah 14 → 100: Range = 100 − 2 = 98, sedangkan data ke-2 (4) dan ke-6 (12) tetap sama sehingga IQR tetap 8!</div></div>"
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
                  "eq": "Range pakai ujung maks−min (100−2 = 98); IQR pakai x₆−x₂ (12−4 = 8 tetap) -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Range melonjak dari 12 menjadi 98, sedangkan IQR tetap 8 (Opsi C).",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Sensitivitas Range vs Ke</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Awal: Range = 14 − 2 = 12; Q1 (data ke-2) = 4, Q3 (data ke-6) = 12 → IQR = 8. Setelah 14 → 100: Range = 100 − 2 = 98, sedangkan data ke-2 (4) dan ke-6 (12) tetap sama sehingga IQR tetap 8!</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Range naik dari 12 menjadi 98, dan IQR ikut melonjak dari 8 menjadi 94</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. IQR hanya bergantung pada Q1 dan Q3 (posisi ke-2 dan ke-6) sehingga tidak berubah.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Range tetap 12, sedangkan IQR naik dari 8 menjadi 98</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Efek pada Range dan IQR terbalik.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Range melonjak dari 12 menjadi 98, sedangkan IQR tetap 8 tidak berubah</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Range melonjak menjadi 98 sementara IQR tetap 8 (tahan outlier).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Baik Range maupun IQR sama-sama tidak berubah oleh kesalahan ketik satu data</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Range langsung berubah drastis karena memakai nilai maksimum.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Range naik dari 12 menjadi 100, sedangkan IQR turun menjadi 6</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Range baru adalah 100 − 2 = 98 (bukan 100) dan IQR tetap 8.</div></div></div>"
  },
  {
    "babId": "umum_03",
    "babCode": "KU 3",
    "babTitle": "Peluang & Distribusi Probabilitas",
    "sub": "UMUM",
    "id": "MU19",
    "topic": "Permutasi Siklis (Melingkar)",
    "stem": "Lima pejabat fungsional statistisi akan duduk mengelilingi sebuah meja bundar dalam rapat evaluasi sensus. Banyaknya susunan posisi duduk relatif yang berbeda di meja bundar tersebut adalah ...",
    "options": [
      {
        "key": "A",
        "text": "120 susunan"
      },
      {
        "key": "B",
        "text": "60 susunan"
      },
      {
        "key": "C",
        "text": "10 susunan"
      },
      {
        "key": "D",
        "text": "24 susunan"
      },
      {
        "key": "E",
        "text": "5 susunan"
      }
    ],
    "answer": "D",
    "humanSummary": "Susunan melingkar (permutasi siklis) dari n objek berbeda memiliki rumus (n − 1)!. Untuk n = 5 orang: (5 − 1)! = 4! = 4 × 3 × 2 × 1 = 24 susunan.",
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
                  "eq": "n = 5 orang duduk melingkar (meja bundar)",
                  "why": "Rotasi penuh dianggap susunan relatif sama"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Permutasi siklis = (n − 1)! = (5 − 1)! = 4!",
                  "why": "4 × 3 × 2 × 1 = 24 susunan"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "Banyaknya susunan duduk melingkar adalah 24 susunan (Opsi D).",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Permutasi Siklis (Meling</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Susunan melingkar (permutasi siklis) dari n objek berbeda memiliki rumus (n − 1)!. Untuk n = 5 orang: (5 − 1)! = 4! = 4 × 3 × 2 × 1 = 24 susunan.</div></div>"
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
                  "eq": "Meja bundar = Permutasi Siklis = (n − 1)! = 4! = 24 (jangan pilih 5! = 120 untuk baris lurus!) -> D.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Banyaknya susunan duduk melingkar adalah 24 susunan (Opsi D).",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Permutasi Siklis (Meling</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Susunan melingkar (permutasi siklis) dari n objek berbeda memiliki rumus (n − 1)!. Untuk n = 5 orang: (5 − 1)! = 4! = 4 × 3 × 2 × 1 = 24 susunan.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>120 susunan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 120 = 5! adalah permutasi untuk 5 kursi berjajar lurus, bukan melingkar.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>60 susunan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 60 = 5!/2 tidak sesuai rumus permutasi siklis (n − 1)!.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>10 susunan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 10 = C(5,2) adalah rumus kombinasi memilih 2 dari 5.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>24 susunan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Permutasi siklis (5 − 1)! = 4! = 24 susunan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>5 susunan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 5 hanya menghitung jumlah orang, bukan faktorial.</div></div></div>"
  },
  {
    "babId": "umum_03",
    "babCode": "KU 3",
    "babTitle": "Peluang & Distribusi Probabilitas",
    "sub": "UMUM",
    "id": "MU20",
    "topic": "Peluang Gabungan Dua Kejadian Independen",
    "stem": "Dua kejadian A dan B bersifat saling bebas (independen) dengan P(A) = 0,60 dan P(B) = 0,50. Berapakah nilai P(A ∪ B)?",
    "options": [
      {
        "key": "A",
        "text": "1,10"
      },
      {
        "key": "B",
        "text": "0,30"
      },
      {
        "key": "C",
        "text": "0,70"
      },
      {
        "key": "D",
        "text": "0,55"
      },
      {
        "key": "E",
        "text": "0,80"
      }
    ],
    "answer": "E",
    "humanSummary": "Karena A dan B independen, P(A ∩ B) = P(A)×P(B) = 0,60 × 0,50 = 0,30. Maka P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = 0,60 + 0,50 − 0,30 = 0,80.",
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
                  "eq": "Diketahui: Independen, P(A) = 0,60, P(B) = 0,50",
                  "why": "Cari dulu irisan P(A ∩ B)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "P(A ∩ B) = 0,60 × 0,50 = 0,30",
                  "why": "Definisi independen"
                },
                {
                  "eq": "P(A ∪ B) = 0,60 + 0,50 − 0,30 = 0,80",
                  "why": "Kunci E"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi E",
              "color": "green",
              "lines": [
                {
                  "eq": "Nilai P(A ∪ B) adalah 0,80 (Opsi E).",
                  "why": "Kunci sahih: Opsi E"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Peluang Gabungan Dua Kej</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Karena A dan B independen, P(A ∩ B) = P(A)×P(B) = 0,60 × 0,50 = 0,30. Maka P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = 0,60 + 0,50 − 0,30 = 0,80.</div></div>"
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
                  "eq": "Cek cepat: P(A∪B) tidak mungkin > 1 (coret A=1,10); irisan = 0,30 → 0,6 + 0,5 − 0,3 = 0,80 -> E.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Nilai P(A ∪ B) adalah 0,80 (Opsi E).",
                  "why": "Opsi E ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Peluang Gabungan Dua Kej</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Karena A dan B independen, P(A ∩ B) = P(A)×P(B) = 0,60 × 0,50 = 0,30. Maka P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = 0,60 + 0,50 − 0,30 = 0,80.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>1,10</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Nilai peluang tidak pernah boleh melebihi 1,00 (lupa mengurangi irisan 0,30).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>0,30</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 0,30 adalah peluang irisan P(A ∩ B), bukan gabungan P(A ∪ B).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>0,70</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Kesalahan pengurangan 1,10 − 0,30.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>0,55</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 0,55 adalah rata-rata kedua peluang, bukan rumus gabungan.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>E &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>0,80</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. 0,60 + 0,50 − (0,60 × 0,50) = 0,80.</div></div></div>"
  },
  {
    "babId": "umum_03",
    "babCode": "KU 3",
    "babTitle": "Peluang & Distribusi Probabilitas",
    "sub": "UMUM",
    "id": "MU21",
    "topic": "Peluang Binomial (p Tidak Simetris)",
    "stem": "Peluang seorang responden mengisi survei daring (CAWI) pada hari pertama pengiriman tautan adalah p = 0,40 (independen antar responden). Jika tautan dikirim kepada 3 responden, berapakah peluang TEPAT 1 responden mengisi pada hari pertama?",
    "options": [
      {
        "key": "A",
        "text": "0,432"
      },
      {
        "key": "B",
        "text": "0,144"
      },
      {
        "key": "C",
        "text": "0,288"
      },
      {
        "key": "D",
        "text": "0,216"
      },
      {
        "key": "E",
        "text": "0,648"
      }
    ],
    "answer": "A",
    "humanSummary": "X ~ Binomial(n = 3, p = 0,40): P(X = 1) = C(3,1) × (0,40)¹ × (0,60)² = 3 × 0,40 × 0,36 = 1,20 × 0,36 = 0,432.",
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
                  "eq": "n = 3, p = 0,40, q = 1 − p = 0,60, k = 1",
                  "why": "C(3, 1) = 3"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "P(X = 1) = 3 × 0,40 × (0,60)² = 3 × 0,40 × 0,36",
                  "why": "0,40 × 0,36 = 0,144"
                },
                {
                  "eq": "3 × 0,144 = 0,432",
                  "why": "Kunci A"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Peluang tepat 1 responden mengisi adalah 0,432 (Opsi A).",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Peluang Binomial (p Tida</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>X ~ Binomial(n = 3, p = 0,40): P(X = 1) = C(3,1) × (0,40)¹ × (0,60)² = 3 × 0,40 × 0,36 = 1,20 × 0,36 = 0,432.</div></div>"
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
                  "eq": "Awas Opsi B (0,144 = lupa mengali C(3,1) = 3) dan Opsi C (0,288 = P(X=2))! 3 × 0,4 × 0,36 = 0,432 -> A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Peluang tepat 1 responden mengisi adalah 0,432 (Opsi A).",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Peluang Binomial (p Tida</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>X ~ Binomial(n = 3, p = 0,40): P(X = 1) = C(3,1) × (0,40)¹ × (0,60)² = 3 × 0,40 × 0,36 = 1,20 × 0,36 = 0,432.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>0,432</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. C(3,1) × (0,4)¹ × (0,6)² = 3 × 0,144 = 0,432.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>0,144</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 0,144 lupa mengalikan koefisien binomial C(3,1) = 3.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>0,288</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 0,288 = 3 × 0,4² × 0,6 adalah peluang tepat 2 sukses P(X = 2).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>0,216</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 0,216 = 0,6³ adalah peluang tidak ada yang mengisi P(X = 0).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>0,648</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 0,648 = 0,216 + 0,432 adalah peluang paling banyak 1 sukses P(X ≤ 1).</div></div></div>"
  },
  {
    "babId": "umum_03",
    "babCode": "KU 3",
    "babTitle": "Peluang & Distribusi Probabilitas",
    "sub": "UMUM",
    "id": "MU22",
    "topic": "Skala Interval Waktu pada Distribusi Poisson",
    "stem": "Loket Pelayanan Statistik Terpadu menerima rata-rata 1,5 permintaan konsultasi data per jam mengikuti proses Poisson. Dalam selang waktu 2 jam berturut-turut, berapakah peluang tidak ada satu pun permintaan konsultasi (X = 0) dan berapa simpangan baku jumlah permintaan dalam 2 jam tersebut?",
    "options": [
      {
        "key": "A",
        "text": "P(X = 0) = e⁻¹˒⁵ dan Simpangan Baku = 1,5"
      },
      {
        "key": "B",
        "text": "P(X = 0) = e⁻³ dan Simpangan Baku = √3"
      },
      {
        "key": "C",
        "text": "P(X = 0) = e⁻³ dan Simpangan Baku = 3"
      },
      {
        "key": "D",
        "text": "P(X = 0) = 3e⁻³ dan Simpangan Baku = √3"
      },
      {
        "key": "E",
        "text": "P(X = 0) = e⁻³ dan Simpangan Baku = 9"
      }
    ],
    "answer": "B",
    "humanSummary": "Untuk 2 jam, parameter laju menjadi λ = 1,5 × 2 = 3. Maka P(X = 0) = (3⁰ e⁻³)/0! = e⁻³. Pada Poisson, Varians = λ = 3 sehingga Simpangan Baku = √3.",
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
                  "eq": "Laju 1 jam = 1,5 → Laju 2 jam: λ = 1,5 × 2 = 3",
                  "why": "Sesuaikan λ dengan durasi waktu!"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "P(X = 0) = e^(−λ) = e⁻³",
                  "why": "Untuk k = 0, λ⁰/0! = 1"
                },
                {
                  "eq": "Var(X) = λ = 3 → Simpangan Baku = √3",
                  "why": "Awas Opsi C lupa diakarkan!"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "P(X = 0) = e⁻³ dan Simpangan Baku = √3 (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Skala Interval Waktu pad</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Untuk 2 jam, parameter laju menjadi λ = 1,5 × 2 = 3. Maka P(X = 0) = (3⁰ e⁻³)/0! = e⁻³. Pada Poisson, Varians = λ = 3 sehingga Simpangan Baku = √3.</div></div>"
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
                  "eq": "2 jam → λ = 3 → P(0) = e⁻³ dan SD = √λ = √3 (bukan 3 yang masih Varians!) -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "P(X = 0) = e⁻³ dan Simpangan Baku = √3 (Opsi B).",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Skala Interval Waktu pad</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Untuk 2 jam, parameter laju menjadi λ = 1,5 × 2 = 3. Maka P(X = 0) = (3⁰ e⁻³)/0! = e⁻³. Pada Poisson, Varians = λ = 3 sehingga Simpangan Baku = √3.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>P(X = 0) = e⁻¹˒⁵ dan Simpangan Baku = 1,5</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Lupa mengalikan laju 1,5 dengan durasi 2 jam (λ harus 3) dan SD harus √λ.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>P(X = 0) = e⁻³ dan Simpangan Baku = √3</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. λ = 3 untuk 2 jam, P(X=0) = e⁻³, dan SD = √λ = √3.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>P(X = 0) = e⁻³ dan Simpangan Baku = 3</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 3 adalah nilai Varians (λ), belum diakarkan menjadi Simpangan Baku.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>P(X = 0) = 3e⁻³ dan Simpangan Baku = √3</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 3e⁻³ adalah P(X = 1), bukan P(X = 0).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>P(X = 0) = e⁻³ dan Simpangan Baku = 9</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 9 = λ² keliru menguadratkan alih-alih menarik akar.</div></div></div>"
  },
  {
    "babId": "umum_03",
    "babCode": "KU 3",
    "babTitle": "Peluang & Distribusi Probabilitas",
    "sub": "UMUM",
    "id": "MU23",
    "topic": "Aturan Empiris Normal Rentang Asimetris",
    "stem": "Skor tes potensi akademik berdistribusi Normal dengan μ = 500 dan σ = 50. Menggunakan Aturan Empiris (68–95–99,7%), persentase peserta dengan skor antara 450 hingga 600 adalah sekitar ...",
    "options": [
      {
        "key": "A",
        "text": "68,0%"
      },
      {
        "key": "B",
        "text": "95,0%"
      },
      {
        "key": "C",
        "text": "81,5%"
      },
      {
        "key": "D",
        "text": "84,0%"
      },
      {
        "key": "E",
        "text": "75,0%"
      }
    ],
    "answer": "C",
    "humanSummary": "450 = 500 − 1(50) → Z = −1; 600 = 500 + 2(50) → Z = +2. Luas (−1 s.d. 0) = 68%/2 = 34,0%; luas (0 s.d. +2) = 95%/2 = 47,5%. Total luas = 34,0% + 47,5% = 81,5%.",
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
                  "eq": "μ = 500, σ = 50; batas kiri 450 (Z = −1), batas kanan 600 (Z = +2)",
                  "why": "Pecah menjadi dua ruas di pusat Z = 0"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Ruas kiri (−1 ≤ Z ≤ 0) = 68% / 2 = 34,0%",
                  "why": "Separuh area ±1σ"
                },
                {
                  "eq": "Ruas kanan (0 ≤ Z ≤ +2) = 95% / 2 = 47,5%",
                  "why": "Separuh area ±2σ"
                },
                {
                  "eq": "Total = 34,0% + 47,5% = 81,5%",
                  "why": "Kunci C"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Persentase peserta berskor antara 450 dan 600 adalah 81,5% (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Aturan Empiris Normal Re</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>450 = 500 − 1(50) → Z = −1; 600 = 500 + 2(50) → Z = +2. Luas (−1 s.d. 0) = 68%/2 = 34,0%; luas (0 s.d. +2) = 95%/2 = 47,5%. Total luas = 34,0% + 47,5% = 81,5%.</div></div>"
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
                  "eq": "Pecah di mean 500: kiri 1σ = 34% + kanan 2σ = 47,5% = 81,5% -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Persentase peserta berskor antara 450 dan 600 adalah 81,5% (Opsi C).",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Aturan Empiris Normal Re</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>450 = 500 − 1(50) → Z = −1; 600 = 500 + 2(50) → Z = +2. Luas (−1 s.d. 0) = 68%/2 = 34,0%; luas (0 s.d. +2) = 95%/2 = 47,5%. Total luas = 34,0% + 47,5% = 81,5%.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>68,0%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 68,0% adalah rentang 450 hingga 550 (μ ± 1σ).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>95,0%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 95,0% adalah rentang 400 hingga 600 (μ ± 2σ).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>81,5%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. 34,0% (−1σ..0) + 47,5% (0..+2σ) = 81,5%.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>84,0%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 84,0% adalah persentase skor di bawah 550 (50% + 34%).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>75,0%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tidak sesuai penjumlahan simetris separuh 68% dan separuh 95%.</div></div></div>"
  },
  {
    "babId": "umum_03",
    "babCode": "KU 3",
    "babTitle": "Peluang & Distribusi Probabilitas",
    "sub": "UMUM",
    "id": "MU24",
    "topic": "Aturan Perkalian Peluang Tanpa Pengembalian",
    "stem": "Sebuah kotak berisi 8 amplop survei: 5 amplop berisi kuesioner lengkap dan 3 amplop belum lengkap. Jika diambil 2 amplop secara berurutan tanpa pengembalian, berapakah peluang KEDUA amplop yang terambil berisi kuesioner lengkap?",
    "options": [
      {
        "key": "A",
        "text": "25/64"
      },
      {
        "key": "B",
        "text": "5/16"
      },
      {
        "key": "C",
        "text": "15/56"
      },
      {
        "key": "D",
        "text": "5/14"
      },
      {
        "key": "E",
        "text": "3/28"
      }
    ],
    "answer": "D",
    "humanSummary": "Peluang tarikan pertama lengkap = 5/8. Setelah 1 amplop lengkap terambil (sisa 4 lengkap dari 7 amplop), peluang tarikan kedua lengkap = 4/7. Maka P(L₁ ∩ L₂) = (5/8) × (4/7) = 20/56 = 5/14.",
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
                  "eq": "Total awal = 8 (5 lengkap, 3 belum), diambil 2 TANPA pengembalian",
                  "why": "Gunakan P(L₁) × P(L₂ | L₁)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "P(L₁) = 5/8; setelah diambil 1 lengkap, tersisa 4 lengkap dari 7 amplop → P(L₂|L₁) = 4/7",
                  "why": "Kalikan keduanya"
                },
                {
                  "eq": "(5/8) × (4/7) = 20/56 = 5/14 (atau C(5,2)/C(8,2) = 10/28 = 5/14)",
                  "why": "Kunci D"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "Peluang kedua amplop lengkap adalah 5/14 (Opsi D).",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Aturan Perkalian Peluang</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Peluang tarikan pertama lengkap = 5/8. Setelah 1 amplop lengkap terambil (sisa 4 lengkap dari 7 amplop), peluang tarikan kedua lengkap = 4/7. Maka P(L₁ ∩ L₂) = (5/8) × (4/7) = 20/56 = 5/14.</div></div>"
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
                  "eq": "(5/8) × (4/7) = 20/56 = 5/14 (penyebut turun 8→7 karena tanpa balik) -> D.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Peluang kedua amplop lengkap adalah 5/14 (Opsi D).",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Aturan Perkalian Peluang</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Peluang tarikan pertama lengkap = 5/8. Setelah 1 amplop lengkap terambil (sisa 4 lengkap dari 7 amplop), peluang tarikan kedua lengkap = 4/7. Maka P(L₁ ∩ L₂) = (5/8) × (4/7) = 20/56 = 5/14.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>25/64</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 25/64 = (5/8)² memakai asumsi dengan pengembalian.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>5/16</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 5/16 = (5/8) × (4/8) lupa mengurangi penyebut dari 8 menjadi 7.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>15/56</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 15/56 = (5/8) × (3/7) adalah peluang tarikan pertama lengkap lalu kedua belum lengkap.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>5/14</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. (5/8) × (4/7) = 20/56 = 5/14.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>3/28</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 3/28 = (3/8) × (2/7) adalah peluang kedua amplop BELUM lengkap.</div></div></div>"
  },
  {
    "babId": "umum_03",
    "babCode": "KU 3",
    "babTitle": "Peluang & Distribusi Probabilitas",
    "sub": "UMUM",
    "id": "MU25",
    "topic": "Ekspektasi Biaya Operasional Survei",
    "stem": "Berdasarkan catatan proyek lapangan sebelumnya, biaya operasional survei lokal bernilai Rp10 juta jika selesai tepat waktu (peluang 0,70), Rp15 juta jika terlambat ringan (peluang 0,20), dan Rp20 juta jika terlambat berat (peluang 0,10). Nilai harapan (expected cost) biaya survei tersebut adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Rp15,0 juta"
      },
      {
        "key": "B",
        "text": "Rp10,0 juta"
      },
      {
        "key": "C",
        "text": "Rp13,5 juta"
      },
      {
        "key": "D",
        "text": "Rp11,5 juta"
      },
      {
        "key": "E",
        "text": "Rp12,0 juta"
      }
    ],
    "answer": "E",
    "humanSummary": "E(Biaya) = (10 × 0,70) + (15 × 0,20) + (20 × 0,10) = 7,0 + 3,0 + 2,0 = Rp12,0 juta.",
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
                  "eq": "Tepat waktu: 10 jt (p=0,7) | Ringan: 15 jt (p=0,2) | Berat: 20 jt (p=0,1)",
                  "why": "Cek total p = 1,0 ✓"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "E(C) = 10(0,7) + 15(0,2) + 20(0,1) = 7 + 3 + 2 = Rp12,0 juta",
                  "why": "Kunci E"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi E",
              "color": "green",
              "lines": [
                {
                  "eq": "Nilai harapan biaya survei adalah Rp12,0 juta (Opsi E).",
                  "why": "Kunci sahih: Opsi E"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Ekspektasi Biaya Operasi</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>E(Biaya) = (10 × 0,70) + (15 × 0,20) + (20 × 0,10) = 7,0 + 3,0 + 2,0 = Rp12,0 juta.</div></div>"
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
                  "eq": "Awas Opsi A (Rp15 jt = rata-rata biasa (10+15+20)/3 tanpa bobot peluang!). Kalikan tiap biaya dengan peluangnya: 7+3+2 = 12 jt -> E.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Nilai harapan biaya survei adalah Rp12,0 juta (Opsi E).",
                  "why": "Opsi E ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Ekspektasi Biaya Operasi</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>E(Biaya) = (10 × 0,70) + (15 × 0,20) + (20 × 0,10) = 7,0 + 3,0 + 2,0 = Rp12,0 juta.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Rp15,0 juta</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Rp15,0 juta adalah rata-rata tak berbobot (10+15+20)/3 yang mengabaikan bobot peluang.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Rp10,0 juta</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Rp10,0 juta hanya nilai modus/skenario paling mungkin, bukan nilai harapan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Rp13,5 juta</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Kesalahan pembobotan peluang.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Rp11,5 juta</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tidak sesuai hasil 7 + 3 + 2 = 12.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>E &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Rp12,0 juta</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. 10(0,7) + 15(0,2) + 20(0,1) = 7 + 3 + 2 = Rp12,0 juta.</div></div></div>"
  },
  {
    "babId": "umum_03",
    "babCode": "KU 3",
    "babTitle": "Peluang & Distribusi Probabilitas",
    "sub": "UMUM",
    "id": "MU26",
    "topic": "Sifat Kebalikan Distribusi F & Relasi t²",
    "stem": "Manakah pernyataan matematis yang BENAR mengenai hubungan antara distribusi t-Student dan distribusi F?",
    "options": [
      {
        "key": "A",
        "text": "Jika T berdistribusi t-Student dengan df = k, maka T² berdistribusi F(1, k), dan kebalikan F(d₁, d₂) adalah F(d₂, d₁)"
      },
      {
        "key": "B",
        "text": "Jika T berdistribusi t-Student dengan df = k, maka T² berdistribusi F(k, 1) yang simetris di nol"
      },
      {
        "key": "C",
        "text": "Distribusi F(d₁, d₂) dapat bernilai negatif apabila rata-rata kelompok pertama lebih kecil dari kelompok kedua"
      },
      {
        "key": "D",
        "text": "Menukar derajat bebas d₁ dan d₂ pada F(d₁, d₂) selalu menghasilkan kurva distribusi yang identik"
      },
      {
        "key": "E",
        "text": "Jika Z ~ N(0, 1), maka Z² berdistribusi t-Student dengan derajat bebas df = 1"
      }
    ],
    "answer": "A",
    "humanSummary": "Karena T = Z / √(χ²_k / k), maka T² = (Z² / 1) / (χ²_k / k) ~ F(1, k)! Selain itu, jika X ~ F(d₁, d₂) maka 1/X ~ F(d₂, d₁) (sifat kebalikan/resiprokal F).",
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
                  "eq": "Definisi t_k = Z / √(χ²_k / k)",
                  "why": "Kuadratkan kedua ruas: t_k² = (χ²_1 / 1) / (χ²_k / k)"
                },
                {
                  "eq": "Rasio dua χ²/df = Distribusi F(1, k)",
                  "why": "Juga berlaku: X ~ F(d₁, d₂) ⇒ 1/X ~ F(d₂, d₁)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Inilah alasan pada regresi linear sederhana (1 prediktor) nilai F selalu tepat sama dengan t²!",
                  "why": "Kunci A"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "T² ~ F(1, k) dan kebalikan F(d₁, d₂) adalah F(d₂, d₁) (Opsi A).",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Sifat Kebalikan Distribu</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Karena T = Z / √(χ²_k / k), maka T² = (Z² / 1) / (χ²_k / k) ~ F(1, k)! Selain itu, jika X ~ F(d₁, d₂) maka 1/X ~ F(d₂, d₁) (sifat kebalikan/resiprokal F).</div></div>"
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
                  "eq": "Hafal 2 identitas sakti: t_k² = F(1, k) dan 1/F(d₁, d₂) = F(d₂, d₁) -> A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "T² ~ F(1, k) dan kebalikan F(d₁, d₂) adalah F(d₂, d₁) (Opsi A).",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Sifat Kebalikan Distribu</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Karena T = Z / √(χ²_k / k), maka T² = (Z² / 1) / (χ²_k / k) ~ F(1, k)! Selain itu, jika X ~ F(d₁, d₂) maka 1/X ~ F(d₂, d₁) (sifat kebalikan/resiprokal F).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Jika T berdistribusi t-Student dengan df = k, maka T² berdistribusi F(1, k), dan kebalikan F(d₁, d₂) adalah F(d₂, d₁)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Kedua identitas matematis distribusi t dan F tersebut benar eksak.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Jika T berdistribusi t-Student dengan df = k, maka T² berdistribusi F(k, 1) yang simetris di nol</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Derajat bebasnya adalah F(1, k) (bukan F(k, 1)) dan F tidak pernah simetris di nol.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Distribusi F(d₁, d₂) dapat bernilai negatif apabila rata-rata kelompok pertama lebih kecil dari kelompok kedua</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Distribusi F adalah rasio kuadrat sehingga selalu bernilai non-negatif (≥ 0).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Menukar derajat bebas d₁ dan d₂ pada F(d₁, d₂) selalu menghasilkan kurva distribusi yang identik</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. F(d₁, d₂) dan F(d₂, d₁) tidak identik kecuali d₁ = d₂; keduanya saling berkebalikan (1/X).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Jika Z ~ N(0, 1), maka Z² berdistribusi t-Student dengan derajat bebas df = 1</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Z² berdistribusi Chi-Square dengan df = 1 (χ²_1), bukan t-Student.</div></div></div>"
  },
  {
    "babId": "umum_04",
    "babCode": "KU 4",
    "babTitle": "Distribusi Sampling & Estimasi",
    "sub": "UMUM",
    "id": "MU27",
    "topic": "Peluang Rata-rata Sampel dengan CLT",
    "stem": "Waktu layanan per pelanggan di suatu instansi memiliki rata-rata μ = 80 detik dan simpangan baku σ = 12 detik. Jika diambil sampel acak berukuran n = 36 pelanggan, peluang bahwa RATA-RATA waktu layanan sampel (x̄) melebihi 84 detik berdasarkan CLT dan aturan empiris adalah sekitar ...",
    "options": [
      {
        "key": "A",
        "text": "16,0%"
      },
      {
        "key": "B",
        "text": "2,5%"
      },
      {
        "key": "C",
        "text": "5,0%"
      },
      {
        "key": "D",
        "text": "37,0%"
      },
      {
        "key": "E",
        "text": "0,15%"
      }
    ],
    "answer": "B",
    "humanSummary": "Menurut CLT (n = 36 ≥ 30): SE = σ/√n = 12/√36 = 12/6 = 2 detik. Skor Z untuk x̄ = 84 adalah (84 − 80)/2 = +2,0. Luas 1 ekor kanan P(Z > +2,0) = (100% − 95%)/2 = 2,5%.",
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
                  "eq": "μ = 80, σ = 12, n = 36 → SE(x̄) = 12 / √36 = 2,0 detik",
                  "why": "Target: P(x̄ > 84)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Z = (84 − 80) / 2 = 4 / 2 = +2,0",
                  "why": "Ekor kanan di atas +2 SD"
                },
                {
                  "eq": "P(Z > +2,0) = (100% − 95%) / 2 = 2,5%",
                  "why": "Kunci B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Peluang rata-rata sampel melebihi 84 detik adalah sekitar 2,5% (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 4</div><div class='vblock-sub'>Peluang Rata-rata Sampel</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Menurut CLT (n = 36 ≥ 30): SE = σ/√n = 12/√36 = 12/6 = 2 detik. Skor Z untuk x̄ = 84 adalah (84 − 80)/2 = +2,0. Luas 1 ekor kanan P(Z > +2,0) = (100% − 95%)/2 = 2,5%.</div></div>"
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
                  "eq": "SE = 12/6 = 2 → Z = (84−80)/2 = +2 → 1 ekor kanan = 2,5% (jangan pilih C = 5% dua ekor!) -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Peluang rata-rata sampel melebihi 84 detik adalah sekitar 2,5% (Opsi B).",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 4</div><div class='vblock-sub'>Peluang Rata-rata Sampel</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Menurut CLT (n = 36 ≥ 30): SE = σ/√n = 12/√36 = 12/6 = 2 detik. Skor Z untuk x̄ = 84 adalah (84 − 80)/2 = +2,0. Luas 1 ekor kanan P(Z > +2,0) = (100% − 95%)/2 = 2,5%.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>16,0%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 16,0% adalah luas satu ekor kanan untuk Z > +1 (x̄ > 82).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>2,5%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. SE = 2, Z = +2,0, sehingga satu ekor kanan P(Z > 2) ≈ 2,5%.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>5,0%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 5,0% adalah luas DUA ekor (Z < −2 dan Z > +2), lupa dibagi dua.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>37,0%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Terjadi bila lupa membagi σ dengan √36 (Z = 4/12 = +0,33 → ~37%).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>0,15%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 0,15% adalah luas satu ekor kanan untuk Z > +3 (x̄ > 86).</div></div></div>"
  },
  {
    "babId": "umum_04",
    "babCode": "KU 4",
    "babTitle": "Distribusi Sampling & Estimasi",
    "sub": "UMUM",
    "id": "MU28",
    "topic": "Selang Kepercayaan 95% Proporsi Populasi",
    "stem": "Dalam jajak pendapat literasi data terhadap n = 400 warga, tepat 200 warga menyatakan pernah mengakses situs BPS (p̂ = 0,50). Menggunakan nilai kritis Z_(0,025) = 1,96, Selang Kepercayaan 95% bagi proporsi populasi (P) adalah ...",
    "options": [
      {
        "key": "A",
        "text": "[47,5%; 52,5%]"
      },
      {
        "key": "B",
        "text": "[40,2%; 59,8%]"
      },
      {
        "key": "C",
        "text": "[45,1%; 54,9%]"
      },
      {
        "key": "D",
        "text": "[45,9%; 54,1%]"
      },
      {
        "key": "E",
        "text": "[43,6%; 56,4%]"
      }
    ],
    "answer": "C",
    "humanSummary": "SE(p̂) = √[0,50(0,50)/400] = 0,50 / 20 = 0,025 (2,5%). ME = 1,96 × 0,025 = 0,049 (4,9%). Maka CI 95% = 50,0% ± 4,9% = [45,1%; 54,9%].",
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
                  "eq": "n = 400, p̂ = 0,50, Z_(0,025) = 1,96",
                  "why": "Hitung SE proporsi"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "SE(p̂) = √(0,25 / 400) = 0,5 / 20 = 0,025 = 2,5%",
                  "why": "Mudah tanpa kalkulator!"
                },
                {
                  "eq": "ME = 1,96 × 2,5% = 4,9% → [50,0% − 4,9%; 50,0% + 4,9%] = [45,1%; 54,9%]",
                  "why": "Kunci C"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Selang Kepercayaan 95% adalah [45,1%; 54,9%] (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 4</div><div class='vblock-sub'>Selang Kepercayaan 95% P</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>SE(p̂) = √[0,50(0,50)/400] = 0,50 / 20 = 0,025 (2,5%). ME = 1,96 × 0,025 = 0,049 (4,9%). Maka CI 95% = 50,0% ± 4,9% = [45,1%; 54,9%].</div></div>"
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
                  "eq": "SE = 0,5/20 = 2,5%; kalikan 1,96 → ME = 4,9% (karena 2,5 = 10/4 → 19,6/4 = 4,9%) → [45,1%; 54,9%] -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Selang Kepercayaan 95% adalah [45,1%; 54,9%] (Opsi C).",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 4</div><div class='vblock-sub'>Selang Kepercayaan 95% P</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>SE(p̂) = √[0,50(0,50)/400] = 0,50 / 20 = 0,025 (2,5%). ME = 1,96 × 0,025 = 0,049 (4,9%). Maka CI 95% = 50,0% ± 4,9% = [45,1%; 54,9%].</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>[47,5%; 52,5%]</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. [47,5%; 52,5%] lupa mengalikan SE = 2,5% dengan nilai kritis Z = 1,96.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>[40,2%; 59,8%]</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. [40,2%; 59,8%] menggunakan ME dua kali lipat (9,8%).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>[45,1%; 54,9%]</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. 50% ± (1,96 × 2,5%) = 50% ± 4,9% = [45,1%; 54,9%].</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>[45,9%; 54,1%]</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. [45,9%; 54,1%] memakai Z 90% = 1,645 (ME = 4,1%).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>[43,6%; 56,4%]</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. [43,6%; 56,4%] memakai Z 99% = 2,58 (ME = 6,45%).</div></div></div>"
  },
  {
    "babId": "umum_04",
    "babCode": "KU 4",
    "babTitle": "Distribusi Sampling & Estimasi",
    "sub": "UMUM",
    "id": "MU29",
    "topic": "Skala Ukuran Sampel untuk Memperkecil ME 1/3 Kali",
    "stem": "Sebuah survei percontohan dengan n = 50 responden menghasilkan Margin of Error (ME) sebesar ±9%. Jika peneliti ingin memperkecil Margin of Error menjadi ±3% (sepertiga dari semula) pada tingkat kepercayaan dan keragaman yang sama, ukuran sampel yang dibutuhkan adalah ...",
    "options": [
      {
        "key": "A",
        "text": "150 responden"
      },
      {
        "key": "B",
        "text": "200 responden"
      },
      {
        "key": "C",
        "text": "300 responden"
      },
      {
        "key": "D",
        "text": "450 responden"
      },
      {
        "key": "E",
        "text": "900 responden"
      }
    ],
    "answer": "D",
    "humanSummary": "Memperkecil ME menjadi 1/3 kali semula (9% → 3%) menuntut kenaikan ukuran sampel sebesar 3² = 9 kali semula: 9 × 50 = 450 responden.",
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
                  "eq": "ME turun dari 9% ke 3% → rasio pengecilan k = 9/3 = 3",
                  "why": "n_lama = 50"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Karena ME ∝ 1/√n, maka n_baru = k² × n_lama = 3² × 50",
                  "why": "9 × 50 = 450 responden"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "Ukuran sampel yang dibutuhkan adalah 450 responden (Opsi D).",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 4</div><div class='vblock-sub'>Skala Ukuran Sampel untu</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Memperkecil ME menjadi 1/3 kali semula (9% → 3%) menuntut kenaikan ukuran sampel sebesar 3² = 9 kali semula: 9 × 50 = 450 responden.</div></div>"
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
                  "eq": "ME jadi 1/3 → sampel naik 3² = 9 kali lipat → 9 × 50 = 450 (jangan pilih A = 150 yang hanya 3×!) -> D.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Ukuran sampel yang dibutuhkan adalah 450 responden (Opsi D).",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 4</div><div class='vblock-sub'>Skala Ukuran Sampel untu</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Memperkecil ME menjadi 1/3 kali semula (9% → 3%) menuntut kenaikan ukuran sampel sebesar 3² = 9 kali semula: 9 × 50 = 450 responden.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>150 responden</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 150 = 3 × 50 lupa menguadratkan faktor 3.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>200 responden</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 200 = 4 × 50 hanya mengecilkan ME menjadi separuhnya (±4,5%).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>300 responden</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 300 = 6 × 50 belum cukup untuk memotong ME hingga sepertiganya.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>450 responden</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. 3² × 50 = 9 × 50 = 450 responden.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>900 responden</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 900 = 18 × 50 jauh melampaui kebutuhan minimum.</div></div></div>"
  },
  {
    "babId": "umum_04",
    "babCode": "KU 4",
    "babTitle": "Distribusi Sampling & Estimasi",
    "sub": "UMUM",
    "id": "MU30",
    "topic": "Sifat Estimator Cukup (Sufficient Estimator)",
    "stem": "Di antara empat sifat klasik penduga parameter (Unbiased, Efficient, Consistent, Sufficient), sifat yang menyatakan bahwa suatu statistik penduga telah merangkum SELURUH informasi yang terkandung di dalam sampel mengenai parameter θ — sehingga tidak ada statistik lain yang dapat menambah informasi baru tentang θ — adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Unbiased (Tak Bias)"
      },
      {
        "key": "B",
        "text": "Consistent (Konsisten)"
      },
      {
        "key": "C",
        "text": "Efficient (Efisien)"
      },
      {
        "key": "D",
        "text": "Asymptotically Normal"
      },
      {
        "key": "E",
        "text": "Sufficient (Cukup)"
      }
    ],
    "answer": "E",
    "humanSummary": "Definisi Sufficient Estimator (Statistik Cukup) menurut Fisher–Neyman adalah statistik T(X) yang menangkap 100% informasi dalam sampel mengenai parameter θ sehingga distribusi bersyarat data diberikan T(X) tidak lagi bergantung pada θ.",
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
                  "eq": "Kata kunci soal: 'merangkum SELURUH informasi sampel mengenai θ tanpa sisa'",
                  "why": "Bukan tentang bias, varians, atau limit n → ∞"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Unbiased = E(θ̂)=θ; Efficient = Var minimum; Consistent = konvergen saat n→∞",
                  "why": "Merangkum seluruh informasi = Sufficient (Cukup)"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi E",
              "color": "green",
              "lines": [
                {
                  "eq": "Sifat tersebut adalah Sufficient / Cukup (Opsi E).",
                  "why": "Kunci sahih: Opsi E"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 4</div><div class='vblock-sub'>Sifat Estimator Cukup (S</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Definisi Sufficient Estimator (Statistik Cukup) menurut Fisher–Neyman adalah statistik T(X) yang menangkap 100% informasi dalam sampel mengenai parameter θ sehingga distribusi bersyarat data diberikan T(X) tidak lagi bergantung pada θ.</div></div>"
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
                  "eq": "Kata kunci 'merangkum seluruh informasi sampel' = Sufficient (Cukup) -> E.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Sifat tersebut adalah Sufficient / Cukup (Opsi E).",
                  "why": "Opsi E ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 4</div><div class='vblock-sub'>Sifat Estimator Cukup (S</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Definisi Sufficient Estimator (Statistik Cukup) menurut Fisher–Neyman adalah statistik T(X) yang menangkap 100% informasi dalam sampel mengenai parameter θ sehingga distribusi bersyarat data diberikan T(X) tidak lagi bergantung pada θ.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Unbiased (Tak Bias)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Unbiased berarti nilai harapan sama dengan parameter (E(θ̂) = θ).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Consistent (Konsisten)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Consistent berarti penduga konvergen ke parameter sejati saat n → ∞.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Efficient (Efisien)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Efficient berarti memiliki varians paling kecil di antara penduga tak bias.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Asymptotically Normal</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Asymptotically Normal merujuk pada bentuk distribusi sampling saat n besar.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>E &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Sufficient (Cukup)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Sufficient (Cukup) berarti menangkap seluruh informasi relevan tentang θ dalam sampel.</div></div></div>"
  },
  {
    "babId": "umum_04",
    "babCode": "KU 4",
    "babTitle": "Distribusi Sampling & Estimasi",
    "sub": "UMUM",
    "id": "MU31",
    "topic": "Hitung Ukuran Sampel Slovin (e = 10%)",
    "stem": "Sebuah kecamatan memiliki populasi N = 1.000 rumah tangga petani. Menggunakan Rumus Slovin dengan batas toleransi galat e = 10% (0,10), berapakah ukuran sampel minimum yang harus diambil?",
    "options": [
      {
        "key": "A",
        "text": "91 rumah tangga"
      },
      {
        "key": "B",
        "text": "90 rumah tangga"
      },
      {
        "key": "C",
        "text": "100 rumah tangga"
      },
      {
        "key": "D",
        "text": "111 rumah tangga"
      },
      {
        "key": "E",
        "text": "83 rumah tangga"
      }
    ],
    "answer": "A",
    "humanSummary": "n = N / (1 + N·e²) = 1.000 / (1 + 1.000 × 0,01) = 1.000 / (1 + 10) = 1.000 / 11 = 90,909... → wajib dibulatkan ke atas menjadi 91 rumah tangga.",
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
                  "eq": "N = 1.000, e = 0,10 → e² = 0,01",
                  "why": "N · e² = 1.000 × 0,01 = 10"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "n = 1.000 / (1 + 10) = 1.000 / 11 = 90,91",
                  "why": "Bulatkan ke atas (ceiling) → 91 rumah tangga"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Ukuran sampel minimum menurut Slovin adalah 91 rumah tangga (Opsi A).",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 4</div><div class='vblock-sub'>Hitung Ukuran Sampel Slo</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>n = N / (1 + N·e²) = 1.000 / (1 + 1.000 × 0,01) = 1.000 / (1 + 10) = 1.000 / 11 = 90,909... → wajib dibulatkan ke atas menjadi 91 rumah tangga.</div></div>"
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
                  "eq": "1.000 / 11 = 90,91 → bulatkan KE ATAS = 91 (awas Opsi B = 90 dan C = 100 lupa +1!) -> A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Ukuran sampel minimum menurut Slovin adalah 91 rumah tangga (Opsi A).",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 4</div><div class='vblock-sub'>Hitung Ukuran Sampel Slo</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>n = N / (1 + N·e²) = 1.000 / (1 + 1.000 × 0,01) = 1.000 / (1 + 10) = 1.000 / 11 = 90,909... → wajib dibulatkan ke atas menjadi 91 rumah tangga.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>91 rumah tangga</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. 1.000 / (1 + 10) = 90,91 dibulatkan ke atas menjadi 91.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>90 rumah tangga</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 90,91 tidak boleh dibulatkan ke bawah menjadi 90.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>100 rumah tangga</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 100 lupa menambahkan '1 +' pada penyebut (1.000 / 10).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>111 rumah tangga</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 111 adalah 1.000 / 9 (keliru mengurangkan 10 − 1).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>83 rumah tangga</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 83 adalah 1.000 / 12.</div></div></div>"
  },
  {
    "babId": "umum_04",
    "babCode": "KU 4",
    "babTitle": "Distribusi Sampling & Estimasi",
    "sub": "UMUM",
    "id": "MU32",
    "topic": "Ukuran Sampel Cochran Mean",
    "stem": "Diketahui simpangan baku pengeluaran harian pelaku usaha adalah σ = Rp15 ribu. Dengan pendekatan nilai kritis Z = 2 dan batas Margin of Error maksimum E = Rp3 ribu, ukuran sampel minimum untuk menduga rata-rata pengeluaran populasi adalah ...",
    "options": [
      {
        "key": "A",
        "text": "10 usaha"
      },
      {
        "key": "B",
        "text": "100 usaha"
      },
      {
        "key": "C",
        "text": "25 usaha"
      },
      {
        "key": "D",
        "text": "50 usaha"
      },
      {
        "key": "E",
        "text": "225 usaha"
      }
    ],
    "answer": "B",
    "humanSummary": "Rumus Cochran Mean: n = (Z · σ / E)² = (2 × 15 / 3)² = (30 / 3)² = 10² = 100 usaha.",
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
                  "eq": "Z = 2, σ = 15, E = 3",
                  "why": "Substitusi ke n = (Z·σ / E)²"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Di dalam kurung: (2 × 15) / 3 = 30 / 3 = 10",
                  "why": "Kuadratkan: 10² = 100 usaha"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Ukuran sampel minimum adalah 100 usaha (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 4</div><div class='vblock-sub'>Ukuran Sampel Cochran Me</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Rumus Cochran Mean: n = (Z · σ / E)² = (2 × 15 / 3)² = (30 / 3)² = 10² = 100 usaha.</div></div>"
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
                  "eq": "(2 × 15 / 3)² = 10² = 100 (jangan berhenti di 10 lupa kuadrat!) -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Ukuran sampel minimum adalah 100 usaha (Opsi B).",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 4</div><div class='vblock-sub'>Ukuran Sampel Cochran Me</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Rumus Cochran Mean: n = (Z · σ / E)² = (2 × 15 / 3)² = (30 / 3)² = 10² = 100 usaha.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>10 usaha</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 10 lupa dikuadratkan menjadi 10² = 100.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>100 usaha</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. (2 × 15 / 3)² = 10² = 100 usaha.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>25 usaha</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 25 = (15/3)² lupa mengalikan Z = 2.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>50 usaha</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 50 = 2 × (15/3)² lupa menguadratkan Z = 2.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>225 usaha</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 225 = 15² lupa memasukkan Z dan E.</div></div></div>"
  },
  {
    "babId": "umum_04",
    "babCode": "KU 4",
    "babTitle": "Distribusi Sampling & Estimasi",
    "sub": "UMUM",
    "id": "MU33",
    "topic": "Perbandingan Lebar CI 90%, 95%, dan 99%",
    "stem": "Dari satu himpunan data sampel acak yang SAMA (x̄, s, dan n tetap), seorang analis menyusun tiga Selang Kepercayaan bagi μ pada tingkat kepercayaan 90%, 95%, dan 99%. Urutan lebar selang dari yang PALING SEMPIT hingga yang PALING LEBAR adalah ...",
    "options": [
      {
        "key": "A",
        "text": "CI 99% < CI 95% < CI 90%"
      },
      {
        "key": "B",
        "text": "CI 95% < CI 90% < CI 99%"
      },
      {
        "key": "C",
        "text": "CI 90% < CI 95% < CI 99%"
      },
      {
        "key": "D",
        "text": "Ketiganya memiliki lebar yang sama karena berasal dari satu sampel yang sama"
      },
      {
        "key": "E",
        "text": "Urutannya tidak dapat ditentukan sebelum mengetahui nilai rata-rata sampel x̄"
      }
    ],
    "answer": "C",
    "humanSummary": "Karena SE tetap sama, lebar CI berbanding lurus dengan pengali kritisnya: Z_90% (1,645) < Z_95% (1,96) < Z_99% (2,58). Jadi CI 90% paling sempit dan CI 99% paling lebar.",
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
                  "eq": "SE sama untuk ketiga selang",
                  "why": "Bandingkan nilai kritis: 1,645 < 1,96 < 2,58"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Makin tinggi keyakinan ingin menangkap μ, jaring selang harus makin lebar",
                  "why": "CI 90% < CI 95% < CI 99%"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Urutan dari paling sempit ke paling lebar adalah CI 90% < CI 95% < CI 99% (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 4</div><div class='vblock-sub'>Perbandingan Lebar CI 90</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Karena SE tetap sama, lebar CI berbanding lurus dengan pengali kritisnya: Z_90% (1,645) < Z_95% (1,96) < Z_99% (2,58). Jadi CI 90% paling sempit dan CI 99% paling lebar.</div></div>"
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
                  "eq": "Ingat analogi jaring ikan: mau makin yakin 99% menangkap ikan μ → jaring harus makin LEBAR! Jadi 90% < 95% < 99% -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Urutan dari paling sempit ke paling lebar adalah CI 90% < CI 95% < CI 99% (Opsi C).",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 4</div><div class='vblock-sub'>Perbandingan Lebar CI 90</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Karena SE tetap sama, lebar CI berbanding lurus dengan pengali kritisnya: Z_90% (1,645) < Z_95% (1,96) < Z_99% (2,58). Jadi CI 90% paling sempit dan CI 99% paling lebar.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>CI 99% < CI 95% < CI 90%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Urutannya terbalik (99% justru paling lebar).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>CI 95% < CI 90% < CI 99%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 90% lebih sempit daripada 95%.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>CI 90% < CI 95% < CI 99%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Pengali kritis meningkat dari 90% ke 95% ke 99% sehingga lebar selang makin besar.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Ketiganya memiliki lebar yang sama karena berasal dari satu sampel yang sama</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tingkat kepercayaan yang berbeda mengubah nilai kritis Z/t sehingga lebarnya berbeda.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Urutannya tidak dapat ditentukan sebelum mengetahui nilai rata-rata sampel x̄</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Lebar CI (2 × Z × SE) tidak bergantung pada nilai x̄.</div></div></div>"
  },
  {
    "babId": "umum_04",
    "babCode": "KU 4",
    "babTitle": "Distribusi Sampling & Estimasi",
    "sub": "UMUM",
    "id": "MU34",
    "topic": "Batas Ekstrem FPC saat n = N (Sensus)",
    "stem": "Pada rumus Standard Error rata-rata populasi terbatas SE_FPC = (σ / √n) × √[(N − n) / (N − 1)], apa yang terjadi secara matematis apabila ukuran sampel ditingkatkan hingga sama dengan seluruh populasi (n = N)?",
    "options": [
      {
        "key": "A",
        "text": "Nilai FPC menjadi 1 sehingga SE tetap sama dengan σ / √N"
      },
      {
        "key": "B",
        "text": "Nilai FPC menjadi tak hingga karena penyebut berubah menjadi nol"
      },
      {
        "key": "C",
        "text": "Nilai FPC menjadi 0,5 sehingga sampling error turun tepat setengahnya"
      },
      {
        "key": "D",
        "text": "Nilai FPC menjadi 0 sehingga SE = 0, yang mencerminkan ketiadaan sampling error pada sensus penuh"
      },
      {
        "key": "E",
        "text": "Nilai FPC menjadi negatif sehingga simpangan baku populasi harus diubah tandanya"
      }
    ],
    "answer": "D",
    "humanSummary": "Saat n = N, pembilang (N − n) = 0 sehingga FPC = √[0 / (N − 1)] = 0 dan SE_FPC = 0. Secara substantif, ini tepat mencerminkan bahwa sensus lengkap tidak memiliki sampling error.",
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
                  "eq": "Substitusi n = N ke FPC = √[(N − n)/(N − 1)]",
                  "why": "Pembilang N − N = 0 (dengan N > 1)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "FPC = √0 = 0 → SE = (σ / √N) × 0 = 0",
                  "why": "Seluruh populasi sudah dicacah → tidak ada variasi antar-sampel"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "FPC = 0 sehingga SE = 0 (nol sampling error pada sensus penuh) (Opsi D).",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 4</div><div class='vblock-sub'>Batas Ekstrem FPC saat n</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Saat n = N, pembilang (N − n) = 0 sehingga FPC = √[0 / (N − 1)] = 0 dan SE_FPC = 0. Secara substantif, ini tepat mencerminkan bahwa sensus lengkap tidak memiliki sampling error.</div></div>"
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
                  "eq": "n = N → N − n = 0 → FPC = 0 → SE = 0 (nol sampling error!) -> D.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "FPC = 0 sehingga SE = 0 (nol sampling error pada sensus penuh) (Opsi D).",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 4</div><div class='vblock-sub'>Batas Ekstrem FPC saat n</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Saat n = N, pembilang (N − n) = 0 sehingga FPC = √[0 / (N − 1)] = 0 dan SE_FPC = 0. Secara substantif, ini tepat mencerminkan bahwa sensus lengkap tidak memiliki sampling error.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Nilai FPC menjadi 1 sehingga SE tetap sama dengan σ / √N</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. FPC mendekati 1 hanya ketika n jauh lebih kecil dari N (n/N → 0).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Nilai FPC menjadi tak hingga karena penyebut berubah menjadi nol</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Penyebutnya adalah (N − 1) yang tetap positif (untuk N > 1), bukan nol.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Nilai FPC menjadi 0,5 sehingga sampling error turun tepat setengahnya</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Pembilang bernilai 0, bukan menghasilkan 0,5.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Nilai FPC menjadi 0 sehingga SE = 0, yang mencerminkan ketiadaan sampling error pada sensus penuh</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. FPC = 0 membuat SE = 0, sesuai makna sensus lengkap tanpa sampling error.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Nilai FPC menjadi negatif sehingga simpangan baku populasi harus diubah tandanya</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Akar kuadrat dari nol adalah nol, tidak pernah negatif.</div></div></div>"
  },
  {
    "babId": "umum_05",
    "babCode": "KU 5",
    "babTitle": "Uji Hipotesis Parametrik & Non-Parametrik",
    "sub": "UMUM",
    "id": "MU35",
    "topic": "Perumusan H₀ dan H₁ Uji Satu Arah Kiri",
    "stem": "Sistem antrean digital baru diklaim mampu mempercepat pelayanan sehingga rata-rata waktu tunggu kini KURANG DARI standar lama 20 menit. Perumusan pasangan hipotesis nol (H₀) dan hipotesis alternatif (H₁) yang paling tepat untuk menguji klaim tersebut adalah ...",
    "options": [
      {
        "key": "A",
        "text": "H₀: μ < 20 melawan H₁: μ ≥ 20"
      },
      {
        "key": "B",
        "text": "H₀: μ = 20 melawan H₁: μ ≠ 20"
      },
      {
        "key": "C",
        "text": "H₀: μ ≤ 20 melawan H₁: μ > 20"
      },
      {
        "key": "D",
        "text": "H₀: x̄ ≥ 20 melawan H₁: x̄ < 20"
      },
      {
        "key": "E",
        "text": "H₀: μ ≥ 20 melawan H₁: μ < 20"
      }
    ],
    "answer": "E",
    "humanSummary": "Hipotesis selalu dirumuskan pada PARAMETER populasi (μ, bukan x̄!). Tanda kesamaan (=, ≥, ≤) wajib berada di H₀, sedangkan klaim 'kurang dari 20' ditempatkan pada H₁: μ < 20.",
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
                  "eq": "Klaim penelitian: 'kurang dari 20 menit' → H₁: μ < 20 (uji 1-arah kiri)",
                  "why": "Komplemennya dengan tanda '=' masuk ke H₀: μ ≥ 20"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Coret D karena memakai statistik sampel x̄ (hipotesis selalu tentang parameter μ!)",
                  "why": "Coret A karena tanda '<' tak boleh di H₀"
                },
                {
                  "eq": "Pasangan tepat: H₀: μ ≥ 20 vs H₁: μ < 20",
                  "why": "Kunci E"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi E",
              "color": "green",
              "lines": [
                {
                  "eq": "Pasangan hipotesis tepat adalah H₀: μ ≥ 20 melawan H₁: μ < 20 (Opsi E).",
                  "why": "Kunci sahih: Opsi E"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Perumusan H₀ dan H₁ Uji </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Hipotesis selalu dirumuskan pada PARAMETER populasi (μ, bukan x̄!). Tanda kesamaan (=, ≥, ≤) wajib berada di H₀, sedangkan klaim 'kurang dari 20' ditempatkan pada H₁: μ < 20.</div></div>"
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
                  "eq": "Dua aturan besi: (1) WAJIB pakai μ bukan x̄ (coret D); (2) klaim 'kurang dari' (<) masuk H₁ (coret A, B, C) -> E.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Pasangan hipotesis tepat adalah H₀: μ ≥ 20 melawan H₁: μ < 20 (Opsi E).",
                  "why": "Opsi E ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Perumusan H₀ dan H₁ Uji </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Hipotesis selalu dirumuskan pada PARAMETER populasi (μ, bukan x̄!). Tanda kesamaan (=, ≥, ≤) wajib berada di H₀, sedangkan klaim 'kurang dari 20' ditempatkan pada H₁: μ < 20.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>H₀: μ < 20 melawan H₁: μ ≥ 20</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tanda pertidaksamaan tegas (<) tidak boleh diletakkan di H₀.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>H₀: μ = 20 melawan H₁: μ ≠ 20</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Itu adalah uji dua arah (≠), sedangkan klaim soal jelas satu arah kiri (< 20).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>H₀: μ ≤ 20 melawan H₁: μ > 20</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Arah uji terbalik menjadi lebih besar (> 20).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>H₀: x̄ ≥ 20 melawan H₁: x̄ < 20</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Hipotesis statistik wajib dinyatakan dalam parameter populasi (μ), bukan statistik sampel (x̄).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>E &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>H₀: μ ≥ 20 melawan H₁: μ < 20</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. H₀: μ ≥ 20 memuat kesamaan dan H₁: μ < 20 menyatakan klaim arah kiri.</div></div></div>"
  },
  {
    "babId": "umum_05",
    "babCode": "KU 5",
    "babTitle": "Uji Hipotesis Parametrik & Non-Parametrik",
    "sub": "UMUM",
    "id": "MU36",
    "topic": "Hitung Statistik Uji t Satu Sampel",
    "stem": "Untuk menguji H₀: μ = 50 (σ tidak diketahui, populasi dianggap Normal), diambil sampel acak berukuran n = 9 dengan hasil rata-rata x̄ = 56 dan simpangan baku sampel s = 6. Nilai statistik uji t hitung beserta derajat bebasnya adalah ...",
    "options": [
      {
        "key": "A",
        "text": "t = +3,00 dengan df = 8"
      },
      {
        "key": "B",
        "text": "t = +1,00 dengan df = 8"
      },
      {
        "key": "C",
        "text": "t = +3,00 dengan df = 9"
      },
      {
        "key": "D",
        "text": "t = +9,00 dengan df = 8"
      },
      {
        "key": "E",
        "text": "t = +2,00 dengan df = 8"
      }
    ],
    "answer": "A",
    "humanSummary": "SE = s / √n = 6 / √9 = 6 / 3 = 2. Maka t_hitung = (x̄ − μ₀) / SE = (56 − 50) / 2 = 6 / 2 = +3,00, dengan derajat bebas df = n − 1 = 9 − 1 = 8.",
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
                  "eq": "μ₀ = 50, n = 9, x̄ = 56, s = 6",
                  "why": "Hitung SE = s / √n"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "SE = 6 / √9 = 6 / 3 = 2,0",
                  "why": "t = (56 − 50) / 2 = +3,00"
                },
                {
                  "eq": "df = n − 1 = 9 − 1 = 8",
                  "why": "Kunci A"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Nilai t = +3,00 dengan df = 8 (Opsi A).",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Hitung Statistik Uji t S</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>SE = s / √n = 6 / √9 = 6 / 3 = 2. Maka t_hitung = (x̄ − μ₀) / SE = (56 − 50) / 2 = 6 / 2 = +3,00, dengan derajat bebas df = n − 1 = 9 − 1 = 8.</div></div>"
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
                  "eq": "SE = 6/3 = 2 → t = (56−50)/2 = +3,00; df = 9−1 = 8 -> A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Nilai t = +3,00 dengan df = 8 (Opsi A).",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Hitung Statistik Uji t S</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>SE = s / √n = 6 / √9 = 6 / 3 = 2. Maka t_hitung = (x̄ − μ₀) / SE = (56 − 50) / 2 = 6 / 2 = +3,00, dengan derajat bebas df = n − 1 = 9 − 1 = 8.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>t = +3,00 dengan df = 8</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. t = (56 − 50)/(6/√9) = +3,00 dan df = 8.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>t = +1,00 dengan df = 8</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. +1,00 = (56 − 50)/6 lupa membagi s dengan √9 = 3.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>t = +3,00 dengan df = 9</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Derajat bebas uji t 1-sampel adalah n − 1 = 8, bukan n = 9.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>t = +9,00 dengan df = 8</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. +9,00 keliru membagi 6 dengan (6/9) = 0,67.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>t = +2,00 dengan df = 8</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 6 dibagi 2 adalah 3,00, bukan 2,00.</div></div></div>"
  },
  {
    "babId": "umum_05",
    "babCode": "KU 5",
    "babTitle": "Uji Hipotesis Parametrik & Non-Parametrik",
    "sub": "UMUM",
    "id": "MU37",
    "topic": "Hitung Statistik Uji Z Satu Proporsi (Jebakan P₀ vs p̂)",
    "stem": "Seorang peneliti menguji hipotesis nol bahwa proporsi rumah tangga pengguna kompor listrik adalah H₀: P = 0,50. Dari sampel acak n = 100 rumah tangga, ditemukan 60 rumah tangga menggunakannya (p̂ = 0,60). Nilai statistik uji Z hitung yang tepat adalah ...",
    "options": [
      {
        "key": "A",
        "text": "+2,04"
      },
      {
        "key": "B",
        "text": "+2,00"
      },
      {
        "key": "C",
        "text": "+1,00"
      },
      {
        "key": "D",
        "text": "+0,20"
      },
      {
        "key": "E",
        "text": "+4,00"
      }
    ],
    "answer": "B",
    "humanSummary": "Pada uji hipotesis 1-proporsi, Standard Error penyebut WAJIB dihitung di bawah asumsi H₀ benar (memakai P₀ = 0,50, bukan p̂ = 0,60!): SE₀ = √[0,50(0,50)/100] = 0,05. Maka Z = (0,60 − 0,50)/0,05 = +2,00.",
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
                  "eq": "H₀: P₀ = 0,50; n = 100; p̂ = 0,60",
                  "why": "Gunakan P₀ = 0,50 di penyebut SE₀!"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "SE₀ = √[P₀(1 − P₀) / n] = √(0,25 / 100) = 0,5 / 10 = 0,05",
                  "why": "Bukan √(0,6×0,4/100) = 0,049!"
                },
                {
                  "eq": "Z = (0,60 − 0,50) / 0,05 = 0,10 / 0,05 = +2,00",
                  "why": "Kunci B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Nilai statistik uji Z hitung adalah +2,00 (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Hitung Statistik Uji Z S</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada uji hipotesis 1-proporsi, Standard Error penyebut WAJIB dihitung di bawah asumsi H₀ benar (memakai P₀ = 0,50, bukan p̂ = 0,60!): SE₀ = √[0,50(0,50)/100] = 0,05. Maka Z = (0,60 − 0,50)/0,05 = +2,00.</div></div>"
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
                  "eq": "Jebakan HOTS Opsi A (+2,04 = pakai p̂)! Uji hipotesis pakai P₀: SE₀ = √(0,5×0,5/100) = 0,05 → Z = 0,10/0,05 = +2,00 -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Nilai statistik uji Z hitung adalah +2,00 (Opsi B).",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Hitung Statistik Uji Z S</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada uji hipotesis 1-proporsi, Standard Error penyebut WAJIB dihitung di bawah asumsi H₀ benar (memakai P₀ = 0,50, bukan p̂ = 0,60!): SE₀ = √[0,50(0,50)/100] = 0,05. Maka Z = (0,60 − 0,50)/0,05 = +2,00.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>+2,04</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. +2,04 keliru memakai SE = √(0,6×0,4/100) = 0,049 (rumus CI), padahal uji hipotesis wajib memakai P₀ = 0,50.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>+2,00</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Z = (0,60 − 0,50) / √(0,50×0,50/100) = 0,10 / 0,05 = +2,00.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>+1,00</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Kesalahan pembagian 0,10 / 0,05.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>+0,20</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. +0,20 lupa membagi dengan √100 = 10.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>+4,00</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. +4,00 = 0,10 / 0,025 keliru memakai 0,25/100 tanpa akar yang tepat.</div></div></div>"
  },
  {
    "babId": "umum_05",
    "babCode": "KU 5",
    "babTitle": "Uji Hipotesis Parametrik & Non-Parametrik",
    "sub": "UMUM",
    "id": "MU38",
    "topic": "Trade-Off Menurunkan α terhadap β dan Power",
    "stem": "Pada ukuran sampel n yang TETAP (tidak ditambah), seorang analis memutuskan memperketat taraf signifikansi α dari 5% menjadi 1% demi menekan risiko Galat Tipe I. Dampak otomatis keputusan tersebut terhadap peluang Galat Tipe II (β) dan Kuasa Uji (1 − β) adalah ...",
    "options": [
      {
        "key": "A",
        "text": "β ikut turun dan Kuasa Uji naik secara bersamaan"
      },
      {
        "key": "B",
        "text": "β tetap tidak berubah dan Kuasa Uji tetap sama"
      },
      {
        "key": "C",
        "text": "β meningkat dan Kuasa Uji (1 − β) menurun"
      },
      {
        "key": "D",
        "text": "β menjadi tepat nol karena taraf kesalahan telah diperketat ke 1%"
      },
      {
        "key": "E",
        "text": "β meningkat dan Kuasa Uji ikut meningkat secara proporsional"
      }
    ],
    "answer": "C",
    "humanSummary": "Ketika n tetap, memperkecil daerah penolakan (α: 5% → 1%) membuat H₀ makin sulit ditolak; akibatnya bila H₀ sebenarnya salah, peluang gagal menolaknya (β) MENINGKAT dan Kuasa Uji (1 − β) MENURUN.",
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
                  "eq": "Syarat: n TETAP; α turun dari 0,05 → 0,01",
                  "why": "Daerah tolak H₀ menyempit"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Konsekuensi trade-off: α ↓ ⇒ β ↑",
                  "why": "Karena Power = 1 − β, maka β ↑ ⇒ Power ↓"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "β meningkat dan Kuasa Uji (1 − β) menurun (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Trade-Off Menurunkan α t</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Ketika n tetap, memperkecil daerah penolakan (α: 5% → 1%) membuat H₀ makin sulit ditolak; akibatnya bila H₀ sebenarnya salah, peluang gagal menolaknya (β) MENINGKAT dan Kuasa Uji (1 − β) MENURUN.</div></div>"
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
                  "eq": "Pada n tetap, α dan β seperti jungkat-jungkit: α turun → β naik → Power (1−β) turun -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "β meningkat dan Kuasa Uji (1 − β) menurun (Opsi C).",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Trade-Off Menurunkan α t</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Ketika n tetap, memperkecil daerah penolakan (α: 5% → 1%) membuat H₀ makin sulit ditolak; akibatnya bila H₀ sebenarnya salah, peluang gagal menolaknya (β) MENINGKAT dan Kuasa Uji (1 − β) MENURUN.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>β ikut turun dan Kuasa Uji naik secara bersamaan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. α dan β tidak mungkin sama-sama turun tanpa memperbesar ukuran sampel n.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>β tetap tidak berubah dan Kuasa Uji tetap sama</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Perubahan α pasti menggeser batas kritis dan mengubah β.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>β meningkat dan Kuasa Uji (1 − β) menurun</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Memperkecil α pada n tetap memperbesar β dan menurunkan Kuasa Uji (1 − β).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>β menjadi tepat nol karena taraf kesalahan telah diperketat ke 1%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Menurunkan α justru memperbesar β, bukan menjadikannya nol.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>β meningkat dan Kuasa Uji ikut meningkat secara proporsional</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Karena Power = 1 − β, tidak mungkin β dan Power sama-sama meningkat.</div></div></div>"
  },
  {
    "babId": "umum_05",
    "babCode": "KU 5",
    "babTitle": "Uji Hipotesis Parametrik & Non-Parametrik",
    "sub": "UMUM",
    "id": "MU39",
    "topic": "Uji t Pooled vs Welch's t-Test (Uji Levene)",
    "stem": "Saat membandingkan rata-rata pendapatan dua kelompok independen berdistribusi Normal menggunakan Uji t 2-sampel independen, hasil Uji Levene (homogenitas varians) menunjukkan p-value = 0,004 (< 0,05). Varian uji t yang paling tepat dilaporkan oleh statistisi adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Uji t berpasangan (Paired t-test) agar ketidaksamaan varians lenyap"
      },
      {
        "key": "B",
        "text": "Uji t pooled varians (Equal variances assumed) karena kedua data sudah Normal"
      },
      {
        "key": "C",
        "text": "Uji Chi-Square independensi karena asumsi homogenitas varians tidak terpenuhi"
      },
      {
        "key": "D",
        "text": "Welch's t-test (Equal variances NOT assumed) yang menyesuaikan derajat bebas tanpa asumsi varians sama"
      },
      {
        "key": "E",
        "text": "One-Way ANOVA klasik karena ANOVA tidak memerlukan asumsi homogenitas varians"
      }
    ],
    "answer": "D",
    "humanSummary": "Uji Levene p = 0,004 < 0,05 berarti Tolak H₀ homogenitas (varians kedua kelompok TIDAK sama). Solusi parametrik standar untuk dua kelompok independen bervarians beda adalah Welch's t-test (baris 'Equal variances not assumed' di SPSS/R).",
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
                  "eq": "Uji Levene p = 0,004 < 0,05 → varians tidak homogen (heteroskedastik antar grup)",
                  "why": "Data tetap Normal dan 2 grup independen"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Uji t pooled (B) & ANOVA klasik (E) sama-sama mengasumsikan varians homogen → tidak tepat",
                  "why": "Pilihan baku: Welch's t-test (Equal variances not assumed)"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "Laporkan hasil Welch's t-test (Equal variances not assumed) (Opsi D).",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Uji t Pooled vs Welch's </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Uji Levene p = 0,004 < 0,05 berarti Tolak H₀ homogenitas (varians kedua kelompok TIDAK sama). Solusi parametrik standar untuk dua kelompok independen bervarians beda adalah Welch's t-test (baris 'Equal variances not assumed' di SPSS/R).</div></div>"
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
                  "eq": "Uji Levene p < 0,05 = varians beda → baca baris 'Equal variances NOT assumed' = Welch's t-test -> D.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Laporkan hasil Welch's t-test (Equal variances not assumed) (Opsi D).",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Uji t Pooled vs Welch's </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Uji Levene p = 0,004 < 0,05 berarti Tolak H₀ homogenitas (varians kedua kelompok TIDAK sama). Solusi parametrik standar untuk dua kelompok independen bervarians beda adalah Welch's t-test (baris 'Equal variances not assumed' di SPSS/R).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Uji t berpasangan (Paired t-test) agar ketidaksamaan varians lenyap</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Dua kelompok berasal dari subjek berbeda (independen), tidak bisa diuji berpasangan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Uji t pooled varians (Equal variances assumed) karena kedua data sudah Normal</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Uji Levene signifikan membuktikan asumsi equal variances tidak terpenuhi.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Uji Chi-Square independensi karena asumsi homogenitas varians tidak terpenuhi</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Variabel respon adalah pendapatan numerik, bukan frekuensi kategorik.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Welch's t-test (Equal variances NOT assumed) yang menyesuaikan derajat bebas tanpa asumsi varians sama</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Welch's t-test secara khusus dirancang untuk dua sampel independen dengan varians tidak sama.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>One-Way ANOVA klasik karena ANOVA tidak memerlukan asumsi homogenitas varians</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. One-Way ANOVA klasik justru mensyaratkan homogenitas varians (bila dilanggar pakai Welch ANOVA).</div></div></div>"
  },
  {
    "babId": "umum_05",
    "babCode": "KU 5",
    "babTitle": "Uji Hipotesis Parametrik & Non-Parametrik",
    "sub": "UMUM",
    "id": "MU40",
    "topic": "Interpretasi F Signifikan ANOVA & Uji Post-Hoc",
    "stem": "Hasil One-Way ANOVA yang membandingkan rata-rata produktivitas jagung di 4 kabupaten (A, B, C, D) menghasilkan F = 7,45 dengan p-value = 0,0008 (< 0,05). Kesimpulan yang paling akurat beserta langkah analisis lanjutan yang diperlukan adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Keempat kabupaten dipastikan semuanya saling berbeda satu sama lain sehingga analisis selesai"
      },
      {
        "key": "B",
        "text": "Tidak ada perbedaan produktivitas antar keempat kabupaten karena F kurang dari 10"
      },
      {
        "key": "C",
        "text": "Hanya Kabupaten A dan D yang berbeda sehingga tidak perlu dilakukan pengujian lanjutan"
      },
      {
        "key": "D",
        "text": "Analisis harus diulang memakai Uji Mann-Whitney U agar diketahui varians dalam kelompok"
      },
      {
        "key": "E",
        "text": "Minimal ada satu pasang kabupaten yang rata-rata produktivitasnya berbeda signifikan, sehingga perlu Uji Post-Hoc (seperti Tukey HSD)"
      }
    ],
    "answer": "E",
    "humanSummary": "Uji F ANOVA adalah uji omnibus (global): menolak H₀ (p = 0,0008 < 0,05) hanya menyatakan MINIMAL SATU pasang rata-rata berbeda (belum tentu semua pasang berbeda!). Untuk mengetahui pasangan mana yang berbeda, wajib dilakukan Uji Post-Hoc (Tukey HSD / Bonferroni / Scheffé).",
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
                  "eq": "H₀: μ_A = μ_B = μ_C = μ_D; p = 0,0008 < 0,05 → Tolak H₀",
                  "why": "H₁ ANOVA: tidak semua μ_i sama (minimal 1 pasang beda)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "ANOVA belum menunjuk pasangan spesifik mana yang berbeda",
                  "why": "Langkah wajib berikutnya: Uji Post-Hoc (Tukey HSD / Bonferroni)"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi E",
              "color": "green",
              "lines": [
                {
                  "eq": "Minimal 1 pasang berbeda signifikan, lanjutkan Uji Post-Hoc (Opsi E).",
                  "why": "Kunci sahih: Opsi E"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Interpretasi F Signifika</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Uji F ANOVA adalah uji omnibus (global): menolak H₀ (p = 0,0008 < 0,05) hanya menyatakan MINIMAL SATU pasang rata-rata berbeda (belum tentu semua pasang berbeda!). Untuk mengetahui pasangan mana yang berbeda, wajib dilakukan Uji Post-Hoc (Tukey HSD / Bonferroni / Scheffé).</div></div>"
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
                  "eq": "Tolak H0 ANOVA ≠ 'semuanya saling beda'! Artinya hanya 'MINIMAL 1 PASANG beda' → wajib Post-Hoc (Tukey HSD) -> E.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Minimal 1 pasang berbeda signifikan, lanjutkan Uji Post-Hoc (Opsi E).",
                  "why": "Opsi E ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Interpretasi F Signifika</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Uji F ANOVA adalah uji omnibus (global): menolak H₀ (p = 0,0008 < 0,05) hanya menyatakan MINIMAL SATU pasang rata-rata berbeda (belum tentu semua pasang berbeda!). Untuk mengetahui pasangan mana yang berbeda, wajib dilakukan Uji Post-Hoc (Tukey HSD / Bonferroni / Scheffé).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Keempat kabupaten dipastikan semuanya saling berbeda satu sama lain sehingga analisis selesai</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Menolak H₀ tidak otomatis berarti seluruh 6 pasangan berbeda (bisa jadi hanya 1 kabupaten yang berbeda dari lainnya).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Tidak ada perbedaan produktivitas antar keempat kabupaten karena F kurang dari 10</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Keputusan didasarkan pada p-value (0,0008 < 0,05), bukan patokan arbitrer F < 10.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Hanya Kabupaten A dan D yang berbeda sehingga tidak perlu dilakukan pengujian lanjutan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Dari nilai F global saja mustahil mengetahui bahwa A dan D yang berbeda tanpa Post-Hoc.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Analisis harus diulang memakai Uji Mann-Whitney U agar diketahui varians dalam kelompok</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tidak ada alasan mengganti ke Mann-Whitney U untuk 4 kelompok parametrik.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>E &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Minimal ada satu pasang kabupaten yang rata-rata produktivitasnya berbeda signifikan, sehingga perlu Uji Post-Hoc (seperti Tukey HSD)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. ANOVA adalah uji omnibus sehingga memerlukan Post-Hoc untuk mengidentifikasi pasangan berbeda.</div></div></div>"
  },
  {
    "babId": "umum_05",
    "babCode": "KU 5",
    "babTitle": "Uji Hipotesis Parametrik & Non-Parametrik",
    "sub": "UMUM",
    "id": "MU41",
    "topic": "Hitung Statistik Chi-Square Tabel 2 × 2",
    "stem": "Tabel kontingensi 2 × 2 dari N = 80 responden mencatat hubungan Jenis Pelatihan (Daring vs Luring) dengan Status Lulus (Lulus vs Tidak): baris Daring [30 Lulus, 10 Tidak] (total 40) dan baris Luring [10 Lulus, 30 Tidak] (total 40); total kolom Lulus = 40 dan Tidak = 40. Nilai statistik uji Chi-Square Pearson (χ² hitung) tanpa koreksi Yates dan derajat bebasnya adalah ...",
    "options": [
      {
        "key": "A",
        "text": "χ² = 20,0 dengan df = 1"
      },
      {
        "key": "B",
        "text": "χ² = 10,0 dengan df = 1"
      },
      {
        "key": "C",
        "text": "χ² = 20,0 dengan df = 3"
      },
      {
        "key": "D",
        "text": "χ² = 40,0 dengan df = 1"
      },
      {
        "key": "E",
        "text": "χ² = 5,0 dengan df = 1"
      }
    ],
    "answer": "A",
    "humanSummary": "Karena semua total baris = 40, total kolom = 40, dan N = 80, frekuensi harapan setiap sel adalah E = (40×40)/80 = 20. Selisih |O − E| = 10 pada keempat sel. Maka χ² = 4 × (10² / 20) = 4 × 5 = 20,0 dengan df = (2−1)(2−1) = 1.",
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
                  "eq": "Tabel 2×2: O = [30, 10, 10, 30]; N = 80; semua margin = 40",
                  "why": "E tiap sel = (40 × 40) / 80 = 20"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Tiap sel menyumbang (O − E)² / E = (±10)² / 20 = 100 / 20 = 5,0",
                  "why": "Ada 4 sel identik → χ² = 4 × 5,0 = 20,0"
                },
                {
                  "eq": "df = (2 − 1)(2 − 1) = 1",
                  "why": "Kunci A"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Nilai χ² = 20,0 dengan df = 1 (Opsi A).",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Hitung Statistik Chi-Squ</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Karena semua total baris = 40, total kolom = 40, dan N = 80, frekuensi harapan setiap sel adalah E = (40×40)/80 = 20. Selisih |O − E| = 10 pada keempat sel. Maka χ² = 4 × (10² / 20) = 4 × 5 = 20,0 dengan df = (2−1)(2−1) = 1.</div></div>"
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
                  "eq": "Semua E = 20, semua |O−E| = 10 → tiap sel = 100/20 = 5 → 4 sel = 20,0; df = (2−1)(2−1) = 1 -> A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Nilai χ² = 20,0 dengan df = 1 (Opsi A).",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Hitung Statistik Chi-Squ</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Karena semua total baris = 40, total kolom = 40, dan N = 80, frekuensi harapan setiap sel adalah E = (40×40)/80 = 20. Selisih |O − E| = 10 pada keempat sel. Maka χ² = 4 × (10² / 20) = 4 × 5 = 20,0 dengan df = (2−1)(2−1) = 1.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>χ² = 20,0 dengan df = 1</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. 4 × (10²/20) = 20,0 dan df = (2−1)(2−1) = 1.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>χ² = 10,0 dengan df = 1</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 10,0 hanya menjumlahkan 2 sel dari 4 sel tabel.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>χ² = 20,0 dengan df = 3</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. df tabel 2×2 adalah (2−1)(2−1) = 1, bukan 4−1 = 3.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>χ² = 40,0 dengan df = 1</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 40,0 keliru membagi 100 dengan 10 (lupa E = 20).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>χ² = 5,0 dengan df = 1</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 5,0 hanya menghitung kontribusi 1 sel saja.</div></div></div>"
  },
  {
    "babId": "umum_05",
    "babCode": "KU 5",
    "babTitle": "Uji Hipotesis Parametrik & Non-Parametrik",
    "sub": "UMUM",
    "id": "MU42",
    "topic": "Uji McNemar untuk Data Biner Berpasangan",
    "stem": "Sebelum dan sesudah kampanye sadar sensus, 100 warga yang SAMA ditanya pertanyaan biner (Ya/Tidak): 'Apakah Anda bersedia mengisi Sensus Penduduk Online?'. Untuk menguji apakah terdapat perubahan proporsi jawaban 'Ya' yang signifikan antara sebelum dan sesudah kampanye pada 100 warga yang sama tersebut, uji non-parametrik paling tepat adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Uji Chi-Square Independensi biasa"
      },
      {
        "key": "B",
        "text": "Uji McNemar"
      },
      {
        "key": "C",
        "text": "Uji Mann-Whitney U"
      },
      {
        "key": "D",
        "text": "Uji Kruskal-Wallis"
      },
      {
        "key": "E",
        "text": "Uji t dua sampel independen"
      }
    ],
    "answer": "B",
    "humanSummary": "Data berbentuk biner/dikotomis (Ya/Tidak) yang diukur secara BERPASANGAN (sebelum vs sesudah pada 100 subjek yang sama). Uji non-parametrik khusus untuk tabel 2×2 berpasangan ini adalah Uji McNemar.",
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
                  "eq": "Skala respon: Biner/Nominal dikotomis (Ya vs Tidak)",
                  "why": "Desain: 100 warga yang SAMA diukur sebelum & sesudah (berpasangan)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Chi-Square biasa mensyaratkan pengamatan independen (dilanggar!)",
                  "why": "Padanan berpasangan untuk data biner 2×2 = Uji McNemar"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Uji non-parametrik paling tepat adalah Uji McNemar (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Uji McNemar untuk Data B</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Data berbentuk biner/dikotomis (Ya/Tidak) yang diukur secara BERPASANGAN (sebelum vs sesudah pada 100 subjek yang sama). Uji non-parametrik khusus untuk tabel 2×2 berpasangan ini adalah Uji McNemar.</div></div>"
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
                  "eq": "Hafal kotak spesial CAT BKN: 'Biner (Ya/Tidak) + Sebelum-Sesudah pada Subjek SAMA' = Uji McNemar -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Uji non-parametrik paling tepat adalah Uji McNemar (Opsi B).",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Uji McNemar untuk Data B</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Data berbentuk biner/dikotomis (Ya/Tidak) yang diukur secara BERPASANGAN (sebelum vs sesudah pada 100 subjek yang sama). Uji non-parametrik khusus untuk tabel 2×2 berpasangan ini adalah Uji McNemar.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Uji Chi-Square Independensi biasa</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Chi-Square independensi mengasumsikan sampel independen, padahal datanya berpasangan.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Uji McNemar</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Uji McNemar khusus menguji perubahan proporsi data biner (Ya/Tidak) pada sampel berpasangan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Uji Mann-Whitney U</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Mann-Whitney U untuk dua kelompok independen berskala ordinal/numerik.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Uji Kruskal-Wallis</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Kruskal-Wallis untuk ≥3 kelompok independen.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Uji t dua sampel independen</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Data bersifat biner berpasangan, bukan numerik independen.</div></div></div>"
  },
  {
    "babId": "umum_06",
    "babCode": "KU 6",
    "babTitle": "Korelasi, Regresi & Angka Indeks",
    "sub": "UMUM",
    "id": "MU43",
    "topic": "Invariansi Korelasi Pearson terhadap Transformasi Linear",
    "stem": "Korelasi Pearson antara tinggi tanaman (X, dalam cm) dan berat buah (Y, dalam gram) adalah r = +0,78. Apabila seluruh data X dikonversi ke meter (X' = 0,01X) dan seluruh data Y dikonversi ke kilogram serta ditambah berat wadah tetap 0,5 kg (Y' = 0,001Y + 0,5), maka nilai korelasi Pearson baru antara X' dan Y' adalah ...",
    "options": [
      {
        "key": "A",
        "text": "+0,0078"
      },
      {
        "key": "B",
        "text": "+0,83"
      },
      {
        "key": "C",
        "text": "+0,78"
      },
      {
        "key": "D",
        "text": "−0,78"
      },
      {
        "key": "E",
        "text": "+0,6084"
      }
    ],
    "answer": "C",
    "humanSummary": "Korelasi Pearson bersifat invarian terhadap perubahan satuan maupun pergeseran linear positif (X' = aX + b, Y' = cY + d dengan a > 0 dan c > 0). Karena 0,01 > 0 dan 0,001 > 0, nilai r tetap tepat +0,78.",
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
                  "eq": "r(X, Y) = +0,78; X' = 0,01X (a > 0); Y' = 0,001Y + 0,5 (c > 0)",
                  "why": "Transformasi skala dan translasi positif"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Skor baku Z_x dan Z_y tidak berubah sedikit pun oleh transformasi linear positif",
                  "why": "Karena r = (1/(n−1)) Σ Z_x·Z_y, maka r(X', Y') = r(X, Y) = +0,78"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Nilai korelasi Pearson baru tetap +0,78 (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Invariansi Korelasi Pear</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Korelasi Pearson bersifat invarian terhadap perubahan satuan maupun pergeseran linear positif (X' = aX + b, Y' = cY + d dengan a > 0 dan c > 0). Karena 0,01 > 0 dan 0,001 > 0, nilai r tetap tepat +0,78.</div></div>"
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
                  "eq": "Ganti satuan (cm→m, gram→kg, Rp→juta Rp) atau tambah konstanta TIDAK mengubah korelasi r sama sekali -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Nilai korelasi Pearson baru tetap +0,78 (Opsi C).",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Invariansi Korelasi Pear</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Korelasi Pearson bersifat invarian terhadap perubahan satuan maupun pergeseran linear positif (X' = aX + b, Y' = cY + d dengan a > 0 dan c > 0). Karena 0,01 > 0 dan 0,001 > 0, nilai r tetap tepat +0,78.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>+0,0078</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Korelasi adalah ukuran bebas satuan sehingga tidak ikut dibagi 100 atau 1.000.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>+0,83</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Penambahan konstanta +0,5 tidak mengubah korelasi.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>+0,78</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Korelasi Pearson invarian terhadap transformasi linear dengan pengali positif.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>−0,78</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tanda r hanya berbalik menjadi −0,78 jika salah satu pengali bertanda negatif.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>+0,6084</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 0,6084 adalah r² (koefisien determinasi), bukan korelasi baru.</div></div></div>"
  },
  {
    "babId": "umum_06",
    "babCode": "KU 6",
    "babTitle": "Korelasi, Regresi & Angka Indeks",
    "sub": "UMUM",
    "id": "MU44",
    "topic": "Hubungan Statistik F dan t pada Regresi Sederhana",
    "stem": "Pada output regresi linear sederhana (hanya 1 variabel bebas X) terhadap variabel dependen Y, diketahui nilai statistik uji t untuk koefisien slope b₁ adalah t = −3,00. Berapakah nilai statistik uji F simultan pada tabel ANOVA regresi tersebut?",
    "options": [
      {
        "key": "A",
        "text": "−9,00"
      },
      {
        "key": "B",
        "text": "3,00"
      },
      {
        "key": "C",
        "text": "1,73"
      },
      {
        "key": "D",
        "text": "9,00"
      },
      {
        "key": "E",
        "text": "6,00"
      }
    ],
    "answer": "D",
    "humanSummary": "Pada regresi linear sederhana (df₁ = 1 prediktor), statistik F simultan tepat sama dengan kuadrat statistik t parsial slope: F = t² = (−3,00)² = 9,00.",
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
                  "eq": "Regresi linear sederhana (k = 1 prediktor): t = −3,00",
                  "why": "Gunakan identitas F(1, n−2) = t²_(n−2)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "F = (−3,00)² = +9,00",
                  "why": "Statistik F selalu non-negatif!"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "Nilai statistik uji F adalah 9,00 (Opsi D).",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Hubungan Statistik F dan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada regresi linear sederhana (df₁ = 1 prediktor), statistik F simultan tepat sama dengan kuadrat statistik t parsial slope: F = t² = (−3,00)² = 9,00.</div></div>"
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
                  "eq": "1 prediktor → F = t² = (−3)² = +9,00 (awas Opsi A yang negatif!) -> D.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Nilai statistik uji F adalah 9,00 (Opsi D).",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Hubungan Statistik F dan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada regresi linear sederhana (df₁ = 1 prediktor), statistik F simultan tepat sama dengan kuadrat statistik t parsial slope: F = t² = (−3,00)² = 9,00.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>−9,00</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Statistik F tidak pernah bernilai negatif; (−3)² = +9,00.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>3,00</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 3,00 hanyalah nilai mutlak |t|, belum dikuadratkan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>1,73</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 1,73 = √3 keliru menarik akar alih-alih menguadratkan.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>9,00</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Pada regresi sederhana, F = t² = (−3,00)² = 9,00.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>6,00</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 6,00 keliru mengalikan 2 × 3 alih-alih menguadratkan.</div></div></div>"
  },
  {
    "babId": "umum_06",
    "babCode": "KU 6",
    "babTitle": "Korelasi, Regresi & Angka Indeks",
    "sub": "UMUM",
    "id": "MU45",
    "topic": "Konsep Residual & Prinsip Kerja OLS",
    "stem": "Dalam metode regresi Ordinary Least Squares (OLS) dengan intersep, garis Ŷ = a + bX dipilih sedemikian rupa sehingga memenuhi prinsip matematis utama berupa ...",
    "options": [
      {
        "key": "A",
        "text": "Memaksimumkan jumlah nilai residual Σ(Y<sub>i</sub> − Ŷ_i) agar selalu positif"
      },
      {
        "key": "B",
        "text": "Meminimumkan jumlah nilai mutlak deviasi Σ|Y<sub>i</sub> − Ŷ_i| dari garis median"
      },
      {
        "key": "C",
        "text": "Memastikan setiap titik data observasi tepat jatuh di atas garis regresi (e_i = 0 untuk semua i)"
      },
      {
        "key": "D",
        "text": "Meminimumkan jumlah kuadrat selisih variabel bebas Σ(X<sub>i</sub> − X̄)²"
      },
      {
        "key": "E",
        "text": "Meminimumkan jumlah kuadrat residual Σ(Y<sub>i</sub> − Ŷ_i)², yang secara otomatis membuat Σe_i = 0"
      }
    ],
    "answer": "E",
    "humanSummary": "Sesuai namanya (Ordinary Least Squares = Kuadrat Terkecil), OLS mencari a dan b yang meminimumkan Sum of Squared Errors SSE = Σ(Y<sub>i</sub> − Ŷ_i)², dan syarat turunan pertama terhadap intersep a memastikan Σe_i = 0.",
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
                  "eq": "Residual e_i = Y<sub>i</sub> − Ŷ_i (aktual dikurangi prediksi)",
                  "why": "Fungsi objektif OLS: min Σ e_i²"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Turunan pertama ∂(Σe_i²)/∂a = −2 Σe_i = 0 ⇒ Σe_i = 0",
                  "why": "Jumlah residual OLS dengan intersep selalu nol"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi E",
              "color": "green",
              "lines": [
                {
                  "eq": "OLS meminimumkan Σ(Y<sub>i</sub> − Ŷ_i)² dan menghasilkan Σe_i = 0 (Opsi E).",
                  "why": "Kunci sahih: Opsi E"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Konsep Residual & Prinsi</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Sesuai namanya (Ordinary Least Squares = Kuadrat Terkecil), OLS mencari a dan b yang meminimumkan Sum of Squared Errors SSE = Σ(Y<sub>i</sub> − Ŷ_i)², dan syarat turunan pertama terhadap intersep a memastikan Σe_i = 0.</div></div>"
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
                  "eq": "Least Squares = Kuadrat Terkecil = minimumkan Σ(Y − Ŷ)² (dengan Σe = 0) -> E.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "OLS meminimumkan Σ(Y<sub>i</sub> − Ŷ_i)² dan menghasilkan Σe_i = 0 (Opsi E).",
                  "why": "Opsi E ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Konsep Residual & Prinsi</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Sesuai namanya (Ordinary Least Squares = Kuadrat Terkecil), OLS mencari a dan b yang meminimumkan Sum of Squared Errors SSE = Σ(Y<sub>i</sub> − Ŷ_i)², dan syarat turunan pertama terhadap intersep a memastikan Σe_i = 0.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Memaksimumkan jumlah nilai residual Σ(Y<sub>i</sub> − Ŷ_i) agar selalu positif</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Jumlah residual Σe_i justru selalu tepat nol, bukan dimaksimumkan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Meminimumkan jumlah nilai mutlak deviasi Σ|Y<sub>i</sub> − Ŷ_i| dari garis median</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Meminimumkan Σ|Y − Ŷ| adalah prinsip Least Absolute Deviations (LAD / regresi kuantil median), bukan OLS.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Memastikan setiap titik data observasi tepat jatuh di atas garis regresi (e_i = 0 untuk semua i)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Semua e_i = 0 hanya terjadi bila data sempurna segaris (R² = 1).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Meminimumkan jumlah kuadrat selisih variabel bebas Σ(X<sub>i</sub> − X̄)²</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Σ(X<sub>i</sub> − X̄)² adalah variasi tetap dari data X, bukan galat prediksi Y.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>E &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Meminimumkan jumlah kuadrat residual Σ(Y<sub>i</sub> − Ŷ_i)², yang secara otomatis membuat Σe_i = 0</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Definisi eksak OLS adalah meminimumkan Σe_i² dengan sifat Σe_i = 0.</div></div></div>"
  },
  {
    "babId": "umum_06",
    "babCode": "KU 6",
    "babTitle": "Korelasi, Regresi & Angka Indeks",
    "sub": "UMUM",
    "id": "MU46",
    "topic": "Menghitung R² dari Tabel ANOVA Regresi",
    "stem": "Tabel ANOVA dari sebuah model regresi linear melaporkan Sum of Squares Regression (SSR) = 180 dan Sum of Squares Error/Residual (SSE) = 60. Berapakah nilai Koefisien Determinasi (R²) model tersebut?",
    "options": [
      {
        "key": "A",
        "text": "0,75 (75%)"
      },
      {
        "key": "B",
        "text": "0,25 (25%)"
      },
      {
        "key": "C",
        "text": "0,33 (33%)"
      },
      {
        "key": "D",
        "text": "0,67 (67%)"
      },
      {
        "key": "E",
        "text": "0,80 (80%)"
      }
    ],
    "answer": "A",
    "humanSummary": "SST = SSR + SSE = 180 + 60 = 240. Koefisien Determinasi R² = SSR / SST = 180 / 240 = 3 / 4 = 0,75 (75%).",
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
                  "eq": "Diketahui: SSR = 180, SSE = 60",
                  "why": "Hitung SST = SSR + SSE"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "SST = 180 + 60 = 240",
                  "why": "Total variasi Y"
                },
                {
                  "eq": "R² = SSR / SST = 180 / 240 = 0,75 (75%)",
                  "why": "Awas Opsi B = SSE/SST = 0,25!"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Nilai Koefisien Determinasi R² adalah 0,75 atau 75% (Opsi A).",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Menghitung R² dari Tabel</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>SST = SSR + SSE = 180 + 60 = 240. Koefisien Determinasi R² = SSR / SST = 180 / 240 = 3 / 4 = 0,75 (75%).</div></div>"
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
                  "eq": "SST = 180 + 60 = 240 → R² = SSR/SST = 180/240 = 3/4 = 0,75 -> A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Nilai Koefisien Determinasi R² adalah 0,75 atau 75% (Opsi A).",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Menghitung R² dari Tabel</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>SST = SSR + SSE = 180 + 60 = 240. Koefisien Determinasi R² = SSR / SST = 180 / 240 = 3 / 4 = 0,75 (75%).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>0,75 (75%)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. R² = SSR / (SSR + SSE) = 180 / 240 = 0,75.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>0,25 (25%)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 0,25 = 60/240 adalah porsi yang TIDAK dijelaskan (1 − R² = SSE/SST).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>0,33 (33%)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 0,33 = 60/180 adalah rasio SSE/SSR.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>0,67 (67%)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tidak sesuai hasil 180 / 240.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>0,80 (80%)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 180 / 240 adalah 0,75, bukan 0,80.</div></div></div>"
  },
  {
    "babId": "umum_06",
    "babCode": "KU 6",
    "babTitle": "Korelasi, Regresi & Angka Indeks",
    "sub": "UMUM",
    "id": "MU47",
    "topic": "Interpretasi Variabel Dummy dalam Regresi Berganda",
    "stem": "Model regresi upah bulanan (Y, dalam juta Rp) terhadap lama sekolah (X, tahun) dan variabel dummy wilayah tempat tinggal D (D = 1 untuk Kota, D = 0 untuk Desa) adalah Ŷ = 4,0 + 0,5X + 1,2D. Interpretasi yang paling tepat terhadap koefisien +1,2 adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Rata-rata upah pekerja di Desa lebih tinggi Rp1,2 juta daripada pekerja di Kota"
      },
      {
        "key": "B",
        "text": "Pada lama sekolah yang sama, rata-rata upah pekerja di Kota lebih tinggi Rp1,2 juta dibandingkan pekerja di Desa"
      },
      {
        "key": "C",
        "text": "Setiap kenaikan 1 tahun lama sekolah di Kota menaikkan upah sebesar Rp1,2 juta"
      },
      {
        "key": "D",
        "text": "Rata-rata upah pekerja di Kota adalah tepat Rp1,2 juta per bulan untuk semua jenjang pendidikan"
      },
      {
        "key": "E",
        "text": "Pekerja di Kota memiliki rata-rata lama sekolah 1,2 tahun lebih tinggi daripada pekerja di Desa"
      }
    ],
    "answer": "B",
    "humanSummary": "Untuk Desa (D = 0): Ŷ = 4,0 + 0,5X. Untuk Kota (D = 1): Ŷ = (4,0 + 1,2) + 0,5X = 5,2 + 0,5X. Artinya, ceteris paribus (pada X yang sama), rata-rata upah Kota lebih tinggi Rp1,2 juta daripada kategori referensi Desa.",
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
                  "eq": "Model: Ŷ = 4,0 + 0,5X + 1,2D (Kota: D=1, Desa: D=0 sebagai referensi)",
                  "why": "Bandingkan D=1 vs D=0 pada X sama"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Selisih Ŷ(Kota) − Ŷ(Desa) = [4,0 + 0,5X + 1,2] − [4,0 + 0,5X] = +1,2 juta Rp",
                  "why": "Kunci B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Pada lama sekolah sama, rata-rata upah Kota Rp1,2 juta lebih tinggi dari Desa (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Interpretasi Variabel Du</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Untuk Desa (D = 0): Ŷ = 4,0 + 0,5X. Untuk Kota (D = 1): Ŷ = (4,0 + 1,2) + 0,5X = 5,2 + 0,5X. Artinya, ceteris paribus (pada X yang sama), rata-rata upah Kota lebih tinggi Rp1,2 juta daripada kategori referensi Desa.</div></div>"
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
                  "eq": "Koefisien dummy (+1,2) = selisih rata-rata kelompok D=1 (Kota) terhadap referensi D=0 (Desa) pada X yang sama -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Pada lama sekolah sama, rata-rata upah Kota Rp1,2 juta lebih tinggi dari Desa (Opsi B).",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Interpretasi Variabel Du</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Untuk Desa (D = 0): Ŷ = 4,0 + 0,5X. Untuk Kota (D = 1): Ŷ = (4,0 + 1,2) + 0,5X = 5,2 + 0,5X. Artinya, ceteris paribus (pada X yang sama), rata-rata upah Kota lebih tinggi Rp1,2 juta daripada kategori referensi Desa.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Rata-rata upah pekerja di Desa lebih tinggi Rp1,2 juta daripada pekerja di Kota</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Arahnya terbalik; D = 1 adalah Kota sehingga Kota lebih tinggi Rp1,2 juta.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Pada lama sekolah yang sama, rata-rata upah pekerja di Kota lebih tinggi Rp1,2 juta dibandingkan pekerja di Desa</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Koefisien dummy intersep mengukur selisih rata-rata kategori D=1 terhadap D=0 (ceteris paribus).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Setiap kenaikan 1 tahun lama sekolah di Kota menaikkan upah sebesar Rp1,2 juta</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Dampak tambahan 1 tahun lama sekolah adalah koefisien X (+0,5 juta), bukan +1,2.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Rata-rata upah pekerja di Kota adalah tepat Rp1,2 juta per bulan untuk semua jenjang pendidikan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Rp1,2 juta adalah SELISIH terhadap Desa, bukan level total upah Kota.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Pekerja di Kota memiliki rata-rata lama sekolah 1,2 tahun lebih tinggi daripada pekerja di Desa</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Variabel dependen Y adalah upah (juta Rp), bukan lama sekolah.</div></div></div>"
  },
  {
    "babId": "umum_06",
    "babCode": "KU 6",
    "babTitle": "Korelasi, Regresi & Angka Indeks",
    "sub": "UMUM",
    "id": "MU48",
    "topic": "Penanganan Pelanggaran Heteroskedastisitas vs Multikolinearitas",
    "stem": "Seorang statistisi mendapati dua masalah pada dua model berbeda: Model 1 mengalami Heteroskedastisitas berat (Uji Breusch-Pagan p = 0,001), sedangkan Model 2 mengalami Multikolinearitas berat antara dua prediktor redundan (VIF = 24). Solusi ekonometrika standar yang paling tepat untuk Model 1 dan Model 2 secara berurutan adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Menambah variabel dummy untuk Model 1; menambah jumlah sampel kecil untuk Model 2"
      },
      {
        "key": "B",
        "text": "Menggunakan uji Durbin-Watson untuk Model 1; menggunakan Weighted Least Squares untuk Model 2"
      },
      {
        "key": "C",
        "text": "Menggunakan Robust Standard Errors (White) / WLS untuk Model 1; mengeluarkan salah satu prediktor redundan atau memakai Ridge/PCA untuk Model 2"
      },
      {
        "key": "D",
        "text": "Menghapus intersep model untuk Model 1; menaikkan taraf signifikansi α ke 10% untuk Model 2"
      },
      {
        "key": "E",
        "text": "Mengganti ke Korelasi Spearman untuk Model 1; mengganti ke Uji Chi-Square untuk Model 2"
      }
    ],
    "answer": "C",
    "humanSummary": "Heteroskedastisitas diatasi dengan White Robust Standard Errors atau Weighted Least Squares (WLS/GLS), sedangkan Multikolinearitas berat diatasi dengan membuang salah satu prediktor redundan, menggabungkannya (PCA), atau regresi Ridge.",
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
                  "eq": "Model 1: Heteroskedastisitas → koreksi SE/efisiensi via White Robust SE atau WLS",
                  "why": "Tidak perlu ubah struktur prediktor secara membabi buta"
                },
                {
                  "eq": "Model 2: Multikolinearitas (VIF = 24) → hapus salah satu X redundan / PCA / Ridge Regression",
                  "why": "Mengurangi kolinearitas antar X"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Cocokkan kedua pasangan solusi pada opsi A–E → hanya Opsi C yang tepat dan standar",
                  "why": "Kunci C"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Robust SE/WLS untuk Heteroskedastisitas; buang variabel redundan/Ridge/PCA untuk Multikolinearitas (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Penanganan Pelanggaran H</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Heteroskedastisitas diatasi dengan White Robust Standard Errors atau Weighted Least Squares (WLS/GLS), sedangkan Multikolinearitas berat diatasi dengan membuang salah satu prediktor redundan, menggabungkannya (PCA), atau regresi Ridge.</div></div>"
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
                  "eq": "Heteroskedastisitas = Robust SE / WLS; Multikolinearitas = hapus variabel redundan / Ridge / PCA -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Robust SE/WLS untuk Heteroskedastisitas; buang variabel redundan/Ridge/PCA untuk Multikolinearitas (Opsi C).",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Penanganan Pelanggaran H</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Heteroskedastisitas diatasi dengan White Robust Standard Errors atau Weighted Least Squares (WLS/GLS), sedangkan Multikolinearitas berat diatasi dengan membuang salah satu prediktor redundan, menggabungkannya (PCA), atau regresi Ridge.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Menambah variabel dummy untuk Model 1; menambah jumlah sampel kecil untuk Model 2</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tidak ada yang menyelesaikan akar masalah heteroskedastisitas maupun multikolinearitas.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Menggunakan uji Durbin-Watson untuk Model 1; menggunakan Weighted Least Squares untuk Model 2</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Durbin-Watson adalah alat deteksi autokorelasi, bukan obat heteroskedastisitas.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Menggunakan Robust Standard Errors (White) / WLS untuk Model 1; mengeluarkan salah satu prediktor redundan atau memakai Ridge/PCA untuk Model 2</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Merupakan solusi baku ekonometrika untuk masing-masing pelanggaran asumsi klasik.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Menghapus intersep model untuk Model 1; menaikkan taraf signifikansi α ke 10% untuk Model 2</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Menghapus intersep membiaskan slope dan menaikkan α tidak memperbaiki VIF = 24.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Mengganti ke Korelasi Spearman untuk Model 1; mengganti ke Uji Chi-Square untuk Model 2</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Keduanya tidak menggantikan pemodelan regresi berganda.</div></div></div>"
  },
  {
    "babId": "umum_06",
    "babCode": "KU 6",
    "babTitle": "Korelasi, Regresi & Angka Indeks",
    "sub": "UMUM",
    "id": "MU49",
    "topic": "Indeks Harga Relatif Sederhana",
    "stem": "Harga eceran rata-rata beras kualitas premium di Pasar X naik dari Rp12.000/kg pada tahun dasar 2022 menjadi Rp15.000/kg pada tahun 2026. Berapakah angka Indeks Harga Relatif Sederhana beras tersebut tahun 2026 (2022 = 100) dan persentase kenaikannya?",
    "options": [
      {
        "key": "A",
        "text": "Indeks = 80,0 (turun 20,0%)"
      },
      {
        "key": "B",
        "text": "Indeks = 120,0 (naik 20,0%)"
      },
      {
        "key": "C",
        "text": "Indeks = 130,0 (naik 30,0%)"
      },
      {
        "key": "D",
        "text": "Indeks = 125,0 (naik 25,0%)"
      },
      {
        "key": "E",
        "text": "Indeks = 25,0 (naik 25,0%)"
      }
    ],
    "answer": "D",
    "humanSummary": "Indeks Harga Relatif I = (P<sub>t</sub> / P₀) × 100 = (15.000 / 12.000) × 100 = (5 / 4) × 100 = 125,0. Kenaikan harganya = 125,0 − 100 = +25,0%.",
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
                  "eq": "P₀ = Rp12.000 (tahun dasar 2022 = 100); P<sub>t</sub> = Rp15.000 (2026)",
                  "why": "Rumus I = (P<sub>t</sub> / P₀) × 100"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "I = (15.000 / 12.000) × 100 = 1,25 × 100 = 125,0",
                  "why": "Persentase kenaikan = 125,0 − 100 = 25,0%"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "Indeks = 125,0 (naik 25,0%) (Opsi D).",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Indeks Harga Relatif Sed</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Indeks Harga Relatif I = (P<sub>t</sub> / P₀) × 100 = (15.000 / 12.000) × 100 = (5 / 4) × 100 = 125,0. Kenaikan harganya = 125,0 − 100 = +25,0%.</div></div>"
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
                  "eq": "Awas Opsi B (120 = membagi kenaikan 3.000 dengan harga baru 15.000 = 20%!). Selalu bagi dengan harga DASAR P₀ = 12.000 → 3/12 = 25% → Indeks 125,0 -> D.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Indeks = 125,0 (naik 25,0%) (Opsi D).",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Indeks Harga Relatif Sed</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Indeks Harga Relatif I = (P<sub>t</sub> / P₀) × 100 = (15.000 / 12.000) × 100 = (5 / 4) × 100 = 125,0. Kenaikan harganya = 125,0 − 100 = +25,0%.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Indeks = 80,0 (turun 20,0%)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 80,0 terbalik membagi P₀ / P<sub>t</sub> (12.000 / 15.000 × 100).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Indeks = 120,0 (naik 20,0%)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 20% salah membagi kenaikan Rp3.000 dengan harga baru Rp15.000, bukan harga dasar Rp12.000.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Indeks = 130,0 (naik 30,0%)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 3.000 / 12.000 adalah 25%, bukan 30%.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Indeks = 125,0 (naik 25,0%)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. (15.000 / 12.000) × 100 = 125,0 (naik 25,0%).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Indeks = 25,0 (naik 25,0%)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 25,0 adalah persentase kenaikannya, bukan angka indeksnya (125,0).</div></div></div>"
  },
  {
    "babId": "umum_06",
    "babCode": "KU 6",
    "babTitle": "Korelasi, Regresi & Angka Indeks",
    "sub": "UMUM",
    "id": "MU50",
    "topic": "Indeks Kuantitas Laspeyres (HOTS Pembeda Harga vs Kuantitas)",
    "stem": "Berbeda dari indeks harga, Indeks KUANTITAS Laspeyres mengukur perubahan volume produksi dengan menggunakan HARGA tahun dasar (P₀) sebagai penimbang: I_QL = [Σ(Q<sub>t</sub> · P₀) / Σ(Q₀ · P₀)] × 100. Diketahui dua komoditas pertanian: Komoditas A (P₀ = 10, Q₀ = 6, Q<sub>t</sub> = 9) dan Komoditas B (P₀ = 20, Q₀ = 7, Q<sub>t</sub> = 8). Nilai Indeks Kuantitas Laspeyres adalah ...",
    "options": [
      {
        "key": "A",
        "text": "120,0"
      },
      {
        "key": "B",
        "text": "132,1"
      },
      {
        "key": "C",
        "text": "80,0"
      },
      {
        "key": "D",
        "text": "130,0"
      },
      {
        "key": "E",
        "text": "125,0"
      }
    ],
    "answer": "E",
    "humanSummary": "Penyebut Σ(Q₀ · P₀) = 6(10) + 7(20) = 60 + 140 = 200. Pembilang Σ(Q<sub>t</sub> · P₀) = 9(10) + 8(20) = 90 + 160 = 250. Maka Indeks Kuantitas Laspeyres I_QL = (250 / 200) × 100 = 125,0.",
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
                  "eq": "Penimbang Indeks Kuantitas Laspeyres = Harga Tahun Dasar (P₀ = 10 dan 20)",
                  "why": "A: Q₀=6 → Q<sub>t</sub>=9; B: Q₀=7 → Q<sub>t</sub>=8"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Σ(Q₀ · P₀) = 6(10) + 7(20) = 60 + 140 = 200",
                  "why": "Nilai produksi tahun dasar"
                },
                {
                  "eq": "Σ(Q<sub>t</sub> · P₀) = 9(10) + 8(20) = 90 + 160 = 250",
                  "why": "Nilai produksi tahun berjalan pada harga konstan P₀!"
                },
                {
                  "eq": "I_QL = (250 / 200) × 100 = 125,0",
                  "why": "Kunci E"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi E",
              "color": "green",
              "lines": [
                {
                  "eq": "Nilai Indeks Kuantitas Laspeyres adalah 125,0 (Opsi E).",
                  "why": "Kunci sahih: Opsi E"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Indeks Kuantitas Laspeyr</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Penyebut Σ(Q₀ · P₀) = 6(10) + 7(20) = 60 + 140 = 200. Pembilang Σ(Q<sub>t</sub> · P₀) = 9(10) + 8(20) = 90 + 160 = 250. Maka Indeks Kuantitas Laspeyres I_QL = (250 / 200) × 100 = 125,0.</div></div>"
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
                  "eq": "Perhatikan wawasan BPS: Indeks Kuantitas Laspeyres persis sama dengan konsep PDB Atas Dasar Harga Konstan (ADHK) yang mengunci harga tahun dasar P₀! (90+160)/(60+140)×100 = 250/200×100 = 125,0 -> E.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Nilai Indeks Kuantitas Laspeyres adalah 125,0 (Opsi E).",
                  "why": "Opsi E ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Indeks Kuantitas Laspeyr</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Penyebut Σ(Q₀ · P₀) = 6(10) + 7(20) = 60 + 140 = 200. Pembilang Σ(Q<sub>t</sub> · P₀) = 9(10) + 8(20) = 90 + 160 = 250. Maka Indeks Kuantitas Laspeyres I_QL = (250 / 200) × 100 = 125,0.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>120,0</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 120,0 bukan hasil 250/200 × 100.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>132,1</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 132,1 = rata-rata relatif tak tertimbang [(9/6 + 8/7)/2 × 100] tanpa menimbang harga P₀.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>80,0</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 80,0 terbalik membagi 200 / 250 × 100.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>130,0</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 130,0 = (9+8)/(6+7) × 100 = 130,8 mendekati indeks kuantitas agregatif tak tertimbang.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>E &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>125,0</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. [9(10) + 8(20)] / [6(10) + 7(20)] × 100 = 250/200 × 100 = 125,0.</div></div></div>"
  },
  {
    "babId": "umum_01",
    "babCode": "KU 1",
    "babTitle": "Konsep Dasar & Skala Data",
    "sub": "UMUM",
    "id": "MU51",
    "topic": "Skala Suhu Kelvin vs Celcius",
    "stem": "Dalam pencatatan suhu penyimpanan vaksin di gudang farmasi, peneliti A menggunakan satuan Kelvin (K) sedangkan peneliti B menggunakan derajat Celcius (°C). Pernyataan yang tepat mengenai skala pengukuran keduanya adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Kelvin berskala Rasio karena memiliki nol mutlak, sedangkan Celcius berskala Interval"
      },
      {
        "key": "B",
        "text": "Keduanya berskala Interval karena sama-sama mengukur besaran suhu ruangan"
      },
      {
        "key": "C",
        "text": "Celcius berskala Rasio karena 0°C merupakan titik beku air, sedangkan Kelvin Interval"
      },
      {
        "key": "D",
        "text": "Keduanya berskala Rasio karena dapat dihitung rata-rata aritmetika dan simpangan baku"
      },
      {
        "key": "E",
        "text": "Kelvin berskala Ordinal karena tidak pernah bernilai negatif, sedangkan Celcius Interval"
      }
    ],
    "answer": "A",
    "humanSummary": "0 Kelvin berarti ketiadaan energi kinetik termal secara mutlak (skala Rasio), sedangkan 0°C hanyalah titik beku air dan masih bisa bernilai negatif (skala Interval).",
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
                  "eq": "Peneliti A: Suhu Kelvin (0 K = nol mutlak)",
                  "why": "Tidak ada suhu di bawah 0 K"
                },
                {
                  "eq": "Peneliti B: Suhu Celcius (0°C = titik beku air)",
                  "why": "Nol semu, masih bisa −10°C"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Uji nol mutlak: Kelvin lulus (Rasio), Celcius tidak (Interval)",
                  "why": "Perbandingan 2× sah di Kelvin, tidak sah di Celcius"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Kelvin berskala Rasio karena memiliki nol mutlak, sedangkan Celcius berskala Interval (Opsi A).",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 1</div><div class='vblock-sub'>Skala Suhu Kelvin vs Celci</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>0 Kelvin berarti ketiadaan energi kinetik termal secara mutlak (skala Rasio), sedangkan 0°C hanyalah titik beku air dan masih bisa bernilai negatif (skala Interval).</div></div>"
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
                  "eq": "Kelvin = Rasio (nol mutlak); Celcius/Fahrenheit = Interval (nol semu) -> A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi A — Kelvin berskala Rasio karena memiliki nol mutlak, sedangkan Celcius berskala Interval",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 1</div><div class='vblock-sub'>Skala Suhu Kelvin vs Celci</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>0 Kelvin berarti ketiadaan energi kinetik termal secara mutlak (skala Rasio), sedangkan 0°C hanyalah titik beku air dan masih bisa bernilai negatif (skala Interval).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Kelvin berskala Rasio karena memiliki nol mutlak, sedangkan Celcius berskala Interval</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. 0 Kelvin adalah ketiadaan panas mutlak (Rasio), sedangkan 0°C adalah nol relatif (Interval).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Keduanya berskala Interval karena sama-sama mengukur besaran suhu ruangan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Hanya Celcius/Fahrenheit yang Interval; Kelvin adalah Rasio.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Celcius berskala Rasio karena 0°C merupakan titik beku air, sedangkan Kelvin Interval</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Titik beku air 0°C bukan ketiadaan panas mutlak.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Keduanya berskala Rasio karena dapat dihitung rata-rata aritmetika dan simpangan baku</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Kemampuan dihitung mean/SD sudah ada sejak skala Interval.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Kelvin berskala Ordinal karena tidak pernah bernilai negatif, sedangkan Celcius Interval</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Kelvin adalah kuantitatif rasio, bukan ordinal.</div></div></div>"
  },
  {
    "babId": "umum_01",
    "babCode": "KU 1",
    "babTitle": "Konsep Dasar & Skala Data",
    "sub": "UMUM",
    "id": "MU52",
    "topic": "Data Panel vs Pooled Cross-Section",
    "stem": "BPS menggabungkan data mikro 300.000 rumah tangga Susenas Maret 2024 dan 300.000 rumah tangga Susenas Maret 2025 yang sampel rumah tangganya diundi baru setiap tahun (responden berbeda). Struktur gabungan data rumah tangga tersebut adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Data Panel Seimbang (Balanced Panel)"
      },
      {
        "key": "B",
        "text": "Pooled Cross-Section"
      },
      {
        "key": "C",
        "text": "Time Series Murni"
      },
      {
        "key": "D",
        "text": "Data Longitudinal Kohort"
      },
      {
        "key": "E",
        "text": "Cross-Section Tunggal"
      }
    ],
    "answer": "B",
    "humanSummary": "Menggabungkan beberapa survei cross-section lintas tahun dengan responden/unit yang berganti setiap periode disebut Pooled Cross-Section, bukan Data Panel.",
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
                  "eq": "Dua periode waktu: Maret 2024 & Maret 2025",
                  "why": "Lebih dari 1 titik waktu"
                },
                {
                  "eq": "Sampel rumah tangga diundi baru (unit berbeda)",
                  "why": "Unit pengamatan tidak identik antar waktu"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Syarat Data Panel: unit yang SAMA diamati berulang",
                  "why": "Tidak terpenuhi karena responden berganti"
                },
                {
                  "eq": "Unit baru × banyak waktu = Pooled Cross-Section",
                  "why": "Cocok tepat dengan Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Pooled Cross-Section (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 1</div><div class='vblock-sub'>Data Panel vs Pooled Cross</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Menggabungkan beberapa survei cross-section lintas tahun dengan responden/unit yang berganti setiap periode disebut Pooled Cross-Section, bukan Data Panel.</div></div>"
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
                  "eq": "Banyak waktu + sampel diundi baru tiap tahun = Pooled Cross-Section -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Pooled Cross-Section",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 1</div><div class='vblock-sub'>Data Panel vs Pooled Cross</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Menggabungkan beberapa survei cross-section lintas tahun dengan responden/unit yang berganti setiap periode disebut Pooled Cross-Section, bukan Data Panel.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Data Panel Seimbang (Balanced Panel)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Data Panel mensyaratkan unit yang sama diamati berulang antar waktu.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Pooled Cross-Section</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Gabungan cross-section lintas periode dengan sampel baru adalah Pooled Cross-Section.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Time Series Murni</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Time series murni hanya melacak satu entitas agregat sepanjang waktu.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Data Longitudinal Kohort</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Longitudinal kohort mengikuti subjek yang sama dari waktu ke waktu.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Cross-Section Tunggal</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Cross-section tunggal hanya satu titik waktu.</div></div></div>"
  },
  {
    "babId": "umum_01",
    "babCode": "KU 1",
    "babTitle": "Konsep Dasar & Skala Data",
    "sub": "UMUM",
    "id": "MU53",
    "topic": "Data Primer vs Sekunder Publikasi BPS",
    "stem": "Dinas Perdagangan Kabupaten X mengunduh tabel inflasi dan PDRB dari publikasi 'Kabupaten Dalam Angka' di website resmi BPS untuk menyusun laporan evaluasi daerah. Bagi Dinas Perdagangan tersebut, data itu tergolong ...",
    "options": [
      {
        "key": "A",
        "text": "Data primer karena berasal dari instansi pemerintah resmi"
      },
      {
        "key": "B",
        "text": "Data sekunder karena dikumpulkan terlebih dahulu oleh pihak lain (BPS)"
      },
      {
        "key": "C",
        "text": "Data primer internal karena mencakup wilayah kabupaten yang sama"
      },
      {
        "key": "D",
        "text": "Data kuasi-primer karena diunduh langsung dari situs resmi bps.go.id"
      },
      {
        "key": "E",
        "text": "Data kualitatif karena berbentuk tabel publikasi tahunan"
      }
    ],
    "answer": "B",
    "humanSummary": "Status primer/sekunder bergantung pada siapa yang mencacah langsung: bagi BPS = primer, bagi dinas/peneliti lain yang mengutip publikasi BPS = data sekunder.",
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
                  "eq": "Pengguna: Dinas Perdagangan; Pengumpul asli: BPS",
                  "why": "Dinas tidak mencacah langsung ke lapangan"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Data diambil dari publikasi pihak lain → Data Sekunder",
                  "why": "Kredibilitas sumber tidak mengubah status sekunder"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Data sekunder karena dikumpulkan terlebih dahulu oleh pihak lain (BPS) (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 1</div><div class='vblock-sub'>Data Primer vs Sekunder Pu</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Status primer/sekunder bergantung pada siapa yang mencacah langsung: bagi BPS = primer, bagi dinas/peneliti lain yang mengutip publikasi BPS = data sekunder.</div></div>"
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
                  "eq": "Mengunduh/mengutip tabel BPS oleh pihak luar = selalu Data Sekunder -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Data sekunder karena dikumpulkan terlebih dahulu oleh pihak lain (BPS)",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 1</div><div class='vblock-sub'>Data Primer vs Sekunder Pu</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Status primer/sekunder bergantung pada siapa yang mencacah langsung: bagi BPS = primer, bagi dinas/peneliti lain yang mengutip publikasi BPS = data sekunder.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Data primer karena berasal dari instansi pemerintah resmi</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Status resmi lembaga tidak membuat data kutipan menjadi data primer.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Data sekunder karena dikumpulkan terlebih dahulu oleh pihak lain (BPS)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Karena dikumpulkan oleh BPS lalu digunakan Dinas Perdagangan, sifatnya sekunder.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Data primer internal karena mencakup wilayah kabupaten yang sama</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Kesamaan wilayah tidak menjadikan data kutipan sebagai data primer.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Data kuasi-primer karena diunduh langsung dari situs resmi bps.go.id</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tidak ada kategori kuasi-primer dalam klasifikasi standar sumber data.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Data kualitatif karena berbentuk tabel publikasi tahunan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Inflasi dan PDRB adalah data kuantitatif, bukan kualitatif.</div></div></div>"
  },
  {
    "babId": "umum_01",
    "babCode": "KU 1",
    "babTitle": "Konsep Dasar & Skala Data",
    "sub": "UMUM",
    "id": "MU54",
    "topic": "Diskrit vs Kontinu",
    "stem": "Manakah di antara pasangan variabel survei berikut yang KEDUANYA merupakan variabel kuantitatif DISKRIT?",
    "options": [
      {
        "key": "A",
        "text": "Jumlah anggota rumah tangga dan banyaknya kendaraan bermotor yang dimiliki"
      },
      {
        "key": "B",
        "text": "Luas lantai rumah (m²) dan jumlah kamar tidur"
      },
      {
        "key": "C",
        "text": "Pendapatan bulanan (Rp) dan lama sekolah (tahun desimal)"
      },
      {
        "key": "D",
        "text": "Berat badan balita (kg) dan jumlah kunjungan posyandu"
      },
      {
        "key": "E",
        "text": "Usia dalam tahun pecahan dan jumlah anak lahir hidup"
      }
    ],
    "answer": "A",
    "humanSummary": "Variabel diskrit berasal dari proses membilang (bilangan bulat terpisah), yaitu jumlah anggota rumah tangga dan banyaknya kendaraan bermotor.",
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
                  "eq": "Diskrit = hasil membilang (0, 1, 2, 3, ...)",
                  "why": "Tidak ada nilai pecahan di antara dua bilangan bulat"
                },
                {
                  "eq": "Kontinu = hasil mengukur (m², Rp, kg, durasi)",
                  "why": "Bisa mengambil nilai desimal"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Cek Opsi A: jumlah anggota RT (diskrit) & banyak kendaraan (diskrit)",
                  "why": "Keduanya hasil membilang"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Jumlah anggota rumah tangga dan banyaknya kendaraan bermotor yang dimiliki (Opsi A).",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 1</div><div class='vblock-sub'>Diskrit vs Kontinu</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Variabel diskrit berasal dari proses membilang (bilangan bulat terpisah), yaitu jumlah anggota rumah tangga dan banyaknya kendaraan bermotor.</div></div>"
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
                  "eq": "Diskrit = hasil hitung jari ('jumlah/banyaknya ...') -> A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi A — Jumlah anggota rumah tangga dan banyaknya kendaraan bermotor yang dimiliki",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 1</div><div class='vblock-sub'>Diskrit vs Kontinu</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Variabel diskrit berasal dari proses membilang (bilangan bulat terpisah), yaitu jumlah anggota rumah tangga dan banyaknya kendaraan bermotor.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Jumlah anggota rumah tangga dan banyaknya kendaraan bermotor yang dimiliki</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Jumlah anggota RT dan banyaknya kendaraan keduanya hasil membilang (diskrit).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Luas lantai rumah (m²) dan jumlah kamar tidur</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Luas lantai (m²) adalah hasil mengukur (kontinu).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Pendapatan bulanan (Rp) dan lama sekolah (tahun desimal)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Pendapatan dan lama sekolah desimal bersifat kontinu.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Berat badan balita (kg) dan jumlah kunjungan posyandu</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Berat badan (kg) adalah variabel kontinu.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Usia dalam tahun pecahan dan jumlah anak lahir hidup</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Usia dalam pecahan bersifat kontinu.</div></div></div>"
  },
  {
    "babId": "umum_02",
    "babCode": "KU 2",
    "babTitle": "Statistika Deskriptif & Sebaran",
    "sub": "UMUM",
    "id": "MU55",
    "topic": "Mean Gabungan Terbobot",
    "stem": "Di suatu kecamatan, Desa A memiliki 20 petani dengan rata-rata produksi 4 ton/ha, sedangkan Desa B memiliki 30 petani dengan rata-rata produksi 6 ton/ha. Rata-rata gabungan produksi seluruh 50 petani di kedua desa tersebut adalah ...",
    "options": [
      {
        "key": "A",
        "text": "5,0 ton/ha"
      },
      {
        "key": "B",
        "text": "5,1 ton/ha"
      },
      {
        "key": "C",
        "text": "5,2 ton/ha"
      },
      {
        "key": "D",
        "text": "5,4 ton/ha"
      },
      {
        "key": "E",
        "text": "5,5 ton/ha"
      }
    ],
    "answer": "C",
    "humanSummary": "Mean gabungan wajib dibobot dengan jumlah sampel: (20×4 + 30×6) ÷ (20 + 30) = (80 + 180) ÷ 50 = 260 ÷ 50 = 5,2 ton/ha.",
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
                  "eq": "Desa A: n₁ = 20, x̄₁ = 4 → Total₁ = 80",
                  "why": "Jumlah produksi Desa A"
                },
                {
                  "eq": "Desa B: n₂ = 30, x̄₂ = 6 → Total₂ = 180",
                  "why": "Jumlah produksi Desa B"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Total gabungan = 80 + 180 = 260; Total petani = 20 + 30 = 50",
                  "why": "Jangan langsung (4+6)/2 = 5!"
                },
                {
                  "eq": "x̄_gab = 260 ÷ 50 = 5,2 ton/ha",
                  "why": "Tertarik lebih dekat ke Desa B karena n₂ > n₁"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "5,2 ton/ha (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Mean Gabungan Terbobot</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Mean gabungan wajib dibobot dengan jumlah sampel: (20×4 + 30×6) ÷ (20 + 30) = (80 + 180) ÷ 50 = 260 ÷ 50 = 5,2 ton/ha.</div></div>"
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
                  "eq": "(20×4 + 30×6) / 50 = 260 / 50 = 5,2 ton/ha -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — 5,2 ton/ha",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Mean Gabungan Terbobot</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Mean gabungan wajib dibobot dengan jumlah sampel: (20×4 + 30×6) ÷ (20 + 30) = (80 + 180) ÷ 50 = 260 ÷ 50 = 5,2 ton/ha.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>5,0 ton/ha</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 5,0 adalah jebakan rata-rata tak terbobot (4+6)/2.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>5,1 ton/ha</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Perhitungan pembilang 260/50 tepat 5,2, bukan 5,1.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>5,2 ton/ha</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. (80 + 180) ÷ 50 = 260 ÷ 50 = 5,2 ton/ha.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>5,4 ton/ha</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Terlalu tinggi dari hasil eksak 5,2.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>5,5 ton/ha</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Terlalu tinggi dari hasil eksak 5,2.</div></div></div>"
  },
  {
    "babId": "umum_02",
    "babCode": "KU 2",
    "babTitle": "Statistika Deskriptif & Sebaran",
    "sub": "UMUM",
    "id": "MU56",
    "topic": "Transformasi Linear Y = aX + b",
    "stem": "Nilai ujian 40 peserta pelatihan memiliki rata-rata 60 dan simpangan baku 8. Panitia melakukan penyesuaian skor dengan rumus Y = 0,5X + 20. Rata-rata dan simpangan baku skor baru Y adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Rata-rata = 50 dan Simpangan Baku = 4"
      },
      {
        "key": "B",
        "text": "Rata-rata = 50 dan Simpangan Baku = 24"
      },
      {
        "key": "C",
        "text": "Rata-rata = 30 dan Simpangan Baku = 4"
      },
      {
        "key": "D",
        "text": "Rata-rata = 50 dan Simpangan Baku = 8"
      },
      {
        "key": "E",
        "text": "Rata-rata = 80 dan Simpangan Baku = 2"
      }
    ],
    "answer": "A",
    "humanSummary": "Pada transformasi Y = 0,5X + 20: Mean baru = 0,5(60) + 20 = 50, sedangkan SD baru hanya dipengaruhi pengali |a| = 0,5 × 8 = 4 (konstanta +20 tidak mengubah SD!).",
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
                  "eq": "x̄ = 60, s_x = 8; Transformasi Y = 0,5X + 20",
                  "why": "a = 0,5 dan b = +20"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "ȳ = 0,5(60) + 20 = 30 + 20 = 50",
                  "why": "Mean ikut dikali 0,5 lalu ditambah 20"
                },
                {
                  "eq": "s_y = |0,5| × 8 = 4",
                  "why": "Konstanta +20 tidak mengubah sebaran/SD"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Rata-rata = 50 dan Simpangan Baku = 4 (Opsi A).",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Transformasi Linear Y = aX</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada transformasi Y = 0,5X + 20: Mean baru = 0,5(60) + 20 = 50, sedangkan SD baru hanya dipengaruhi pengali |a| = 0,5 × 8 = 4 (konstanta +20 tidak mengubah SD!).</div></div>"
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
                  "eq": "Mean = 0,5(60)+20 = 50; SD = 0,5×8 = 4 (abaikan +20!) -> A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi A — Rata-rata = 50 dan Simpangan Baku = 4",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Transformasi Linear Y = aX</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada transformasi Y = 0,5X + 20: Mean baru = 0,5(60) + 20 = 50, sedangkan SD baru hanya dipengaruhi pengali |a| = 0,5 × 8 = 4 (konstanta +20 tidak mengubah SD!).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Rata-rata = 50 dan Simpangan Baku = 4</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. ȳ = 0,5(60)+20 = 50 dan s_y = 0,5×8 = 4.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Rata-rata = 50 dan Simpangan Baku = 24</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Konstanta +20 tidak ditambahkan ke simpangan baku.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Rata-rata = 30 dan Simpangan Baku = 4</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Lupa menambahkan +20 pada rata-rata baru.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Rata-rata = 50 dan Simpangan Baku = 8</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Simpangan baku ikut berubah sebesar faktor |0,5|.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Rata-rata = 80 dan Simpangan Baku = 2</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Salah menghitung rata-rata maupun simpangan baku.</div></div></div>"
  },
  {
    "babId": "umum_02",
    "babCode": "KU 2",
    "babTitle": "Statistika Deskriptif & Sebaran",
    "sub": "UMUM",
    "id": "MU57",
    "topic": "Deteksi Outlier Pagar Tukey",
    "stem": "Dari data pengeluaran rumah tangga diperoleh Kuartil pertama Q₁ = 2 juta, Median Q₂ = 3,5 juta, dan Kuartil ketiga Q₃ = 6 juta. Berdasarkan aturan pagar Tukey, suatu pengeluaran diklasifikasikan sebagai outlier atas apabila nilainya melebihi ...",
    "options": [
      {
        "key": "A",
        "text": "8 juta"
      },
      {
        "key": "B",
        "text": "10 juta"
      },
      {
        "key": "C",
        "text": "12 juta"
      },
      {
        "key": "D",
        "text": "14 juta"
      },
      {
        "key": "E",
        "text": "15 juta"
      }
    ],
    "answer": "C",
    "humanSummary": "IQR = Q₃ − Q₁ = 6 − 2 = 4 juta. Pagar atas Tukey = Q₃ + 1,5 × IQR = 6 + 1,5(4) = 6 + 6 = 12 juta.",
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
                  "eq": "Q₁ = 2, Q₃ = 6 → IQR = Q₃ − Q₁ = 4",
                  "why": "Jangkauan antarkuartil"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Pagar atas = Q₃ + 1,5 × IQR = 6 + 1,5(4) = 12 juta",
                  "why": "Nilai > 12 juta adalah outlier atas"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "12 juta (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Deteksi Outlier Pagar Tuke</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>IQR = Q₃ − Q₁ = 6 − 2 = 4 juta. Pagar atas Tukey = Q₃ + 1,5 × IQR = 6 + 1,5(4) = 6 + 6 = 12 juta.</div></div>"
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
                  "eq": "IQR = 6−2 = 4 → Pagar atas = 6 + 1,5(4) = 12 -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — 12 juta",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Deteksi Outlier Pagar Tuke</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>IQR = Q₃ − Q₁ = 6 − 2 = 4 juta. Pagar atas Tukey = Q₃ + 1,5 × IQR = 6 + 1,5(4) = 6 + 6 = 12 juta.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>8 juta</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 8 juta hanya Q₃ + 0,5·IQR.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>10 juta</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 10 juta hanya Q₃ + 1·IQR (lupa faktor 1,5).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>12 juta</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. IQR = 4, sehingga Q₃ + 1,5(4) = 6 + 6 = 12 juta.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>14 juta</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Melebihi hasil eksak 12 juta.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>15 juta</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 15 juta memakai faktor salah.</div></div></div>"
  },
  {
    "babId": "umum_02",
    "babCode": "KU 2",
    "babTitle": "Statistika Deskriptif & Sebaran",
    "sub": "UMUM",
    "id": "MU58",
    "topic": "Koefisien Variasi (CV)",
    "stem": "Harga rata-rata Beras Rp15.000/kg (SD Rp1.500), sedangkan harga rata-rata Cabai Rp40.000/kg (SD Rp8.000). Berdasarkan Koefisien Variasi (CV), komoditas mana yang harganya relatif lebih stabil?",
    "options": [
      {
        "key": "A",
        "text": "Cabai karena rata-ratanya lebih tinggi"
      },
      {
        "key": "B",
        "text": "Beras karena CV-nya 10% lebih kecil daripada Cabai 20%"
      },
      {
        "key": "C",
        "text": "Keduanya sama stabil karena sama-sama bersatuan Rupiah"
      },
      {
        "key": "D",
        "text": "Cabai karena SD-nya Rp8.000 lebih besar dari Rp1.500"
      },
      {
        "key": "E",
        "text": "Tidak dapat dibandingkan tanpa mengetahui nilai Median"
      }
    ],
    "answer": "B",
    "humanSummary": "CV Beras = (1.500/15.000)×100% = 10%, sedangkan CV Cabai = (8.000/40.000)×100% = 20%. Makin kecil CV, makin stabil/homogen harganya.",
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
                  "eq": "CV Beras = 1.500 / 15.000 = 10%",
                  "why": "Keragaman relatif Beras"
                },
                {
                  "eq": "CV Cabai = 8.000 / 40.000 = 20%",
                  "why": "Keragaman relatif Cabai"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "10% < 20% → Beras lebih stabil secara relatif",
                  "why": "CV kecil = lebih homogen"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Beras karena CV-nya 10% lebih kecil daripada Cabai 20% (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Koefisien Variasi (CV)</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>CV Beras = (1.500/15.000)×100% = 10%, sedangkan CV Cabai = (8.000/40.000)×100% = 20%. Makin kecil CV, makin stabil/homogen harganya.</div></div>"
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
                  "eq": "CV Beras 10% < CV Cabai 20% → Beras lebih stabil -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Beras karena CV-nya 10% lebih kecil daripada Cabai 20%",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Koefisien Variasi (CV)</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>CV Beras = (1.500/15.000)×100% = 10%, sedangkan CV Cabai = (8.000/40.000)×100% = 20%. Makin kecil CV, makin stabil/homogen harganya.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Cabai karena rata-ratanya lebih tinggi</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Rata-rata tinggi tidak berarti stabil.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Beras karena CV-nya 10% lebih kecil daripada Cabai 20%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. CV Beras 10% lebih kecil daripada CV Cabai 20% sehingga lebih stabil.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Keduanya sama stabil karena sama-sama bersatuan Rupiah</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Skala harga berbeda sehingga wajib pakai CV.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Cabai karena SD-nya Rp8.000 lebih besar dari Rp1.500</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. SD besar justru menunjukkan volatilitas lebih besar.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Tidak dapat dibandingkan tanpa mengetahui nilai Median</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. CV cukup dihitung dari SD dan Mean.</div></div></div>"
  },
  {
    "babId": "umum_02",
    "babCode": "KU 2",
    "babTitle": "Statistika Deskriptif & Sebaran",
    "sub": "UMUM",
    "id": "MU59",
    "topic": "Skewness Negatif (Menceng Kiri)",
    "stem": "Sebuah ujian saringan terasa sangat mudah sehingga mayoritas peserta mendapat nilai tinggi 85–95, sementara segelintir kecil peserta mendapat nilai sangat rendah 20–30. Hubungan yang paling tepat antara Mean, Median, dan Modus pada distribusi tersebut adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Mean > Median > Modus (Menceng Kanan)"
      },
      {
        "key": "B",
        "text": "Mean < Median < Modus (Menceng Kiri)"
      },
      {
        "key": "C",
        "text": "Mean = Median = Modus (Simetris)"
      },
      {
        "key": "D",
        "text": "Median < Mean < Modus (Bimodal)"
      },
      {
        "key": "E",
        "text": "Modus < Mean < Median (Platikurtik)"
      }
    ],
    "answer": "B",
    "humanSummary": "Segelintir nilai sangat rendah (20–30) membentuk ekor panjang ke kiri (Skewness Negatif) yang menarik Mean paling kecil: Mean < Median < Modus.",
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
                  "eq": "Mayoritas data tinggi (puncak kanan), ekor panjang ke kiri (nilai 20–30)",
                  "why": "Menceng kiri / Skewness Negatif"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Ekor kiri menarik Mean paling kecil → Mean < Median < Modus",
                  "why": "Kebalikan dari distribusi pendapatan"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Mean < Median < Modus (Menceng Kiri) (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Skewness Negatif (Menceng </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Segelintir nilai sangat rendah (20–30) membentuk ekor panjang ke kiri (Skewness Negatif) yang menarik Mean paling kecil: Mean < Median < Modus.</div></div>"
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
                  "eq": "Ekor panjang ke kiri (nilai rendah) → Mean terkecil: Mean < Median < Modus -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Mean < Median < Modus (Menceng Kiri)",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Skewness Negatif (Menceng </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Segelintir nilai sangat rendah (20–30) membentuk ekor panjang ke kiri (Skewness Negatif) yang menarik Mean paling kecil: Mean < Median < Modus.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Mean > Median > Modus (Menceng Kanan)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Mean > Median > Modus adalah menceng kanan (ekor kanan panjang).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Mean < Median < Modus (Menceng Kiri)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Ekor kiri panjang menarik Mean paling kecil sehingga Mean < Median < Modus.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Mean = Median = Modus (Simetris)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tidak simetris karena ada ekor kiri panjang.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Median < Mean < Modus (Bimodal)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Urutan posisi salah.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Modus < Mean < Median (Platikurtik)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Platikurtik terkait keruncingan, bukan arah kemencengan.</div></div></div>"
  },
  {
    "babId": "umum_03",
    "babCode": "KU 3",
    "babTitle": "Peluang & Distribusi Probabilitas",
    "sub": "UMUM",
    "id": "MU60",
    "topic": "Kombinasi vs Permutasi",
    "stem": "Dari 7 statistisi di suatu tim kerja BPS, akan dipilih 1 orang Ketua Tim dan 1 orang Sekretaris (jabatan berbeda). Banyaknya susunan pengurus berbeda yang mungkin terbentuk adalah ...",
    "options": [
      {
        "key": "A",
        "text": "14 susunan"
      },
      {
        "key": "B",
        "text": "21 susunan"
      },
      {
        "key": "C",
        "text": "35 susunan"
      },
      {
        "key": "D",
        "text": "42 susunan"
      },
      {
        "key": "E",
        "text": "49 susunan"
      }
    ],
    "answer": "D",
    "humanSummary": "Karena jabatan Ketua dan Sekretaris berbeda (urutan PENTING), gunakan Permutasi: P(7,2) = 7 × 6 = 42 susunan.",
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
                  "eq": "Total n = 7 orang, dipilih r = 2 jabatan berbeda (Ketua & Sekretaris)",
                  "why": "Urutan/jabatan penting → Permutasi"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "P(7,2) = 7 × 6 = 42 susunan",
                  "why": "Jangan dibagi 2! (21 adalah Kombinasi)"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "42 susunan (Opsi D).",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Kombinasi vs Permutasi</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Karena jabatan Ketua dan Sekretaris berbeda (urutan PENTING), gunakan Permutasi: P(7,2) = 7 × 6 = 42 susunan.</div></div>"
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
                  "eq": "Jabatan berbeda = Permutasi → 7 × 6 = 42 -> D.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi D — 42 susunan",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Kombinasi vs Permutasi</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Karena jabatan Ketua dan Sekretaris berbeda (urutan PENTING), gunakan Permutasi: P(7,2) = 7 × 6 = 42 susunan.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>14 susunan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 7 × 2 = 14 adalah rumus salah.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>21 susunan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 21 adalah Kombinasi C(7,2) saat jabatan setara.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>35 susunan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 35 adalah C(7,3).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>42 susunan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Permutasi P(7,2) = 7 × 6 = 42 susunan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>49 susunan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 7 × 7 = 49 mengizinkan orang yang sama merangkap 2 jabatan.</div></div></div>"
  },
  {
    "babId": "umum_03",
    "babCode": "KU 3",
    "babTitle": "Peluang & Distribusi Probabilitas",
    "sub": "UMUM",
    "id": "MU61",
    "topic": "Mean & Varians Distribusi Binomial",
    "stem": "Peluang seorang responden menjawab survei online (CAWI) pada hari pertama adalah p = 0,2. Jika kuesioner dikirim ke n = 100 responden secara saling bebas, maka rata-rata (ekspektasi) dan varians jumlah responden yang menjawab pada hari pertama adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Mean = 20 dan Varians = 16"
      },
      {
        "key": "B",
        "text": "Mean = 20 dan Varians = 20"
      },
      {
        "key": "C",
        "text": "Mean = 20 dan Varians = 4"
      },
      {
        "key": "D",
        "text": "Mean = 80 dan Varians = 16"
      },
      {
        "key": "E",
        "text": "Mean = 16 dan Varians = 20"
      }
    ],
    "answer": "A",
    "humanSummary": "Pada Distribusi Binomial(n=100, p=0,2): Mean = n·p = 100×0,2 = 20, dan Varians = n·p·(1−p) = 100×0,2×0,8 = 16.",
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
                  "eq": "n = 100, p = 0,2, q = 1 − p = 0,8",
                  "why": "Distribusi Binomial"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Mean = n·p = 100 × 0,2 = 20",
                  "why": "Ekspektasi jumlah sukses"
                },
                {
                  "eq": "Varians = n·p·q = 20 × 0,8 = 16 (SD = 4)",
                  "why": "Hati-hati jangan tertukar Varians (16) vs SD (4)!"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Mean = 20 dan Varians = 16 (Opsi A).",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Mean & Varians Distribusi </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada Distribusi Binomial(n=100, p=0,2): Mean = n·p = 100×0,2 = 20, dan Varians = n·p·(1−p) = 100×0,2×0,8 = 16.</div></div>"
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
                  "eq": "Binomial: Mean = np = 20; Var = np(1−p) = 20×0,8 = 16 -> A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi A — Mean = 20 dan Varians = 16",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Mean & Varians Distribusi </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada Distribusi Binomial(n=100, p=0,2): Mean = n·p = 100×0,2 = 20, dan Varians = n·p·(1−p) = 100×0,2×0,8 = 16.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Mean = 20 dan Varians = 16</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Mean = 100×0,2 = 20 dan Varians = 20×0,8 = 16.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Mean = 20 dan Varians = 20</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Mean = Varians adalah ciri Poisson, bukan Binomial.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Mean = 20 dan Varians = 4</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 4 adalah Simpangan Baku (√16), bukan Varians.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Mean = 80 dan Varians = 16</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 80 adalah jumlah yang tidak menjawab (nq).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Mean = 16 dan Varians = 20</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Nilai Mean dan Varians terbalik.</div></div></div>"
  },
  {
    "babId": "umum_03",
    "babCode": "KU 3",
    "babTitle": "Peluang & Distribusi Probabilitas",
    "sub": "UMUM",
    "id": "MU62",
    "topic": "Sifat Khas Distribusi Poisson",
    "stem": "Banyaknya panggilan masuk ke layanan helpdesk PST BPS mengikuti Distribusi Poisson dengan rata-rata 9 panggilan per jam. Berapakah simpangan baku (SD) jumlah panggilan per jam tersebut?",
    "options": [
      {
        "key": "A",
        "text": "81 panggilan"
      },
      {
        "key": "B",
        "text": "9 panggilan"
      },
      {
        "key": "C",
        "text": "4,5 panggilan"
      },
      {
        "key": "D",
        "text": "3 panggilan"
      },
      {
        "key": "E",
        "text": "1,5 panggilan"
      }
    ],
    "answer": "D",
    "humanSummary": "Ciri unik Distribusi Poisson(λ): Mean = Varians = λ = 9. Karena yang ditanyakan Simpangan Baku (SD), maka SD = √9 = 3 panggilan.",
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
                  "eq": "Poisson dengan λ = 9 → Mean = 9, Varians = 9",
                  "why": "Sifat khas Poisson"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Simpangan Baku (SD) = √Varians = √9 = 3",
                  "why": "Waspada jebakan menanyakan SD, bukan Varians!"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "3 panggilan (Opsi D).",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Sifat Khas Distribusi Pois</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Ciri unik Distribusi Poisson(λ): Mean = Varians = λ = 9. Karena yang ditanyakan Simpangan Baku (SD), maka SD = √9 = 3 panggilan.</div></div>"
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
                  "eq": "Poisson: Var = λ = 9 → SD = √9 = 3 -> D.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi D — 3 panggilan",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Sifat Khas Distribusi Pois</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Ciri unik Distribusi Poisson(λ): Mean = Varians = λ = 9. Karena yang ditanyakan Simpangan Baku (SD), maka SD = √9 = 3 panggilan.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>81 panggilan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 81 adalah kuadrat dari 9.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>9 panggilan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 9 adalah Varians, bukan Simpangan Baku.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>4,5 panggilan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 4,5 adalah setengah dari 9.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>3 panggilan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Pada Poisson, Varians = λ = 9 sehingga SD = √9 = 3.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>1,5 panggilan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Salah menarik akar.</div></div></div>"
  },
  {
    "babId": "umum_03",
    "babCode": "KU 3",
    "babTitle": "Peluang & Distribusi Probabilitas",
    "sub": "UMUM",
    "id": "MU63",
    "topic": "Aturan Empiris Kurva Normal",
    "stem": "Skor ujian kompetensi berdistribusi Normal dengan rata-rata μ = 75 dan simpangan baku σ = 5. Kira-kira berapa persen peserta yang memperoleh skor di antara 65 hingga 85?",
    "options": [
      {
        "key": "A",
        "text": "Sekitar 50%"
      },
      {
        "key": "B",
        "text": "Sekitar 68%"
      },
      {
        "key": "C",
        "text": "Sekitar 90%"
      },
      {
        "key": "D",
        "text": "Sekitar 95%"
      },
      {
        "key": "E",
        "text": "Sekitar 99,7%"
      }
    ],
    "answer": "D",
    "humanSummary": "65 = 75 − 2(5) (Z = −2) dan 85 = 75 + 2(5) (Z = +2). Berdasarkan aturan empiris Normal 68–95–99,7%, rentang ±2 SD mencakup sekitar 95% data.",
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
                  "eq": "μ = 75, σ = 5; Rentang [65, 85]",
                  "why": "Jarak ke rata-rata = ±10 poin"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Z = ±10 ÷ 5 = ±2 SD",
                  "why": "2 langkah SD ke kiri dan kanan"
                },
                {
                  "eq": "Aturan 68–95–99,7%: ±2 SD ≈ 95%",
                  "why": "Kunci Opsi D"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "Sekitar 95% (Opsi D).",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Aturan Empiris Kurva Norma</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>65 = 75 − 2(5) (Z = −2) dan 85 = 75 + 2(5) (Z = +2). Berdasarkan aturan empiris Normal 68–95–99,7%, rentang ±2 SD mencakup sekitar 95% data.</div></div>"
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
                  "eq": "[65, 85] = 75 ± 2(5) = ±2 SD → 95% -> D.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi D — Sekitar 95%",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Aturan Empiris Kurva Norma</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>65 = 75 − 2(5) (Z = −2) dan 85 = 75 + 2(5) (Z = +2). Berdasarkan aturan empiris Normal 68–95–99,7%, rentang ±2 SD mencakup sekitar 95% data.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Sekitar 50%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 50% adalah rentang IQR.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Sekitar 68%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 68% adalah rentang ±1 SD (70–80).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Sekitar 90%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 90% bukan batas ±2 SD.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Sekitar 95%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Rentang 65–85 adalah μ ± 2σ yang mencakup ~95% distribusi Normal.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Sekitar 99,7%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 99,7% adalah rentang ±3 SD (60–90).</div></div></div>"
  },
  {
    "babId": "umum_03",
    "babCode": "KU 3",
    "babTitle": "Peluang & Distribusi Probabilitas",
    "sub": "UMUM",
    "id": "MU64",
    "topic": "Peluang Komplemen",
    "stem": "Peluang suatu mesin pencetak kuesioner mengalami macet dalam sehari adalah 0,04. Berapakah peluang mesin tersebut bekerja lancar (tidak macet) pada hari itu?",
    "options": [
      {
        "key": "A",
        "text": "0,04"
      },
      {
        "key": "B",
        "text": "0,60"
      },
      {
        "key": "C",
        "text": "0,84"
      },
      {
        "key": "D",
        "text": "0,92"
      },
      {
        "key": "E",
        "text": "0,96"
      }
    ],
    "answer": "E",
    "humanSummary": "Aturan komplemen peluang: P(Tidak Macet) = 1 − P(Macet) = 1 − 0,04 = 0,96.",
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
                  "eq": "P(Macet) = 0,04",
                  "why": "Total peluang = 1"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "P(Lancar) = 1 − 0,04 = 0,96",
                  "why": "Kejadian saling komplemen"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi E",
              "color": "green",
              "lines": [
                {
                  "eq": "0,96 (Opsi E).",
                  "why": "Kunci sahih: Opsi E"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Peluang Komplemen</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Aturan komplemen peluang: P(Tidak Macet) = 1 − P(Macet) = 1 − 0,04 = 0,96.</div></div>"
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
                  "eq": "1 − 0,04 = 0,96 -> E.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi E — 0,96",
                  "why": "Opsi E ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Peluang Komplemen</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Aturan komplemen peluang: P(Tidak Macet) = 1 − P(Macet) = 1 − 0,04 = 0,96.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>0,04</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 0,04 adalah peluang macet.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>0,60</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 1 − 0,40 = 0,60 (salah desimal!).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>0,84</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Pengurangan keliru.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>0,92</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Pengurangan keliru.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>E &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>0,96</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. P(komplemen) = 1 − 0,04 = 0,96.</div></div></div>"
  },
  {
    "babId": "umum_04",
    "babCode": "KU 4",
    "babTitle": "Distribusi Sampling & Estimasi",
    "sub": "UMUM",
    "id": "MU65",
    "topic": "Hitung Standard Error Rata-Rata",
    "stem": "Simpangan baku pengeluaran populasi diketahui σ = Rp400.000. Jika BPS mengambil sampel acak berukuran n = 64 rumah tangga, berapakah Standard Error (SE) dari rata-rata sampel x̄?",
    "options": [
      {
        "key": "A",
        "text": "Rp6.250"
      },
      {
        "key": "B",
        "text": "Rp25.000"
      },
      {
        "key": "C",
        "text": "Rp50.000"
      },
      {
        "key": "D",
        "text": "Rp100.000"
      },
      {
        "key": "E",
        "text": "Rp400.000"
      }
    ],
    "answer": "C",
    "humanSummary": "Rumus Standard Error rata-rata sampel: SE = σ ÷ √n = 400.000 ÷ √64 = 400.000 ÷ 8 = Rp50.000.",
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
                  "eq": "σ = 400.000, n = 64 → √n = 8",
                  "why": "Akar kuadrat dari ukuran sampel"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "SE = 400.000 ÷ 8 = Rp50.000",
                  "why": "Jangan lupa tanda akar √64 = 8!"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Rp50.000 (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 4</div><div class='vblock-sub'>Hitung Standard Error Rata</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Rumus Standard Error rata-rata sampel: SE = σ ÷ √n = 400.000 ÷ √64 = 400.000 ÷ 8 = Rp50.000.</div></div>"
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
                  "eq": "SE = 400.000 / √64 = 400.000 / 8 = 50.000 -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — Rp50.000",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 4</div><div class='vblock-sub'>Hitung Standard Error Rata</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Rumus Standard Error rata-rata sampel: SE = σ ÷ √n = 400.000 ÷ √64 = 400.000 ÷ 8 = Rp50.000.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Rp6.250</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Rp6.250 adalah 400.000 ÷ 64 (lupa menarik akar!).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Rp25.000</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 400.000 ÷ 16 salah akar.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Rp50.000</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. SE = σ/√n = 400.000/8 = Rp50.000.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Rp100.000</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 400.000 ÷ 4 salah akar.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Rp400.000</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Rp400.000 adalah σ populasi, bukan SE.</div></div></div>"
  },
  {
    "babId": "umum_04",
    "babCode": "KU 4",
    "babTitle": "Distribusi Sampling & Estimasi",
    "sub": "UMUM",
    "id": "MU66",
    "topic": "Lebar Selang Kepercayaan (CI)",
    "stem": "Dengan ukuran sampel n dan simpangan baku σ yang TETAP, apa yang terjadi pada lebar Selang Kepercayaan (Confidence Interval) jika tingkat kepercayaan dinaikkan dari 95% menjadi 99%?",
    "options": [
      {
        "key": "A",
        "text": "Menjadi lebih sempit karena kepastiannya makin tinggi"
      },
      {
        "key": "B",
        "text": "Menjadi lebih lebar karena nilai kritis Z meningkat dari 1,96 menjadi 2,58"
      },
      {
        "key": "C",
        "text": "Tetap sama karena ukuran sampel n tidak berubah"
      },
      {
        "key": "D",
        "text": "Menjadi tepat setengahnya dari lebar semula"
      },
      {
        "key": "E",
        "text": "Menjadi nol karena mencakup hampir seluruh populasi"
      }
    ],
    "answer": "B",
    "humanSummary": "Agar lebih yakin menangkap parameter populasi (95% → 99%), 'jaring ikan' CI harus diperlebar (Z kritis naik dari 1,96 menjadi 2,58).",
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
                  "eq": "Margin of Error = Z_(α/2) × (σ / √n)",
                  "why": "n dan σ tetap"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "95% → Z = 1,96; 99% → Z = 2,58",
                  "why": "Z membesar → Margin of Error & lebar CI makin besar"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Menjadi lebih lebar karena nilai kritis Z meningkat dari 1,96 menjadi 2,58 (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 4</div><div class='vblock-sub'>Lebar Selang Kepercayaan (</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Agar lebih yakin menangkap parameter populasi (95% → 99%), 'jaring ikan' CI harus diperlebar (Z kritis naik dari 1,96 menjadi 2,58).</div></div>"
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
                  "eq": "Kepercayaan naik (95%→99%) → Z naik (1,96→2,58) → CI makin LEBAR -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Menjadi lebih lebar karena nilai kritis Z meningkat dari 1,96 menjadi 2,58",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 4</div><div class='vblock-sub'>Lebar Selang Kepercayaan (</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Agar lebih yakin menangkap parameter populasi (95% → 99%), 'jaring ikan' CI harus diperlebar (Z kritis naik dari 1,96 menjadi 2,58).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Menjadi lebih sempit karena kepastiannya makin tinggi</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Ini jebakan logika paling umum: lebih yakin butuh jaring lebih lebar.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Menjadi lebih lebar karena nilai kritis Z meningkat dari 1,96 menjadi 2,58</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Z kritis naik dari 1,96 ke 2,58 sehingga interval melebar.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Tetap sama karena ukuran sampel n tidak berubah</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Perubahan tingkat kepercayaan mengubah nilai Z.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Menjadi tepat setengahnya dari lebar semula</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Justru membesar, bukan mengecil.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Menjadi nol karena mencakup hampir seluruh populasi</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Lebar interval tidak pernah nol pada survei sampel.</div></div></div>"
  },
  {
    "babId": "umum_04",
    "babCode": "KU 4",
    "babTitle": "Distribusi Sampling & Estimasi",
    "sub": "UMUM",
    "id": "MU67",
    "topic": "Sifat Estimator Tak Bias & Konsisten",
    "stem": "Suatu penduga (estimator) θ̂ disebut 'tak bias' (unbiased) terhadap parameter populasi θ apabila memenuhi syarat ...",
    "options": [
      {
        "key": "A",
        "text": "Nilai harapannya tepat sama dengan parameter: E(θ̂) = θ"
      },
      {
        "key": "B",
        "text": "Variansnya selalu sama dengan nol pada sampel kecil"
      },
      {
        "key": "C",
        "text": "Nilainya selalu lebih besar dari parameter populasi"
      },
      {
        "key": "D",
        "text": "Diperoleh dari sampel non-probabilitas purposive"
      },
      {
        "key": "E",
        "text": "Hanya berlaku untuk data berskala ordinal"
      }
    ],
    "answer": "A",
    "humanSummary": "Definisi matematis estimator tak bias (unbiased) adalah nilai harapannya sama persis dengan parameter sebenarnya: E(θ̂) = θ.",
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
                  "eq": "Syarat Unbiased: E(θ̂) = θ",
                  "why": "Bias = E(θ̂) − θ = 0"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Jika sampel diundi berulang kali, rata-rata hasil dugaan tepat mengenai θ",
                  "why": "Cocok Opsi A"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Nilai harapannya tepat sama dengan parameter: E(θ̂) = θ (Opsi A).",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 4</div><div class='vblock-sub'>Sifat Estimator Tak Bias &</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Definisi matematis estimator tak bias (unbiased) adalah nilai harapannya sama persis dengan parameter sebenarnya: E(θ̂) = θ.</div></div>"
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
                  "eq": "Tak bias (unbiased) = E(θ̂) = θ -> A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi A — Nilai harapannya tepat sama dengan parameter: E(θ̂) = θ",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 4</div><div class='vblock-sub'>Sifat Estimator Tak Bias &</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Definisi matematis estimator tak bias (unbiased) adalah nilai harapannya sama persis dengan parameter sebenarnya: E(θ̂) = θ.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Nilai harapannya tepat sama dengan parameter: E(θ̂) = θ</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Unbiased berarti nilai harapan estimator sama dengan parameter sejatinya.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Variansnya selalu sama dengan nol pada sampel kecil</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Varians nol hanya mungkin jika populasi konstan/sensus.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Nilainya selalu lebih besar dari parameter populasi</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Jika selalu lebih besar berarti bias positif (overestimate).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Diperoleh dari sampel non-probabilitas purposive</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Sampel purposive justru rawan bias seleksi.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Hanya berlaku untuk data berskala ordinal</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Berlaku umum untuk estimasi parameter numerik/proporsi.</div></div></div>"
  },
  {
    "babId": "umum_04",
    "babCode": "KU 4",
    "babTitle": "Distribusi Sampling & Estimasi",
    "sub": "UMUM",
    "id": "MU68",
    "topic": "Rumus Slovin Ukuran Sampel",
    "stem": "Sebuah populasi usaha terdiri dari N = 400 unit. Jika peneliti menggunakan rumus Slovin n = N / (1 + N·e²) dengan batas toleransi galat e = 10% (0,1), ukuran sampel minimal n adalah ...",
    "options": [
      {
        "key": "A",
        "text": "40 unit"
      },
      {
        "key": "B",
        "text": "60 unit"
      },
      {
        "key": "C",
        "text": "80 unit"
      },
      {
        "key": "D",
        "text": "100 unit"
      },
      {
        "key": "E",
        "text": "200 unit"
      }
    ],
    "answer": "C",
    "humanSummary": "n = 400 ÷ (1 + 400 × 0,1²) = 400 ÷ (1 + 400 × 0,01) = 400 ÷ (1 + 4) = 400 ÷ 5 = 80 unit.",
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
                  "eq": "N = 400, e = 0,1 → e² = 0,01",
                  "why": "Hati-hati kuadratkan 0,1 jadi 0,01"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "1 + N·e² = 1 + 400(0,01) = 1 + 4 = 5",
                  "why": "Penyebut Slovin"
                },
                {
                  "eq": "n = 400 ÷ 5 = 80 unit",
                  "why": "Kunci Opsi C"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "80 unit (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 4</div><div class='vblock-sub'>Rumus Slovin Ukuran Sampel</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>n = 400 ÷ (1 + 400 × 0,1²) = 400 ÷ (1 + 400 × 0,01) = 400 ÷ (1 + 4) = 400 ÷ 5 = 80 unit.</div></div>"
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
                  "eq": "400 / (1 + 400×0,01) = 400 / 5 = 80 -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — 80 unit",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 4</div><div class='vblock-sub'>Rumus Slovin Ukuran Sampel</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>n = 400 ÷ (1 + 400 × 0,1²) = 400 ÷ (1 + 400 × 0,01) = 400 ÷ (1 + 4) = 400 ÷ 5 = 80 unit.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>40 unit</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 40 adalah 10% dari 400 (bukan rumus Slovin).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>60 unit</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Perhitungan penyebut keliru.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>80 unit</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. 400 ÷ (1 + 4) = 80 unit.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>100 unit</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 100 jika lupa menambahkan +1 di penyebut (400/4).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>200 unit</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Terlalu besar dari hasil eksak.</div></div></div>"
  },
  {
    "babId": "umum_05",
    "babCode": "KU 5",
    "babTitle": "Uji Hipotesis Parametrik & Non-Parametrik",
    "sub": "UMUM",
    "id": "MU69",
    "topic": "Interpretasi Presisi p-Value",
    "stem": "Suatu uji t menghasilkan p-value = 0,018. Pernyataan manakah yang merupakan interpretasi statistik paling sahih mengenai p-value tersebut?",
    "options": [
      {
        "key": "A",
        "text": "Terdapat peluang sebesar 1,8% bahwa Hipotesis Nol (H₀) benar"
      },
      {
        "key": "B",
        "text": "Terdapat peluang sebesar 98,2% bahwa Hipotesis Alternatif (H₁) benar"
      },
      {
        "key": "C",
        "text": "Jika H₀ benar, peluang memperoleh hasil sampel seekstrem ini (atau lebih ekstrem) adalah 1,8%"
      },
      {
        "key": "D",
        "text": "Sebanyak 1,8% data sampel mengandung kesalahan pengukuran lapangan"
      },
      {
        "key": "E",
        "text": "Hasil uji tidak signifikan pada taraf nyata α = 5%"
      }
    ],
    "answer": "C",
    "humanSummary": "p-value adalah probabilitas bersyarat P(Data seekstrem ini | H₀ benar), BUKAN probabilitas bahwa H₀ benar!",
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
                  "eq": "Definisi p-value = P(Statistik uji ≥ amatan | H₀ benar)",
                  "why": "Bukan P(H₀ benar | data)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "p = 0,018 → andaikan H₀ benar, peluang muncul data seekstrem ini hanya 1,8%",
                  "why": "Sangat kecil (<5%) → Tolak H₀"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Jika H₀ benar, peluang memperoleh hasil sampel seekstrem ini (atau lebih ekstrem) adalah 1,8% (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Interpretasi Presisi p-Val</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>p-value adalah probabilitas bersyarat P(Data seekstrem ini | H₀ benar), BUKAN probabilitas bahwa H₀ benar!</div></div>"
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
                  "eq": "p-value = P(data seekstrem ini JIKA H₀ benar), bukan peluang H₀ benar -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — Jika H₀ benar, peluang memperoleh hasil sampel seekstrem ini (atau lebih ekstrem) adalah 1,8%",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Interpretasi Presisi p-Val</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>p-value adalah probabilitas bersyarat P(Data seekstrem ini | H₀ benar), BUKAN probabilitas bahwa H₀ benar!</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Terdapat peluang sebesar 1,8% bahwa Hipotesis Nol (H₀) benar</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Ini miskonsepsi p-value paling terkenal di CAT!</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Terdapat peluang sebesar 98,2% bahwa Hipotesis Alternatif (H₁) benar</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. (1 − p-value) bukan peluang H₁ benar.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Jika H₀ benar, peluang memperoleh hasil sampel seekstrem ini (atau lebih ekstrem) adalah 1,8%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Definisi presisi p-value adalah peluang memperoleh data seekstrem amatan dengan asumsi H₀ benar.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Sebanyak 1,8% data sampel mengandung kesalahan pengukuran lapangan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. p-value bukan persentase error lapangan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Hasil uji tidak signifikan pada taraf nyata α = 5%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 0,018 < 0,05 sehingga signifikan pada α = 5%.</div></div></div>"
  },
  {
    "babId": "umum_05",
    "babCode": "KU 5",
    "babTitle": "Uji Hipotesis Parametrik & Non-Parametrik",
    "sub": "UMUM",
    "id": "MU70",
    "topic": "Padanan Non-Parametrik 2 Sampel Berpasangan",
    "stem": "Peneliti ingin menguji perubahan skor kepuasan layanan (skala Likert 1–5, berskala Ordinal) pada 18 responden yang SAMA sebelum dan sesudah renovasi ruang PST BPS. Uji statistik yang paling tepat adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Uji Mann-Whitney U"
      },
      {
        "key": "B",
        "text": "Uji Wilcoxon Signed-Rank"
      },
      {
        "key": "C",
        "text": "Uji Kruskal-Wallis"
      },
      {
        "key": "D",
        "text": "Uji Friedman"
      },
      {
        "key": "E",
        "text": "Uji Chi-Square Goodness-of-Fit"
      }
    ],
    "answer": "B",
    "humanSummary": "2 pengukuran pada subjek yang SAMA (berpasangan) dengan data berskala Ordinal (non-parametrik) menggunakan Uji Wilcoxon Signed-Rank.",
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
                  "eq": "2 waktu (sebelum vs sesudah) pada 18 orang SAMA",
                  "why": "Berpasangan (Dependen)"
                },
                {
                  "eq": "Skala Likert (Ordinal)",
                  "why": "Non-Parametrik"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Padanan non-parametrik Paired t-test = Wilcoxon Signed-Rank",
                  "why": "Cocok Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Uji Wilcoxon Signed-Rank (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Padanan Non-Parametrik 2 S</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>2 pengukuran pada subjek yang SAMA (berpasangan) dengan data berskala Ordinal (non-parametrik) menggunakan Uji Wilcoxon Signed-Rank.</div></div>"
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
                  "eq": "2 pasang (sebelum–sesudah) + Ordinal = Wilcoxon Signed-Rank -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Uji Wilcoxon Signed-Rank",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Padanan Non-Parametrik 2 S</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>2 pengukuran pada subjek yang SAMA (berpasangan) dengan data berskala Ordinal (non-parametrik) menggunakan Uji Wilcoxon Signed-Rank.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Uji Mann-Whitney U</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Mann-Whitney U untuk 2 kelompok independen (orang berbeda).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Uji Wilcoxon Signed-Rank</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Wilcoxon Signed-Rank adalah uji non-parametrik untuk 2 pengukuran berpasangan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Uji Kruskal-Wallis</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Kruskal-Wallis untuk ≥3 kelompok independen.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Uji Friedman</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Friedman untuk ≥3 pengukuran berulang.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Uji Chi-Square Goodness-of-Fit</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Chi-Square GoF untuk menguji kesesuaian frekuensi satu variabel.</div></div></div>"
  },
  {
    "babId": "umum_05",
    "babCode": "KU 5",
    "babTitle": "Uji Hipotesis Parametrik & Non-Parametrik",
    "sub": "UMUM",
    "id": "MU71",
    "topic": "Derajat Bebas Chi-Square Independensi",
    "stem": "Sebuah tabel kontingensi menghubungkan Jenjang Pendidikan (4 kategori: SD, SMP, SMA, PT) dengan Status Pekerjaan (3 kategori: Formal, Informal, Pengangguran). Derajat bebas (df) untuk Uji Chi-Square Independensi tabel tersebut adalah ...",
    "options": [
      {
        "key": "A",
        "text": "12"
      },
      {
        "key": "B",
        "text": "11"
      },
      {
        "key": "C",
        "text": "7"
      },
      {
        "key": "D",
        "text": "6"
      },
      {
        "key": "E",
        "text": "5"
      }
    ],
    "answer": "D",
    "humanSummary": "Rumus derajat bebas tabel kontingensi r × c: df = (r − 1)(c − 1) = (4 − 1)(3 − 1) = 3 × 2 = 6.",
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
                  "eq": "r = 4 baris (pendidikan), c = 3 kolom (status kerja)",
                  "why": "Tabel 4 × 3"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "df = (4 − 1) × (3 − 1) = 3 × 2 = 6",
                  "why": "Kunci Opsi D"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "6 (Opsi D).",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Derajat Bebas Chi-Square I</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Rumus derajat bebas tabel kontingensi r × c: df = (r − 1)(c − 1) = (4 − 1)(3 − 1) = 3 × 2 = 6.</div></div>"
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
                  "eq": "df Chi-Square = (r−1)(c−1) = (4−1)(3−1) = 6 -> D.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi D — 6",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Derajat Bebas Chi-Square I</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Rumus derajat bebas tabel kontingensi r × c: df = (r − 1)(c − 1) = (4 − 1)(3 − 1) = 3 × 2 = 6.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>12</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 12 adalah r × c.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>11</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 11 adalah (r × c) − 1.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>7</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 7 adalah r + c.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>6</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. (4 − 1)(3 − 1) = 3 × 2 = 6.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>5</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 5 adalah r + c − 2.</div></div></div>"
  },
  {
    "babId": "umum_05",
    "babCode": "KU 5",
    "babTitle": "Uji Hipotesis Parametrik & Non-Parametrik",
    "sub": "UMUM",
    "id": "MU72",
    "topic": "Hitung Statistik F Tabel ANOVA",
    "stem": "Pada One-Way ANOVA untuk 3 kelompok dengan total 23 observasi, diketahui Sum of Squares Between (SSB) = 80 dan Sum of Squares Within (SSW) = 200. Nilai statistik F hitung adalah ...",
    "options": [
      {
        "key": "A",
        "text": "0,40"
      },
      {
        "key": "B",
        "text": "2,00"
      },
      {
        "key": "C",
        "text": "4,00"
      },
      {
        "key": "D",
        "text": "8,00"
      },
      {
        "key": "E",
        "text": "10,00"
      }
    ],
    "answer": "C",
    "humanSummary": "df₁ = k − 1 = 2 → MSB = 80/2 = 40. df₂ = N − k = 20 → MSW = 200/20 = 10. Maka F = MSB ÷ MSW = 40 ÷ 10 = 4,00.",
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
                  "eq": "k = 3 → df₁ = 2; N = 23 → df₂ = 23 − 3 = 20",
                  "why": "Derajat bebas pembilang & penyebut"
                },
                {
                  "eq": "SSB = 80, SSW = 200",
                  "why": "Jumlah kuadrat antar & dalam grup"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "MSB = 80/2 = 40; MSW = 200/20 = 10",
                  "why": "Bagi masing-masing dengan df-nya"
                },
                {
                  "eq": "F = MSB / MSW = 40 / 10 = 4,00",
                  "why": "Kunci Opsi C"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "4,00 (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Hitung Statistik F Tabel A</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>df₁ = k − 1 = 2 → MSB = 80/2 = 40. df₂ = N − k = 20 → MSW = 200/20 = 10. Maka F = MSB ÷ MSW = 40 ÷ 10 = 4,00.</div></div>"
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
                  "eq": "MSB = 80/2 = 40; MSW = 200/20 = 10 → F = 40/10 = 4,00 -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — 4,00",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Hitung Statistik F Tabel A</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>df₁ = k − 1 = 2 → MSB = 80/2 = 40. df₂ = N − k = 20 → MSW = 200/20 = 10. Maka F = MSB ÷ MSW = 40 ÷ 10 = 4,00.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>0,40</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 0,40 adalah SSB/SSW tanpa membagi df!</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>2,00</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Perhitungan df keliru.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>4,00</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. MSB = 40 dan MSW = 10 sehingga F = 40/10 = 4,00.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>8,00</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Lupa membagi SSB dengan df₁ = 2.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>10,00</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Salah membagi derajat bebas.</div></div></div>"
  },
  {
    "babId": "umum_06",
    "babCode": "KU 6",
    "babTitle": "Korelasi, Regresi & Angka Indeks",
    "sub": "UMUM",
    "id": "MU73",
    "topic": "Interpretasi Persamaan Regresi & Prediksi",
    "stem": "Model regresi pengeluaran bulanan rumah tangga Y (juta Rp) terhadap pendapatan X (juta Rp) adalah Ŷ = 0,8 + 0,7X. Berapakah taksiran pengeluaran untuk rumah tangga berpendapatan Rp5 juta?",
    "options": [
      {
        "key": "A",
        "text": "Rp3,5 juta"
      },
      {
        "key": "B",
        "text": "Rp4,0 juta"
      },
      {
        "key": "C",
        "text": "Rp4,3 juta"
      },
      {
        "key": "D",
        "text": "Rp5,0 juta"
      },
      {
        "key": "E",
        "text": "Rp5,8 juta"
      }
    ],
    "answer": "C",
    "humanSummary": "Substitusi langsung X = 5 ke dalam persamaan: Ŷ = 0,8 + 0,7(5) = 0,8 + 3,5 = Rp4,3 juta.",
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
                  "eq": "Ŷ = 0,8 + 0,7X dengan X = 5",
                  "why": "a = 0,8 (intersep), b = 0,7 (slope)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Ŷ = 0,8 + (0,7 × 5) = 0,8 + 3,5 = 4,3 juta",
                  "why": "Kunci Opsi C"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Rp4,3 juta (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Interpretasi Persamaan Reg</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Substitusi langsung X = 5 ke dalam persamaan: Ŷ = 0,8 + 0,7(5) = 0,8 + 3,5 = Rp4,3 juta.</div></div>"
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
                  "eq": "0,8 + 0,7(5) = 0,8 + 3,5 = 4,3 juta -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — Rp4,3 juta",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Interpretasi Persamaan Reg</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Substitusi langsung X = 5 ke dalam persamaan: Ŷ = 0,8 + 0,7(5) = 0,8 + 3,5 = Rp4,3 juta.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Rp3,5 juta</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 3,5 lupa menambahkan intersep 0,8.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Rp4,0 juta</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Penjumlahan desimal keliru.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Rp4,3 juta</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. 0,8 + 3,5 = Rp4,3 juta.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Rp5,0 juta</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 5,0 adalah nilai X-nya.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Rp5,8 juta</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 0,8 + 5,0 lupa mengalikan 0,7.</div></div></div>"
  },
  {
    "babId": "umum_06",
    "babCode": "KU 6",
    "babTitle": "Korelasi, Regresi & Angka Indeks",
    "sub": "UMUM",
    "id": "MU74",
    "topic": "Deteksi Multikolinearitas (VIF)",
    "stem": "Dalam regresi berganda, hasil uji diagnostik menunjukkan nilai Variance Inflation Factor (VIF) untuk variabel Luas Tanah = 18,4 dan Luas Bangunan = 17,9. Gejala pelanggaran asumsi klasik yang terjadi adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Heteroskedastisitas berat"
      },
      {
        "key": "B",
        "text": "Autokorelasi positif tingkat pertama"
      },
      {
        "key": "C",
        "text": "Multikolinearitas serius antar variabel independen"
      },
      {
        "key": "D",
        "text": "Ketidaknormalan sebaran residual"
      },
      {
        "key": "E",
        "text": "Kesalahan spesifikasi bentuk fungsional non-linear"
      }
    ],
    "answer": "C",
    "humanSummary": "Nilai VIF > 10 (di sini 18,4 dan 17,9) merupakan indikator klasik terjadinya Multikolinearitas serius antar variabel independen.",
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
                  "eq": "VIF = 18,4 dan 17,9 (jauh di atas ambang 10)",
                  "why": "Luas tanah & luas bangunan berkorelasi sangat kuat"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "VIF > 10 → Multikolinearitas serius",
                  "why": "Kunci Opsi C"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Multikolinearitas serius antar variabel independen (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Deteksi Multikolinearitas </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Nilai VIF > 10 (di sini 18,4 dan 17,9) merupakan indikator klasik terjadinya Multikolinearitas serius antar variabel independen.</div></div>"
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
                  "eq": "VIF > 10 = Multikolinearitas -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — Multikolinearitas serius antar variabel independen",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Deteksi Multikolinearitas </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Nilai VIF > 10 (di sini 18,4 dan 17,9) merupakan indikator klasik terjadinya Multikolinearitas serius antar variabel independen.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Heteroskedastisitas berat</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Heteroskedastisitas dideteksi dengan uji Breusch-Pagan/White/Glejser.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Autokorelasi positif tingkat pertama</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Autokorelasi dideteksi dengan Durbin-Watson / Breusch-Godfrey.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Multikolinearitas serius antar variabel independen</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. VIF > 10 menandakan multikolinearitas serius antar prediktor.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Ketidaknormalan sebaran residual</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Normalitas residual diuji dengan Shapiro-Wilk/Jarque-Bera.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Kesalahan spesifikasi bentuk fungsional non-linear</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Spesifikasi bentuk diuji dengan Ramsey RESET.</div></div></div>"
  },
  {
    "babId": "umum_06",
    "babCode": "KU 6",
    "babTitle": "Korelasi, Regresi & Angka Indeks",
    "sub": "UMUM",
    "id": "MU75",
    "topic": "Indeks Harga Fisher Ideal",
    "stem": "Diketahui Indeks Harga Laspeyres (I_L) = 121 dan Indeks Harga Paasche (I_P) = 100. Berapakah nilai Indeks Harga Fisher Ideal (I_F)?",
    "options": [
      {
        "key": "A",
        "text": "105,0"
      },
      {
        "key": "B",
        "text": "110,0"
      },
      {
        "key": "C",
        "text": "110,5"
      },
      {
        "key": "D",
        "text": "115,0"
      },
      {
        "key": "E",
        "text": "121,0"
      }
    ],
    "answer": "B",
    "humanSummary": "Indeks Fisher Ideal adalah rata-rata geometrik dari Laspeyres dan Paasche: I_F = √(I_L × I_P) = √(121 × 100) = 11 × 10 = 110,0.",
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
                  "eq": "I_L = 121, I_P = 100",
                  "why": "Rumus Fisher = √(I_L × I_P)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "I_F = √(121 × 100) = √121 × √100 = 11 × 10 = 110,0",
                  "why": "Jangan pakai rata-rata aritmetika 110,5 (itu Drobisch)!"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "110,0 (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Indeks Harga Fisher Ideal</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Indeks Fisher Ideal adalah rata-rata geometrik dari Laspeyres dan Paasche: I_F = √(I_L × I_P) = √(121 × 100) = 11 × 10 = 110,0.</div></div>"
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
                  "eq": "Fisher = √(121 × 100) = 11 × 10 = 110 -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — 110,0",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Indeks Harga Fisher Ideal</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Indeks Fisher Ideal adalah rata-rata geometrik dari Laspeyres dan Paasche: I_F = √(I_L × I_P) = √(121 × 100) = 11 × 10 = 110,0.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>105,0</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Akar perkalian bukan 105.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>110,0</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. √(121 × 100) = 11 × 10 = 110,0.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>110,5</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 110,5 adalah rata-rata aritmetika (Indeks Drobisch-Bowley), bukan Fisher!</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>115,0</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Terlalu tinggi dari 110.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>121,0</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 121 adalah nilai I_L saja.</div></div></div>"
  },
  {
    "babId": "umum_01",
    "babCode": "KU 1",
    "babTitle": "Konsep Dasar & Skala Data",
    "sub": "UMUM",
    "id": "MU76",
    "topic": "Operasi Matematis Sah pada Skala NOIR",
    "stem": "Variabel 'Tahun Berdiri Perusahaan' (misal 1995, 2005, 2015) berskala Interval. Pernyataan matematis manakah yang TIDAK SAH dilakukan pada variabel tersebut?",
    "options": [
      {
        "key": "A",
        "text": "Menghitung selisih lama berdiri antara perusahaan tahun 2005 dan 1995 sebesar 10 tahun"
      },
      {
        "key": "B",
        "text": "Menghitung rata-rata tahun berdiri seluruh perusahaan dalam sampel"
      },
      {
        "key": "C",
        "text": "Menyatakan bahwa tahun 2000 bernilai dua kali lipat lebih tua daripada tahun 1000"
      },
      {
        "key": "D",
        "text": "Mengurutkan perusahaan dari yang paling awal berdiri hingga terbaru"
      },
      {
        "key": "E",
        "text": "Menentukan tahun berdiri yang paling sering muncul (modus)"
      }
    ],
    "answer": "C",
    "humanSummary": "Skala Interval tidak memiliki nol mutlak sehingga perbandingan rasio/kelipatan (2×) tidak bermakna sah, sedangkan pengurutan, selisih (±), dan rata-rata sah.",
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
                  "eq": "Tahun kalender = Skala Interval (nol semu)",
                  "why": "Tahun 0 Masehi bukan awal mula waktu mutlak"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Operasi sah Interval: =, ≠, <, >, +, − (selisih & mean)",
                  "why": "Operasi × dan ÷ (rasio kelipatan) HARAM di Interval"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Menyatakan bahwa tahun 2000 bernilai dua kali lipat lebih tua daripada tahun 1000 (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 1</div><div class='vblock-sub'>Operasi Matematis Sah pada</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Skala Interval tidak memiliki nol mutlak sehingga perbandingan rasio/kelipatan (2×) tidak bermakna sah, sedangkan pengurutan, selisih (±), dan rata-rata sah.</div></div>"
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
                  "eq": "Interval (tahun/°C/IQ) = TIDAK SAH perbandingan kelipatan 2× -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — Menyatakan bahwa tahun 2000 bernilai dua kali lipat lebih tua daripada tahun 1000",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 1</div><div class='vblock-sub'>Operasi Matematis Sah pada</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Skala Interval tidak memiliki nol mutlak sehingga perbandingan rasio/kelipatan (2×) tidak bermakna sah, sedangkan pengurutan, selisih (±), dan rata-rata sah.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Menghitung selisih lama berdiri antara perusahaan tahun 2005 dan 1995 sebesar 10 tahun</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Menghitung selisih (±) sah pada skala Interval.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Menghitung rata-rata tahun berdiri seluruh perusahaan dalam sampel</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Menghitung rata-rata sah pada skala Interval.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Menyatakan bahwa tahun 2000 bernilai dua kali lipat lebih tua daripada tahun 1000</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Skala Interval tidak punya nol mutlak sehingga rasio kelipatan 2× tidak sah.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Mengurutkan perusahaan dari yang paling awal berdiri hingga terbaru</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Pengurutan sudah sah sejak skala Ordinal.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Menentukan tahun berdiri yang paling sering muncul (modus)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Modus sudah sah sejak skala Nominal.</div></div></div>"
  },
  {
    "babId": "umum_01",
    "babCode": "KU 1",
    "babTitle": "Konsep Dasar & Skala Data",
    "sub": "UMUM",
    "id": "MU77",
    "topic": "Penurunan Skala Pengukuran",
    "stem": "Seorang analis mengubah data pendapatan rumah tangga (Rupiah) menjadi 3 kelas kategori: Rendah (<Rp2 jt), Menengah (Rp2–5 jt), dan Tinggi (>Rp5 jt). Transformasi skala yang terjadi adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Dari Rasio diturunkan menjadi Ordinal"
      },
      {
        "key": "B",
        "text": "Dari Interval dinaikkan menjadi Rasio"
      },
      {
        "key": "C",
        "text": "Dari Ordinal dinaikkan menjadi Rasio"
      },
      {
        "key": "D",
        "text": "Dari Nominal diturunkan menjadi Ordinal"
      },
      {
        "key": "E",
        "text": "Dari Rasio diturunkan menjadi Nominal"
      }
    ],
    "answer": "A",
    "humanSummary": "Pendapatan (Rupiah) berskala Rasio; setelah dikelompokkan menjadi Rendah–Menengah–Tinggi yang berurutan tanpa jarak seragam, skalanya turun menjadi Ordinal.",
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
                  "eq": "Asal: Pendapatan dalam Rupiah (Rasio)",
                  "why": "Punya nol mutlak"
                },
                {
                  "eq": "Hasil: Rendah < Menengah < Tinggi (Ordinal)",
                  "why": "Berurutan, jarak tak sama"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Rasio → Ordinal (penurunan skala diperbolehkan, meski kehilangan detail)",
                  "why": "Kunci Opsi A"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Dari Rasio diturunkan menjadi Ordinal (Opsi A).",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 1</div><div class='vblock-sub'>Penurunan Skala Pengukuran</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pendapatan (Rupiah) berskala Rasio; setelah dikelompokkan menjadi Rendah–Menengah–Tinggi yang berurutan tanpa jarak seragam, skalanya turun menjadi Ordinal.</div></div>"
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
                  "eq": "Rupiah (Rasio) → Rendah/Menengah/Tinggi (Ordinal) -> A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi A — Dari Rasio diturunkan menjadi Ordinal",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 1</div><div class='vblock-sub'>Penurunan Skala Pengukuran</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pendapatan (Rupiah) berskala Rasio; setelah dikelompokkan menjadi Rendah–Menengah–Tinggi yang berurutan tanpa jarak seragam, skalanya turun menjadi Ordinal.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Dari Rasio diturunkan menjadi Ordinal</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Skala Rasio diturunkan menjadi kategori berurutan (Ordinal).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Dari Interval dinaikkan menjadi Rasio</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Pendapatan asalnya Rasio dan arahnya diturunkan, bukan dinaikkan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Dari Ordinal dinaikkan menjadi Rasio</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Skala rendah tidak bisa dinaikkan ke skala tinggi.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Dari Nominal diturunkan menjadi Ordinal</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Rupiah bukan skala Nominal.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Dari Rasio diturunkan menjadi Nominal</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Rendah–Menengah–Tinggi memiliki urutan sehingga Ordinal, bukan Nominal.</div></div></div>"
  },
  {
    "babId": "umum_01",
    "babCode": "KU 1",
    "babTitle": "Konsep Dasar & Skala Data",
    "sub": "UMUM",
    "id": "MU78",
    "topic": "Statistik sebagai Variabel Acak",
    "stem": "Mengapa rata-rata sampel (x̄) disebut variabel acak, sedangkan rata-rata populasi (μ) disebut konstanta (parameter tetap) pada suatu titik waktu tertentu?",
    "options": [
      {
        "key": "A",
        "text": "Karena nilai x̄ dapat berubah-ubah tergantung sampel mana yang terpilih, sedangkan μ bernilai tunggal tetap"
      },
      {
        "key": "B",
        "text": "Karena μ selalu dihitung dari survei sampel kecil, sedangkan x̄ dari sensus"
      },
      {
        "key": "C",
        "text": "Karena x̄ hanya berlaku untuk data kualitatif nominal"
      },
      {
        "key": "D",
        "text": "Karena μ selalu berubah setiap kali peneliti menghitung ulang dari populasi yang sama"
      },
      {
        "key": "E",
        "text": "Karena x̄ tidak pernah dapat digunakan untuk menduga μ"
      }
    ],
    "answer": "A",
    "humanSummary": "Nilai statistik sampel (x̄) bervariasi antar-sampel yang mungkin terambil (sampling variability) sehingga merupakan variabel acak, sedangkan parameter populasi (μ) bernilai tetap pada satu waktu.",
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
                  "eq": "Sampel berbeda → menghasilkan x̄ berbeda (variabel acak)",
                  "why": "Ada sampling variability"
                },
                {
                  "eq": "Populasi tetap → μ bernilai tunggal (konstanta)",
                  "why": "Parameter sejati"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "x̄ = variabel acak; μ = konstanta tetap",
                  "why": "Kunci Opsi A"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Karena nilai x̄ dapat berubah-ubah tergantung sampel mana yang terpilih, sedangkan μ bernilai tunggal tetap (Opsi A).",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 1</div><div class='vblock-sub'>Statistik sebagai Variabel</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Nilai statistik sampel (x̄) bervariasi antar-sampel yang mungkin terambil (sampling variability) sehingga merupakan variabel acak, sedangkan parameter populasi (μ) bernilai tetap pada satu waktu.</div></div>"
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
                  "eq": "x̄ berubah tiap sampel diganti (acak); μ tetap (konstanta) -> A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi A — Karena nilai x̄ dapat berubah-ubah tergantung sampel mana yang terpilih, sedangkan μ bernilai tunggal tetap",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 1</div><div class='vblock-sub'>Statistik sebagai Variabel</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Nilai statistik sampel (x̄) bervariasi antar-sampel yang mungkin terambil (sampling variability) sehingga merupakan variabel acak, sedangkan parameter populasi (μ) bernilai tetap pada satu waktu.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Karena nilai x̄ dapat berubah-ubah tergantung sampel mana yang terpilih, sedangkan μ bernilai tunggal tetap</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. x̄ bergantung pada sampel acak yang terambil, sedangkan μ bernilai tetap.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Karena μ selalu dihitung dari survei sampel kecil, sedangkan x̄ dari sensus</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Terbalik: μ dari populasi (sensus), x̄ dari sampel.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Karena x̄ hanya berlaku untuk data kualitatif nominal</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. x̄ untuk data kuantitatif (Interval/Rasio).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Karena μ selalu berubah setiap kali peneliti menghitung ulang dari populasi yang sama</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. μ konstan pada populasi dan waktu yang sama.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Karena x̄ tidak pernah dapat digunakan untuk menduga μ</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Justru x̄ adalah penduga utama bagi μ.</div></div></div>"
  },
  {
    "babId": "umum_02",
    "babCode": "KU 2",
    "babTitle": "Statistika Deskriptif & Sebaran",
    "sub": "UMUM",
    "id": "MU79",
    "topic": "Panjang Kelas & Tepi Bawah Data Berkelompok",
    "stem": "Sebuah tabel distribusi frekuensi data bilangan bulat memiliki kelas interval: 50–59, 60–69, 70–79, dan 80–89. Nilai Tepi Bawah (Tb) dan Panjang Kelas (p) untuk kelas 70–79 secara berurutan adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Tb = 70 dan p = 9"
      },
      {
        "key": "B",
        "text": "Tb = 69,5 dan p = 9"
      },
      {
        "key": "C",
        "text": "Tb = 69,5 dan p = 10"
      },
      {
        "key": "D",
        "text": "Tb = 70,5 dan p = 10"
      },
      {
        "key": "E",
        "text": "Tb = 69,0 dan p = 10"
      }
    ],
    "answer": "C",
    "humanSummary": "Untuk data bulat, Tepi Bawah Tb = 70 − 0,5 = 69,5 dan Tepi Atas Ta = 79 + 0,5 = 79,5, sehingga panjang kelas p = 79,5 − 69,5 = 10 (BUKAN 79 − 70 = 9!).",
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
                  "eq": "Kelas 70–79 (data bulat): Tb = 70 − 0,5 = 69,5",
                  "why": "Kurangi 0,5"
                },
                {
                  "eq": "Ta = 79 + 0,5 = 79,5",
                  "why": "Tambah 0,5"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Panjang kelas p = Ta − Tb = 79,5 − 69,5 = 10",
                  "why": "Atau langsung 70 − 60 = 10"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Tb = 69,5 dan p = 10 (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Panjang Kelas & Tepi Bawah</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Untuk data bulat, Tepi Bawah Tb = 70 − 0,5 = 69,5 dan Tepi Atas Ta = 79 + 0,5 = 79,5, sehingga panjang kelas p = 79,5 − 69,5 = 10 (BUKAN 79 − 70 = 9!).</div></div>"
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
                  "eq": "70–79 → Tb = 69,5 dan p = 10 (jangan 9!) -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — Tb = 69,5 dan p = 10",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Panjang Kelas & Tepi Bawah</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Untuk data bulat, Tepi Bawah Tb = 70 − 0,5 = 69,5 dan Tepi Atas Ta = 79 + 0,5 = 79,5, sehingga panjang kelas p = 79,5 − 69,5 = 10 (BUKAN 79 − 70 = 9!).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Tb = 70 dan p = 9</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Lupa mengurangi 0,5 untuk Tb dan salah hitung p = 9.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Tb = 69,5 dan p = 9</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Panjang kelas 70–79 adalah 10 angka (70,71,...,79), bukan 9.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Tb = 69,5 dan p = 10</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Tb = 69,5 dan p = 79,5 − 69,5 = 10.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Tb = 70,5 dan p = 10</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tb adalah batas bawah dikurangi 0,5, bukan ditambah.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Tb = 69,0 dan p = 10</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Pengurangan 0,5 bukan 1,0.</div></div></div>"
  },
  {
    "babId": "umum_02",
    "babCode": "KU 2",
    "babTitle": "Statistika Deskriptif & Sebaran",
    "sub": "UMUM",
    "id": "MU80",
    "topic": "Hitung Varians Sampel Manual Mini",
    "stem": "Diketahui data sampel acak berukuran n = 4 berupa jumlah dokumen rusak per hari: 4, 6, 8, dan 10. Nilai Varians Sampel (s²) data tersebut adalah ...",
    "options": [
      {
        "key": "A",
        "text": "5,00"
      },
      {
        "key": "B",
        "text": "6,00"
      },
      {
        "key": "C",
        "text": "6,67"
      },
      {
        "key": "D",
        "text": "8,00"
      },
      {
        "key": "E",
        "text": "20,00"
      }
    ],
    "answer": "C",
    "humanSummary": "Mean = (4+6+8+10)/4 = 7. Kuadrat selisih: (−3)²+(−1)²+(1)²+(3)² = 9+1+1+9 = 20. Varians sampel s² = 20 ÷ (4−1) = 20/3 = 6,67.",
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
                  "eq": "Data: 4, 6, 8, 10 (n = 4) → Mean x̄ = 28/4 = 7",
                  "why": "Rata-rata sampel"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Σ(x − 7)² = (−3)² + (−1)² + 1² + 3² = 9 + 1 + 1 + 9 = 20",
                  "why": "Jumlah kuadrat deviasi"
                },
                {
                  "eq": "s² = 20 ÷ (4 − 1) = 20 ÷ 3 = 6,67",
                  "why": "Sampel wajib bagi n − 1 = 3!"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "6,67 (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Hitung Varians Sampel Manu</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Mean = (4+6+8+10)/4 = 7. Kuadrat selisih: (−3)²+(−1)²+(1)²+(3)² = 9+1+1+9 = 20. Varians sampel s² = 20 ÷ (4−1) = 20/3 = 6,67.</div></div>"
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
                  "eq": "Σ(x−7)² = 20 → bagi (n−1) = 20/3 = 6,67 (jangan 20/4 = 5!) -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — 6,67",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Hitung Varians Sampel Manu</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Mean = (4+6+8+10)/4 = 7. Kuadrat selisih: (−3)²+(−1)²+(1)²+(3)² = 9+1+1+9 = 20. Varians sampel s² = 20 ÷ (4−1) = 20/3 = 6,67.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>5,00</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 5,00 = 20/4 adalah jebakan membagi dengan n (populasi)!</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>6,00</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Pembagian 20/3 adalah 6,67, bukan 6,00.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>6,67</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Σ(x−x̄)² = 20 dibagi (4−1) = 3 menghasilkan 6,67.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>8,00</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Perhitungan keliru.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>20,00</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 20,00 adalah jumlah kuadrat sebelum dibagi (n−1).</div></div></div>"
  },
  {
    "babId": "umum_02",
    "babCode": "KU 2",
    "babTitle": "Statistika Deskriptif & Sebaran",
    "sub": "UMUM",
    "id": "MU81",
    "topic": "Mean Geometrik Laju Pertumbuhan",
    "stem": "Produksi padi suatu kabupaten tumbuh +25% pada tahun pertama (faktor 1,25) dan tumbuh +80% pada tahun kedua (faktor 1,80). Rata-rata laju pertumbuhan tahunan yang tepat (Mean Geometrik) adalah ...",
    "options": [
      {
        "key": "A",
        "text": "45,0%"
      },
      {
        "key": "B",
        "text": "50,0%"
      },
      {
        "key": "C",
        "text": "52,5%"
      },
      {
        "key": "D",
        "text": "55,0%"
      },
      {
        "key": "E",
        "text": "60,0%"
      }
    ],
    "answer": "B",
    "humanSummary": "Faktor geometrik = √(1,25 × 1,80) = √2,25 = 1,50 → laju pertumbuhan rata-rata = 1,50 − 1 = 0,50 = 50,0% (BUKAN aritmetika (25%+80%)/2 = 52,5%!).",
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
                  "eq": "g₁ = +25% (1,25); g₂ = +80% (1,80)",
                  "why": "Faktor pertumbuhan majemuk"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "GM = √(1,25 × 1,80) − 1 = √2,25 − 1 = 1,50 − 1 = 50,0%",
                  "why": "Laju majemuk wajib pakai Mean Geometrik"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "50,0% (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Mean Geometrik Laju Pertum</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Faktor geometrik = √(1,25 × 1,80) = √2,25 = 1,50 → laju pertumbuhan rata-rata = 1,50 − 1 = 0,50 = 50,0% (BUKAN aritmetika (25%+80%)/2 = 52,5%!).</div></div>"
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
                  "eq": "√(1,25 × 1,80) = √2,25 = 1,50 → +50% -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — 50,0%",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Mean Geometrik Laju Pertum</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Faktor geometrik = √(1,25 × 1,80) = √2,25 = 1,50 → laju pertumbuhan rata-rata = 1,50 − 1 = 0,50 = 50,0% (BUKAN aritmetika (25%+80%)/2 = 52,5%!).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>45,0%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Akar 2,25 adalah 1,50, bukan 1,45.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>50,0%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. √(1,25 × 1,80) − 1 = 1,50 − 1 = 50,0%.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>52,5%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 52,5% adalah jebakan Mean Aritmetika (25+80)/2!</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>55,0%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Terlalu tinggi dari 50%.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>60,0%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Terlalu tinggi dari 50%.</div></div></div>"
  },
  {
    "babId": "umum_02",
    "babCode": "KU 2",
    "babTitle": "Statistika Deskriptif & Sebaran",
    "sub": "UMUM",
    "id": "MU82",
    "topic": "Kurtosis Leptokurtik vs Platikurtik",
    "stem": "Hasil analisis deskriptif return saham menunjukkan Excess Kurtosis = +4,2 (Kurtosis = 7,2 > 3). Makna bentuk distribusi tersebut dibandingkan kurva Normal adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Platikurtik (puncak landai dan ekor tipis)"
      },
      {
        "key": "B",
        "text": "Mesokurtik (identik dengan distribusi Normal)"
      },
      {
        "key": "C",
        "text": "Leptokurtik (puncak lebih runcing dan ekor lebih tebal sehingga risiko nilai ekstrem lebih tinggi)"
      },
      {
        "key": "D",
        "text": "Menceng kanan mutlak tanpa nilai negatif"
      },
      {
        "key": "E",
        "text": "Distribusi seragam sempurna (Uniform)"
      }
    ],
    "answer": "C",
    "humanSummary": "Kurtosis > 3 (atau Excess Kurtosis > 0) disebut Leptokurtik: puncaknya lebih runcing dan ekornya lebih tebal (fat tails), menandakan peluang nilai ekstrem lebih tinggi dari Normal.",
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
                  "eq": "Kurtosis = 7,2 > 3 (Excess Kurtosis = +4,2 > 0)",
                  "why": "Acuan Normal: K = 3 (Excess = 0)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "K > 3 = Leptokurtik (runcing + ekor tebal)",
                  "why": "K < 3 = Platikurtik; K = 3 = Mesokurtik"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Leptokurtik (puncak lebih runcing dan ekor lebih tebal sehingga risiko nilai ekstrem lebih tinggi) (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Kurtosis Leptokurtik vs Pl</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Kurtosis > 3 (atau Excess Kurtosis > 0) disebut Leptokurtik: puncaknya lebih runcing dan ekornya lebih tebal (fat tails), menandakan peluang nilai ekstrem lebih tinggi dari Normal.</div></div>"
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
                  "eq": "Kurtosis > 3 (Excess > 0) = Leptokurtik (runcing + ekor tebal) -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — Leptokurtik (puncak lebih runcing dan ekor lebih tebal sehingga risiko nilai ekstrem lebih tinggi)",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Kurtosis Leptokurtik vs Pl</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Kurtosis > 3 (atau Excess Kurtosis > 0) disebut Leptokurtik: puncaknya lebih runcing dan ekornya lebih tebal (fat tails), menandakan peluang nilai ekstrem lebih tinggi dari Normal.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Platikurtik (puncak landai dan ekor tipis)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Platikurtik terjadi saat Kurtosis < 3 (Excess < 0).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Mesokurtik (identik dengan distribusi Normal)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Mesokurtik terjadi saat Kurtosis = 3 (Excess = 0).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Leptokurtik (puncak lebih runcing dan ekor lebih tebal sehingga risiko nilai ekstrem lebih tinggi)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Excess Kurtosis > 0 adalah Leptokurtik dengan ekor lebih tebal.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Menceng kanan mutlak tanpa nilai negatif</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Kurtosis tidak menentukan arah kemencengan (itu Skewness).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Distribusi seragam sempurna (Uniform)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Distribusi Uniform bersifat Platikurtik.</div></div></div>"
  },
  {
    "babId": "umum_02",
    "babCode": "KU 2",
    "babTitle": "Statistika Deskriptif & Sebaran",
    "sub": "UMUM",
    "id": "MU83",
    "topic": "Perbandingan Z-Score Lintas Ujian",
    "stem": "Rina mendapat nilai 78 di Ujian A (μ = 70, σ = 4) dan nilai 85 di Ujian B (μ = 75, σ = 10). Secara relatif terhadap peserta lain, di ujian manakah posisi Rina lebih unggul?",
    "options": [
      {
        "key": "A",
        "text": "Ujian B karena skor mentahnya 85 lebih tinggi dari 78"
      },
      {
        "key": "B",
        "text": "Ujian A karena Z-score = +2,0 lebih tinggi daripada Ujian B (Z = +1,0)"
      },
      {
        "key": "C",
        "text": "Sama unggulnya karena keduanya berada di atas rata-rata"
      },
      {
        "key": "D",
        "text": "Ujian B karena selisihnya +10 poin lebih besar dari +8 poin"
      },
      {
        "key": "E",
        "text": "Tidak dapat dibandingkan karena standar deviasinya berbeda"
      }
    ],
    "answer": "B",
    "humanSummary": "Z_A = (78−70)/4 = +2,0 SD; Z_B = (85−75)/10 = +1,0 SD. Karena Z_A > Z_B, posisi relatif Rina jauh lebih unggul di Ujian A.",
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
                  "eq": "Ujian A: Z = (78 − 70) / 4 = +2,0",
                  "why": "2 SD di atas rata-rata"
                },
                {
                  "eq": "Ujian B: Z = (85 − 75) / 10 = +1,0",
                  "why": "1 SD di atas rata-rata"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Z_A (+2,0) > Z_B (+1,0) → Lebih unggul di Ujian A",
                  "why": "Fungsi utama Z-score adalah perbandingan lintas skala"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Ujian A karena Z-score = +2,0 lebih tinggi daripada Ujian B (Z = +1,0) (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Perbandingan Z-Score Linta</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Z_A = (78−70)/4 = +2,0 SD; Z_B = (85−75)/10 = +1,0 SD. Karena Z_A > Z_B, posisi relatif Rina jauh lebih unggul di Ujian A.</div></div>"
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
                  "eq": "Z_A = 8/4 = +2,0 > Z_B = 10/10 = +1,0 → Ujian A unggul -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Ujian A karena Z-score = +2,0 lebih tinggi daripada Ujian B (Z = +1,0)",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 2</div><div class='vblock-sub'>Perbandingan Z-Score Linta</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Z_A = (78−70)/4 = +2,0 SD; Z_B = (85−75)/10 = +1,0 SD. Karena Z_A > Z_B, posisi relatif Rina jauh lebih unggul di Ujian A.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Ujian B karena skor mentahnya 85 lebih tinggi dari 78</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Skor mentah tidak boleh dibanding langsung bila μ dan σ berbeda.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Ujian A karena Z-score = +2,0 lebih tinggi daripada Ujian B (Z = +1,0)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Z_A = +2,0 jauh melampaui Z_B = +1,0.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Sama unggulnya karena keduanya berada di atas rata-rata</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Posisi relatifnya berbeda jauh (persentil ~97,7% vs ~84%).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Ujian B karena selisihnya +10 poin lebih besar dari +8 poin</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Selisih mentah +10 belum dinormalisasi dengan σ = 10.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Tidak dapat dibandingkan karena standar deviasinya berbeda</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Justru Z-score diciptakan agar skala berbeda bisa dibandingkan.</div></div></div>"
  },
  {
    "babId": "umum_03",
    "babCode": "KU 3",
    "babTitle": "Peluang & Distribusi Probabilitas",
    "sub": "UMUM",
    "id": "MU84",
    "topic": "Peluang Kejadian Gabungan (Aturan Penjumlahan)",
    "stem": "Di suatu kantor BPS, peluang pegawai menguasai Python adalah 0,50, menguasai R adalah 0,40, dan menguasai KEDUANYA adalah 0,20. Berapakah peluang seorang pegawai terpilih acak menguasai Python ATAU R?",
    "options": [
      {
        "key": "A",
        "text": "0,90"
      },
      {
        "key": "B",
        "text": "0,70"
      },
      {
        "key": "C",
        "text": "0,60"
      },
      {
        "key": "D",
        "text": "0,30"
      },
      {
        "key": "E",
        "text": "0,20"
      }
    ],
    "answer": "B",
    "humanSummary": "Aturan penjumlahan peluang tidak saling lepas: P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = 0,50 + 0,40 − 0,20 = 0,70.",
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
                  "eq": "P(Python) = 0,50; P(R) = 0,40; P(Keduanya) = 0,20",
                  "why": "Tidak saling lepas (ada irisan)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "P(Python ∪ R) = 0,50 + 0,40 − 0,20 = 0,70",
                  "why": "Kurangi irisan 0,20 agar tidak terhitung dua kali!"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "0,70 (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Peluang Kejadian Gabungan </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Aturan penjumlahan peluang tidak saling lepas: P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = 0,50 + 0,40 − 0,20 = 0,70.</div></div>"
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
                  "eq": "0,50 + 0,40 − 0,20 = 0,70 -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — 0,70",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Peluang Kejadian Gabungan </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Aturan penjumlahan peluang tidak saling lepas: P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = 0,50 + 0,40 − 0,20 = 0,70.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>0,90</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 0,90 lupa mengurangi irisan 0,20 (terhitung ganda!).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>0,70</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. 0,50 + 0,40 − 0,20 = 0,70.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>0,60</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Pengurangan keliru.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>0,30</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 0,30 adalah yang hanya menguasai Python saja.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>0,20</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 0,20 adalah yang menguasai keduanya.</div></div></div>"
  },
  {
    "babId": "umum_03",
    "babCode": "KU 3",
    "babTitle": "Peluang & Distribusi Probabilitas",
    "sub": "UMUM",
    "id": "MU85",
    "topic": "Peluang Bersyarat (Conditional Probability)",
    "stem": "Dari 200 rumah tangga sampel, 80 memiliki internet tetap, dan 60 di antaranya sekaligus memiliki komputer/laptop. Jika diketahui suatu rumah tangga memiliki internet tetap, berapa peluang ia juga memiliki komputer/laptop?",
    "options": [
      {
        "key": "A",
        "text": "0,30"
      },
      {
        "key": "B",
        "text": "0,40"
      },
      {
        "key": "C",
        "text": "0,60"
      },
      {
        "key": "D",
        "text": "0,75"
      },
      {
        "key": "E",
        "text": "0,80"
      }
    ],
    "answer": "D",
    "humanSummary": "P(Komputer | Internet) = n(Komputer ∩ Internet) ÷ n(Internet) = 60 ÷ 80 = 3/4 = 0,75.",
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
                  "eq": "Syarat diketahui: memiliki internet tetap = 80 RT",
                  "why": "Ruang sampel menyempit jadi 80"
                },
                {
                  "eq": "Punya keduanya (internet & komputer) = 60 RT",
                  "why": "Pembilang"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "P(K | I) = 60 ÷ 80 = 0,75",
                  "why": "Jangan dibagi 200 (0,30 adalah peluang gabungan)!"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "0,75 (Opsi D).",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Peluang Bersyarat (Conditi</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>P(Komputer | Internet) = n(Komputer ∩ Internet) ÷ n(Internet) = 60 ÷ 80 = 3/4 = 0,75.</div></div>"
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
                  "eq": "P(K|I) = 60 / 80 = 0,75 -> D.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi D — 0,75",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Peluang Bersyarat (Conditi</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>P(Komputer | Internet) = n(Komputer ∩ Internet) ÷ n(Internet) = 60 ÷ 80 = 3/4 = 0,75.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>0,30</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 0,30 = 60/200 adalah peluang gabungan P(K ∩ I), bukan bersyarat!</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>0,40</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 0,40 = 80/200 adalah P(I).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>0,60</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 60/100 keliru penyebut.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>0,75</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. P(Komputer | Internet) = 60 ÷ 80 = 0,75.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>0,80</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Perhitungan keliru.</div></div></div>"
  },
  {
    "babId": "umum_03",
    "babCode": "KU 3",
    "babTitle": "Peluang & Distribusi Probabilitas",
    "sub": "UMUM",
    "id": "MU86",
    "topic": "Teorema Bayes Kasus Uji Cacat",
    "stem": "Pabrik memakai Mesin A (60% produksi, tingkat cacat 5%) dan Mesin B (40% produksi, tingkat cacat 10%). Jika 1 produk diambil acak dan ternyata CACAT, berapa peluang produk itu berasal dari Mesin B?",
    "options": [
      {
        "key": "A",
        "text": "3/7 (~42,9%)"
      },
      {
        "key": "B",
        "text": "4/7 (~57,1%)"
      },
      {
        "key": "C",
        "text": "4/10 (40,0%)"
      },
      {
        "key": "D",
        "text": "1/10 (10,0%)"
      },
      {
        "key": "E",
        "text": "5/15 (~33,3%)"
      }
    ],
    "answer": "B",
    "humanSummary": "P(A ∩ Cacat) = 0,60×0,05 = 0,03; P(B ∩ Cacat) = 0,40×0,10 = 0,04; Total P(Cacat) = 0,07. Maka P(B | Cacat) = 0,04 / 0,07 = 4/7 (~57,1%).",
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
                  "eq": "Mesin A cacat = 0,60 × 0,05 = 0,03",
                  "why": "3% dari total produksi"
                },
                {
                  "eq": "Mesin B cacat = 0,40 × 0,10 = 0,04",
                  "why": "4% dari total produksi"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Total cacat = 0,03 + 0,04 = 0,07",
                  "why": "Penyebut Bayes"
                },
                {
                  "eq": "P(B | Cacat) = 0,04 ÷ 0,07 = 4/7 (~57,1%)",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "4/7 (~57,1%) (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Teorema Bayes Kasus Uji Ca</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>P(A ∩ Cacat) = 0,60×0,05 = 0,03; P(B ∩ Cacat) = 0,40×0,10 = 0,04; Total P(Cacat) = 0,07. Maka P(B | Cacat) = 0,04 / 0,07 = 4/7 (~57,1%).</div></div>"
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
                  "eq": "A=0,03, B=0,04 → Total=0,07 → P(B|Cacat) = 4/7 -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — 4/7 (~57,1%)",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Teorema Bayes Kasus Uji Ca</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>P(A ∩ Cacat) = 0,60×0,05 = 0,03; P(B ∩ Cacat) = 0,40×0,10 = 0,04; Total P(Cacat) = 0,07. Maka P(B | Cacat) = 0,04 / 0,07 = 4/7 (~57,1%).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>3/7 (~42,9%)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 3/7 adalah peluang berasal dari Mesin A.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>4/7 (~57,1%)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. 0,04 ÷ (0,03 + 0,04) = 4/7 (~57,1%).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>4/10 (40,0%)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 40% adalah porsi produksi awal (prior), belum diperbarui bukti cacat.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>1/10 (10,0%)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 10% adalah P(Cacat | B), terbalik dari P(B | Cacat).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>5/15 (~33,3%)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tidak memperhitungkan bobot 60% dan 40%.</div></div></div>"
  },
  {
    "babId": "umum_03",
    "babCode": "KU 3",
    "babTitle": "Peluang & Distribusi Probabilitas",
    "sub": "UMUM",
    "id": "MU87",
    "topic": "Distribusi Hipergeometrik vs Binomial",
    "stem": "Dari kotak berisi 10 kuesioner (3 salah, 7 benar), pengawas mengambil 4 kuesioner sekaligus TANPA pengembalian untuk dicek. Distribusi probabilitas eksak untuk jumlah kuesioner salah yang terambil adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Distribusi Binomial"
      },
      {
        "key": "B",
        "text": "Distribusi Poisson"
      },
      {
        "key": "C",
        "text": "Distribusi Hipergeometrik"
      },
      {
        "key": "D",
        "text": "Distribusi Normal Baku"
      },
      {
        "key": "E",
        "text": "Distribusi Eksponensial"
      }
    ],
    "answer": "C",
    "humanSummary": "Penarikan sampel dari populasi terbatas TANPA pengembalian (sehingga peluang sukses berubah tiap tarikan) mengikuti Distribusi Hipergeometrik.",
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
                  "eq": "Populasi kecil N = 10, diambil n = 4 TANPA pengembalian",
                  "why": "Peluang tidak konstan antar tarikan"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Tanpa pengembalian pada populasi terbatas = Distribusi Hipergeometrik",
                  "why": "Binomial mensyaratkan dengan pengembalian (independen)"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Distribusi Hipergeometrik (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Distribusi Hipergeometrik </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Penarikan sampel dari populasi terbatas TANPA pengembalian (sehingga peluang sukses berubah tiap tarikan) mengikuti Distribusi Hipergeometrik.</div></div>"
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
                  "eq": "Ambil tanpa pengembalian dari populasi kecil = Hipergeometrik -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — Distribusi Hipergeometrik",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Distribusi Hipergeometrik </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Penarikan sampel dari populasi terbatas TANPA pengembalian (sehingga peluang sukses berubah tiap tarikan) mengikuti Distribusi Hipergeometrik.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Distribusi Binomial</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Binomial mensyaratkan peluang sukses p konstan (dengan pengembalian).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Distribusi Poisson</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Poisson untuk cacah kejadian langka per interval waktu/ruang.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Distribusi Hipergeometrik</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Pengambilan tanpa pengembalian dari populasi terbatas mengikuti Hipergeometrik.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Distribusi Normal Baku</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Jumlah kuesioner bersifat diskrit, bukan Normal kontinu.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Distribusi Eksponensial</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Eksponensial adalah distribusi waktu tunggu kontinu.</div></div></div>"
  },
  {
    "babId": "umum_03",
    "babCode": "KU 3",
    "babTitle": "Peluang & Distribusi Probabilitas",
    "sub": "UMUM",
    "id": "MU88",
    "topic": "Distribusi t-Student vs Normal Baku Z",
    "stem": "Dibandingkan dengan kurva Distribusi Normal Baku Z, ciri khas bentuk kurva Distribusi t-Student pada derajat bebas kecil (misal df = 5) adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Menceng tajam ke kanan dan hanya bernilai positif"
      },
      {
        "key": "B",
        "text": "Simetris di 0, namun memiliki ekor yang lebih tebal (lebih datar) dan makin mendekati Normal Z saat df membesar"
      },
      {
        "key": "C",
        "text": "Memiliki rata-rata sama dengan df dan selalu lebih runcing dari Z"
      },
      {
        "key": "D",
        "text": "Hanya digunakan untuk data berskala nominal"
      },
      {
        "key": "E",
        "text": "Tidak memiliki ekor kiri (berhenti di angka 0)"
      }
    ],
    "answer": "B",
    "humanSummary": "Distribusi t-Student simetris di 0 namun berekor lebih tebal (heavy tails) dibanding Z untuk menampung ketidakpastian estimasi s; saat df → ∞, kurva t menyatu dengan Normal Baku Z.",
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
                  "eq": "Distribusi t dipakai saat σ tak diketahui (diganti s sampel)",
                  "why": "Ketidakpastian tambahan membuat ekor lebih tebal"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "t simetris di 0, ekor lebih tebal dari Z, mendekati Z saat df besar",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Simetris di 0, namun memiliki ekor yang lebih tebal (lebih datar) dan makin mendekati Normal Z saat df membesar (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Distribusi t-Student vs No</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Distribusi t-Student simetris di 0 namun berekor lebih tebal (heavy tails) dibanding Z untuk menampung ketidakpastian estimasi s; saat df → ∞, kurva t menyatu dengan Normal Baku Z.</div></div>"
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
                  "eq": "Kurva t = simetris di 0, ekor lebih tebal dari Z, makin mirip Z saat df besar -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Simetris di 0, namun memiliki ekor yang lebih tebal (lebih datar) dan makin mendekati Normal Z saat df membesar",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 3</div><div class='vblock-sub'>Distribusi t-Student vs No</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Distribusi t-Student simetris di 0 namun berekor lebih tebal (heavy tails) dibanding Z untuk menampung ketidakpastian estimasi s; saat df → ∞, kurva t menyatu dengan Normal Baku Z.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Menceng tajam ke kanan dan hanya bernilai positif</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Menceng kanan dan positif adalah ciri Chi-Square/F, bukan t.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Simetris di 0, namun memiliki ekor yang lebih tebal (lebih datar) dan makin mendekati Normal Z saat df membesar</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Kurva t simetris di 0 dengan ekor lebih tebal dan konvergen ke Z saat df besar.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Memiliki rata-rata sama dengan df dan selalu lebih runcing dari Z</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Rata-rata t adalah 0 (untuk df>1) dan puncaknya lebih rendah/lebar dari Z.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Hanya digunakan untuk data berskala nominal</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Uji t untuk data kuantitatif (Interval/Rasio).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Tidak memiliki ekor kiri (berhenti di angka 0)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Kurva t terbentang dari −∞ hingga +∞.</div></div></div>"
  },
  {
    "babId": "umum_04",
    "babCode": "KU 4",
    "babTitle": "Distribusi Sampling & Estimasi",
    "sub": "UMUM",
    "id": "MU89",
    "topic": "Hitung Selang Kepercayaan 95% Rata-Rata",
    "stem": "Dari sampel acak n = 100 rumah tangga diperoleh rata-rata belanja x̄ = Rp3.000.000 dengan σ = Rp500.000. Dengan Z_(0,025) = 1,96, Selang Kepercayaan 95% bagi rata-rata populasi μ adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Rp2.902.000 s.d. Rp3.098.000"
      },
      {
        "key": "B",
        "text": "Rp2.950.000 s.d. Rp3.050.000"
      },
      {
        "key": "C",
        "text": "Rp2.020.000 s.d. Rp3.980.000"
      },
      {
        "key": "D",
        "text": "Rp2.990.200 s.d. Rp3.009.800"
      },
      {
        "key": "E",
        "text": "Rp2.800.000 s.d. Rp3.200.000"
      }
    ],
    "answer": "A",
    "humanSummary": "SE = 500.000 ÷ √100 = 50.000. Margin of Error = 1,96 × 50.000 = 98.000. Maka CI 95% = 3.000.000 ± 98.000 = [Rp2.902.000, Rp3.098.000].",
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
                  "eq": "x̄ = 3.000.000, σ = 500.000, n = 100 → SE = 500.000/10 = 50.000",
                  "why": "Standard Error"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "ME = 1,96 × 50.000 = 98.000",
                  "why": "Margin of Error 95%"
                },
                {
                  "eq": "3.000.000 ± 98.000 = Rp2.902.000 s.d. Rp3.098.000",
                  "why": "Kunci Opsi A"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Rp2.902.000 s.d. Rp3.098.000 (Opsi A).",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 4</div><div class='vblock-sub'>Hitung Selang Kepercayaan </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>SE = 500.000 ÷ √100 = 50.000. Margin of Error = 1,96 × 50.000 = 98.000. Maka CI 95% = 3.000.000 ± 98.000 = [Rp2.902.000, Rp3.098.000].</div></div>"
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
                  "eq": "SE = 50 rb → ME = 1,96×50 rb = 98 rb → 2.902.000 – 3.098.000 -> A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi A — Rp2.902.000 s.d. Rp3.098.000",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 4</div><div class='vblock-sub'>Hitung Selang Kepercayaan </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>SE = 500.000 ÷ √100 = 50.000. Margin of Error = 1,96 × 50.000 = 98.000. Maka CI 95% = 3.000.000 ± 98.000 = [Rp2.902.000, Rp3.098.000].</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Rp2.902.000 s.d. Rp3.098.000</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. 3.000.000 ± (1,96 × 50.000) = Rp2.902.000 s.d. Rp3.098.000.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Rp2.950.000 s.d. Rp3.050.000</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Lupa mengalikan SE dengan 1,96.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Rp2.020.000 s.d. Rp3.980.000</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Lupa membagi σ dengan √100 = 10.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Rp2.990.200 s.d. Rp3.009.800</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Membagi dengan 100, bukan √100.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Rp2.800.000 s.d. Rp3.200.000</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Memakai pengali 4 yang keliru.</div></div></div>"
  },
  {
    "babId": "umum_04",
    "babCode": "KU 4",
    "babTitle": "Distribusi Sampling & Estimasi",
    "sub": "UMUM",
    "id": "MU90",
    "topic": "Ukuran Sampel Proporsi (Kasus Paling Konservatif)",
    "stem": "Dalam rumus ukuran sampel estimasi proporsi Cochran n = Z²·p(1−p) / e², apabila peneliti sama sekali belum punya gambaran awal nilai proporsi p di populasi, nilai p yang wajib dipilih agar ukuran sampel aman (maksimum) adalah ...",
    "options": [
      {
        "key": "A",
        "text": "p = 0,10"
      },
      {
        "key": "B",
        "text": "p = 0,25"
      },
      {
        "key": "C",
        "text": "p = 0,50"
      },
      {
        "key": "D",
        "text": "p = 0,75"
      },
      {
        "key": "E",
        "text": "p = 0,95"
      }
    ],
    "answer": "C",
    "humanSummary": "Perkalian p(1−p) mencapai nilai maksimum tepat saat p = 0,50 (yaitu 0,5 × 0,5 = 0,25), sehingga menghasilkan ukuran sampel paling konservatif/aman.",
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
                  "eq": "Fungsi p(1−p) maksimum saat p = 0,50 → p(1−p) = 0,25",
                  "why": "Cek: 0,1×0,9=0,09 < 0,5×0,5=0,25"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Pilih p = 0,50 untuk ukuran sampel konservatif (teraman)",
                  "why": "Kunci Opsi C"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "p = 0,50 (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 4</div><div class='vblock-sub'>Ukuran Sampel Proporsi (Ka</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Perkalian p(1−p) mencapai nilai maksimum tepat saat p = 0,50 (yaitu 0,5 × 0,5 = 0,25), sehingga menghasilkan ukuran sampel paling konservatif/aman.</div></div>"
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
                  "eq": "Tidak tahu p awal → selalu pakai p = 0,50 (p(1−p) maks = 0,25) -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — p = 0,50",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 4</div><div class='vblock-sub'>Ukuran Sampel Proporsi (Ka</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Perkalian p(1−p) mencapai nilai maksimum tepat saat p = 0,50 (yaitu 0,5 × 0,5 = 0,25), sehingga menghasilkan ukuran sampel paling konservatif/aman.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>p = 0,10</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 0,1×0,9 = 0,09 menghasilkan sampel terlalu kecil.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>p = 0,25</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 0,25×0,75 = 0,1875 belum maksimum.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>p = 0,50</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. p = 0,50 memaksimalkan p(1−p) = 0,25 sehingga sampel paling aman.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>p = 0,75</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 0,75×0,25 = 0,1875 belum maksimum.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>p = 0,95</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 0,95×0,05 = 0,0475 sangat underestimate.</div></div></div>"
  },
  {
    "babId": "umum_04",
    "babCode": "KU 4",
    "babTitle": "Distribusi Sampling & Estimasi",
    "sub": "UMUM",
    "id": "MU91",
    "topic": "Sifat Estimator Efisien & Konsisten",
    "stem": "Antara dua estimator tak bias θ̂₁ dan θ̂₂ bagi parameter θ, estimator θ̂₁ dikatakan 'lebih efisien' dibandingkan θ̂₂ apabila ...",
    "options": [
      {
        "key": "A",
        "text": "Var(θ̂₁) < Var(θ̂₂)"
      },
      {
        "key": "B",
        "text": "Var(θ̂₁) > Var(θ̂₂)"
      },
      {
        "key": "C",
        "text": "E(θ̂₁) > E(θ̂₂)"
      },
      {
        "key": "D",
        "text": "θ̂₁ membutuhkan ukuran sampel lebih besar dari θ̂₂"
      },
      {
        "key": "E",
        "text": "θ̂₁ memiliki lebih banyak outlier"
      }
    ],
    "answer": "A",
    "humanSummary": "Di antara estimator tak bias, yang paling efisien (Best) adalah yang memiliki varians terkecil: Var(θ̂₁) < Var(θ̂₂).",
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
                  "eq": "Keduanya tak bias: E(θ̂₁) = E(θ̂₂) = θ",
                  "why": "Sama-sama tepat sasaran"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Efisien = sebaran paling sempit / varians terkecil → Var(θ̂₁) < Var(θ̂₂)",
                  "why": "Kunci Opsi A"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Var(θ̂₁) < Var(θ̂₂) (Opsi A).",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 4</div><div class='vblock-sub'>Sifat Estimator Efisien & </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Di antara estimator tak bias, yang paling efisien (Best) adalah yang memiliki varians terkecil: Var(θ̂₁) < Var(θ̂₂).</div></div>"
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
                  "eq": "Estimator lebih efisien = Varians lebih KECIL -> A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi A — Var(θ̂₁) < Var(θ̂₂)",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 4</div><div class='vblock-sub'>Sifat Estimator Efisien & </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Di antara estimator tak bias, yang paling efisien (Best) adalah yang memiliki varians terkecil: Var(θ̂₁) < Var(θ̂₂).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Var(θ̂₁) < Var(θ̂₂)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Efisiensi relatif diukur dari varians yang lebih kecil.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Var(θ̂₁) > Var(θ̂₂)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Varians lebih besar berarti kurang efisien.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>E(θ̂₁) > E(θ̂₂)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Keduanya tak bias sehingga nilai harapannya sama = θ.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>θ̂₁ membutuhkan ukuran sampel lebih besar dari θ̂₂</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Justru estimator efisien butuh sampel lebih sedikit untuk presisi sama.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>θ̂₁ memiliki lebih banyak outlier</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Outlier bukan ukuran efisiensi estimator.</div></div></div>"
  },
  {
    "babId": "umum_04",
    "babCode": "KU 4",
    "babTitle": "Distribusi Sampling & Estimasi",
    "sub": "UMUM",
    "id": "MU92",
    "topic": "Finite Population Correction (FPC)",
    "stem": "Faktor koreksi populasi terbatas / Finite Population Correction (FPC = √((N−n)/(N−1))) umumnya penting diterapkan dalam menghitung Standard Error apabila fraksi sampel (n/N) ...",
    "options": [
      {
        "key": "A",
        "text": "Kurang dari 1% dengan pengembalian"
      },
      {
        "key": "B",
        "text": "Melebihi 5% (n/N > 0,05) pada penarikan sampel TANPA pengembalian"
      },
      {
        "key": "C",
        "text": "Selalu sama dengan 0%"
      },
      {
        "key": "D",
        "text": "Berlaku hanya jika populasi tak terhingga (N = ∞)"
      },
      {
        "key": "E",
        "text": "Digunakan pada teknik snowball sampling"
      }
    ],
    "answer": "B",
    "humanSummary": "FPC mengecilkan Standard Error ketika kita mengambil porsi sampel cukup besar (>5% populasi) secara TANPA pengembalian dari populasi terbatas.",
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
                  "eq": "FPC = √((N − n) / (N − 1)) < 1",
                  "why": "Memperkecil SE saat sampel mengambil porsi nyata dari N"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Aturan praktis: terapkan FPC jika n/N > 5% tanpa pengembalian",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Melebihi 5% (n/N > 0,05) pada penarikan sampel TANPA pengembalian (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 4</div><div class='vblock-sub'>Finite Population Correcti</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>FPC mengecilkan Standard Error ketika kita mengambil porsi sampel cukup besar (>5% populasi) secara TANPA pengembalian dari populasi terbatas.</div></div>"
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
                  "eq": "FPC diterapkan saat fraksi sampel n/N > 5% tanpa pengembalian -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Melebihi 5% (n/N > 0,05) pada penarikan sampel TANPA pengembalian",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 4</div><div class='vblock-sub'>Finite Population Correcti</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>FPC mengecilkan Standard Error ketika kita mengambil porsi sampel cukup besar (>5% populasi) secara TANPA pengembalian dari populasi terbatas.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Kurang dari 1% dengan pengembalian</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Dengan pengembalian tidak memakai FPC dan <1% efeknya diabaikan.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Melebihi 5% (n/N > 0,05) pada penarikan sampel TANPA pengembalian</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Jika n/N > 5% tanpa pengembalian, FPC memperkecil SE secara nyata.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Selalu sama dengan 0%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Jika n/N ≈ 0 maka FPC ≈ 1.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Berlaku hanya jika populasi tak terhingga (N = ∞)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Pada populasi tak terhingga FPC = 1.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Digunakan pada teknik snowball sampling</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Snowball adalah non-probabilitas.</div></div></div>"
  },
  {
    "babId": "umum_05",
    "babCode": "KU 5",
    "babTitle": "Uji Hipotesis Parametrik & Non-Parametrik",
    "sub": "UMUM",
    "id": "MU93",
    "topic": "Uji 1-Arah vs 2-Arah (Konversi p-Value)",
    "stem": "Sebuah software statistik melaporkan p-value dua arah (two-tailed) = 0,072 untuk uji t dengan arah perbedaan sesuai dugaan peneliti. Jika hipotesis peneliti sejak awal adalah uji SATU ARAH (one-tailed) pada α = 5%, berapakah p-value satu arah dan keputusannya?",
    "options": [
      {
        "key": "A",
        "text": "p = 0,144 → Gagal Tolak H₀"
      },
      {
        "key": "B",
        "text": "p = 0,036 → Tolak H₀ (Signifikan pada α = 5%)"
      },
      {
        "key": "C",
        "text": "p = 0,072 → Gagal Tolak H₀"
      },
      {
        "key": "D",
        "text": "p = 0,018 → Tolak H₀"
      },
      {
        "key": "E",
        "text": "p = 0,036 → Gagal Tolak H₀"
      }
    ],
    "answer": "B",
    "humanSummary": "Jika arah perbedaan sampel sesuai dengan H₁ satu arah, p-value 1-arah = ½ × p-value 2-arah = 0,072 ÷ 2 = 0,036. Karena 0,036 < 0,05 → Tolak H₀!",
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
                  "eq": "p-value 2-arah = 0,072; Arah sampel sesuai H₁ 1-arah",
                  "why": "Daerah ekor satu sisi"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "p-value 1-arah = 0,072 ÷ 2 = 0,036",
                  "why": "Setengah dari 2-arah"
                },
                {
                  "eq": "0,036 < 0,05 → Tolak H₀ (Signifikan)",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "p = 0,036 → Tolak H₀ (Signifikan pada α = 5%) (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Uji 1-Arah vs 2-Arah (Konv</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Jika arah perbedaan sampel sesuai dengan H₁ satu arah, p-value 1-arah = ½ × p-value 2-arah = 0,072 ÷ 2 = 0,036. Karena 0,036 < 0,05 → Tolak H₀!</div></div>"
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
                  "eq": "1-arah searah = 0,072 / 2 = 0,036 < 0,05 → Tolak H₀ -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — p = 0,036 → Tolak H₀ (Signifikan pada α = 5%)",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Uji 1-Arah vs 2-Arah (Konv</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Jika arah perbedaan sampel sesuai dengan H₁ satu arah, p-value 1-arah = ½ × p-value 2-arah = 0,072 ÷ 2 = 0,036. Karena 0,036 < 0,05 → Tolak H₀!</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>p = 0,144 → Gagal Tolak H₀</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 0,144 dikali 2, terbalik dari arah konversi.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>p = 0,036 → Tolak H₀ (Signifikan pada α = 5%)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. 0,072 ÷ 2 = 0,036 < 0,05 sehingga Tolak H₀.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>p = 0,072 → Gagal Tolak H₀</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 0,072 masih nilai 2-arah.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>p = 0,018 → Tolak H₀</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Dibagi 4 keliru.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>p = 0,036 → Gagal Tolak H₀</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Karena 0,036 < 0,05 keputusannya Tolak H₀.</div></div></div>"
  },
  {
    "babId": "umum_05",
    "babCode": "KU 5",
    "babTitle": "Uji Hipotesis Parametrik & Non-Parametrik",
    "sub": "UMUM",
    "id": "MU94",
    "topic": "Hitung Frekuensi Harapan Chi-Square (E_ij)",
    "stem": "Pada tabel kontingensi 2×2 dari total N = 200 responden, baris 'Perkotaan' berjumlah 120 orang dan kolom 'Menggunakan Internet' berjumlah 150 orang. Berapakah Frekuensi Harapan (E) sel (Perkotaan, Menggunakan Internet) di bawah H₀ independen?",
    "options": [
      {
        "key": "A",
        "text": "60"
      },
      {
        "key": "B",
        "text": "75"
      },
      {
        "key": "C",
        "text": "90"
      },
      {
        "key": "D",
        "text": "100"
      },
      {
        "key": "E",
        "text": "120"
      }
    ],
    "answer": "C",
    "humanSummary": "Rumus frekuensi harapan tabel kontingensi: E_ij = (Total Baris × Total Kolom) ÷ N = (120 × 150) ÷ 200 = 18.000 ÷ 200 = 90.",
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
                  "eq": "Total Baris = 120, Total Kolom = 150, Grand Total N = 200",
                  "why": "Rumus E = (R × C) / N"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "E = (120 × 150) ÷ 200 = 18.000 ÷ 200 = 90",
                  "why": "Kunci Opsi C"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "90 (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Hitung Frekuensi Harapan C</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Rumus frekuensi harapan tabel kontingensi: E_ij = (Total Baris × Total Kolom) ÷ N = (120 × 150) ÷ 200 = 18.000 ÷ 200 = 90.</div></div>"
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
                  "eq": "E = (120 × 150) / 200 = 90 -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — 90",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Hitung Frekuensi Harapan C</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Rumus frekuensi harapan tabel kontingensi: E_ij = (Total Baris × Total Kolom) ÷ N = (120 × 150) ÷ 200 = 18.000 ÷ 200 = 90.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>60</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Perhitungan pembagian keliru.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>75</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 150/2 = 75 tidak memakai proporsi baris 120/200.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>90</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. (120 × 150) ÷ 200 = 90.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>100</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Perhitungan keliru.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>120</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 120 adalah total seluruh baris Perkotaan.</div></div></div>"
  },
  {
    "babId": "umum_05",
    "babCode": "KU 5",
    "babTitle": "Uji Hipotesis Parametrik & Non-Parametrik",
    "sub": "UMUM",
    "id": "MU95",
    "topic": "Membaca Tabel Output ANOVA (SPSS/R)",
    "stem": "Output One-Way ANOVA perbandingan upah di 4 provinsi menampilkan: Between Groups (df = 3, MS = 120), Within Groups (df = 76, MS = 24), F = 5,00, Sig. (p-value) = 0,003. Kesimpulan paling tepat pada α = 5% adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Gagal menolak H₀ karena F hitung lebih kecil dari 10"
      },
      {
        "key": "B",
        "text": "Tolak H₀ (p = 0,003 < 0,05): minimal ada satu pasang provinsi yang rata-rata upahnya berbeda nyata, lalu lanjut Uji Post-Hoc"
      },
      {
        "key": "C",
        "text": "Seluruh 4 provinsi dipastikan memiliki rata-rata upah yang berbeda satu sama lain tanpa perlu uji lanjut"
      },
      {
        "key": "D",
        "text": "Total observasi pada penelitian tersebut adalah 76 orang"
      },
      {
        "key": "E",
        "text": "Uji tidak valid karena MS Between lebih besar dari MS Within"
      }
    ],
    "answer": "B",
    "humanSummary": "p-value = 0,003 < 0,05 → Tolak H₀: minimal ada satu pasang provinsi berbeda signifikan. Untuk mengetahui pasangan mana yang berbeda, wajib lanjut Uji Post-Hoc (Tukey/Bonferroni). Total N = df1+df2+1 = 80.",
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
                  "eq": "F = 120/24 = 5,00; p-value = 0,003 < 0,05",
                  "why": "Signifikan secara statistik"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Tolak H₀ → minimal 1 pasang berbeda → lanjut Uji Post-Hoc",
                  "why": "ANOVA tidak otomatis berarti semua pasang berbeda"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Tolak H₀ (p = 0,003 < 0,05): minimal ada satu pasang provinsi yang rata-rata upahnya berbeda nyata, lalu lanjut Uji Post-Hoc (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Membaca Tabel Output ANOVA</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>p-value = 0,003 < 0,05 → Tolak H₀: minimal ada satu pasang provinsi berbeda signifikan. Untuk mengetahui pasangan mana yang berbeda, wajib lanjut Uji Post-Hoc (Tukey/Bonferroni). Total N = df1+df2+1 = 80.</div></div>"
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
                  "eq": "p = 0,003 < 0,05 → Tolak H₀ (minimal 1 pasang beda) + wajib Post-Hoc -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Tolak H₀ (p = 0,003 < 0,05): minimal ada satu pasang provinsi yang rata-rata upahnya berbeda nyata, lalu lanjut Uji Post-Hoc",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Membaca Tabel Output ANOVA</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>p-value = 0,003 < 0,05 → Tolak H₀: minimal ada satu pasang provinsi berbeda signifikan. Untuk mengetahui pasangan mana yang berbeda, wajib lanjut Uji Post-Hoc (Tukey/Bonferroni). Total N = df1+df2+1 = 80.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Gagal menolak H₀ karena F hitung lebih kecil dari 10</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Keputusan dilihat dari p-value < α, bukan ambang sembarang F < 10.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Tolak H₀ (p = 0,003 < 0,05): minimal ada satu pasang provinsi yang rata-rata upahnya berbeda nyata, lalu lanjut Uji Post-Hoc</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. p = 0,003 < 0,05 menolak H₀ (minimal 1 pasang beda) dan dilanjutkan Post-Hoc.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Seluruh 4 provinsi dipastikan memiliki rata-rata upah yang berbeda satu sama lain tanpa perlu uji lanjut</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Menolak H₀ ANOVA belum berarti semua pasangan berbeda.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Total observasi pada penelitian tersebut adalah 76 orang</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Total N = 3 + 76 + 1 = 80 observasi.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Uji tidak valid karena MS Between lebih besar dari MS Within</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. MS Between > MS Within justru tanda ada perbedaan antar kelompok.</div></div></div>"
  },
  {
    "babId": "umum_05",
    "babCode": "KU 5",
    "babTitle": "Uji Hipotesis Parametrik & Non-Parametrik",
    "sub": "UMUM",
    "id": "MU96",
    "topic": "Uji Non-Parametrik ≥3 Pengukuran Berulang",
    "stem": "Sebanyak 15 responden yang SAMA diminta menilai kualitas 4 prototipe dashboard visualisasi BPS (Skala Ordinal 1–10). Uji non-parametrik paling tepat untuk menguji apakah ada perbedaan penilaian antar 4 prototipe tersebut adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Uji Kruskal-Wallis"
      },
      {
        "key": "B",
        "text": "Uji Friedman"
      },
      {
        "key": "C",
        "text": "Uji Mann-Whitney U"
      },
      {
        "key": "D",
        "text": "Uji Wilcoxon Signed-Rank"
      },
      {
        "key": "E",
        "text": "Uji One-Way ANOVA"
      }
    ],
    "answer": "B",
    "humanSummary": "≥3 perlakuan/pengukuran berulang pada subjek yang SAMA (15 responden menilai 4 prototipe) dengan skala Ordinal menggunakan Uji Friedman.",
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
                  "eq": "4 prototipe (≥3) dinilai 15 responden SAMA (berulang)",
                  "why": "Repeated measures"
                },
                {
                  "eq": "Data skala Ordinal",
                  "why": "Non-parametrik"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "≥3 pengukuran berulang + Ordinal = Uji Friedman",
                  "why": "Kruskal-Wallis untuk ≥3 grup independen (orang beda)"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Uji Friedman (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Uji Non-Parametrik ≥3 Peng</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>≥3 perlakuan/pengukuran berulang pada subjek yang SAMA (15 responden menilai 4 prototipe) dengan skala Ordinal menggunakan Uji Friedman.</div></div>"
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
                  "eq": "≥3 ukur berulang pada subjek SAMA + Ordinal = Friedman -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Uji Friedman",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Uji Non-Parametrik ≥3 Peng</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>≥3 perlakuan/pengukuran berulang pada subjek yang SAMA (15 responden menilai 4 prototipe) dengan skala Ordinal menggunakan Uji Friedman.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Uji Kruskal-Wallis</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Kruskal-Wallis untuk ≥3 kelompok independen (orang berbeda).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Uji Friedman</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Friedman adalah padanan non-parametrik Repeated Measures ANOVA.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Uji Mann-Whitney U</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Mann-Whitney untuk 2 kelompok independen.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Uji Wilcoxon Signed-Rank</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Wilcoxon untuk 2 pengukuran berpasangan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Uji One-Way ANOVA</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. One-Way ANOVA adalah parametrik untuk ≥3 grup independen.</div></div></div>"
  },
  {
    "babId": "umum_05",
    "babCode": "KU 5",
    "babTitle": "Uji Hipotesis Parametrik & Non-Parametrik",
    "sub": "UMUM",
    "id": "MU97",
    "topic": "Signifikansi Statistik vs Signifikansi Praktis",
    "stem": "Dengan sampel sangat besar n = 250.000 rumah tangga, selisih rata-rata pengeluaran Rp3.500/bulan antara dua wilayah menghasilkan p-value = 0,0001. Komentar metodologis paling bijak dari seorang Statistisi Ahli Pertama adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Perbedaan tersebut signifikan secara statistik (p < 0,001) namun perlu dievaluasi signifikansi praktis/substantifnya karena efek Rp3.500 sangat kecil"
      },
      {
        "key": "B",
        "text": "Karena p < 0,001, dipastikan perbedaan Rp3.500 berdampak besar secara ekonomi"
      },
      {
        "key": "C",
        "text": "Hasil uji pasti salah hitung karena selisih kecil tidak mungkin menghasilkan p < 0,05"
      },
      {
        "key": "D",
        "text": "Sampel harus dibuang hingga tersisa 30 orang agar p-value menjadi besar"
      },
      {
        "key": "E",
        "text": "Data harus diubah ke skala nominal agar signifikan"
      }
    ],
    "answer": "A",
    "humanSummary": "Pada ukuran sampel raksasa (n = 250.000), Standard Error sangat kecil sehingga selisih mikro sekalipun bisa menghasilkan p < 0,001 (signifikan statistik), meski dampak ekonominya kecil (signifikansi praktis).",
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
                  "eq": "n = 250.000 → SE sangat kecil → p = 0,0001 (signifikan statistik)",
                  "why": "Selisih cuma Rp3.500/bulan"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Bedakan Signifikansi Statistik (p < α) vs Signifikansi Praktis (besaran efek)",
                  "why": "Kunci Opsi A"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Perbedaan tersebut signifikan secara statistik (p < 0,001) namun perlu dievaluasi signifikansi praktis/substantifnya karena efek Rp3.500 sangat kecil (Opsi A).",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Signifikansi Statistik vs </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada ukuran sampel raksasa (n = 250.000), Standard Error sangat kecil sehingga selisih mikro sekalipun bisa menghasilkan p < 0,001 (signifikan statistik), meski dampak ekonominya kecil (signifikansi praktis).</div></div>"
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
                  "eq": "n raksasa + selisih mikro + p<0,001 = Signifikan statistik ≠ otomatis signifikan praktis -> A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi A — Perbedaan tersebut signifikan secara statistik (p < 0,001) namun perlu dievaluasi signifikansi praktis/substantifnya karena efek Rp3.500 sangat kecil",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Signifikansi Statistik vs </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada ukuran sampel raksasa (n = 250.000), Standard Error sangat kecil sehingga selisih mikro sekalipun bisa menghasilkan p < 0,001 (signifikan statistik), meski dampak ekonominya kecil (signifikansi praktis).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Perbedaan tersebut signifikan secara statistik (p < 0,001) namun perlu dievaluasi signifikansi praktis/substantifnya karena efek Rp3.500 sangat kecil</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Statistisi wajib membedakan signifikansi statistik dari signifikansi praktis/substantif.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Karena p < 0,001, dipastikan perbedaan Rp3.500 berdampak besar secara ekonomi</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. p-value kecil tidak mengukur besarnya dampak ekonomi.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Hasil uji pasti salah hitung karena selisih kecil tidak mungkin menghasilkan p < 0,05</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Pada n sangat besar, selisih kecil memang sangat mudah mendapat p < 0,001.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Sampel harus dibuang hingga tersisa 30 orang agar p-value menjadi besar</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Membuang sampel sah untuk memanipulasi p-value adalah pelanggaran etika.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Data harus diubah ke skala nominal agar signifikan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Mengubah ke nominal menghilangkan informasi.</div></div></div>"
  },
  {
    "babId": "umum_05",
    "babCode": "KU 5",
    "babTitle": "Uji Hipotesis Parametrik & Non-Parametrik",
    "sub": "UMUM",
    "id": "MU98",
    "topic": "Hubungan Kuasa Uji (Power) dan Galat Tipe II (β)",
    "stem": "Jika suatu pengujian hipotesis memiliki Kuasa Uji (Statistical Power) sebesar 0,85 (85%), berapakah peluang terjadinya Galat Tipe II (β) pada uji tersebut?",
    "options": [
      {
        "key": "A",
        "text": "0,05 (5%)"
      },
      {
        "key": "B",
        "text": "0,10 (10%)"
      },
      {
        "key": "C",
        "text": "0,15 (15%)"
      },
      {
        "key": "D",
        "text": "0,85 (85%)"
      },
      {
        "key": "E",
        "text": "0,95 (95%)"
      }
    ],
    "answer": "C",
    "humanSummary": "Hubungan eksak Kuasa Uji dan Galat Tipe II: Power = 1 − β → β = 1 − 0,85 = 0,15 (15%).",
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
                  "eq": "Power = 1 − β = 0,85",
                  "why": "Definisi Kuasa Uji"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "β = 1 − 0,85 = 0,15 (15%)",
                  "why": "Kunci Opsi C"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "0,15 (15%) (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Hubungan Kuasa Uji (Power)</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Hubungan eksak Kuasa Uji dan Galat Tipe II: Power = 1 − β → β = 1 − 0,85 = 0,15 (15%).</div></div>"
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
                  "eq": "Power = 1 − β → β = 1 − 0,85 = 0,15 -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — 0,15 (15%)",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 5</div><div class='vblock-sub'>Hubungan Kuasa Uji (Power)</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Hubungan eksak Kuasa Uji dan Galat Tipe II: Power = 1 − β → β = 1 − 0,85 = 0,15 (15%).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>0,05 (5%)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 0,05 umumnya taraf nyata α, bukan β.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>0,10 (10%)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 1 − 0,85 = 0,15, bukan 0,10.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>0,15 (15%)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. β = 1 − Power = 1 − 0,85 = 0,15 (15%).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>0,85 (85%)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 0,85 adalah Power itu sendiri.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>0,95 (95%)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 0,95 umumnya tingkat kepercayaan 1 − α.</div></div></div>"
  },
  {
    "babId": "umum_06",
    "babCode": "KU 6",
    "babTitle": "Korelasi, Regresi & Angka Indeks",
    "sub": "UMUM",
    "id": "MU99",
    "topic": "Membaca Tabel Output Regresi Berganda (t = b / SE)",
    "stem": "Output regresi linear berganda menunjukkan variabel Pendidikan (X₁) memiliki koefisien b₁ = 0,48 dan Standard Error SE(b₁) = 0,12. Nilai statistik t-hitung untuk menguji signifikansi parsial X₁ adalah ...",
    "options": [
      {
        "key": "A",
        "text": "0,06"
      },
      {
        "key": "B",
        "text": "0,25"
      },
      {
        "key": "C",
        "text": "2,00"
      },
      {
        "key": "D",
        "text": "4,00"
      },
      {
        "key": "E",
        "text": "5,76"
      }
    ],
    "answer": "D",
    "humanSummary": "Statistik uji t parsial pada tabel output regresi adalah rasio koefisien terhadap Standard Error-nya: t = b ÷ SE(b) = 0,48 ÷ 0,12 = 4,00.",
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
                  "eq": "b₁ = 0,48; SE(b₁) = 0,12",
                  "why": "Rumus standar tabel SPSS/R/Stata"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "t = b₁ ÷ SE(b₁) = 0,48 ÷ 0,12 = 4,00",
                  "why": "Signifikan kuat karena |t| > 2"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "4,00 (Opsi D).",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Membaca Tabel Output Regre</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Statistik uji t parsial pada tabel output regresi adalah rasio koefisien terhadap Standard Error-nya: t = b ÷ SE(b) = 0,48 ÷ 0,12 = 4,00.</div></div>"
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
                  "eq": "Output Regresi: t = b / SE = 0,48 / 0,12 = 4,00 -> D.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi D — 4,00",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Membaca Tabel Output Regre</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Statistik uji t parsial pada tabel output regresi adalah rasio koefisien terhadap Standard Error-nya: t = b ÷ SE(b) = 0,48 ÷ 0,12 = 4,00.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>0,06</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 0,48 × 0,12 ≈ 0,0576 (dikalikan, seharusnya dibagi).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>0,25</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 0,12 / 0,48 = 0,25 (terbalik!).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>2,00</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Pembagian 48/12 = 4, bukan 2.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>4,00</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. t-hitung = b / SE = 0,48 / 0,12 = 4,00.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>5,76</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Salah operasi desimal.</div></div></div>"
  },
  {
    "babId": "umum_06",
    "babCode": "KU 6",
    "babTitle": "Korelasi, Regresi & Angka Indeks",
    "sub": "UMUM",
    "id": "MU100",
    "topic": "R² vs Adjusted R² pada Regresi Berganda",
    "stem": "Mengapa dalam membandingkan kebaikan model (goodness-of-fit) antar dua model regresi berganda dengan jumlah variabel independen (k) yang BERBEDA, statistisi dianjurkan memakai Adjusted R² alih-alih R² biasa?",
    "options": [
      {
        "key": "A",
        "text": "Karena R² biasa selalu turun setiap kali variabel independen baru ditambahkan"
      },
      {
        "key": "B",
        "text": "Karena R² biasa selalu naik (atau minimal tetap) setiap kali variabel X baru ditambahkan walau tak relevan, sedangkan Adjusted R² memberi penalti atas penambahan variabel"
      },
      {
        "key": "C",
        "text": "Karena Adjusted R² selalu bernilai lebih besar dari 1"
      },
      {
        "key": "D",
        "text": "Karena Adjusted R² tidak membutuhkan asumsi linearitas"
      },
      {
        "key": "E",
        "text": "Karena R² biasa hanya bisa dihitung pada korelasi Spearman"
      }
    ],
    "answer": "B",
    "humanSummary": "R² biasa tidak pernah turun bila variabel X terus ditambah (memicu overfitting), sedangkan Adjusted R² memberi penalti derajat bebas sehingga hanya naik jika variabel baru benar-benar memperbaiki model.",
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
                  "eq": "Penambahan X sembarang → R² biasa pasti naik/tetap",
                  "why": "Rawan overfitting"
                },
                {
                  "eq": "Adjusted R² memberi penalti atas jumlah prediktor k",
                  "why": "Adil membandingkan model beda jumlah X"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Gunakan Adjusted R² untuk membandingkan model dengan jumlah variabel X berbeda",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Karena R² biasa selalu naik (atau minimal tetap) setiap kali variabel X baru ditambahkan walau tak relevan, sedangkan Adjusted R² memberi penalti atas penambahan variabel (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>R² vs Adjusted R² pada Reg</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>R² biasa tidak pernah turun bila variabel X terus ditambah (memicu overfitting), sedangkan Adjusted R² memberi penalti derajat bebas sehingga hanya naik jika variabel baru benar-benar memperbaiki model.</div></div>"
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
                  "eq": "Adjusted R² = beri penalti penambahan X tak relevan -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Karena R² biasa selalu naik (atau minimal tetap) setiap kali variabel X baru ditambahkan walau tak relevan, sedangkan Adjusted R² memberi penalti atas penambahan variabel",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>R² vs Adjusted R² pada Reg</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>R² biasa tidak pernah turun bila variabel X terus ditambah (memicu overfitting), sedangkan Adjusted R² memberi penalti derajat bebas sehingga hanya naik jika variabel baru benar-benar memperbaiki model.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Karena R² biasa selalu turun setiap kali variabel independen baru ditambahkan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. R² biasa tidak pernah turun saat X ditambah.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Karena R² biasa selalu naik (atau minimal tetap) setiap kali variabel X baru ditambahkan walau tak relevan, sedangkan Adjusted R² memberi penalti atas penambahan variabel</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Adjusted R² menghukum penambahan prediktor yang tidak signifikan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Karena Adjusted R² selalu bernilai lebih besar dari 1</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Adjusted R² selalu ≤ R² ≤ 1.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Karena Adjusted R² tidak membutuhkan asumsi linearitas</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tetap bagian dari evaluasi regresi linear.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Karena R² biasa hanya bisa dihitung pada korelasi Spearman</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. R² adalah ukuran regresi OLS.</div></div></div>"
  },
  {
    "babId": "umum_06",
    "babCode": "KU 6",
    "babTitle": "Korelasi, Regresi & Angka Indeks",
    "sub": "UMUM",
    "id": "MU101",
    "topic": "Deteksi Autokorelasi (Durbin-Watson)",
    "stem": "Pada estimasi regresi data deret waktu (time series) 30 tahun, diperoleh nilai statistik Durbin-Watson (DW) = 0,62 (sangat mendekati 0). Indikasi kuat yang muncul pada residual model tersebut adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Tidak ada autokorelasi karena DW < 1"
      },
      {
        "key": "B",
        "text": "Autokorelasi positif yang kuat pada residual"
      },
      {
        "key": "C",
        "text": "Autokorelasi negatif yang kuat pada residual"
      },
      {
        "key": "D",
        "text": "Multikolinearitas sempurna antar variabel X"
      },
      {
        "key": "E",
        "text": "Residual berdistribusi seragam sempurna"
      }
    ],
    "answer": "B",
    "humanSummary": "Rentang Durbin-Watson adalah 0–4: mendekati 2 = bebas autokorelasi, mendekati 0 (< dL) = autokorelasi POSITIF, mendekati 4 = autokorelasi NEGATIF.",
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
                  "eq": "Skala DW: 0 (Autokorelasi +) ← 2 (Aman) → 4 (Autokorelasi −)",
                  "why": "DW = 0,62 sangat dekat ke 0"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "DW = 0,62 → Autokorelasi POSITIF kuat",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Autokorelasi positif yang kuat pada residual (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Deteksi Autokorelasi (Durb</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Rentang Durbin-Watson adalah 0–4: mendekati 2 = bebas autokorelasi, mendekati 0 (< dL) = autokorelasi POSITIF, mendekati 4 = autokorelasi NEGATIF.</div></div>"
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
                  "eq": "DW ≈ 2 aman; DW ≈ 0 = Autokorelasi POSITIF; DW ≈ 4 = Negatif -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Autokorelasi positif yang kuat pada residual",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Deteksi Autokorelasi (Durb</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Rentang Durbin-Watson adalah 0–4: mendekati 2 = bebas autokorelasi, mendekati 0 (< dL) = autokorelasi POSITIF, mendekati 4 = autokorelasi NEGATIF.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Tidak ada autokorelasi karena DW < 1</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Bebas autokorelasi terjadi saat DW mendekati 2.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Autokorelasi positif yang kuat pada residual</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. DW mendekati 0 menunjukkan autokorelasi positif kuat.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Autokorelasi negatif yang kuat pada residual</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Autokorelasi negatif terjadi saat DW mendekati 4.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Multikolinearitas sempurna antar variabel X</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Multikolinearitas dideteksi dengan VIF.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Residual berdistribusi seragam sempurna</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. DW menguji korelasi serial residual, bukan distribusi seragam.</div></div></div>"
  },
  {
    "babId": "umum_06",
    "babCode": "KU 6",
    "babTitle": "Korelasi, Regresi & Angka Indeks",
    "sub": "UMUM",
    "id": "MU102",
    "topic": "Dampak Heteroskedastisitas pada OLS",
    "stem": "Apabila model regresi OLS mengalami Heteroskedastisitas (ragam error tidak konstan), dampak matematis yang benar terhadap koefisien regresi β̂ adalah ...",
    "options": [
      {
        "key": "A",
        "text": "β̂ tetap tak bias (unbiased), tetapi tidak lagi efisien (bukan BLUE) dan Standard Error menjadi bias sehingga uji t/F tidak valid"
      },
      {
        "key": "B",
        "text": "β̂ menjadi sangat bias dan R² berubah menjadi negatif"
      },
      {
        "key": "C",
        "text": "Seluruh koefisien β̂ otomatis bernilai nol"
      },
      {
        "key": "D",
        "text": "Persamaan regresi tidak dapat dihitung sama sekali"
      },
      {
        "key": "E",
        "text": "Nilai VIF otomatis melonjak di atas 100"
      }
    ],
    "answer": "A",
    "humanSummary": "Pada Heteroskedastisitas, estimator OLS tetap tak bias dan konsisten, tetapi kehilangan sifat varians minimum (tidak efisien/bukan BLUE) dan SE klasik menjadi salah sehingga uji t/F menyesatkan (solusi: Robust SE / WLS).",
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
                  "eq": "Heteroskedastisitas: Var(ε_i) ≠ konstan",
                  "why": "Melanggar asumsi homoskedastisitas Gauss-Markov"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "β̂ tetap tak bias, tetapi tidak efisien & SE klasik bias (uji t/F tak valid)",
                  "why": "Solusi: White Robust Standard Error atau WLS"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "β̂ tetap tak bias (unbiased), tetapi tidak lagi efisien (bukan BLUE) dan Standard Error menjadi bias sehingga uji t/F tidak valid (Opsi A).",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Dampak Heteroskedastisitas</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada Heteroskedastisitas, estimator OLS tetap tak bias dan konsisten, tetapi kehilangan sifat varians minimum (tidak efisien/bukan BLUE) dan SE klasik menjadi salah sehingga uji t/F menyesatkan (solusi: Robust SE / WLS).</div></div>"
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
                  "eq": "Heteroskedastisitas = β̂ tetap tak bias, tapi tak efisien & SE/uji t tak valid -> A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi A — β̂ tetap tak bias (unbiased), tetapi tidak lagi efisien (bukan BLUE) dan Standard Error menjadi bias sehingga uji t/F tidak valid",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Dampak Heteroskedastisitas</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada Heteroskedastisitas, estimator OLS tetap tak bias dan konsisten, tetapi kehilangan sifat varians minimum (tidak efisien/bukan BLUE) dan SE klasik menjadi salah sehingga uji t/F menyesatkan (solusi: Robust SE / WLS).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>β̂ tetap tak bias (unbiased), tetapi tidak lagi efisien (bukan BLUE) dan Standard Error menjadi bias sehingga uji t/F tidak valid</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. OLS tetap unbiased, tetapi tidak efisien dan SE klasik menjadi bias.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>β̂ menjadi sangat bias dan R² berubah menjadi negatif</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Heteroskedastisitas tidak menyebabkan bias pada β̂.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Seluruh koefisien β̂ otomatis bernilai nol</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Koefisien tetap bisa bernilai tak nol.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Persamaan regresi tidak dapat dihitung sama sekali</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Rumus OLS tetap bisa dihitung.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Nilai VIF otomatis melonjak di atas 100</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. VIF mendeteksi multikolinearitas, bukan heteroskedastisitas.</div></div></div>"
  },
  {
    "babId": "umum_06",
    "babCode": "KU 6",
    "babTitle": "Korelasi, Regresi & Angka Indeks",
    "sub": "UMUM",
    "id": "MU103",
    "topic": "Hitung Indeks Harga Laspeyres",
    "stem": "Harga Beras naik dari Rp10.000 (Q₀ = 20 kg) menjadi Rp12.000 (Q₁ = 15 kg), sedangkan Gula naik dari Rp10.000 (Q₀ = 10 kg) menjadi Rp15.000 (Q₁ = 10 kg). Berapakah Indeks Harga Laspeyres (I_L)?",
    "options": [
      {
        "key": "A",
        "text": "120,0"
      },
      {
        "key": "B",
        "text": "125,0"
      },
      {
        "key": "C",
        "text": "130,0"
      },
      {
        "key": "D",
        "text": "132,0"
      },
      {
        "key": "E",
        "text": "135,0"
      }
    ],
    "answer": "C",
    "humanSummary": "Laspeyres menimbang dengan Q₀: Σ(P₁·Q₀) = 12.000(20) + 15.000(10) = 240.000 + 150.000 = 390.000; Σ(P₀·Q₀) = 10.000(20) + 10.000(10) = 300.000. I_L = (390.000/300.000)×100 = 130,0.",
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
                  "eq": "Bobot Laspeyres = Kuantitas Awal Q₀ (20 kg & 10 kg)",
                  "why": "Abaikan Q₁!"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Σ(P₀·Q₀) = 200.000 + 100.000 = 300.000",
                  "why": "Total belanja tahun dasar"
                },
                {
                  "eq": "Σ(P₁·Q₀) = 240.000 + 150.000 = 390.000 → I_L = 390/300 × 100 = 130,0",
                  "why": "Kunci Opsi C"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "130,0 (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Hitung Indeks Harga Laspey</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Laspeyres menimbang dengan Q₀: Σ(P₁·Q₀) = 12.000(20) + 15.000(10) = 240.000 + 150.000 = 390.000; Σ(P₀·Q₀) = 10.000(20) + 10.000(10) = 300.000. I_L = (390.000/300.000)×100 = 130,0.</div></div>"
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
                  "eq": "Pakai Q₀: (240rb+150rb)/(200rb+100rb) × 100 = 390/300 × 100 = 130 -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — 130,0",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Hitung Indeks Harga Laspey</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Laspeyres menimbang dengan Q₀: Σ(P₁·Q₀) = 12.000(20) + 15.000(10) = 240.000 + 150.000 = 390.000; Σ(P₀·Q₀) = 10.000(20) + 10.000(10) = 300.000. I_L = (390.000/300.000)×100 = 130,0.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>120,0</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 120 hanya kenaikan Beras saja.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>125,0</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Pembagian keliru.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>130,0</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. (390.000 ÷ 300.000) × 100 = 130,0.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>132,0</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 132 memakai bobot Q₁ (Paasche = 330/250 × 100 = 132)!</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>135,0</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Rata-rata sederhana (120+150)/2 = 135 bukan Laspeyres.</div></div></div>"
  },
  {
    "babId": "umum_06",
    "babCode": "KU 6",
    "babTitle": "Korelasi, Regresi & Angka Indeks",
    "sub": "UMUM",
    "id": "MU104",
    "topic": "Korelasi Pearson vs Korelasi Non-Linear",
    "stem": "Dua variabel X dan Y memiliki hubungan kuadratik sempurna berbentuk huruf U simetris (Y = X² untuk X dari −5 hingga +5). Nilai koefisien korelasi Pearson (r) antara X dan Y akan mendekati ...",
    "options": [
      {
        "key": "A",
        "text": "+1,00"
      },
      {
        "key": "B",
        "text": "−1,00"
      },
      {
        "key": "C",
        "text": "0,00"
      },
      {
        "key": "D",
        "text": "+0,50"
      },
      {
        "key": "E",
        "text": "−0,50"
      }
    ],
    "answer": "C",
    "humanSummary": "Korelasi Pearson (r) hanya mengukur kekuatan hubungan LINEAR (garis lurus). Hubungan melengkung simetris seperti huruf U (Y = X²) menghasilkan r = 0 meski hubungan fungsionalnya kuat!",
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
                  "eq": "Y = X² simetris kiri (−) dan kanan (+) → saling meniadakan secara linear",
                  "why": "Pearson hanya menangkap garis lurus"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Korelasi Pearson (r) ≈ 0,00 walau X dan Y berhubungan pasti non-linear",
                  "why": "Kunci Opsi C"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "0,00 (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Korelasi Pearson vs Korela</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Korelasi Pearson (r) hanya mengukur kekuatan hubungan LINEAR (garis lurus). Hubungan melengkung simetris seperti huruf U (Y = X²) menghasilkan r = 0 meski hubungan fungsionalnya kuat!</div></div>"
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
                  "eq": "Pearson r hanya ukur garis LURUS → parabola simetris Y=X² punya r = 0 -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — 0,00",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Korelasi Pearson vs Korela</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Korelasi Pearson (r) hanya mengukur kekuatan hubungan LINEAR (garis lurus). Hubungan melengkung simetris seperti huruf U (Y = X²) menghasilkan r = 0 meski hubungan fungsionalnya kuat!</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>+1,00</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. +1,00 hanya untuk hubungan garis lurus naik sempurna.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>−1,00</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. −1,00 hanya untuk hubungan garis lurus turun sempurna.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>0,00</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Hubungan kuadratik simetris menghasilkan korelasi linear Pearson = 0.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>+0,50</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Sisi kiri negatif dan kanan positif saling meniadakan tepat ke 0.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>−0,50</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tidak bernilai −0,50.</div></div></div>"
  },
  {
    "babId": "umum_06",
    "babCode": "KU 6",
    "babTitle": "Korelasi, Regresi & Angka Indeks",
    "sub": "UMUM",
    "id": "MU105",
    "topic": "Mengapa Laspeyres Cenderung Overestimate Inflasi",
    "stem": "Secara teori ekonomi indeks harga, Indeks Laspeyres cenderung melebih-lebihkan (overestimate) kenaikan biaya hidup masyarakat dibandingkan indeks biaya hidup sejati karena ...",
    "options": [
      {
        "key": "A",
        "text": "Memakai kuantitas periode berjalan Q_t yang terlalu besar"
      },
      {
        "key": "B",
        "text": "Mengabaikan efek substitusi konsumen (konsumen cenderung beralih ke barang lebih murah saat harga suatu barang melonjak, sementara Laspeyres menahan bobot Q₀ tetap)"
      },
      {
        "key": "C",
        "text": "Menghilangkan kelompok makanan dari perhitungan"
      },
      {
        "key": "D",
        "text": "Selalu membagi indeks dengan 100 secara keliru"
      },
      {
        "key": "E",
        "text": "Hanya menghitung barang-barang yang harganya turun"
      }
    ],
    "answer": "B",
    "humanSummary": "Karena Laspeyres mengunci keranjang kuantitas awal (Q₀) tetap konstan, ia mengabaikan perilaku konsumen yang mengganti barang mahal dengan barang substitusi lebih murah (substitution bias → overestimate).",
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
                  "eq": "Laspeyres mengunci bobot Q₀ (tahun dasar)",
                  "why": "Tidak mencerminkan pergeseran belanja konsumen"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Mengabaikan efek substitusi konsumen → cenderung overestimate kenaikan biaya hidup",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Mengabaikan efek substitusi konsumen (konsumen cenderung beralih ke barang lebih murah saat harga suatu barang melonjak, sementara Laspeyres menahan bobot Q₀ tetap) (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Mengapa Laspeyres Cenderun</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Karena Laspeyres mengunci keranjang kuantitas awal (Q₀) tetap konstan, ia mengabaikan perilaku konsumen yang mengganti barang mahal dengan barang substitusi lebih murah (substitution bias → overestimate).</div></div>"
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
                  "eq": "Laspeyres kunci Q₀ = abaikan substitusi konsumen → overestimate -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Mengabaikan efek substitusi konsumen (konsumen cenderung beralih ke barang lebih murah saat harga suatu barang melonjak, sementara Laspeyres menahan bobot Q₀ tetap)",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KU 6</div><div class='vblock-sub'>Mengapa Laspeyres Cenderun</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Karena Laspeyres mengunci keranjang kuantitas awal (Q₀) tetap konstan, ia mengabaikan perilaku konsumen yang mengganti barang mahal dengan barang substitusi lebih murah (substitution bias → overestimate).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Memakai kuantitas periode berjalan Q_t yang terlalu besar</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Memakai Q_t adalah Paasche (cenderung underestimate).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Mengabaikan efek substitusi konsumen (konsumen cenderung beralih ke barang lebih murah saat harga suatu barang melonjak, sementara Laspeyres menahan bobot Q₀ tetap)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Penguncian bobot Q₀ mengabaikan substitution bias sehingga overestimate.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Menghilangkan kelompok makanan dari perhitungan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Makanan justru bobot utama IHK.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Selalu membagi indeks dengan 100 secara keliru</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Faktor 100 adalah normalisasi tahun dasar.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Hanya menghitung barang-barang yang harganya turun</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Semua komoditas paket tetap dihitung.</div></div></div>"
  }
]);
