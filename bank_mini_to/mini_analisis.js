window.SKB_STAT_MINI_BANK_REGISTER("ANALISIS", [
  {
    "babId": "analisis_01",
    "babCode": "KK 5",
    "babTitle": "Indikator Makroekonomi Resmi BPS: IHK/Inflasi & PDB/PDRB",
    "sub": "ANALISIS",
    "id": "MA01",
    "topic": "Menghitung Inflasi m-to-m dan y-on-y",
    "stem": "Data IHK Kota H (2022=100) tercatat sebagai berikut: <b>April 2025 = 100,00</b>; <b>Maret 2026 = 104,00</b>; dan <b>April 2026 = 104,52</b>. Besarnya laju inflasi <b>m-to-m</b> dan <b>y-on-y</b> pada April 2026 berturut-turut adalah...",
    "options": [
      {
        "key": "A",
        "text": "0,50% (m-to-m) dan 4,52% (y-on-y)"
      },
      {
        "key": "B",
        "text": "0,52% (m-to-m) dan 4,52% (y-on-y)"
      },
      {
        "key": "C",
        "text": "4,52% (m-to-m) dan 0,50% (y-on-y)"
      },
      {
        "key": "D",
        "text": "0,50% (m-to-m) dan 4,00% (y-on-y)"
      },
      {
        "key": "E",
        "text": "0,52% (m-to-m) dan 4,34% (y-on-y)"
      }
    ],
    "answer": "A",
    "humanSummary": "m-to-m = (104,52−104,00)/104,00 × 100% = 0,52/104 = 0,50%; y-on-y = (104,52−100,00)/100,00 × 100% = 4,52%.",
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
                  "eq": "IHK Apr 2026 = 104,52; Mar 2026 = 104,00; Apr 2025 = 100,00",
                  "why": "Identifikasi bulan berjalan & dua pembanding"
                },
                {
                  "eq": "m-to-m = (IHK_Apr26 − IHK_Mar26) / IHK_Mar26 × 100%",
                  "why": "Pembanding bulan tepat sebelumnya (104,00)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "m-to-m = (104,52 − 104,00) / 104,00 × 100% = 0,52 / 104 × 100% = 0,50%",
                  "why": "Perhatikan 52 / 104 = 0,5 → tepat 0,50%!"
                },
                {
                  "eq": "y-on-y = (104,52 − 100,00) / 100,00 × 100% = 4,52%",
                  "why": "Penyebut 100,00 sehingga langsung 4,52%"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Inflasi m-to-m = 0,50% dan inflasi y-on-y = 4,52%.",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Menghitung Inflasi m-to-</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>m-to-m = (104,52−104,00)/104,00 × 100% = 0,52/104 = 0,50%; y-on-y = (104,52−100,00)/100,00 × 100% = 4,52%.</div></div>"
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
                  "eq": "0,52 / 104 = 0,50% (jangan berhenti di selisih 0,52!); y-on-y basis 100 = 4,52% → Opsi A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Inflasi m-to-m = 0,50% dan inflasi y-on-y = 4,52%.",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Menghitung Inflasi m-to-</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>m-to-m = (104,52−104,00)/104,00 × 100% = 0,52/104 = 0,50%; y-on-y = (104,52−100,00)/100,00 × 100% = 4,52%.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>0,50% (m-to-m) dan 4,52% (y-on-y)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; 0,52/104 = 0,50% (m-to-m) dan 4,52/100 = 4,52% (y-on-y).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>0,52% (m-to-m) dan 4,52% (y-on-y)</div></div><div class='text-xs text-[var(--muted-foreground)]'>0,52% keliru tidak membagi selisih 0,52 dengan penyebut 104,00.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>4,52% (m-to-m) dan 0,50% (y-on-y)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Terbalik antara m-to-m dan y-on-y.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>0,50% (m-to-m) dan 4,00% (y-on-y)</div></div><div class='text-xs text-[var(--muted-foreground)]'>4,00% adalah inflasi y-on-y Maret 2026 terhadap 100, bukan April 2026.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>0,52% (m-to-m) dan 4,34% (y-on-y)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah hitung pada kedua metrik.</div></div></div>"
  },
  {
    "babId": "analisis_01",
    "babCode": "KK 5",
    "babTitle": "Indikator Makroekonomi Resmi BPS: IHK/Inflasi & PDB/PDRB",
    "sub": "ANALISIS",
    "id": "MA02",
    "topic": "Menghitung PDB Pendekatan Pengeluaran (Termasuk Inventori Negatif)",
    "stem": "Diketahui data komponen pengeluaran Negara K pada tahun 2025 (dalam triliun Rp): Konsumsi Rumah Tangga = <b>600</b>; Konsumsi LNPRT = <b>20</b>; Konsumsi Pemerintah = <b>120</b>; Pembentukan Modal Tetap Bruto (PMTB) = <b>280</b>; Perubahan Inventori = <b>−10</b>; Ekspor Barang & Jasa = <b>240</b>; dan Impor Barang & Jasa = <b>210</b>. Besarnya PDB Negara K menurut pendekatan pengeluaran adalah...",
    "options": [
      {
        "key": "A",
        "text": "Rp 1.060 triliun"
      },
      {
        "key": "B",
        "text": "Rp 1.040 triliun"
      },
      {
        "key": "C",
        "text": "Rp 1.460 triliun"
      },
      {
        "key": "D",
        "text": "Rp 1.020 triliun"
      },
      {
        "key": "E",
        "text": "Rp 1.050 triliun"
      }
    ],
    "answer": "B",
    "humanSummary": "PDB = (600 + 20) + 120 + (280 − 10) + (240 − 210) = 620 + 120 + 270 + 30 = Rp 1.040 triliun.",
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
                  "eq": "Rumus: PDB = (C_RT + C_LNPRT) + G + (PMTB + ΔInventori) + (X − M)",
                  "why": "Perubahan inventori negatif tetap dijumlahkan sesuai tandanya (−10)"
                },
                {
                  "eq": "Total Konsumsi (C+LNPRT) = 600 + 20 = 620; G = 120",
                  "why": "Subtotal konsumsi domestik = 740"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Total Investasi (I) = PMTB (280) + ΔInventori (−10) = 270",
                  "why": "Inventori berkurang berarti barang stok tahun lalu terjual"
                },
                {
                  "eq": "Ekspor Neto (X − M) = 240 − 210 = +30 ⇒ PDB = 740 + 270 + 30 = 1.040 triliun",
                  "why": "Cek jumlah akhir tepat 1.040"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "PDB Negara K sebesar Rp 1.040 triliun.",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Menghitung PDB Pendekata</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>PDB = (600 + 20) + 120 + (280 − 10) + (240 − 210) = 620 + 120 + 270 + 30 = Rp 1.040 triliun.</div></div>"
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
                  "eq": "600+20+120+280−10+(240−210) = 1.040 triliun → Opsi B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "PDB Negara K sebesar Rp 1.040 triliun.",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Menghitung PDB Pendekata</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>PDB = (600 + 20) + 120 + (280 − 10) + (240 − 210) = 620 + 120 + 270 + 30 = Rp 1.040 triliun.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Rp 1.060 triliun</div></div><div class='text-xs text-[var(--muted-foreground)]'>1.060 keliru menambahkan inventori (+10 alih-alih −10).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Rp 1.040 triliun</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; seluruh komponen (LNPRT, inventori negatif, dan ekspor neto) dihitung presisi.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Rp 1.460 triliun</div></div><div class='text-xs text-[var(--muted-foreground)]'>1.460 keliru menambahkan impor (+210) bukannya mengurangkan (−210).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Rp 1.020 triliun</div></div><div class='text-xs text-[var(--muted-foreground)]'>1.020 melewatkan komponen Konsumsi LNPRT (20).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Rp 1.050 triliun</div></div><div class='text-xs text-[var(--muted-foreground)]'>1.050 mengabaikan Perubahan Inventori (−10).</div></div></div>"
  },
  {
    "babId": "analisis_01",
    "babCode": "KK 5",
    "babTitle": "Indikator Makroekonomi Resmi BPS: IHK/Inflasi & PDB/PDRB",
    "sub": "ANALISIS",
    "id": "MA03",
    "topic": "Perbedaan Batas Wilayah PDB vs Batas Kewarganegaraan PNB (GNP)",
    "stem": "Sebuah pabrik baterai milik investor asal Korea Selatan beroperasi di Jawa Barat dan menghasilkan Nilai Tambah Bruto sebesar <b>Rp 15 triliun</b> dalam setahun, sedangkan pekerja migran berkewarganegaraan Indonesia yang bekerja di Jepang mengirimkan/menghasilkan pendapatan faktor sebesar <b>Rp 4 triliun</b>. Pencatatan yang tepat dalam neraca nasional Indonesia adalah...",
    "options": [
      {
        "key": "A",
        "text": "Keduanya masuk PDB Indonesia sekaligus masuk PNB Indonesia"
      },
      {
        "key": "B",
        "text": "Hanya pendapatan pekerja migran (Rp 4 triliun) yang masuk PDB Indonesia"
      },
      {
        "key": "C",
        "text": "Output pabrik di Jawa Barat (Rp 15 triliun) masuk PDB Indonesia, sedangkan pendapatan pekerja migran WNI di Jepang (Rp 4 triliun) tidak masuk PDB Indonesia melainkan masuk PNB (GNP) Indonesia"
      },
      {
        "key": "D",
        "text": "Output pabrik di Jawa Barat masuk PDB Korea Selatan dan tidak dihitung dalam PDB Indonesia"
      },
      {
        "key": "E",
        "text": "Keduanya dikeluarkan dari PDB maupun PNB Indonesia karena melibatkan lintas negara"
      }
    ],
    "answer": "C",
    "humanSummary": "PDB menganut asas wilayah geografis (domestik): pabrik asing di Jawa Barat masuk PDB Indonesia. PNB (GNP) menganut asas kewarganegaraan/residensi: pendapatan WNI di luar negeri masuk PNB Indonesia, bukan PDB Indonesia.",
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
                  "eq": "Asas PDB = Domestik (batas wilayah geografis Indonesia)",
                  "why": "Siapa pun produsennya, asal berproduksi di wilayah Indonesia → masuk PDB Indonesia"
                },
                {
                  "eq": "Asas PNB (GNP) = PDB + Pendapatan Faktor Neto dari Luar Negeri",
                  "why": "Pendapatan warga negara Indonesia di LN menambah PNB (bukan PDB)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Pabrik Korsel di Jawa Barat (Rp 15 T) → berlokasi di wilayah Indonesia → MASUK PDB Indonesia",
                  "why": "Laba yang direpatriasi ke Korsel nanti dikurangkan saat menghitung PNB Indonesia"
                },
                {
                  "eq": "Pekerja migran WNI di Jepang (Rp 4 T) → berlokasi di Jepang → TIDAK masuk PDB Indonesia, tetapi MASUK PNB Indonesia",
                  "why": "Tepat sesuai definisi SNA/BPS"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Pabrik di Jawa Barat masuk PDB Indonesia, sedangkan pendapatan WNI di Jepang masuk PNB Indonesia (bukan PDB).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Perbedaan Batas Wilayah </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>PDB menganut asas wilayah geografis (domestik): pabrik asing di Jawa Barat masuk PDB Indonesia. PNB (GNP) menganut asas kewarganegaraan/residensi: pendapatan WNI di luar negeri masuk PNB Indonesia, bukan PDB Indonesia.</div></div>"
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
                  "eq": "Ingat huruf tengahnya: P-D-B = Domestik (wilayah); P-N-B = Nasional (warga negara) → Opsi C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Pabrik di Jawa Barat masuk PDB Indonesia, sedangkan pendapatan WNI di Jepang masuk PNB Indonesia (bukan PDB).",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Perbedaan Batas Wilayah </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>PDB menganut asas wilayah geografis (domestik): pabrik asing di Jawa Barat masuk PDB Indonesia. PNB (GNP) menganut asas kewarganegaraan/residensi: pendapatan WNI di luar negeri masuk PNB Indonesia, bukan PDB Indonesia.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Keduanya masuk PDB Indonesia sekaligus masuk PNB Indonesia</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; produksi di Jepang tidak masuk PDB Indonesia.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Hanya pendapatan pekerja migran (Rp 4 triliun) yang masuk PDB Indonesia</div></div><div class='text-xs text-[var(--muted-foreground)]'>Terbalik total antara konsep PDB dan PNB.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Output pabrik di Jawa Barat (Rp 15 triliun) masuk PDB Indonesia, sedangkan pendapatan pekerja migran WNI di Jepang (Rp 4 triliun) tidak masuk PDB Indonesia melainkan masuk PNB (GNP) Indonesia</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; tepat memisahkan asas teritorial (PDB) dan asas nasionalitas (PNB).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Output pabrik di Jawa Barat masuk PDB Korea Selatan dan tidak dihitung dalam PDB Indonesia</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; nilai tambah yang tercipta di Jawa Barat tercatat pada PDB Indonesia.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Keduanya dikeluarkan dari PDB maupun PNB Indonesia karena melibatkan lintas negara</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; keduanya dicatat pada pos neraca nasional yang sesuai.</div></div></div>"
  },
  {
    "babId": "analisis_01",
    "babCode": "KK 5",
    "babTitle": "Indikator Makroekonomi Resmi BPS: IHK/Inflasi & PDB/PDRB",
    "sub": "ANALISIS",
    "id": "MA04",
    "topic": "Identifikasi Komponen Inflasi Inti (Core Inflation)",
    "stem": "Pada rilis BRS Inflasi suatu bulan, tiga komoditas yang mencatat kenaikan harga merata dan persisten di 150 kabupaten/kota adalah <b>emas perhiasan</b>, <b>biaya sewa/kontrak rumah</b>, dan <b>uang kuliah akademi/perguruan tinggi</b>. Dalam disagregasi inflasi BPS, ketiganya termasuk dalam komponen...",
    "options": [
      {
        "key": "A",
        "text": "Harga Diatur Pemerintah (Administered Prices)"
      },
      {
        "key": "B",
        "text": "Harga Bergejolak (Volatile Food)"
      },
      {
        "key": "C",
        "text": "Inflasi Deflator PDB"
      },
      {
        "key": "D",
        "text": "Inflasi Inti (Core Inflation)"
      },
      {
        "key": "E",
        "text": "Inflasi Komponen Energi"
      }
    ],
    "answer": "D",
    "humanSummary": "Emas perhiasan, sewa rumah, dan biaya pendidikan mencerminkan tekanan fundamental persisten (permintaan-penawaran, ekspektasi, dan faktor eksternal) sehingga masuk komponen Inflasi Inti (Core Inflation).",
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
                  "eq": "Komoditas: emas perhiasan, sewa rumah, uang kuliah",
                  "why": "Bukan pangan segar yang bergantung cuaca (bukan Volatile Food)"
                },
                {
                  "eq": "Bukan tarif utilitas/subsidi regulasi pemerintah (bukan Administered Prices)",
                  "why": "Mencerminkan interaksi pasar fundamental dan ekspektasi"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Dalam disagregasi BPS: Inflasi Inti = IHK setelah mengeluarkan komponen Volatile Food dan Administered Prices",
                  "why": "Ketiga komoditas tersebut merupakan pendorong klasik Inflasi Inti Indonesia"
                },
                {
                  "eq": "Relevansi kebijakan: Inflasi Inti menjadi rujukan utama kebijakan suku bunga Bank Indonesia",
                  "why": "Konsisten dengan kerangka moneter"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "Ketiga komoditas tersebut masuk komponen Inflasi Inti (Core Inflation).",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Identifikasi Komponen In</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Emas perhiasan, sewa rumah, dan biaya pendidikan mencerminkan tekanan fundamental persisten (permintaan-penawaran, ekspektasi, dan faktor eksternal) sehingga masuk komponen Inflasi Inti (Core Inflation).</div></div>"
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
                  "eq": "Bukan pangan musiman (Volatile) & bukan tarif pemerintah (Administered) → pasti Inflasi Inti (Core) = Opsi D.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Ketiga komoditas tersebut masuk komponen Inflasi Inti (Core Inflation).",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Identifikasi Komponen In</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Emas perhiasan, sewa rumah, dan biaya pendidikan mencerminkan tekanan fundamental persisten (permintaan-penawaran, ekspektasi, dan faktor eksternal) sehingga masuk komponen Inflasi Inti (Core Inflation).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Harga Diatur Pemerintah (Administered Prices)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Administered Prices meliputi BBM subsidi, tarif listrik, PAM, cukai rokok, dan angkutan umum regulasi.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Harga Bergejolak (Volatile Food)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Volatile Food meliputi bahan makanan segar seperti beras, cabai, bawang, daging ayam, dan telur.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Inflasi Deflator PDB</div></div><div class='text-xs text-[var(--muted-foreground)]'>Deflator PDB adalah indeks harga output domestik, bukan sub-komponen IHK.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Inflasi Inti (Core Inflation)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; emas perhiasan, sewa rumah, dan biaya pendidikan adalah contoh khas komponen Inflasi Inti BPS.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Inflasi Komponen Energi</div></div><div class='text-xs text-[var(--muted-foreground)]'>Bukan nama salah satu dari 3 komponen disagregasi resmi IHK BPS.</div></div></div>"
  },
  {
    "babId": "analisis_01",
    "babCode": "KK 5",
    "babTitle": "Indikator Makroekonomi Resmi BPS: IHK/Inflasi & PDB/PDRB",
    "sub": "ANALISIS",
    "id": "MA05",
    "topic": "Menghitung PDB ADHK dari PDB ADHB dan Indeks Implisit (Deflator)",
    "stem": "Diketahui pada suatu tahun nilai PDB Atas Dasar Harga Berlaku (ADHB) Provinsi S sebesar <b>Rp 3.120 triliun</b> dan Indeks Implisit (Deflator PDB) tercatat sebesar <b>130,00</b>. Besarnya PDB Atas Dasar Harga Konstan (ADHK) Provinsi S adalah...",
    "options": [
      {
        "key": "A",
        "text": "Rp 4.056 triliun"
      },
      {
        "key": "B",
        "text": "Rp 2.990 triliun"
      },
      {
        "key": "C",
        "text": "Rp 2.500 triliun"
      },
      {
        "key": "D",
        "text": "Rp 2.600 triliun"
      },
      {
        "key": "E",
        "text": "Rp 2.400 triliun"
      }
    ],
    "answer": "E",
    "humanSummary": "Dari Deflator = (ADHB / ADHK) × 100, diperoleh ADHK = (ADHB / Deflator) × 100 = (3.120 / 130) × 100 = 24 × 100 = Rp 2.400 triliun.",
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
                  "eq": "Deflator = (PDB_ADHB / PDB_ADHK) × 100 = 130,00",
                  "why": "Balikkan rumus untuk mencari PDB_ADHK"
                },
                {
                  "eq": "PDB_ADHK = (PDB_ADHB / Deflator) × 100",
                  "why": "Proses mengdeflasikan nilai nominal menjadi nilai riil"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "PDB_ADHK = (3.120 / 130) × 100 = (312 / 13) × 100",
                  "why": "Hitung 312 ÷ 13: 13 × 20 = 260, sisa 52; 52 ÷ 13 = 4 ⇒ hasil 24"
                },
                {
                  "eq": "PDB_ADHK = 24 × 100 = Rp 2.400 triliun",
                  "why": "Cek balik: 2.400 × 1,30 = 3.120 (eksak!)"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi E",
              "color": "green",
              "lines": [
                {
                  "eq": "PDB Atas Dasar Harga Konstan (ADHK) Provinsi S sebesar Rp 2.400 triliun.",
                  "why": "Kunci sahih: Opsi E"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Menghitung PDB ADHK dari</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Dari Deflator = (ADHB / ADHK) × 100, diperoleh ADHK = (ADHB / Deflator) × 100 = (3.120 / 130) × 100 = 24 × 100 = Rp 2.400 triliun.</div></div>"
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
                  "eq": "3.120 / 1,3 = 31.200 / 13 = 2.400 triliun → Opsi E.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "PDB Atas Dasar Harga Konstan (ADHK) Provinsi S sebesar Rp 2.400 triliun.",
                  "why": "Opsi E ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Menghitung PDB ADHK dari</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Dari Deflator = (ADHB / ADHK) × 100, diperoleh ADHK = (ADHB / Deflator) × 100 = (3.120 / 130) × 100 = 24 × 100 = Rp 2.400 triliun.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Rp 4.056 triliun</div></div><div class='text-xs text-[var(--muted-foreground)]'>4.056 keliru mengalikan ADHB × 1,30 (padahal ADHK harus lebih kecil dari ADHB saat deflator > 100).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Rp 2.990 triliun</div></div><div class='text-xs text-[var(--muted-foreground)]'>2.990 keliru mengurangkan 3.120 − 130.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Rp 2.500 triliun</div></div><div class='text-xs text-[var(--muted-foreground)]'>2.500 × 1,30 = 3.250 (tidak cocok dengan 3.120).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Rp 2.600 triliun</div></div><div class='text-xs text-[var(--muted-foreground)]'>2.600 × 1,30 = 3.380 (tidak cocok dengan 3.120).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>E &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Rp 2.400 triliun</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; 3.120 / 1,30 = Rp 2.400 triliun.</div></div></div>"
  },
  {
    "babId": "analisis_01",
    "babCode": "KK 5",
    "babTitle": "Indikator Makroekonomi Resmi BPS: IHK/Inflasi & PDB/PDRB",
    "sub": "ANALISIS",
    "id": "MA06",
    "topic": "Pengecualian dalam Penghitungan PDB: Barang Bekas & Transfer Tunai",
    "stem": "Pada tahun 2025 terjadi dua transaksi di dalam negeri: (1) Budi menjual mobil bekas keluaran 2021 seharga <b>Rp 180 juta</b> melalui diler perantara yang memungut komisi jasa <b>Rp 5 juta</b>; dan (2) Pemerintah menyalurkan bantuan langsung tunai (BLT) sebesar <b>Rp 20 triliun</b> kepada keluarga miskin. Pencatatan yang benar ke dalam PDB tahun 2025 adalah...",
    "options": [
      {
        "key": "A",
        "text": "Hanya komisi jasa perantara (Rp 5 juta) yang masuk PDB 2025; harga jual mobil bekas (Rp 180 juta) dan transfer tunai BLT (Rp 20 triliun) tidak langsung masuk PDB"
      },
      {
        "key": "B",
        "text": "Seluruh Rp 180 juta, Rp 5 juta, dan Rp 20 triliun langsung dijumlahkan ke PDB 2025"
      },
      {
        "key": "C",
        "text": "Harga mobil bekas (Rp 180 juta) masuk PDB 2025, sedangkan komisi jasa (Rp 5 juta) tidak masuk"
      },
      {
        "key": "D",
        "text": "Bantuan tunai BLT (Rp 20 triliun) langsung dihitung sebagai Konsumsi Pemerintah (G) dalam PDB 2025"
      },
      {
        "key": "E",
        "text": "Tidak ada satu pun dari kedua transaksi tersebut (termasuk komisi Rp 5 juta) yang masuk PDB 2025"
      }
    ],
    "answer": "A",
    "humanSummary": "Mobil bekas 2021 sudah dihitung pada PDB tahun 2021 sehingga tidak dihitung lagi (hanya jasa perantara baru Rp 5 juta yang merupakan nilai tambah tahun 2025), sedangkan BLT adalah transfer tanpa balas jasa produksi sehingga tidak masuk pos G (baru masuk C ketika dibelanjakan penerima).",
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
                  "eq": "Transaksi barang bekas: hanya perpindahan kepemilikan, BUKAN produksi baru tahun 2025",
                  "why": "Namun jasa makelar/diler Rp 5 juta adalah jasa baru tahun 2025 → MASUK PDB!"
                },
                {
                  "eq": "Transfer tunai pemerintah (BLT/pensiun): tidak ada imbalan produksi barang/jasa langsung",
                  "why": "Tidak masuk pos Konsumsi Pemerintah (G) agar tidak double counting saat penerima membelanjakannya di pos C"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Kontribusi ke PDB 2025 dari transaksi (1) = Rp 5 juta saja",
                  "why": "Menghindari double counting produksi tahun 2021"
                },
                {
                  "eq": "Kontribusi langsung ke pos G dari BLT = Rp 0 (efeknya tercatat di pos C saat rumah tangga membelanjakan uang BLT untuk barang/jasa baru)",
                  "why": "Kaidah baku System of National Accounts (SNA)"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Hanya komisi jasa diler Rp 5 juta yang masuk PDB 2025; harga mobil bekas dan transfer BLT tidak dihitung langsung.",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Pengecualian dalam Pengh</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Mobil bekas 2021 sudah dihitung pada PDB tahun 2021 sehingga tidak dihitung lagi (hanya jasa perantara baru Rp 5 juta yang merupakan nilai tambah tahun 2025), sedangkan BLT adalah transfer tanpa balas jasa produksi sehingga tidak masuk pos G (baru masuk C ketika dibelanjakan penerima).</div></div>"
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
                  "eq": "Barang bekas = sudah dihitung dulu (kecuali komisi jasanya!); BLT = transfer bukan belanja barang/jasa → Opsi A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Hanya komisi jasa diler Rp 5 juta yang masuk PDB 2025; harga mobil bekas dan transfer BLT tidak dihitung langsung.",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Pengecualian dalam Pengh</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Mobil bekas 2021 sudah dihitung pada PDB tahun 2021 sehingga tidak dihitung lagi (hanya jasa perantara baru Rp 5 juta yang merupakan nilai tambah tahun 2025), sedangkan BLT adalah transfer tanpa balas jasa produksi sehingga tidak masuk pos G (baru masuk C ketika dibelanjakan penerima).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Hanya komisi jasa perantara (Rp 5 juta) yang masuk PDB 2025; harga jual mobil bekas (Rp 180 juta) dan transfer tunai BLT (Rp 20 triliun) tidak langsung masuk PDB</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; tepat menerapkan kaidah SNA tentang barang bekas, jasa perantara, dan transfer pemerintah.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Seluruh Rp 180 juta, Rp 5 juta, dan Rp 20 triliun langsung dijumlahkan ke PDB 2025</div></div><div class='text-xs text-[var(--muted-foreground)]'>Melanggar prinsip produksi periode berjalan (double counting mobil 2021 & transfer BLT).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Harga mobil bekas (Rp 180 juta) masuk PDB 2025, sedangkan komisi jasa (Rp 5 juta) tidak masuk</div></div><div class='text-xs text-[var(--muted-foreground)]'>Terbalik total antara harga barang bekas dan jasa perantara baru.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Bantuan tunai BLT (Rp 20 triliun) langsung dihitung sebagai Konsumsi Pemerintah (G) dalam PDB 2025</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; transfer tunai (BLT) bukan bagian dari pengeluaran konsumsi pemerintah (G).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Tidak ada satu pun dari kedua transaksi tersebut (termasuk komisi Rp 5 juta) yang masuk PDB 2025</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; jasa perantara diler Rp 5 juta merupakan nilai tambah jasa baru tahun 2025.</div></div></div>"
  },
  {
    "babId": "analisis_01",
    "babCode": "KK 5",
    "babTitle": "Indikator Makroekonomi Resmi BPS: IHK/Inflasi & PDB/PDRB",
    "sub": "ANALISIS",
    "id": "MA07",
    "topic": "Menghitung Andil Inflasi Kelompok yang Hilang dari Total Inflasi",
    "stem": "Pada suatu bulan, inflasi total suatu kota tercatat sebesar <b>+0,25%</b>. Diketahui bahwa jumlah andil inflasi dari 10 kelompok pengeluaran COICOP selain kelompok Transportasi mencapai <b>+0,40%</b>. Dapat disimpulkan bahwa pada bulan tersebut kelompok Transportasi mengalami...",
    "options": [
      {
        "key": "A",
        "text": "Inflasi dengan andil sebesar +0,15%"
      },
      {
        "key": "B",
        "text": "Deflasi dengan andil sebesar −0,15% yang menahan laju inflasi total"
      },
      {
        "key": "C",
        "text": "Inflasi dengan andil sebesar +0,65%"
      },
      {
        "key": "D",
        "text": "Deflasi dengan andil sebesar −0,40%"
      },
      {
        "key": "E",
        "text": "Stagnasi harga dengan andil 0,00%"
      }
    ],
    "answer": "B",
    "humanSummary": "Karena Inflasi Total = Σ Andil semua 11 kelompok, maka Andil Transportasi = 0,25% − 0,40% = −0,15% (deflasi yang meredam inflasi total).",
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
                  "eq": "Identitas baku: Inflasi Total = Σ Andil_i (untuk seluruh 11 kelompok COICOP)",
                  "why": "+0,25% = (+0,40%) + Andil_Transportasi"
                },
                {
                  "eq": "Pindah ruas: Andil_Transportasi = +0,25% − 0,40%",
                  "why": "Hasil bernilai negatif"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Andil_Transportasi = −0,15%",
                  "why": "Tanda negatif berarti kelompok Transportasi mengalami DEFLASI"
                },
                {
                  "eq": "Peran analitis: tanpa deflasi transportasi, inflasi kota akan mencapai +0,40%",
                  "why": "Deflasi transportasi menahan inflasi turun ke +0,25%"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Kelompok Transportasi mengalami deflasi dengan andil −0,15%.",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Menghitung Andil Inflasi</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Karena Inflasi Total = Σ Andil semua 11 kelompok, maka Andil Transportasi = 0,25% − 0,40% = −0,15% (deflasi yang meredam inflasi total).</div></div>"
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
                  "eq": "Total (0,25%) = Lainnya (0,40%) + Transportasi → Transportasi = −0,15% (deflasi) = Opsi B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kelompok Transportasi mengalami deflasi dengan andil −0,15%.",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Menghitung Andil Inflasi</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Karena Inflasi Total = Σ Andil semua 11 kelompok, maka Andil Transportasi = 0,25% − 0,40% = −0,15% (deflasi yang meredam inflasi total).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Inflasi dengan andil sebesar +0,15%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tanda salah; jika +0,15% maka inflasi total menjadi +0,55%.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Deflasi dengan andil sebesar −0,15% yang menahan laju inflasi total</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; 0,40% + (−0,15%) = +0,25% tepat.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Inflasi dengan andil sebesar +0,65%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah menjumlahkan 0,40% + 0,25% = 0,65%.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Deflasi dengan andil sebesar −0,40%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Jika −0,40% maka inflasi total menjadi 0,00%.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Stagnasi harga dengan andil 0,00%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Jika 0,00% maka inflasi total tetap +0,40%.</div></div></div>"
  },
  {
    "babId": "analisis_01",
    "babCode": "KK 5",
    "babTitle": "Indikator Makroekonomi Resmi BPS: IHK/Inflasi & PDB/PDRB",
    "sub": "ANALISIS",
    "id": "MA08",
    "topic": "Menghitung NTP & Laju Perubahan NTP Bulanan",
    "stem": "Pada bulan lalu, indeks harga diterima petani (<i>I<sub>t</sub></i>) dan dibayar petani (<i>I<sub>b</sub></i>) di suatu provinsi sama-sama bernilai <b>100,00</b> (NTP = 100,00). Pada bulan ini, <i>I<sub>t</sub></i> naik menjadi <b>108,00</b> sementara <i>I<sub>b</sub></i> melonjak lebih tinggi menjadi <b>120,00</b>. Besarnya NTP bulan ini dan perubahan daya tukar petaninya adalah...",
    "options": [
      {
        "key": "A",
        "text": "NTP = 111,11; daya tukar petani naik 11,11%"
      },
      {
        "key": "B",
        "text": "NTP = 88,00; daya tukar petani turun 12,00%"
      },
      {
        "key": "C",
        "text": "NTP = 90,00; daya tukar petani turun 10,00% (defisit)"
      },
      {
        "key": "D",
        "text": "NTP = 108,00; daya tukar petani naik 8,00% karena harga jual naik"
      },
      {
        "key": "E",
        "text": "NTP = 100,00; daya tukar petani impas karena kedua indeks sama-sama naik"
      }
    ],
    "answer": "C",
    "humanSummary": "NTP = (108,00 / 120,00) × 100 = 0,90 × 100 = 90,00. Dibanding bulan lalu (100,00), NTP turun sebesar 10,00% sehingga petani mengalami defisit daya tukar.",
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
                  "eq": "I<sub>t</sub> = 108,00 (naik +8%); I_b = 120,00 (naik +20%)",
                  "why": "Kenaikan harga yang dibayar jauh melampaui kenaikan harga jual petani"
                },
                {
                  "eq": "NTP = (I<sub>t</sub> / I_b) × 100 = (108 / 120) × 100",
                  "why": "Bagi 12 atas-bawah: 9 / 10 = 0,90"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "NTP bulan ini = 0,90 × 100 = 90,00 (< 100 → defisit daya tukar)",
                  "why": "Perubahan NTP = (90 − 100)/100 × 100% = −10,00%"
                },
                {
                  "eq": "Pelajaran penting: meskipun harga hasil panen naik (+8%), petani tetap merugi daya tukarnya bila biaya/konsumsi naik lebih cepat (+20%)!",
                  "why": "Esensi analisis NTP"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "NTP bulan ini = 90,00 (turun 10,00%, kondisi defisit daya tukar).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Menghitung NTP & Laju Pe</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>NTP = (108,00 / 120,00) × 100 = 0,90 × 100 = 90,00. Dibanding bulan lalu (100,00), NTP turun sebesar 10,00% sehingga petani mengalami defisit daya tukar.</div></div>"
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
                  "eq": "108 / 120 = 9 / 10 = 90,00 → turun 10% dari 100 = Opsi C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "NTP bulan ini = 90,00 (turun 10,00%, kondisi defisit daya tukar).",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Menghitung NTP & Laju Pe</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>NTP = (108,00 / 120,00) × 100 = 0,90 × 100 = 90,00. Dibanding bulan lalu (100,00), NTP turun sebesar 10,00% sehingga petani mengalami defisit daya tukar.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>NTP = 111,11; daya tukar petani naik 11,11%</div></div><div class='text-xs text-[var(--muted-foreground)]'>111,11 terbalik menghitung I_b / I<sub>t</sub> × 100 (120/108).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>NTP = 88,00; daya tukar petani turun 12,00%</div></div><div class='text-xs text-[var(--muted-foreground)]'>88,00 keliru menghitung 100 + (108 − 120) = 88 (NTP adalah rasio, bukan selisih).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>NTP = 90,00; daya tukar petani turun 10,00% (defisit)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; (108/120)×100 = 90,00, turun 10,00% dari 100,00.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>NTP = 108,00; daya tukar petani naik 8,00% karena harga jual naik</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah karena mengabaikan kenaikan I_b sebesar 20%.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>NTP = 100,00; daya tukar petani impas karena kedua indeks sama-sama naik</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; kedua indeks naik dengan laju berbeda (8% vs 20%) sehingga rasio turun.</div></div></div>"
  },
  {
    "babId": "analisis_01",
    "babCode": "KK 5",
    "babTitle": "Indikator Makroekonomi Resmi BPS: IHK/Inflasi & PDB/PDRB",
    "sub": "ANALISIS",
    "id": "MA09",
    "topic": "Penerapan Klasifikasi COICOP 2018 pada 11 Kelompok IHK BPS",
    "stem": "BPS mengadopsi klasifikasi <b>COICOP 2018 (11 kelompok pengeluaran)</b> pada penghitungan IHK (termasuk SBH 2022=100) menggantikan klasifikasi lama 7 kelompok pengeluaran. Manfaat utama penerapan standar internasional COICOP 2018 tersebut adalah...",
    "options": [
      {
        "key": "A",
        "text": "Menghapus kelompok Makanan dan Minuman dari keranjang inflasi nasional"
      },
      {
        "key": "B",
        "text": "Memungkinkan penghitungan inflasi tanpa perlu melaksanakan Survei Biaya Hidup (SBH)"
      },
      {
        "key": "C",
        "text": "Mengurangi jumlah komoditas IHK menjadi maksimal 11 komoditas saja"
      },
      {
        "key": "D",
        "text": "Meningkatkan keterbandingan internasional (international comparability) dan menangkap pola pengeluaran modern secara lebih rinci seperti informasi/komunikasi, jasa keuangan, serta penyediaan makanan/restoran"
      },
      {
        "key": "E",
        "text": "Mengubah formula IHK dari Modified Laspeyres menjadi indeks agregatif tidak tertimbang"
      }
    ],
    "answer": "D",
    "humanSummary": "COICOP 2018 (11 kelompok) menyelaraskan IHK Indonesia dengan standar PBB sehingga sebanding antarnegara sekaligus memecah kategori modern (informasi & komunikasi, perawatan pribadi & jasa lainnya, penyediaan makanan & minuman/restoran) secara lebih tajam.",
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
                  "eq": "COICOP = Classification of Individual Consumption According to Purpose (standar PBB)",
                  "why": "11 kelompok pengeluaran di IHK BPS (SBH 2018 & SBH 2022)"
                },
                {
                  "eq": "Tujuan adopsi standar internasional: keterbandingan lintas negara + relevansi pola konsumsi modern",
                  "why": "Memisahkan kelompok modern yang dulu tercampur di 7 kelompok lama"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Contoh pemisahan penting di 11 kelompok: Informasi, Komunikasi & Jasa Keuangan berdiri terpisah; Penyediaan Makanan & Minuman/Restoran terpisah dari Makanan/Minuman/Tembakau",
                  "why": "Analisis andil inflasi sektoral jauh lebih presisi"
                },
                {
                  "eq": "Tetap membutuhkan SBH dan formula Modified Laspeyres (847 komoditas pada SBH 2022)",
                  "why": "Menggugurkan opsi B, C, E"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "COICOP 2018 meningkatkan keterbandingan internasional dan merinci pola konsumsi modern dalam 11 kelompok pengeluaran.",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Penerapan Klasifikasi CO</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>COICOP 2018 (11 kelompok) menyelaraskan IHK Indonesia dengan standar PBB sehingga sebanding antarnegara sekaligus memecah kategori modern (informasi & komunikasi, perawatan pribadi & jasa lainnya, penyediaan makanan & minuman/restoran) secara lebih tajam.</div></div>"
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
                  "eq": "Standar internasional (COICOP 2018) = keterbandingan global + rincian pengeluaran modern (11 kelompok) → Opsi D.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "COICOP 2018 meningkatkan keterbandingan internasional dan merinci pola konsumsi modern dalam 11 kelompok pengeluaran.",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Penerapan Klasifikasi CO</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>COICOP 2018 (11 kelompok) menyelaraskan IHK Indonesia dengan standar PBB sehingga sebanding antarnegara sekaligus memecah kategori modern (informasi & komunikasi, perawatan pribadi & jasa lainnya, penyediaan makanan & minuman/restoran) secara lebih tajam.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Menghapus kelompok Makanan dan Minuman dari keranjang inflasi nasional</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; Makanan, Minuman dan Tembakau justru merupakan kelompok #1 dengan bobot terbesar.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Memungkinkan penghitungan inflasi tanpa perlu melaksanakan Survei Biaya Hidup (SBH)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; SBH tetap mutlak diperlukan untuk menyusun diagram timbang.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Mengurangi jumlah komoditas IHK menjadi maksimal 11 komoditas saja</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; 11 adalah jumlah kelompok pengeluaran, sedangkan komoditasnya berjumlah 847 item.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Meningkatkan keterbandingan internasional (international comparability) dan menangkap pola pengeluaran modern secara lebih rinci seperti informasi/komunikasi, jasa keuangan, serta penyediaan makanan/restoran</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; tepat menjelaskan manfaat metodologis dan analitis adopsi COICOP 2018.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Mengubah formula IHK dari Modified Laspeyres menjadi indeks agregatif tidak tertimbang</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; formula IHK tetap Modified Laspeyres tertimbang.</div></div></div>"
  },
  {
    "babId": "analisis_01",
    "babCode": "KK 5",
    "babTitle": "Indikator Makroekonomi Resmi BPS: IHK/Inflasi & PDB/PDRB",
    "sub": "ANALISIS",
    "id": "MA10",
    "topic": "Menghitung PDB Melalui Pendekatan Pendapatan",
    "stem": "Data neraca pendapatan suatu negara pada tahun 2025 (dalam triliun Rp) adalah sebagai berikut:<br>• Kompensasi Tenaga Kerja (Upah & Gaji) = <b>450</b><br>• Surplus Usaha Bruto & Pendapatan Campuran Bruto (termasuk penyusutan) = <b>320</b><br>• Pajak atas Produksi dan Impor = <b>110</b><br>• Subsidi atas Produksi dan Impor = <b>30</b><br>• Nilai Impor Barang Konsumsi = <b>150</b><br>Besarnya PDB menurut <b>pendekatan pendapatan</b> adalah...",
    "options": [
      {
        "key": "A",
        "text": "Rp 910 triliun"
      },
      {
        "key": "B",
        "text": "Rp 700 triliun"
      },
      {
        "key": "C",
        "text": "Rp 1.000 triliun"
      },
      {
        "key": "D",
        "text": "Rp 770 triliun"
      },
      {
        "key": "E",
        "text": "Rp 850 triliun"
      }
    ],
    "answer": "E",
    "humanSummary": "PDB (Pendekatan Pendapatan) = Kompensasi Pekerja (450) + Surplus Usaha Bruto (320) + Pajak (110) − Subsidi (30) = 850 triliun. Nilai impor barang konsumsi (150) adalah pengecoh komponen pendekatan pengeluaran!",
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
                  "eq": "Rumus PDB Pendekatan Pendapatan = Kompensasi Pekerja + Surplus Usaha Bruto + (Pajak − Subsidi atas Produksi & Impor)",
                  "why": "Surplus Usaha Bruto sudah mencakup penyusutan"
                },
                {
                  "eq": "Nilai Impor Barang Konsumsi (150) adalah variabel pendekatan PENGELUARAN → ABAIKAN!",
                  "why": "Jebakan mencampur dua pendekatan berbeda"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Pajak Neto = Pajak (110) − Subsidi (30) = +80",
                  "why": "Subsidi selalu mengurangkan pajak tidak langsung"
                },
                {
                  "eq": "PDB = 450 + 320 + 80 = Rp 850 triliun",
                  "why": "Tepat Rp 850 triliun"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi E",
              "color": "green",
              "lines": [
                {
                  "eq": "PDB menurut pendekatan pendapatan adalah Rp 850 triliun.",
                  "why": "Kunci sahih: Opsi E"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Menghitung PDB Melalui P</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>PDB (Pendekatan Pendapatan) = Kompensasi Pekerja (450) + Surplus Usaha Bruto (320) + Pajak (110) − Subsidi (30) = 850 triliun. Nilai impor barang konsumsi (150) adalah pengecoh komponen pendekatan pengeluaran!</div></div>"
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
                  "eq": "Buang pengecoh Impor (150)! Jumlahkan: 450 + 320 + (110 − 30) = 850 triliun → Opsi E.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "PDB menurut pendekatan pendapatan adalah Rp 850 triliun.",
                  "why": "Opsi E ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Menghitung PDB Melalui P</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>PDB (Pendekatan Pendapatan) = Kompensasi Pekerja (450) + Surplus Usaha Bruto (320) + Pajak (110) − Subsidi (30) = 850 triliun. Nilai impor barang konsumsi (150) adalah pengecoh komponen pendekatan pengeluaran!</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Rp 910 triliun</div></div><div class='text-xs text-[var(--muted-foreground)]'>910 keliru menambahkan subsidi (+30 alih-alih −30): 450+320+110+30.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Rp 700 triliun</div></div><div class='text-xs text-[var(--muted-foreground)]'>700 keliru mengurangkan nilai impor (850 − 150) ke dalam pendekatan pendapatan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Rp 1.000 triliun</div></div><div class='text-xs text-[var(--muted-foreground)]'>1.000 keliru menambahkan nilai impor (850 + 150).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Rp 770 triliun</div></div><div class='text-xs text-[var(--muted-foreground)]'>770 lupa memasukkan pajak neto (+80).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>E &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Rp 850 triliun</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; 450 + 320 + (110 − 30) = Rp 850 triliun.</div></div></div>"
  },
  {
    "babId": "analisis_02",
    "babCode": "KK 6",
    "babTitle": "Indikator Kesejahteraan & Ketenagakerjaan BPS: IPM, Kemiskinan, Gini & Sakernas",
    "sub": "ANALISIS",
    "id": "MA11",
    "topic": "Menghitung Indeks Standar Hidup Layak IPM (Skala Logaritma Natural)",
    "stem": "Dalam simulasi penghitungan dimensi Standar Hidup Layak IPM metode baru BPS, misalkan nilai logaritma natural batas minimum adalah <b>ln(min) = 14,00</b>, batas maksimum <b>ln(max) = 17,00</b>, dan logaritma natural pengeluaran riil per kapita disesuaikan (PPP) Kota W adalah <b>ln(Pengeluaran) = 16,10</b>. Besarnya Indeks Pengeluaran (<i>I</i><sub>peng</sub>) Kota W adalah...",
    "options": [
      {
        "key": "A",
        "text": "0,610"
      },
      {
        "key": "B",
        "text": "0,700"
      },
      {
        "key": "C",
        "text": "0,947"
      },
      {
        "key": "D",
        "text": "0,300"
      },
      {
        "key": "E",
        "text": "0,750"
      }
    ],
    "answer": "B",
    "humanSummary": "I_peng = [ln(Pengeluaran) − ln(min)] / [ln(max) − ln(min)] = (16,10 − 14,00) / (17,00 − 14,00) = 2,10 / 3,00 = 0,700.",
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
                  "eq": "Rumus resmi dimensi ke-3 IPM: I_peng = [ln(X) − ln(min)] / [ln(max) − ln(min)]",
                  "why": "Menggunakan skala logaritma natural untuk menangkap diminishing returns pendapatan"
                },
                {
                  "eq": "ln(X) = 16,10; ln(min) = 14,00; ln(max) = 17,00",
                  "why": "Substitusi langsung nilai logaritma yang diketahui"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Pembilang = 16,10 − 14,00 = 2,10",
                  "why": "Jarak dari batas bawah logaritma"
                },
                {
                  "eq": "Penyebut = 17,00 − 14,00 = 3,00 ⇒ I_peng = 2,10 / 3,00 = 0,700",
                  "why": "21 ÷ 30 = 0,700"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Indeks Pengeluaran Kota W adalah tepat 0,700.",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Menghitung Indeks Standa</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>I_peng = [ln(Pengeluaran) − ln(min)] / [ln(max) − ln(min)] = (16,10 − 14,00) / (17,00 − 14,00) = 2,10 / 3,00 = 0,700.</div></div>"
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
                  "eq": "(16,10 − 14,00) / (17,00 − 14,00) = 2,10 / 3,00 = 0,700 → Opsi B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Indeks Pengeluaran Kota W adalah tepat 0,700.",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Menghitung Indeks Standa</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>I_peng = [ln(Pengeluaran) − ln(min)] / [ln(max) − ln(min)] = (16,10 − 14,00) / (17,00 − 14,00) = 2,10 / 3,00 = 0,700.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>0,610</div></div><div class='text-xs text-[var(--muted-foreground)]'>0,610 salah hitung pembilang atau penyebut.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>0,700</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; 2,10 / 3,00 = 0,700.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>0,947</div></div><div class='text-xs text-[var(--muted-foreground)]'>0,947 lupa mengurangkan batas minimum 14,00 (keliru menghitung 16,10/17,00).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>0,300</div></div><div class='text-xs text-[var(--muted-foreground)]'>0,300 adalah jarak ke batas maksimum (1 − 0,700).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>0,750</div></div><div class='text-xs text-[var(--muted-foreground)]'>0,750 tidak sesuai hasil 2,10 / 3,00.</div></div></div>"
  },
  {
    "babId": "analisis_02",
    "babCode": "KK 6",
    "babTitle": "Indikator Kesejahteraan & Ketenagakerjaan BPS: IPM, Kemiskinan, Gini & Sakernas",
    "sub": "ANALISIS",
    "id": "MA12",
    "topic": "Menghitung Indeks Keparahan Kemiskinan (P2) FGT",
    "stem": "Pada sebuah dusun contoh terdiri dari <b>n = 5 penduduk</b> dengan pengeluaran per kapita per bulan (ribu Rp): <b>250, 400, 550, 700, dan 900</b>. Jika Garis Kemiskinan (<i>z</i>) sebesar <b>Rp 500 ribu</b>, berapakah nilai <b>Indeks Keparahan Kemiskinan (P<sub>2</sub>)</b> dusun tersebut?",
    "options": [
      {
        "key": "A",
        "text": "0,1400 (14,00%)"
      },
      {
        "key": "B",
        "text": "0,1450 (14,50%)"
      },
      {
        "key": "C",
        "text": "0,0580 (5,80%)"
      },
      {
        "key": "D",
        "text": "0,2900 (29,00%)"
      },
      {
        "key": "E",
        "text": "0,0400 (4,00%)"
      }
    ],
    "answer": "C",
    "humanSummary": "Penduduk miskin (y_i < 500) adalah 250 (celah 0,50) dan 400 (celah 0,20). Maka P2 = (0,50² + 0,20²) / 5 = (0,25 + 0,04) / 5 = 0,29 / 5 = 0,0580 (5,80%).",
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
                  "eq": "z = 500; miskin (y < 500): y1 = 250 dan y2 = 400 (q = 2, n = 5)",
                  "why": "Tiga penduduk lainnya ≥ 500 tidak miskin"
                },
                {
                  "eq": "Celah relatif: g1 = (500−250)/500 = 0,50; g2 = (500−400)/500 = 0,20",
                  "why": "Kuadratkan masing-masing celah untuk α = 2 (P2)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Kuadrat celah: g1² = 0,50² = 0,25; g2² = 0,20² = 0,04 ⇒ jumlah = 0,29",
                  "why": "Perhatikan penduduk termiskin (250) menyumbang bobot 6× lebih besar dari 400!"
                },
                {
                  "eq": "P2 = 0,29 / n = 0,29 / 5 = 0,0580 (atau 5,80%)",
                  "why": "WAJIB dibagi total penduduk n = 5, bukan q = 2!"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Nilai Indeks Keparahan Kemiskinan (P2) dusun tersebut adalah 0,0580 (5,80%).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Menghitung Indeks Kepara</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Penduduk miskin (y_i < 500) adalah 250 (celah 0,50) dan 400 (celah 0,20). Maka P2 = (0,50² + 0,20²) / 5 = (0,25 + 0,04) / 5 = 0,29 / 5 = 0,0580 (5,80%).</div></div>"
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
                  "eq": "(0,5² + 0,2²)/5 = (0,25 + 0,04)/5 = 0,29/5 = 0,0580 → Opsi C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Nilai Indeks Keparahan Kemiskinan (P2) dusun tersebut adalah 0,0580 (5,80%).",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Menghitung Indeks Kepara</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Penduduk miskin (y_i < 500) adalah 250 (celah 0,50) dan 400 (celah 0,20). Maka P2 = (0,50² + 0,20²) / 5 = (0,25 + 0,04) / 5 = 0,29 / 5 = 0,0580 (5,80%).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>0,1400 (14,00%)</div></div><div class='text-xs text-[var(--muted-foreground)]'>0,1400 adalah nilai P1 = (0,50 + 0,20)/5 = 0,70/5, bukan P2!</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>0,1450 (14,50%)</div></div><div class='text-xs text-[var(--muted-foreground)]'>0,1450 adalah jebakan membagi 0,29 dengan q = 2 alih-alih total penduduk n = 5.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>0,0580 (5,80%)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; P2 = (0,25 + 0,04)/5 = 0,0580 (5,80%).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>0,2900 (29,00%)</div></div><div class='text-xs text-[var(--muted-foreground)]'>0,2900 lupa dibagi jumlah total penduduk n = 5.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>0,0400 (4,00%)</div></div><div class='text-xs text-[var(--muted-foreground)]'>0,0400 tidak sesuai perhitungan kuadrat celah.</div></div></div>"
  },
  {
    "babId": "analisis_02",
    "babCode": "KK 6",
    "babTitle": "Indikator Kesejahteraan & Ketenagakerjaan BPS: IPM, Kemiskinan, Gini & Sakernas",
    "sub": "ANALISIS",
    "id": "MA13",
    "topic": "Menghitung Jumlah Pengangguran, Bekerja & TKK dari TPAK dan TPT",
    "stem": "Hasil Sakernas Provinsi V mencatat <b>Penduduk Usia Kerja (15+) = 1.000.000 jiwa</b>, <b>TPAK = 70%</b>, dan <b>TPT = 6%</b>. Jumlah penduduk <b>Pengangguran Terbuka</b> dan nilai <b>Tingkat Kesempatan Kerja (TKK)</b> Provinsi V berturut-turut adalah...",
    "options": [
      {
        "key": "A",
        "text": "60.000 jiwa dan TKK = 94%"
      },
      {
        "key": "B",
        "text": "42.000 jiwa dan TKK = 64%"
      },
      {
        "key": "C",
        "text": "60.000 jiwa dan TKK = 64%"
      },
      {
        "key": "D",
        "text": "42.000 jiwa dan TKK = 94%"
      },
      {
        "key": "E",
        "text": "70.000 jiwa dan TKK = 94%"
      }
    ],
    "answer": "D",
    "humanSummary": "Angkatan Kerja = 70% × 1.000.000 = 700.000 jiwa. Pengangguran Terbuka = 6% × 700.000 = 42.000 jiwa (BUKAN 6% × 1 juta!). TKK = 100% − TPT = 100% − 6% = 94%.",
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
                  "eq": "PUK 15+ = 1.000.000; TPAK = 70% ⇒ Angkatan Kerja (AK) = 0,70 × 1.000.000 = 700.000",
                  "why": "Cari Angkatan Kerja dulu!"
                },
                {
                  "eq": "TPT = Pengangguran / AK = 6% ⇒ Pengangguran = 0,06 × AK",
                  "why": "Ingat penyebut TPT adalah AK, bukan PUK!"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Pengangguran Terbuka = 6% × 700.000 = 42.000 jiwa",
                  "why": "Bekerja = 700.000 − 42.000 = 658.000 jiwa"
                },
                {
                  "eq": "TKK = (Bekerja / AK) × 100% = 100% − TPT = 100% − 6% = 94%",
                  "why": "Cek: 658.000 / 700.000 = 94%"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "Pengangguran Terbuka = 42.000 jiwa dan TKK = 94%.",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Menghitung Jumlah Pengan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Angkatan Kerja = 70% × 1.000.000 = 700.000 jiwa. Pengangguran Terbuka = 6% × 700.000 = 42.000 jiwa (BUKAN 6% × 1 juta!). TKK = 100% − TPT = 100% − 6% = 94%.</div></div>"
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
                  "eq": "AK = 700rb → Pengangguran = 6%×700rb = 42rb; TKK = 100%−6% = 94% → Opsi D.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Pengangguran Terbuka = 42.000 jiwa dan TKK = 94%.",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Menghitung Jumlah Pengan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Angkatan Kerja = 70% × 1.000.000 = 700.000 jiwa. Pengangguran Terbuka = 6% × 700.000 = 42.000 jiwa (BUKAN 6% × 1 juta!). TKK = 100% − TPT = 100% − 6% = 94%.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>60.000 jiwa dan TKK = 94%</div></div><div class='text-xs text-[var(--muted-foreground)]'>60.000 jiwa adalah jebakan mengalikan TPT 6% langsung dengan PUK 1.000.000.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>42.000 jiwa dan TKK = 64%</div></div><div class='text-xs text-[var(--muted-foreground)]'>64% keliru mengurangkan TPAK − TPT (70% − 6%).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>60.000 jiwa dan TKK = 64%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah pada kedua angka sekaligus.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>42.000 jiwa dan TKK = 94%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; 6% × 700.000 = 42.000 jiwa dan TKK = 100% − 6% = 94%.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>70.000 jiwa dan TKK = 94%</div></div><div class='text-xs text-[var(--muted-foreground)]'>70.000 jiwa menggunakan 10% × 700.000.</div></div></div>"
  },
  {
    "babId": "analisis_02",
    "babCode": "KK 6",
    "babTitle": "Indikator Kesejahteraan & Ketenagakerjaan BPS: IPM, Kemiskinan, Gini & Sakernas",
    "sub": "ANALISIS",
    "id": "MA14",
    "topic": "Konversi Garis Kemiskinan per Kapita Menjadi Garis Kemiskinan Rumah Tangga",
    "stem": "Pada rilis BRS Kemiskinan Maret 2025, Garis Kemiskinan di Provinsi F tercatat sebesar <b>Rp 600.000 per kapita per bulan</b>, sementara rata-rata banyaknya anggota rumah tangga miskin di provinsi tersebut adalah <b>4,5 jiwa</b>. Berdasarkan metodologi resmi BRS BPS, besarnya <b>Garis Kemiskinan Rumah Tangga</b> rata-rata adalah...",
    "options": [
      {
        "key": "A",
        "text": "Rp 600.000 per rumah tangga per bulan"
      },
      {
        "key": "B",
        "text": "Rp 1.800.000 per rumah tangga per bulan"
      },
      {
        "key": "C",
        "text": "Rp 2.400.000 per rumah tangga per bulan"
      },
      {
        "key": "D",
        "text": "Rp 3.000.000 per rumah tangga per bulan"
      },
      {
        "key": "E",
        "text": "Rp 2.700.000 per rumah tangga per bulan"
      }
    ],
    "answer": "E",
    "humanSummary": "Garis Kemiskinan Rumah Tangga BPS = Garis Kemiskinan per kapita × rata-rata jumlah anggota rumah tangga miskin = Rp 600.000 × 4,5 = Rp 2.700.000/rumah tangga/bulan.",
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
                  "eq": "GK per kapita = Rp 600.000/kapita/bulan",
                  "why": "Batas per individu, BUKAN per rumah tangga!"
                },
                {
                  "eq": "Rata-rata ukuran rumah tangga miskin = 4,5 jiwa/RT",
                  "why": "Rumus resmi BRS Kemiskinan BPS: GK_RT = GK_kapita × rata-rata ART miskin"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "GK Rumah Tangga = Rp 600.000 × 4,5 = Rp 2.700.000/rumah tangga/bulan",
                  "why": "600rb × 4 = 2,4jt; 600rb × 0,5 = 300rb ⇒ total 2,7 juta"
                },
                {
                  "eq": "Catatan komunikasi publik BPS: ini menjelaskan mengapa GK Rp 600rb/kapita sebenarnya setara Rp 2,7 juta/bulan untuk satu keluarga miskin rata-rata!",
                  "why": "Sangat penting meluruskan salah paham publik"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi E",
              "color": "green",
              "lines": [
                {
                  "eq": "Garis Kemiskinan Rumah Tangga rata-rata adalah Rp 2.700.000/rumah tangga/bulan.",
                  "why": "Kunci sahih: Opsi E"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Konversi Garis Kemiskina</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Garis Kemiskinan Rumah Tangga BPS = Garis Kemiskinan per kapita × rata-rata jumlah anggota rumah tangga miskin = Rp 600.000 × 4,5 = Rp 2.700.000/rumah tangga/bulan.</div></div>"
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
                  "eq": "GK_RT = GK_kapita × rata-rata ART miskin = 600.000 × 4,5 = Rp 2.700.000 → Opsi E.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Garis Kemiskinan Rumah Tangga rata-rata adalah Rp 2.700.000/rumah tangga/bulan.",
                  "why": "Opsi E ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Konversi Garis Kemiskina</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Garis Kemiskinan Rumah Tangga BPS = Garis Kemiskinan per kapita × rata-rata jumlah anggota rumah tangga miskin = Rp 600.000 × 4,5 = Rp 2.700.000/rumah tangga/bulan.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Rp 600.000 per rumah tangga per bulan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; Rp 600.000 adalah batas per kapita (1 jiwa), bukan per rumah tangga.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Rp 1.800.000 per rumah tangga per bulan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Rp 1.800.000 mengalikan dengan 3 jiwa, bukan 4,5 jiwa.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Rp 2.400.000 per rumah tangga per bulan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Rp 2.400.000 mengalikan dengan 4 jiwa (membulatkan ke bawah).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Rp 3.000.000 per rumah tangga per bulan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Rp 3.000.000 mengalikan dengan 5 jiwa (membulatkan ke atas).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>E &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Rp 2.700.000 per rumah tangga per bulan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; 600.000 × 4,5 = Rp 2.700.000/rumah tangga/bulan sesuai rumus BRS BPS.</div></div></div>"
  },
  {
    "babId": "analisis_02",
    "babCode": "KK 6",
    "babTitle": "Indikator Kesejahteraan & Ketenagakerjaan BPS: IPM, Kemiskinan, Gini & Sakernas",
    "sub": "ANALISIS",
    "id": "MA15",
    "topic": "Menghitung Gini Ratio dari Distribusi Pengeluaran 2 Kelompok (Metode Trapesium)",
    "stem": "Sebuah wilayah simulasi dibagi ke dalam dua kelompok penduduk yang sama besar: <b>50% penduduk terbawah</b> menikmati <b>20% total pengeluaran</b>, sedangkan <b>50% penduduk teratas</b> menikmati <b>80% total pengeluaran</b>. Menggunakan pendekatan geometri Kurva Lorenz (rumus trapesium), besarnya koefisien Gini Ratio wilayah tersebut adalah...",
    "options": [
      {
        "key": "A",
        "text": "0,30"
      },
      {
        "key": "B",
        "text": "0,35"
      },
      {
        "key": "C",
        "text": "0,60"
      },
      {
        "key": "D",
        "text": "0,70"
      },
      {
        "key": "E",
        "text": "0,20"
      }
    ],
    "answer": "A",
    "humanSummary": "Koordinat Kurva Lorenz: (0,0) → (0,5; 0,2) → (1,0; 1,0). Luas di bawah kurva B = ½(0,5)(0,2) + ½(0,5)(0,2+1,0) = 0,05 + 0,30 = 0,35. Maka Gini = 1 − 2B = 1 − 0,70 = 0,30.",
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
                  "eq": "Titik kumulatif (X<sub>i</sub>, Y<sub>i</sub>): (0, 0), (0,5; 0,2), dan (1,0; 1,0)",
                  "why": "X = kumulatif penduduk, Y = kumulatif pengeluaran"
                },
                {
                  "eq": "Rumus trapesium Gini: G = 1 − Σ (X<sub>i</sub> − X_(i-1))(Y<sub>i</sub> + Y_(i-1))",
                  "why": "Identik dengan G = 1 − 2B"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Segmen 1: (0,5 − 0) × (0 + 0,2) = 0,5 × 0,2 = 0,10",
                  "why": "2× luas segitiga pertama (0,05)"
                },
                {
                  "eq": "Segmen 2: (1,0 − 0,5) × (0,2 + 1,0) = 0,5 × 1,2 = 0,60 ⇒ 2B = 0,10 + 0,60 = 0,70",
                  "why": "G = 1 − 0,70 = 0,30!"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Koefisien Gini Ratio wilayah simulasi tersebut adalah 0,30.",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Menghitung Gini Ratio da</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Koordinat Kurva Lorenz: (0,0) → (0,5; 0,2) → (1,0; 1,0). Luas di bawah kurva B = ½(0,5)(0,2) + ½(0,5)(0,2+1,0) = 0,05 + 0,30 = 0,35. Maka Gini = 1 − 2B = 1 − 0,70 = 0,30.</div></div>"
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
                  "eq": "Untuk 2 kelompok sama besar (50% bawah dapat share s): rumus instan G = 0,50 − s = 0,50 − 0,20 = 0,30! → Opsi A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Koefisien Gini Ratio wilayah simulasi tersebut adalah 0,30.",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Menghitung Gini Ratio da</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Koordinat Kurva Lorenz: (0,0) → (0,5; 0,2) → (1,0; 1,0). Luas di bawah kurva B = ½(0,5)(0,2) + ½(0,5)(0,2+1,0) = 0,05 + 0,30 = 0,35. Maka Gini = 1 − 2B = 1 − 0,70 = 0,30.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>0,30</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; 2B = 0,10 + 0,60 = 0,70 sehingga G = 1 − 0,70 = 0,30.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>0,35</div></div><div class='text-xs text-[var(--muted-foreground)]'>0,35 adalah luas daerah B di bawah Kurva Lorenz, bukan Gini Ratio.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>0,60</div></div><div class='text-xs text-[var(--muted-foreground)]'>0,60 adalah selisih 80% − 20% (bukan Gini; kelebihan faktor 2).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>0,70</div></div><div class='text-xs text-[var(--muted-foreground)]'>0,70 adalah nilai 2B (= 1 − G), belum dikurangkan dari 1.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>0,20</div></div><div class='text-xs text-[var(--muted-foreground)]'>0,20 adalah porsi pengeluaran 50% terbawah, bukan Gini Ratio.</div></div></div>"
  },
  {
    "babId": "analisis_02",
    "babCode": "KK 6",
    "babTitle": "Indikator Kesejahteraan & Ketenagakerjaan BPS: IPM, Kemiskinan, Gini & Sakernas",
    "sub": "ANALISIS",
    "id": "MA16",
    "topic": "Transformasi Metodologi IPM Lama vs IPM Metode Baru (2014+)",
    "stem": "Salah satu alasan BPS memutakhirkan metodologi IPM pada tahun 2014 adalah karena indikator <b>Angka Melek Huruf (AMH)</b> pada metode lama sudah mendekati 100% di banyak daerah sehingga tidak lagi sensitif membedakan kualitas pendidikan antar-wilayah. Indikator yang <b>menggantikan Angka Melek Huruf</b> pada dimensi pengetahuan IPM metode baru adalah...",
    "options": [
      {
        "key": "A",
        "text": "Angka Partisipasi Murni (APM) SD"
      },
      {
        "key": "B",
        "text": "Rasio Murid terhadap Guru SMA"
      },
      {
        "key": "C",
        "text": "Harapan Lama Sekolah (HLS) untuk penduduk usia 7 tahun ke atas"
      },
      {
        "key": "D",
        "text": "Tingkat Partisipasi Angkatan Kerja (TPAK)"
      },
      {
        "key": "E",
        "text": "Persentase Lulusan Perguruan Tinggi"
      }
    ],
    "answer": "C",
    "humanSummary": "Pada IPM metode baru (2014+), Angka Melek Huruf (AMH) diganti oleh Harapan Lama Sekolah (HLS) untuk penduduk usia 7 tahun ke atas (min 0, max 18 tahun) yang mendampingi Rata-rata Lama Sekolah (RLS).",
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
                  "eq": "IPM Lama (sebelum 2014): Dimensi Pendidikan = Angka Melek Huruf (AMH) + Rata-rata Lama Sekolah (RLS)",
                  "why": "AMH sudah jenuh di >95% di sebagian besar daerah"
                },
                {
                  "eq": "IPM Baru (2014+): Dimensi Pendidikan = Harapan Lama Sekolah (HLS, 7+) + Rata-rata Lama Sekolah (RLS, 25+)",
                  "why": "HLS mencerminkan dinamika sistem pendidikan masa kini/depan"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Perubahan lain pada IPM Baru: PDB/PNB per kapita → Pengeluaran riil per kapita disesuaikan (PPP)",
                  "why": "Agregasi Aritmetik → Geometric Mean"
                },
                {
                  "eq": "Jadi indikator pengganti AMH adalah Harapan Lama Sekolah (HLS)",
                  "why": "Batas min = 0, max = 18 tahun"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Angka Melek Huruf digantikan oleh Harapan Lama Sekolah (HLS) untuk penduduk usia 7 tahun ke atas.",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Transformasi Metodologi </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada IPM metode baru (2014+), Angka Melek Huruf (AMH) diganti oleh Harapan Lama Sekolah (HLS) untuk penduduk usia 7 tahun ke atas (min 0, max 18 tahun) yang mendampingi Rata-rata Lama Sekolah (RLS).</div></div>"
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
                  "eq": "Metode Baru IPM: AMH → HLS (7+); Aritmetik → Geometrik → Opsi C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Angka Melek Huruf digantikan oleh Harapan Lama Sekolah (HLS) untuk penduduk usia 7 tahun ke atas.",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Transformasi Metodologi </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada IPM metode baru (2014+), Angka Melek Huruf (AMH) diganti oleh Harapan Lama Sekolah (HLS) untuk penduduk usia 7 tahun ke atas (min 0, max 18 tahun) yang mendampingi Rata-rata Lama Sekolah (RLS).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Angka Partisipasi Murni (APM) SD</div></div><div class='text-xs text-[var(--muted-foreground)]'>APM SD tidak masuk komponen resmi IPM.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Rasio Murid terhadap Guru SMA</div></div><div class='text-xs text-[var(--muted-foreground)]'>Rasio murid-guru bukan komponen indeks dimensi pendidikan IPM.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Harapan Lama Sekolah (HLS) untuk penduduk usia 7 tahun ke atas</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; HLS (usia 7+) resmi menggantikan AMH pada IPM metode baru sejak 2014.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Tingkat Partisipasi Angkatan Kerja (TPAK)</div></div><div class='text-xs text-[var(--muted-foreground)]'>TPAK adalah indikator ketenagakerjaan Sakernas, bukan dimensi pendidikan IPM.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Persentase Lulusan Perguruan Tinggi</div></div><div class='text-xs text-[var(--muted-foreground)]'>Persentase lulusan PT bukan indikator resmi dimensi pengetahuan IPM.</div></div></div>"
  },
  {
    "babId": "analisis_02",
    "babCode": "KK 6",
    "babTitle": "Indikator Kesejahteraan & Ketenagakerjaan BPS: IPM, Kemiskinan, Gini & Sakernas",
    "sub": "ANALISIS",
    "id": "MA17",
    "topic": "Klasifikasi Sakernas: Cuti Sementara & Mahasiswa Penuh Waktu",
    "stem": "Pada saat pencacahan Sakernas minggu lalu: (1) <b>Ibu Rina</b> adalah guru PNS tetap yang tidak masuk mengajar sama sekali karena sedang menjalani cuti melahirkan resmi; dan (2) <b>Fajar</b> adalah mahasiswa S1 berusia 20 tahun yang fokus kuliah penuh waktu, tidak bekerja, dan tidak mencari pekerjaan. Status ketenagakerjaan Ibu Rina dan Fajar menurut pedoman Sakernas BPS berturut-turut adalah...",
    "options": [
      {
        "key": "A",
        "text": "Pengangguran Terbuka dan Pengangguran Terbuka"
      },
      {
        "key": "B",
        "text": "Bukan Angkatan Kerja dan Bukan Angkatan Kerja"
      },
      {
        "key": "C",
        "text": "Bekerja dan Pengangguran Terbuka"
      },
      {
        "key": "D",
        "text": "Bekerja (sementara tidak bekerja) dan Bukan Angkatan Kerja (Sekolah)"
      },
      {
        "key": "E",
        "text": "Setengah Pengangguran dan Bekerja"
      }
    ],
    "answer": "D",
    "humanSummary": "Ibu Rina memiliki ikatan pekerjaan tetap dan sedang cuti resmi sehingga termasuk Bekerja (sub-kategori sementara tidak bekerja); Fajar kuliah penuh waktu tanpa bekerja/mencari kerja sehingga masuk Bukan Angkatan Kerja (Sekolah).",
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
                  "eq": "Ibu Rina: punya pekerjaan tetap (guru PNS) namun 0 jam kerja minggu lalu karena cuti melahirkan",
                  "why": "Sesuai konsep Sakernas BPS: mempunyai pekerjaan tetapi sementara tidak bekerja (cuti/sakit/mogok/menunggu panen) → tetap BEKERJA!"
                },
                {
                  "eq": "Fajar: mahasiswa 20 tahun (masuk PUK 15+), hanya kuliah, tidak bekerja & tidak mencari kerja",
                  "why": "Masuk BUKAN ANGKATAN KERJA (kategori Sekolah)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Perhatikan: cuti resmi ≠ menganggur (hubungan kerja tetap utuh)",
                  "why": "Tetap terhitung dalam Angkatan Kerja → Bekerja"
                },
                {
                  "eq": "Mahasiswa yang belum mencari kerja bukan pengangguran",
                  "why": "Masuk BAK sehingga tidak masuk penyebut TPT"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "Ibu Rina berstatus Bekerja (sementara tidak bekerja) dan Fajar berstatus Bukan Angkatan Kerja (Sekolah).",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Klasifikasi Sakernas: Cu</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Ibu Rina memiliki ikatan pekerjaan tetap dan sedang cuti resmi sehingga termasuk Bekerja (sub-kategori sementara tidak bekerja); Fajar kuliah penuh waktu tanpa bekerja/mencari kerja sehingga masuk Bukan Angkatan Kerja (Sekolah).</div></div>"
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
                  "eq": "Punya kerja tapi cuti/sakit = tetap BEKERJA; Kuliah penuh waktu tanpa cari kerja = BAK (Sekolah) → Opsi D.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Ibu Rina berstatus Bekerja (sementara tidak bekerja) dan Fajar berstatus Bukan Angkatan Kerja (Sekolah).",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Klasifikasi Sakernas: Cu</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Ibu Rina memiliki ikatan pekerjaan tetap dan sedang cuti resmi sehingga termasuk Bekerja (sub-kategori sementara tidak bekerja); Fajar kuliah penuh waktu tanpa bekerja/mencari kerja sehingga masuk Bukan Angkatan Kerja (Sekolah).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Pengangguran Terbuka dan Pengangguran Terbuka</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah keduanya; cuti melahirkan bukan pengangguran dan mahasiswa fokus kuliah bukan pengangguran.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Bukan Angkatan Kerja dan Bukan Angkatan Kerja</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah pada Ibu Rina; pegawai tetap yang cuti tetap berstatus Bekerja.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Bekerja dan Pengangguran Terbuka</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah pada Fajar; mahasiswa yang tidak mencari kerja bukan Pengangguran Terbuka.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Bekerja (sementara tidak bekerja) dan Bukan Angkatan Kerja (Sekolah)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; tepat sesuai pedoman resmi Sakernas BPS.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Setengah Pengangguran dan Bekerja</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah keduanya; cuti 0 jam bukan setengah pengangguran dan Fajar tidak bekerja.</div></div></div>"
  },
  {
    "babId": "analisis_02",
    "babCode": "KK 6",
    "babTitle": "Indikator Kesejahteraan & Ketenagakerjaan BPS: IPM, Kemiskinan, Gini & Sakernas",
    "sub": "ANALISIS",
    "id": "MA18",
    "topic": "Tipologi Pengangguran: Struktural vs Friksional vs Musiman",
    "stem": "Sebuah kawasan sentra tekstil mengalami modernisasi besar-besaran menuju mesin tenun otomatis berbasis komputer. Ratusan pekerja lama kehilangan pekerjaan dan sulit terserap kembali meskipun banyak lowongan teknisi otomasi terbuka, karena keterampilan mereka tidak sesuai (<i>skill mismatch</i>) dengan kebutuhan industri baru. Jenis pengangguran ini secara ekonomi-ketenagakerjaan diklasifikasikan sebagai...",
    "options": [
      {
        "key": "A",
        "text": "Pengangguran Friksional"
      },
      {
        "key": "B",
        "text": "Pengangguran Musiman"
      },
      {
        "key": "C",
        "text": "Pengangguran Siklis (Konjungtural)"
      },
      {
        "key": "D",
        "text": "Setengah Pengangguran Sukarela"
      },
      {
        "key": "E",
        "text": "Pengangguran Struktural"
      }
    ],
    "answer": "E",
    "humanSummary": "Pengangguran akibat perubahan struktur industri/teknologi yang menciptakan ketidaksesuaian keterampilan (skill mismatch) antara pencari kerja dan lowongan tersedia disebut Pengangguran Struktural.",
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
                  "eq": "Penyebab di soal: otomasi mesin + ketidaksesuaian keterampilan (skill mismatch) meski lowongan tersedia",
                  "why": "Bukan sekadar jeda pindah kerja sebentar"
                },
                {
                  "eq": "Ciri 3 jenis utama: Friksional (jeda transisi pindah kerja), Siklis (resesi ekonomi), Struktural (perubahan struktur ekonomi/teknologi/mismatch)",
                  "why": "Tepat cocok dengan Pengangguran Struktural"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Implikasi kebijakan: tidak cukup hanya menaikkan permintaan agregat, melainkan wajib reskilling/upskilling dan pelatihan vokasi",
                  "why": "Solusi spesifik pengangguran struktural"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi E",
              "color": "green",
              "lines": [
                {
                  "eq": "Fenomena skill mismatch akibat transformasi teknologi tersebut adalah Pengangguran Struktural.",
                  "why": "Kunci sahih: Opsi E"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Tipologi Pengangguran: S</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pengangguran akibat perubahan struktur industri/teknologi yang menciptakan ketidaksesuaian keterampilan (skill mismatch) antara pencari kerja dan lowongan tersedia disebut Pengangguran Struktural.</div></div>"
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
                  "eq": "Kata kunci 'otomasi + skill mismatch + perubahan struktur industri' = Pengangguran Struktural → Opsi E.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Fenomena skill mismatch akibat transformasi teknologi tersebut adalah Pengangguran Struktural.",
                  "why": "Opsi E ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Tipologi Pengangguran: S</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pengangguran akibat perubahan struktur industri/teknologi yang menciptakan ketidaksesuaian keterampilan (skill mismatch) antara pencari kerja dan lowongan tersedia disebut Pengangguran Struktural.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Pengangguran Friksional</div></div><div class='text-xs text-[var(--muted-foreground)]'>Friksional adalah jeda sementara saat pekerja berpindah kerja atau lulusan baru mencari kecocokan awal.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Pengangguran Musiman</div></div><div class='text-xs text-[var(--muted-foreground)]'>Musiman terjadi akibat perubahan musim (misal petani di luar musim tanam/panen).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Pengangguran Siklis (Konjungtural)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Siklis terjadi akibat penurunan permintaan agregat saat resesi ekonomi.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Setengah Pengangguran Sukarela</div></div><div class='text-xs text-[var(--muted-foreground)]'>Setengah pengangguran adalah penduduk yang sedang bekerja <35 jam/minggu.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>E &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Pengangguran Struktural</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; tepat definisi Pengangguran Struktural akibat perubahan teknologi dan skill mismatch.</div></div></div>"
  },
  {
    "babId": "analisis_02",
    "babCode": "KK 6",
    "babTitle": "Indikator Kesejahteraan & Ketenagakerjaan BPS: IPM, Kemiskinan, Gini & Sakernas",
    "sub": "ANALISIS",
    "id": "MA19",
    "topic": "Keterkaitan Struktur Demografi (Bonus Demografi) dengan TPAK & TPT",
    "stem": "Sebuah provinsi memiliki proporsi penduduk usia produktif (15–64 tahun) mencapai 71% sehingga Rasio Ketergantungan (<i>Dependency Ratio</i>) berada pada titik terendah (jendela bonus demografi). Agar bonus demografi tersebut benar-benar berbuah peningkatan pertumbuhan ekonomi dan kesejahteraan, prasyarat pasar tenaga kerja yang paling krusial adalah...",
    "options": [
      {
        "key": "A",
        "text": "TPAK yang tinggi disertai penciptaan lapangan kerja formal berkualitas sehingga TPT rendah dan produktivitas pekerja tinggi"
      },
      {
        "key": "B",
        "text": "Menurunkan TPAK serendah mungkin agar angka Angkatan Kerja menjadi kecil"
      },
      {
        "key": "C",
        "text": "Menaikkan TPT lulusan perguruan tinggi agar tersedia cadangan tenaga kerja melimpah"
      },
      {
        "key": "D",
        "text": "Mengubah batas usia kerja Sakernas dari 15+ menjadi 25+ agar pengangguran muda tidak tercatat"
      },
      {
        "key": "E",
        "text": "Memusatkan seluruh penduduk usia produktif ke sektor informal berjam kerja rendah"
      }
    ],
    "answer": "A",
    "humanSummary": "Bonus demografi hanyalah potensi struktur umur; ia berubah menjadi dividen ekonomi hanya bila penduduk usia produktif berpartisipasi aktif (TPAK tinggi), terserap di pekerjaan produktif/formal (TPT rendah), dan berpendidikan/sehat (IPM tinggi).",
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
                  "eq": "Jendela bonus demografi: proporsi usia 15–64 tinggi ⇒ rasio beban tanggungan rendah",
                  "why": "Bersifat POTENSIAL, bukan otomatis menghasilkan kekayaan!"
                },
                {
                  "eq": "Risiko jika gagal dikelola: pengangguran masif (TPT tinggi) → berubah menjadi 'bencana demografi'",
                  "why": "Menuntut sinergi pendidikan/IPM + lapangan kerja berkualitas"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Syarat mutlak mewujudkan dividen demografi: TPAK optimal + TPT rendah + produktivitas/kualitas kerja tinggi",
                  "why": "Didukung kualitas SDM (HLS/RLS/UHH)"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Bonus demografi membutuhkan TPAK tinggi, lapangan kerja produktif berkualitas, dan TPT rendah agar menjadi dividen ekonomi.",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Keterkaitan Struktur Dem</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Bonus demografi hanyalah potensi struktur umur; ia berubah menjadi dividen ekonomi hanya bila penduduk usia produktif berpartisipasi aktif (TPAK tinggi), terserap di pekerjaan produktif/formal (TPT rendah), dan berpendidikan/sehat (IPM tinggi).</div></div>"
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
                  "eq": "Bonus demografi sukses = penduduk produktif benar-benar bekerja produktif (TPAK tinggi, TPT rendah, kerja berkualitas) → Opsi A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Bonus demografi membutuhkan TPAK tinggi, lapangan kerja produktif berkualitas, dan TPT rendah agar menjadi dividen ekonomi.",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Keterkaitan Struktur Dem</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Bonus demografi hanyalah potensi struktur umur; ia berubah menjadi dividen ekonomi hanya bila penduduk usia produktif berpartisipasi aktif (TPAK tinggi), terserap di pekerjaan produktif/formal (TPT rendah), dan berpendidikan/sehat (IPM tinggi).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>TPAK yang tinggi disertai penciptaan lapangan kerja formal berkualitas sehingga TPT rendah dan produktivitas pekerja tinggi</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; merangkum syarat ekonomi-ketenagakerjaan utama untuk memanen bonus demografi.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Menurunkan TPAK serendah mungkin agar angka Angkatan Kerja menjadi kecil</div></div><div class='text-xs text-[var(--muted-foreground)]'>Menurunkan TPAK berarti penduduk usia produktif justru menganggur/tidak aktif secara ekonomi (menghilangkan potensi bonus).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Menaikkan TPT lulusan perguruan tinggi agar tersedia cadangan tenaga kerja melimpah</div></div><div class='text-xs text-[var(--muted-foreground)]'>TPT tinggi justru mengubah bonus demografi menjadi beban sosial.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Mengubah batas usia kerja Sakernas dari 15+ menjadi 25+ agar pengangguran muda tidak tercatat</div></div><div class='text-xs text-[var(--muted-foreground)]'>Manipulasi definisi statistik tidak menyelesaikan masalah pengangguran nyata.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Memusatkan seluruh penduduk usia produktif ke sektor informal berjam kerja rendah</div></div><div class='text-xs text-[var(--muted-foreground)]'>Sektor informal berproduktivitas rendah gagal memaksimalkan potensi pertumbuhan ekonomi.</div></div></div>"
  },
  {
    "babId": "analisis_02",
    "babCode": "KK 6",
    "babTitle": "Indikator Kesejahteraan & Ketenagakerjaan BPS: IPM, Kemiskinan, Gini & Sakernas",
    "sub": "ANALISIS",
    "id": "MA20",
    "topic": "Komparasi Kriteria Ketimpangan Bank Dunia Lintas 3 Provinsi",
    "stem": "Berdasarkan hasil Susenas Maret 2025, persentase pengeluaran yang dinikmati oleh kelompok <b>40% penduduk terbawah</b> di tiga provinsi tercatat sebagai berikut: Provinsi I = <b>11,5%</b>; Provinsi II = <b>15,0%</b>; dan Provinsi III = <b>19,2%</b>. Kategori tingkat ketimpangan ketiga provinsi menurut Kriteria Bank Dunia berturut-turut adalah...",
    "options": [
      {
        "key": "A",
        "text": "Rendah, Sedang, Tinggi"
      },
      {
        "key": "B",
        "text": "Tinggi, Sedang, Rendah"
      },
      {
        "key": "C",
        "text": "Tinggi, Tinggi, Sedang"
      },
      {
        "key": "D",
        "text": "Sedang, Sedang, Rendah"
      },
      {
        "key": "E",
        "text": "Tinggi, Rendah, Rendah"
      }
    ],
    "answer": "B",
    "humanSummary": "Ambang Kriteria Bank Dunia (40% terbawah): <12% = Tinggi (11,5%), 12%–17% = Sedang (15,0%), >17% = Rendah (19,2%). Urutan tepat: Tinggi, Sedang, Rendah.",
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
                  "eq": "Provinsi I: 11,5% (< 12%)",
                  "why": "Ketimpangan TINGGI (porsi 40% terbawah sangat kecil)"
                },
                {
                  "eq": "Provinsi II: 15,0% (12% ≤ 15,0% ≤ 17%)",
                  "why": "Ketimpangan SEDANG"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Provinsi III: 19,2% (> 17%)",
                  "why": "Ketimpangan RENDAH (porsi 40% terbawah relatif besar)"
                },
                {
                  "eq": "Urutan I → II → III: Tinggi, Sedang, Rendah",
                  "why": "Ingat: arahnya terbalik dengan besar angkanya!"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Urutan kategori Bank Dunia: Tinggi, Sedang, Rendah.",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Komparasi Kriteria Ketim</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Ambang Kriteria Bank Dunia (40% terbawah): <12% = Tinggi (11,5%), 12%–17% = Sedang (15,0%), >17% = Rendah (19,2%). Urutan tepat: Tinggi, Sedang, Rendah.</div></div>"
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
                  "eq": "11,5%(<12% Tinggi) · 15,0%(12–17% Sedang) · 19,2%(>17% Rendah) → Opsi B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Urutan kategori Bank Dunia: Tinggi, Sedang, Rendah.",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Komparasi Kriteria Ketim</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Ambang Kriteria Bank Dunia (40% terbawah): <12% = Tinggi (11,5%), 12%–17% = Sedang (15,0%), >17% = Rendah (19,2%). Urutan tepat: Tinggi, Sedang, Rendah.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Rendah, Sedang, Tinggi</div></div><div class='text-xs text-[var(--muted-foreground)]'>Terbalik total (terjebak mengira persentase kecil = ketimpangan rendah!).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Tinggi, Sedang, Rendah</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; tepat mencocokkan batas <12%, 12%–17%, dan >17% Bank Dunia.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Tinggi, Tinggi, Sedang</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah pada Provinsi II (15,0% masuk Sedang, bukan Tinggi) dan III (19,2% masuk Rendah).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Sedang, Sedang, Rendah</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah pada Provinsi I (11,5% < 12% masuk Tinggi).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Tinggi, Rendah, Rendah</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah pada Provinsi II (15,0% belum melebihi 17%).</div></div></div>"
  },
  {
    "babId": "analisis_03",
    "babCode": "KK 7",
    "babTitle": "Analisis Deret Waktu, Multivariat Dasar & Interpretasi Output Statistik",
    "sub": "ANALISIS",
    "id": "MA21",
    "topic": "Menghitung Ramalan Moving Average Orde 3 (MA-3)",
    "stem": "Volume pengiriman barang bulanan di sebuah pelabuhan (ribu ton) selama 4 bulan terakhir berturut-turut adalah: <b>Bulan 1 = 80</b>; <b>Bulan 2 = 90</b>; <b>Bulan 3 = 102</b>; dan <b>Bulan 4 = 114</b>. Menggunakan metode <i>Simple Moving Average</i> orde <b>k = 3 (MA-3)</b>, nilai ramalan untuk <b>Bulan 5</b> adalah...",
    "options": [
      {
        "key": "A",
        "text": "96,50 ribu ton"
      },
      {
        "key": "B",
        "text": "90,67 ribu ton"
      },
      {
        "key": "C",
        "text": "102,00 ribu ton"
      },
      {
        "key": "D",
        "text": "108,00 ribu ton"
      },
      {
        "key": "E",
        "text": "126,00 ribu ton"
      }
    ],
    "answer": "C",
    "humanSummary": "MA-3 untuk Bulan 5 merata-ratakan tepat 3 observasi terakhir (Bulan 2, 3, dan 4): (90 + 102 + 114) / 3 = 306 / 3 = 102,00 ribu ton.",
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
                  "eq": "Orde k = 3 ⇒ ambil 3 observasi TERAKHIR: Y2 = 90, Y3 = 102, Y4 = 114",
                  "why": "Y1 = 80 sudah keluar dari jendela bergerak (moving window)!"
                },
                {
                  "eq": "Rumus MA-3: Ŷ_5 = (Y<sub>2</sub> + Y<sub>3</sub> + Y<sub>4</sub>) / 3",
                  "why": "Seluruh 3 periode mendapat bobot sama (1/3)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Jumlah = 90 + 102 + 114 = 306",
                  "why": "Perhatikan pola aritmetika 90, 102, 114 (beda +12) → rata-ratanya tepat suku tengah = 102!"
                },
                {
                  "eq": "Ŷ_5 = 306 / 3 = 102,00 ribu ton",
                  "why": "Catatan: MA sederhana tertinggal di bawah tren naik (102 < 114)!"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Nilai ramalan Bulan 5 dengan MA-3 adalah 102,00 ribu ton.",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Menghitung Ramalan Movin</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>MA-3 untuk Bulan 5 merata-ratakan tepat 3 observasi terakhir (Bulan 2, 3, dan 4): (90 + 102 + 114) / 3 = 306 / 3 = 102,00 ribu ton.</div></div>"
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
                  "eq": "Ambil 3 angka terakhir (90, 102, 114) → rata-rata barisan aritmetika = angka tengah = 102,00 → Opsi C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Nilai ramalan Bulan 5 dengan MA-3 adalah 102,00 ribu ton.",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Menghitung Ramalan Movin</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>MA-3 untuk Bulan 5 merata-ratakan tepat 3 observasi terakhir (Bulan 2, 3, dan 4): (90 + 102 + 114) / 3 = 306 / 3 = 102,00 ribu ton.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>96,50 ribu ton</div></div><div class='text-xs text-[var(--muted-foreground)]'>96,50 merata-ratakan seluruh 4 bulan (80+90+102+114)/4 (itu MA-4, bukan MA-3).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>90,67 ribu ton</div></div><div class='text-xs text-[var(--muted-foreground)]'>90,67 merata-ratakan 3 bulan PERTAMA (80+90+102)/3 alih-alih 3 bulan TERAKHIR.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>102,00 ribu ton</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; (90 + 102 + 114)/3 = 306/3 = 102,00 ribu ton.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>108,00 ribu ton</div></div><div class='text-xs text-[var(--muted-foreground)]'>108,00 adalah MA-2 dari dua bulan terakhir (102+114)/2.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>126,00 ribu ton</div></div><div class='text-xs text-[var(--muted-foreground)]'>126,00 adalah ekstrapolasi tren linear (+12), bukan hasil Simple Moving Average.</div></div></div>"
  },
  {
    "babId": "analisis_03",
    "babCode": "KK 7",
    "babTitle": "Analisis Deret Waktu, Multivariat Dasar & Interpretasi Output Statistik",
    "sub": "ANALISIS",
    "id": "MA22",
    "topic": "Menangani Non-Stasioneritas Varians vs Rata-Rata Sebelum ARIMA",
    "stem": "Seorang statistisi memeriksa plot deret waktu bulanan nilai transaksi ekspor sebelum membangun model ARIMA. Ia mendapati bahwa <b>varians (lebar fluktuasi) data semakin membesar drastis dari tahun ke tahun</b> (tidak stasioner dalam varians). Langkah prapemrosesan yang paling tepat dilakukan terlebih dahulu untuk menstabilkan varians tersebut adalah...",
    "options": [
      {
        "key": "A",
        "text": "Menghapus separuh data di tahun-tahun terakhir agar lebar fluktuasinya kecil"
      },
      {
        "key": "B",
        "text": "Menambahkan konstanta +100 pada seluruh observasi deret waktu"
      },
      {
        "key": "C",
        "text": "Langsung meningkatkan orde MA(q) menjadi q = 10 tanpa transformasi"
      },
      {
        "key": "D",
        "text": "Melakukan transformasi Box-Cox (seperti transformasi logaritma natural ln Y<sub>t</sub>) sebelum melakukan differencing untuk menstasionerkan rata-rata"
      },
      {
        "key": "E",
        "text": "Mengganti metode ARIMA dengan uji Chi-Square Independensi"
      }
    ],
    "answer": "D",
    "humanSummary": "Dalam prosedur Box-Jenkins ARIMA, ketidakstasioneran VARIANS distabilkan dengan transformasi kekuatan/Box-Cox (misal logaritma ln Y<sub>t</sub>), sedangkan ketidakstasioneran RATA-RATA diatasi dengan differencing (orde d).",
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
                  "eq": "Masalah terdeteksi: varians makin membesar lintas waktu (non-stasioner dalam varians)",
                  "why": "Membutuhkan penstabil varians sebelum differencing"
                },
                {
                  "eq": "Pembeda baku Box-Jenkins: Varians → Transformasi Box-Cox / Log (λ=0); Rata-rata → Differencing (ΔY<sub>t</sub>)",
                  "why": "Urutan kerja: stabilkan varians dulu, baru differencing!"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Transformasi ln(Y<sub>t</sub>) menekan fluktuasi skala besar secara proporsional sehingga varians menjadi homogen",
                  "why": "Juga membuat interpretasi differencing Δln(Y<sub>t</sub>) bermakna laju pertumbuhan (%)!"
                },
                {
                  "eq": "Menambah konstanta +100 tidak mengubah varians sedikit pun (Var(Y+c) = Var(Y))",
                  "why": "Menggugurkan opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "Lakukan transformasi Box-Cox / logaritma natural untuk menstabilkan varians sebelum tahap differencing.",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Menangani Non-Stasioneri</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Dalam prosedur Box-Jenkins ARIMA, ketidakstasioneran VARIANS distabilkan dengan transformasi kekuatan/Box-Cox (misal logaritma ln Y<sub>t</sub>), sedangkan ketidakstasioneran RATA-RATA diatasi dengan differencing (orde d).</div></div>"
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
                  "eq": "Ingat pasangan Box-Jenkins: 'Varians tak stasioner → Box-Cox/Log'; 'Rata-rata tak stasioner → Differencing' → Opsi D.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Lakukan transformasi Box-Cox / logaritma natural untuk menstabilkan varians sebelum tahap differencing.",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Menangani Non-Stasioneri</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Dalam prosedur Box-Jenkins ARIMA, ketidakstasioneran VARIANS distabilkan dengan transformasi kekuatan/Box-Cox (misal logaritma ln Y<sub>t</sub>), sedangkan ketidakstasioneran RATA-RATA diatasi dengan differencing (orde d).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Menghapus separuh data di tahun-tahun terakhir agar lebar fluktuasinya kecil</div></div><div class='text-xs text-[var(--muted-foreground)]'>Membuang data terbaru menghilangkan informasi paling relevan untuk peramalan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Menambahkan konstanta +100 pada seluruh observasi deret waktu</div></div><div class='text-xs text-[var(--muted-foreground)]'>Menambah konstanta tidak mengubah varians data sedikit pun.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Langsung meningkatkan orde MA(q) menjadi q = 10 tanpa transformasi</div></div><div class='text-xs text-[var(--muted-foreground)]'>Orde MA(10) tidak menyelesaikan heteroskedastisitas/non-stasioneritas varians dan menyebabkan overfitting.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Melakukan transformasi Box-Cox (seperti transformasi logaritma natural ln Y<sub>t</sub>) sebelum melakukan differencing untuk menstasionerkan rata-rata</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; transformasi Box-Cox/log adalah prosedur standar Box-Jenkins untuk menstabilkan varians.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Mengganti metode ARIMA dengan uji Chi-Square Independensi</div></div><div class='text-xs text-[var(--muted-foreground)]'>Chi-Square bukan metode peramalan deret waktu numerik.</div></div></div>"
  },
  {
    "babId": "analisis_03",
    "babCode": "KK 7",
    "babTitle": "Analisis Deret Waktu, Multivariat Dasar & Interpretasi Output Statistik",
    "sub": "ANALISIS",
    "id": "MA23",
    "topic": "Kriteria Kaiser (Eigenvalue > 1) & Proporsi Varians pada PCA",
    "stem": "Hasil Principal Component Analysis (PCA) pada matriks korelasi dari <b>6 variabel terstandarisasi</b> menghasilkan nilai <i>Eigenvalue</i> berurutan: <b>λ<sub>1</sub> = 3,00</b>; <b>λ<sub>2</sub> = 1,50</b>; <b>λ<sub>3</sub> = 0,60</b>; <b>λ<sub>4</sub> = 0,40</b>; <b>λ<sub>5</sub> = 0,30</b>; dan <b>λ<sub>6</sub> = 0,20</b>. Berdasarkan <b>Kriteria Kaiser (Eigenvalue &gt; 1)</b>, berapa komponen utama yang dipertahankan dan berapa persen total varians yang berhasil dijelaskan?",
    "options": [
      {
        "key": "A",
        "text": "1 komponen utama; menjelaskan 50,0% total varians"
      },
      {
        "key": "B",
        "text": "3 komponen utama; menjelaskan 85,0% total varians"
      },
      {
        "key": "C",
        "text": "2 komponen utama; menjelaskan 45,0% total varians"
      },
      {
        "key": "D",
        "text": "6 komponen utama; menjelaskan 100,0% total varians"
      },
      {
        "key": "E",
        "text": "2 komponen utama; menjelaskan 75,0% total varians"
      }
    ],
    "answer": "E",
    "humanSummary": "Pada 6 variabel terstandarisasi, total varians = Σλ_i = 6,00. Komponen dengan λ > 1 ada 2 buah (λ1=3,00 dan λ2=1,50), dengan proporsi kumulatif = (3,00 + 1,50) / 6,00 × 100% = 4,50 / 6,00 = 75,0%.",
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
                  "eq": "Total varians 6 variabel terstandarisasi = 6 × 1 = 6,00",
                  "why": "Cek: 3,00+1,50+0,60+0,40+0,30+0,20 = 6,00"
                },
                {
                  "eq": "Kriteria Kaiser: pertahankan komponen dengan Eigenvalue (λ) > 1",
                  "why": "Hanya PC1 (3,00) dan PC2 (1,50) yang > 1 ⇒ 2 komponen utama!"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Jumlah varians dijelaskan PC1 + PC2 = 3,00 + 1,50 = 4,50",
                  "why": "PC3 (0,60 < 1) menjelaskan varians lebih sedikit daripada 1 variabel tunggal"
                },
                {
                  "eq": "Persentase varians kumulatif = (4,50 / 6,00) × 100% = 3/4 × 100% = 75,0%",
                  "why": "Reduksi 6 variabel → 2 komponen sambil mempertahankan 75% informasi!"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi E",
              "color": "green",
              "lines": [
                {
                  "eq": "Dipertahankan 2 komponen utama yang menjelaskan 75,0% total varians.",
                  "why": "Kunci sahih: Opsi E"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Kriteria Kaiser (Eigenva</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada 6 variabel terstandarisasi, total varians = Σλ_i = 6,00. Komponen dengan λ > 1 ada 2 buah (λ1=3,00 dan λ2=1,50), dengan proporsi kumulatif = (3,00 + 1,50) / 6,00 × 100% = 4,50 / 6,00 = 75,0%.</div></div>"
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
                  "eq": "Hitung λ > 1: ada 2 (3,00 & 1,50) → (4,50 / 6) × 100% = 75,0% → Opsi E.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Dipertahankan 2 komponen utama yang menjelaskan 75,0% total varians.",
                  "why": "Opsi E ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Kriteria Kaiser (Eigenva</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada 6 variabel terstandarisasi, total varians = Σλ_i = 6,00. Komponen dengan λ > 1 ada 2 buah (λ1=3,00 dan λ2=1,50), dengan proporsi kumulatif = (3,00 + 1,50) / 6,00 × 100% = 4,50 / 6,00 = 75,0%.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>1 komponen utama; menjelaskan 50,0% total varians</div></div><div class='text-xs text-[var(--muted-foreground)]'>Melewatkan PC2 yang memiliki λ2 = 1,50 > 1.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>3 komponen utama; menjelaskan 85,0% total varians</div></div><div class='text-xs text-[var(--muted-foreground)]'>Memasukkan PC3 padahal λ3 = 0,60 < 1 (tidak memenuhi kriteria Kaiser).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>2 komponen utama; menjelaskan 45,0% total varians</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah membagi 4,50 dengan 10 (45%) alih-alih total varians 6,00 (75%).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>6 komponen utama; menjelaskan 100,0% total varians</div></div><div class='text-xs text-[var(--muted-foreground)]'>Mempertahankan semua 6 komponen tidak melakukan reduksi dimensi sama sekali.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>E &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>2 komponen utama; menjelaskan 75,0% total varians</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; 2 komponen (λ1, λ2 > 1) dengan kumulatif varians 4,50/6 = 75,0%.</div></div></div>"
  },
  {
    "babId": "analisis_03",
    "babCode": "KK 7",
    "babTitle": "Analisis Deret Waktu, Multivariat Dasar & Interpretasi Output Statistik",
    "sub": "ANALISIS",
    "id": "MA24",
    "topic": "Membaca Dendrogram pada Analisis Klaster Hierarki",
    "stem": "Pada visualisasi pohon <b>Dendrogram</b> hasil Analisis Klaster Hierarki (<i>Agglomerative</i>) terhadap 38 provinsi, jika seorang analis menggeser garis potong horizontal (<i>cut-off height</i>) <b>semakin tinggi ke atas</b> pada sumbu jarak penggabungan, maka dampak yang pasti terjadi adalah...",
    "options": [
      {
        "key": "A",
        "text": "Jumlah klaster yang terbentuk semakin sedikit dan heterogenitas (keragaman) di dalam tiap klaster semakin meningkat"
      },
      {
        "key": "B",
        "text": "Jumlah klaster yang terbentuk semakin banyak hingga menjadi 38 klaster"
      },
      {
        "key": "C",
        "text": "Anggota di dalam tiap klaster menjadi semakin seragam (homogen) mendekati identik"
      },
      {
        "key": "D",
        "text": "Seluruh variabel otomatis berubah menjadi berskala nominal"
      },
      {
        "key": "E",
        "text": "Algoritma berubah menjadi Regresi Logistik Biner"
      }
    ],
    "answer": "A",
    "humanSummary": "Pada Dendrogram agglomerative, makin tinggi garis potong (jarak makin besar), makin banyak cabang yang sudah bergabung sehingga jumlah klaster makin sedikit, namun anggota di dalam satu klaster menjadi lebih beragam (heterogenitas within-cluster naik).",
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
                  "eq": "Arah Agglomerative: bawah (jarak = 0, tiap provinsi 1 klaster → 38 klaster) menuju atas (semua bergabung → 1 klaster besar)",
                  "why": "Sumbu vertikal = jarak penggabungan"
                },
                {
                  "eq": "Menggeser garis potong lebih TINGGI ke atas",
                  "why": "Memotong lebih sedikit batang vertikal ⇒ jumlah klaster MAKIN SEDIKIT"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Karena kelompok-kelompok yang jaraknya makin jauh ikut digabung jadi satu klaster",
                  "why": "Keragaman/heterogenitas di dalam tiap klaster (within-cluster variance) MAKIN BESAR"
                },
                {
                  "eq": "Analis memilih tinggi potongan di tempat terjadi lonjakan jarak penggabungan besar (elbow pada dendrogram)",
                  "why": "Menjaga keseimbangan jumlah klaster & homogenitas"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Jumlah klaster makin sedikit dan heterogenitas di dalam tiap klaster makin meningkat.",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Membaca Dendrogram pada </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada Dendrogram agglomerative, makin tinggi garis potong (jarak makin besar), makin banyak cabang yang sudah bergabung sehingga jumlah klaster makin sedikit, namun anggota di dalam satu klaster menjadi lebih beragam (heterogenitas within-cluster naik).</div></div>"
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
                  "eq": "Dendrogram makin ke ATAS → makin menyatu (klaster makin SEDIKIT, anggota di dalamnya makin campur/HETEROGEN) → Opsi A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Jumlah klaster makin sedikit dan heterogenitas di dalam tiap klaster makin meningkat.",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Membaca Dendrogram pada </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada Dendrogram agglomerative, makin tinggi garis potong (jarak makin besar), makin banyak cabang yang sudah bergabung sehingga jumlah klaster makin sedikit, namun anggota di dalam satu klaster menjadi lebih beragam (heterogenitas within-cluster naik).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Jumlah klaster yang terbentuk semakin sedikit dan heterogenitas (keragaman) di dalam tiap klaster semakin meningkat</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; tepat menggambarkan geometri pemotongan Dendrogram agglomerative.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Jumlah klaster yang terbentuk semakin banyak hingga menjadi 38 klaster</div></div><div class='text-xs text-[var(--muted-foreground)]'>Terbalik; 38 klaster justru terjadi jika garis potong berada di dasar paling bawah (jarak = 0).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Anggota di dalam tiap klaster menjadi semakin seragam (homogen) mendekati identik</div></div><div class='text-xs text-[var(--muted-foreground)]'>Terbalik; makin ke atas jarak antar-anggota makin besar sehingga makin heterogen.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Seluruh variabel otomatis berubah menjadi berskala nominal</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; pemotongan dendrogram tidak mengubah skala variabel.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Algoritma berubah menjadi Regresi Logistik Biner</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; klaster hierarki tetap metode unsupervised.</div></div></div>"
  },
  {
    "babId": "analisis_03",
    "babCode": "KK 7",
    "babTitle": "Analisis Deret Waktu, Multivariat Dasar & Interpretasi Output Statistik",
    "sub": "ANALISIS",
    "id": "MA25",
    "topic": "Uji Goodness-of-Fit Hosmer-Lemeshow pada Regresi Logistik",
    "stem": "Setelah mengestimasi model Regresi Logistik Biner menggunakan <i>Maximum Likelihood Estimation</i> (MLE), seorang statistisi memeriksa tabel uji kelayakan model <b>Hosmer-Lemeshow Test</b> dan memperoleh nilai <b><i>p</i>-value = 0,420</b> (taraf signifikansi α = 0,05). Kesimpulan yang tepat mengenai kelayakan model tersebut adalah...",
    "options": [
      {
        "key": "A",
        "text": "Model tidak layak (buruk) karena p-value lebih besar dari 0,05"
      },
      {
        "key": "B",
        "text": "Gagal menolak H0 (tidak ada perbedaan signifikan antara nilai observasi dan prediksi model), sehingga model dinyatakan layak (good fit) untuk menjelaskan data"
      },
      {
        "key": "C",
        "text": "Seluruh variabel independen dalam model pasti memiliki p-value > 0,05"
      },
      {
        "key": "D",
        "text": "Model memiliki koefisien determinasi R² tepat sebesar 42,0%"
      },
      {
        "key": "E",
        "text": "Harus mengganti MLE dengan metode Ordinary Least Squares (OLS)"
      }
    ],
    "answer": "B",
    "humanSummary": "Pada uji Hosmer-Lemeshow, H0 menyatakan model sesuai/fit dengan data observasi (tidak ada perbedaan nyata antara frekuensi observasi dan prediksi). Karena p = 0,420 > 0,05, kita GAGAL menolak H0 → model FIT/LAYAK!",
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
                  "eq": "Hipotesis Uji Hosmer-Lemeshow: H0 = Model layak/sesuai data (observasi ≈ prediksi); H1 = Model tidak layak",
                  "why": "Jebakan klasik: pada uji Goodness-of-Fit, kita MENGHARAPKAN gagal tolak H0 (p > 0,05)!"
                },
                {
                  "eq": "p-value = 0,420 > α = 0,05",
                  "why": "Keputusan: Gagal tolak H0 → model layak (good fit)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Bandingkan dengan Uji Parsial Wald / Omnibus Likelihood Ratio: untuk signifikansi prediktor kita ingin p < 0,05",
                  "why": "Sebaliknya untuk uji kecocokan (Hosmer-Lemeshow, uji normalitas Shapiro-Wilk, uji White Noise Ljung-Box) kita ingin p > 0,05!"
                },
                {
                  "eq": "Estimasi logistik tetap memakai MLE (bukan OLS)",
                  "why": "Menggugurkan opsi E"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Gagal menolak H0 sehingga model Regresi Logistik dinyatakan layak (good fit).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Uji Goodness-of-Fit Hosm</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada uji Hosmer-Lemeshow, H0 menyatakan model sesuai/fit dengan data observasi (tidak ada perbedaan nyata antara frekuensi observasi dan prediksi). Karena p = 0,420 > 0,05, kita GAGAL menolak H0 → model FIT/LAYAK!</div></div>"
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
                  "eq": "Ingat aturan emas uji kecocokan (Hosmer-Lemeshow): p > 0,05 = BAGUS / MODEL FIT! → Opsi B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Gagal menolak H0 sehingga model Regresi Logistik dinyatakan layak (good fit).",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Uji Goodness-of-Fit Hosm</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada uji Hosmer-Lemeshow, H0 menyatakan model sesuai/fit dengan data observasi (tidak ada perbedaan nyata antara frekuensi observasi dan prediksi). Karena p = 0,420 > 0,05, kita GAGAL menolak H0 → model FIT/LAYAK!</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Model tidak layak (buruk) karena p-value lebih besar dari 0,05</div></div><div class='text-xs text-[var(--muted-foreground)]'>Jebakan paling sering di CAT! Peserta refleks mengira p > 0,05 selalu berarti 'jelek', padahal pada uji kecocokan H0-nya adalah 'model fit'.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Gagal menolak H0 (tidak ada perbedaan signifikan antara nilai observasi dan prediksi model), sehingga model dinyatakan layak (good fit) untuk menjelaskan data</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; p = 0,420 > 0,05 gagal menolak H0 sehingga model dinyatakan fit dengan data.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Seluruh variabel independen dalam model pasti memiliki p-value > 0,05</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; kelayakan keseluruhan (Hosmer-Lemeshow) tidak berarti variabel independennya tidak signifikan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Model memiliki koefisien determinasi R² tepat sebesar 42,0%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; p-value Hosmer-Lemeshow bukan nilai R²/Pseudo-R².</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Harus mengganti MLE dengan metode Ordinary Least Squares (OLS)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; OLS tidak tepat untuk variabel dependen biner.</div></div></div>"
  },
  {
    "babId": "analisis_03",
    "babCode": "KK 7",
    "babTitle": "Analisis Deret Waktu, Multivariat Dasar & Interpretasi Output Statistik",
    "sub": "ANALISIS",
    "id": "MA26",
    "topic": "Derajat Bebas & Interpretasi Tabel Output Uji Chi-Square",
    "stem": "Seorang statistisi menguji hubungan antara <b>Tingkat Pendidikan</b> (3 kategori: SD, SMP, SMA+) dan <b>Sektor Pekerjaan Utama</b> (4 kategori: Pertanian, Industri, Perdagangan, Jasa) menggunakan Uji Chi-Square Independensi (α = 0,05). Diperoleh statistik uji <b>χ²<sub>hitung</sub> = 18,40</b> dengan <b><i>p</i>-value = 0,005</b> (semua sel memiliki expected count &gt; 10). Derajat bebas (<i>df</i>) dan kesimpulan uji yang tepat adalah...",
    "options": [
      {
        "key": "A",
        "text": "df = 12; tidak ada hubungan antara pendidikan dan sektor pekerjaan"
      },
      {
        "key": "B",
        "text": "df = 7; ada hubungan signifikan antara pendidikan dan sektor pekerjaan"
      },
      {
        "key": "C",
        "text": "df = 6; tidak ada hubungan signifikan karena χ²_hitung < 20"
      },
      {
        "key": "D",
        "text": "df = 6; tolak H0 sehingga terdapat hubungan (asosiasi) yang signifikan antara tingkat pendidikan dan sektor pekerjaan"
      },
      {
        "key": "E",
        "text": "df = 11; tingkat pendidikan terbukti secara mutlak menyebabkan pilihan sektor pekerjaan"
      }
    ],
    "answer": "D",
    "humanSummary": "Untuk tabel r × c = 3 × 4, derajat bebas df = (r−1)(c−1) = (3−1)(4−1) = 2 × 3 = 6. Karena p-value = 0,005 < 0,05, H0 (saling bebas) ditolak sehingga terdapat asosiasi signifikan antara pendidikan dan sektor pekerjaan.",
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
                  "eq": "Jumlah baris r = 3; jumlah kolom c = 4",
                  "why": "Rumus df Chi-Square Independensi: df = (r − 1)(c − 1)"
                },
                {
                  "eq": "df = (3 − 1) × (4 − 1) = 2 × 3 = 6",
                  "why": "Syarat expected count > 10 terpenuhi sempurna"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "H0: Pendidikan dan Sektor Pekerjaan saling bebas (independen)",
                  "why": "H1: Terdapat hubungan/asosiasi di antara keduanya"
                },
                {
                  "eq": "p-value = 0,005 < α = 0,05 ⇒ Tolak H0",
                  "why": "Kesimpulan: terdapat asosiasi signifikan (namun Chi-Square menguji asosiasi, bukan sebab-akibat mutlak!)"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "df = 6 dan tolak H0 (ada asosiasi signifikan antara pendidikan dan sektor pekerjaan).",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Derajat Bebas & Interpre</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Untuk tabel r × c = 3 × 4, derajat bebas df = (r−1)(c−1) = (3−1)(4−1) = 2 × 3 = 6. Karena p-value = 0,005 < 0,05, H0 (saling bebas) ditolak sehingga terdapat asosiasi signifikan antara pendidikan dan sektor pekerjaan.</div></div>"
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
                  "eq": "df = (3−1)(4−1) = 6; p = 0,005 < 0,05 → Tolak H0 (ada asosiasi signifikan) → Opsi D.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "df = 6 dan tolak H0 (ada asosiasi signifikan antara pendidikan dan sektor pekerjaan).",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Derajat Bebas & Interpre</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Untuk tabel r × c = 3 × 4, derajat bebas df = (r−1)(c−1) = (3−1)(4−1) = 2 × 3 = 6. Karena p-value = 0,005 < 0,05, H0 (saling bebas) ditolak sehingga terdapat asosiasi signifikan antara pendidikan dan sektor pekerjaan.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>df = 12; tidak ada hubungan antara pendidikan dan sektor pekerjaan</div></div><div class='text-xs text-[var(--muted-foreground)]'>df = 12 salah mengalikan r × c (3 × 4) dan kesimpulannya bertolak belakang dengan p = 0,005.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>df = 7; ada hubungan signifikan antara pendidikan dan sektor pekerjaan</div></div><div class='text-xs text-[var(--muted-foreground)]'>df = 7 salah menjumlahkan r + c (3 + 4).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>df = 6; tidak ada hubungan signifikan karena χ²_hitung < 20</div></div><div class='text-xs text-[var(--muted-foreground)]'>df = 6 benar, tetapi kesimpulannya salah karena p = 0,005 < 0,05 jelas signifikan.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>df = 6; tolak H0 sehingga terdapat hubungan (asosiasi) yang signifikan antara tingkat pendidikan dan sektor pekerjaan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; df = 6 dan keputusan penolakan H0 berdasarkan p = 0,005 < 0,05 sangat tepat.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>df = 11; tingkat pendidikan terbukti secara mutlak menyebabkan pilihan sektor pekerjaan</div></div><div class='text-xs text-[var(--muted-foreground)]'>df = 11 salah (3×4−1) dan uji Chi-Square tidak membuktikan kausalitas mutlak.</div></div></div>"
  },
  {
    "babId": "analisis_03",
    "babCode": "KK 7",
    "babTitle": "Analisis Deret Waktu, Multivariat Dasar & Interpretasi Output Statistik",
    "sub": "ANALISIS",
    "id": "MA27",
    "topic": "Diagnostik Residual ARIMA: Syarat White Noise & Uji Ljung-Box",
    "stem": "Setelah mengestimasi kandidat model <b>ARIMA(1,1,1)</b>, seorang statistisi memeriksa syarat kecukupan residual (<i>diagnostic checking</i>) menggunakan <b>Uji Ljung-Box</b>. Kondisi hasil Uji Ljung-Box yang menunjukkan bahwa residual model sudah bersifat <b><i>White Noise</i></b> (bebas autokorelasi sisa) dan model siap digunakan untuk peramalan adalah...",
    "options": [
      {
        "key": "A",
        "text": "p-value Ljung-Box < 0,001 sehingga menolak H0"
      },
      {
        "key": "B",
        "text": "Nilai statistik Q Ljung-Box harus sebesar mungkin mendekati tak hingga"
      },
      {
        "key": "C",
        "text": "Grafik ACF residual memiliki banyak batang yang keluar melewati batas kepercayaan ±2/√n"
      },
      {
        "key": "D",
        "text": "Residual harus memiliki tren linear naik yang kuat"
      },
      {
        "key": "E",
        "text": "p-value Ljung-Box > α (misal p = 0,65 > 0,05) sehingga gagal menolak H0 bahwa tidak ada autokorelasi signifikan pada residual"
      }
    ],
    "answer": "E",
    "humanSummary": "Pada Uji Ljung-Box, H0 menyatakan residual bersifat White Noise (tidak ada autokorelasi hingga lag k). Agar model ARIMA dinyatakan memadai, kita harus GAGAL menolak H0 (p-value > 0,05).",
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
                  "eq": "H0 Uji Ljung-Box: ρ1 = ρ2 = ... = ρk = 0 (residual saling bebas / White Noise)",
                  "why": "Jika masih ada autokorelasi residual, artinya masih ada pola yang belum tertangkap model!"
                },
                {
                  "eq": "Kriteria lolos diagnostik ARIMA: p-value Ljung-Box > 0,05 (gagal tolak H0)",
                  "why": "Ditunjang seluruh spike ACF residual berada di dalam pita batas ±2/√n"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Jika p-value < 0,05 → tolak H0 → residual BUKAN White Noise → perlu revisi orde (p, d, q) atau tambah komponen musiman!",
                  "why": "Proses iteratif Box-Jenkins"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi E",
              "color": "green",
              "lines": [
                {
                  "eq": "Model layak diramalkan apabila p-value Uji Ljung-Box > α (gagal menolak H0 White Noise).",
                  "why": "Kunci sahih: Opsi E"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Diagnostik Residual ARIM</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada Uji Ljung-Box, H0 menyatakan residual bersifat White Noise (tidak ada autokorelasi hingga lag k). Agar model ARIMA dinyatakan memadai, kita harus GAGAL menolak H0 (p-value > 0,05).</div></div>"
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
                  "eq": "Sama seperti Hosmer-Lemeshow & uji asumsi: Uji Ljung-Box White Noise menginginkan p-value > 0,05 (bebas autokorelasi sisa) → Opsi E.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Model layak diramalkan apabila p-value Uji Ljung-Box > α (gagal menolak H0 White Noise).",
                  "why": "Opsi E ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Diagnostik Residual ARIM</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada Uji Ljung-Box, H0 menyatakan residual bersifat White Noise (tidak ada autokorelasi hingga lag k). Agar model ARIMA dinyatakan memadai, kita harus GAGAL menolak H0 (p-value > 0,05).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>p-value Ljung-Box < 0,001 sehingga menolak H0</div></div><div class='text-xs text-[var(--muted-foreground)]'>p < 0,001 justru menandakan masih ada autokorelasi kuat pada residual (model belum cukup!).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Nilai statistik Q Ljung-Box harus sebesar mungkin mendekati tak hingga</div></div><div class='text-xs text-[var(--muted-foreground)]'>Statistik Q sangat besar berarti autokorelasi residual besar (buruk).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Grafik ACF residual memiliki banyak batang yang keluar melewati batas kepercayaan ±2/√n</div></div><div class='text-xs text-[var(--muted-foreground)]'>Banyak lag ACF residual melewati batas signifikan menandakan residual belum White Noise.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Residual harus memiliki tren linear naik yang kuat</div></div><div class='text-xs text-[var(--muted-foreground)]'>Residual White Noise harus berpusat di 0 tanpa tren maupun pola.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>E &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>p-value Ljung-Box > α (misal p = 0,65 > 0,05) sehingga gagal menolak H0 bahwa tidak ada autokorelasi signifikan pada residual</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; gagal tolak H0 (p > 0,05) pada uji Ljung-Box membuktikan residual sudah White Noise.</div></div></div>"
  },
  {
    "babId": "analisis_03",
    "babCode": "KK 7",
    "babTitle": "Analisis Deret Waktu, Multivariat Dasar & Interpretasi Output Statistik",
    "sub": "ANALISIS",
    "id": "MA28",
    "topic": "Membaca Tabel Output Uji Post-Hoc Tukey HSD Pasca-ANOVA",
    "stem": "Uji One-Way ANOVA rata-rata produktivitas padi (ton/ha) antar 3 zona agroklimat (<b>Zona A, Zona B, dan Zona C</b>) menghasilkan p-value = 0,002. Uji lanjut <b>Tukey HSD</b> memberikan p-value antar-pasangan sebagai berikut:<br>• Zona A vs Zona B: <b>p = 0,003</b><br>• Zona A vs Zona C: <b>p = 0,012</b><br>• Zona B vs Zona C: <b>p = 0,480</b><br>Kesimpulan yang paling akurat pada taraf α = 5% adalah...",
    "options": [
      {
        "key": "A",
        "text": "Rata-rata produktivitas Zona A berbeda signifikan dibandingkan Zona B maupun Zona C, sedangkan antara Zona B dan Zona C tidak terdapat perbedaan signifikan"
      },
      {
        "key": "B",
        "text": "Ketiga zona memiliki rata-rata produktivitas yang seluruhnya berbeda signifikan satu sama lain"
      },
      {
        "key": "C",
        "text": "Tidak ada satu pun pasangan zona yang berbeda signifikan karena B vs C memiliki p = 0,480"
      },
      {
        "key": "D",
        "text": "Rata-rata produktivitas Zona B pasti lebih tinggi dari Zona A dan Zona C"
      },
      {
        "key": "E",
        "text": "Hasil ANOVA (p = 0,002) bertentangan dengan hasil Tukey HSD sehingga data harus dibuang"
      }
    ],
    "answer": "A",
    "humanSummary": "Pada α = 0,05: A vs B (p=0,003 < 0,05) berbeda signifikan, A vs C (p=0,012 < 0,05) berbeda signifikan, sedangkan B vs C (p=0,480 > 0,05) tidak berbeda signifikan.",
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
                  "eq": "A vs B: p = 0,003 < 0,05 ⇒ BERBEDA signifikan",
                  "why": "Bandingkan tiap pasangan dengan α = 0,05"
                },
                {
                  "eq": "A vs C: p = 0,012 < 0,05 ⇒ BERBEDA signifikan",
                  "why": "Zona A berbeda dari kedua zona lainnya"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "B vs C: p = 0,480 > 0,05 ⇒ TIDAK berbeda signifikan",
                  "why": "Rata-rata B dan C secara statistik setara"
                },
                {
                  "eq": "Catatan: tanpa melihat tanda selisih rata-rata (mean difference), kita tidak tahu mana yang lebih tinggi",
                  "why": "Menggugurkan opsi D"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Zona A berbeda signifikan dari Zona B dan C, sedangkan Zona B dan C tidak berbeda signifikan.",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Membaca Tabel Output Uji</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada α = 0,05: A vs B (p=0,003 < 0,05) berbeda signifikan, A vs C (p=0,012 < 0,05) berbeda signifikan, sedangkan B vs C (p=0,480 > 0,05) tidak berbeda signifikan.</div></div>"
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
                  "eq": "Cek tiap pasangan terhadap 0,05: A–B (<0,05 beda), A–C (<0,05 beda), B–C (>0,05 sama) → Opsi A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Zona A berbeda signifikan dari Zona B dan C, sedangkan Zona B dan C tidak berbeda signifikan.",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Membaca Tabel Output Uji</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada α = 0,05: A vs B (p=0,003 < 0,05) berbeda signifikan, A vs C (p=0,012 < 0,05) berbeda signifikan, sedangkan B vs C (p=0,480 > 0,05) tidak berbeda signifikan.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Rata-rata produktivitas Zona A berbeda signifikan dibandingkan Zona B maupun Zona C, sedangkan antara Zona B dan Zona C tidak terdapat perbedaan signifikan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; tepat membaca ketiga pasangan p-value Tukey HSD tanpa menambah asumsi arah yang tak diketahui.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Ketiga zona memiliki rata-rata produktivitas yang seluruhnya berbeda signifikan satu sama lain</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; pasangan B vs C memiliki p = 0,480 > 0,05 (tidak berbeda signifikan).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Tidak ada satu pun pasangan zona yang berbeda signifikan karena B vs C memiliki p = 0,480</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; pasangan A–B dan A–C jelas berbeda signifikan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Rata-rata produktivitas Zona B pasti lebih tinggi dari Zona A dan Zona C</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; informasi p-value saja tidak menyebutkan apakah B lebih tinggi atau lebih rendah dari A.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Hasil ANOVA (p = 0,002) bertentangan dengan hasil Tukey HSD sehingga data harus dibuang</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; ANOVA hanya menyatakan 'minimal ada 1 pasangan beda', sehingga sangat konsisten dengan hasil Tukey HSD!</div></div></div>"
  },
  {
    "babId": "analisis_03",
    "babCode": "KK 7",
    "babTitle": "Analisis Deret Waktu, Multivariat Dasar & Interpretasi Output Statistik",
    "sub": "ANALISIS",
    "id": "MA29",
    "topic": "Menghitung VIF dan Tolerance dari Regresi Auxiliari",
    "stem": "Dalam pemeriksaan multikolinearitas model regresi berganda, regresi pendamping (<i>auxiliary regression</i>) antara prediktor <i>X<sub>1</sub></i> terhadap seluruh prediktor lainnya menghasilkan koefisien determinasi <b>R<sub>1</sub><sup>2</sup> = 0,90</b>. Besarnya nilai <b>Tolerance</b> dan <b>VIF (<i>Variance Inflation Factor</i>)</b> untuk variabel <i>X<sub>1</sub></i> berturut-turut adalah...",
    "options": [
      {
        "key": "A",
        "text": "Tolerance = 0,90 dan VIF = 1,11"
      },
      {
        "key": "B",
        "text": "Tolerance = 0,10 dan VIF = 10,00"
      },
      {
        "key": "C",
        "text": "Tolerance = 0,10 dan VIF = 0,10"
      },
      {
        "key": "D",
        "text": "Tolerance = 0,90 dan VIF = 10,00"
      },
      {
        "key": "E",
        "text": "Tolerance = 0,01 dan VIF = 100,00"
      }
    ],
    "answer": "B",
    "humanSummary": "Tolerance = 1 − R_1² = 1 − 0,90 = 0,10; sedangkan VIF = 1 / Tolerance = 1 / 0,10 = 10,00 (batas ambang multikolinearitas serius).",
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
                  "eq": "Rumus Tolerance = 1 − R_j²",
                  "why": "Mengukur proporsi varians X<sub>1</sub> yang TIDAK dijelaskan oleh prediktor lain"
                },
                {
                  "eq": "Rumus VIF = 1 / (1 − R_j²) = 1 / Tolerance",
                  "why": "Kebalikan langsung dari Tolerance"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Tolerance = 1 − 0,90 = 0,10",
                  "why": "Hanya 10% informasi X<sub>1</sub> yang unik (90% redundan dengan prediktor lain!)"
                },
                {
                  "eq": "VIF = 1 / 0,10 = 10,00",
                  "why": "Mencapai batas klasik multikolinearitas serius (VIF ≥ 10 atau Tolerance ≤ 0,10)"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Tolerance = 0,10 dan VIF = 10,00.",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Menghitung VIF dan Toler</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Tolerance = 1 − R_1² = 1 − 0,90 = 0,10; sedangkan VIF = 1 / Tolerance = 1 / 0,10 = 10,00 (batas ambang multikolinearitas serius).</div></div>"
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
                  "eq": "Tolerance = 1 − 0,90 = 0,10; VIF = 1 / 0,10 = 10,00 → Opsi B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Tolerance = 0,10 dan VIF = 10,00.",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Menghitung VIF dan Toler</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Tolerance = 1 − R_1² = 1 − 0,90 = 0,10; sedangkan VIF = 1 / Tolerance = 1 / 0,10 = 10,00 (batas ambang multikolinearitas serius).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Tolerance = 0,90 dan VIF = 1,11</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah memakai R² (0,90) langsung sebagai Tolerance.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Tolerance = 0,10 dan VIF = 10,00</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; Tolerance = 0,10 dan VIF = 1/0,10 = 10,00.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Tolerance = 0,10 dan VIF = 0,10</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah menganggap VIF sama dengan Tolerance.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Tolerance = 0,90 dan VIF = 10,00</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tolerance salah (seharusnya 1 − 0,90 = 0,10).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Tolerance = 0,01 dan VIF = 100,00</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah menghitung 1 − 0,90 menjadi 0,01.</div></div></div>"
  },
  {
    "babId": "analisis_03",
    "babCode": "KK 7",
    "babTitle": "Analisis Deret Waktu, Multivariat Dasar & Interpretasi Output Statistik",
    "sub": "ANALISIS",
    "id": "MA30",
    "topic": "Menghitung MAPE pada Evaluasi Akurasi Peramalan",
    "stem": "Hasil pengujian model peramalan selama 2 periode uji menunjukkan:<br>• Periode 1: Aktual <b>Y<sub>1</sub> = 100</b>, Ramalan <b>Ŷ<sub>1</sub> = 90</b><br>• Periode 2: Aktual <b>Y<sub>2</sub> = 200</b>, Ramalan <b>Ŷ<sub>2</sub> = 210</b><br>Besarnya <b>MAPE</b> (<i>Mean Absolute Percentage Error</i>) model peramalan tersebut adalah...",
    "options": [
      {
        "key": "A",
        "text": "2,50%"
      },
      {
        "key": "B",
        "text": "10,00%"
      },
      {
        "key": "C",
        "text": "7,50%"
      },
      {
        "key": "D",
        "text": "15,00%"
      },
      {
        "key": "E",
        "text": "6,67%"
      }
    ],
    "answer": "C",
    "humanSummary": "Galat persen absolut Periode 1 = |100−90|/100 = 10%, Periode 2 = |200−210|/200 = 5%. Maka MAPE = (10% + 5%) / 2 = 7,50%.",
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
                  "eq": "Rumus MAPE = (1/n) · Σ |(Y<sub>t</sub> − Ŷ_t) / Y<sub>t</sub>| × 100%",
                  "why": "Gunakan tanda nilai mutlak agar galat positif & negatif tidak saling meniadakan!"
                },
                {
                  "eq": "Periode 1: |100 − 90| / 100 × 100% = 10 / 100 × 100% = 10,0%",
                  "why": "Galat absolut 10 unit pada basis 100"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Periode 2: |200 − 210| / 200 × 100% = 10 / 200 × 100% = 5,0%",
                  "why": "Galat absolut 10 unit pada basis 200"
                },
                {
                  "eq": "MAPE = (10,0% + 5,0%) / 2 = 15,0% / 2 = 7,50%",
                  "why": "Kinerja peramalan sangat baik (<10%)"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Nilai MAPE model peramalan tersebut adalah 7,50%.",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Menghitung MAPE pada Eva</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Galat persen absolut Periode 1 = |100−90|/100 = 10%, Periode 2 = |200−210|/200 = 5%. Maka MAPE = (10% + 5%) / 2 = 7,50%.</div></div>"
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
                  "eq": "Periode 1 = 10/100 (10%), Periode 2 = 10/200 (5%) → rata-rata = 7,50% → Opsi C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Nilai MAPE model peramalan tersebut adalah 7,50%.",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Menghitung MAPE pada Eva</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Galat persen absolut Periode 1 = |100−90|/100 = 10%, Periode 2 = |200−210|/200 = 5%. Maka MAPE = (10% + 5%) / 2 = 7,50%.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>2,50%</div></div><div class='text-xs text-[var(--muted-foreground)]'>2,50% salah tidak memakai nilai mutlak: (+10% − 5%)/2 = 2,5% (kesalahan saling meniadakan!).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>10,00%</div></div><div class='text-xs text-[var(--muted-foreground)]'>10,00% adalah MAE (rata-rata galat absolut = (10+10)/2 = 10 unit), bukan MAPE (%)!</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>7,50%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; (10% + 5%) / 2 = 7,50%.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>15,00%</div></div><div class='text-xs text-[var(--muted-foreground)]'>15,00% lupa membagi dengan n = 2.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>6,67%</div></div><div class='text-xs text-[var(--muted-foreground)]'>6,67% menghitung total galat dibagi total aktual (20/300 = WAPE, bukan MAPE standar).</div></div></div>"
  },
  {
    "babId": "analisis_04",
    "babCode": "KK 8",
    "babTitle": "Diseminasi Hasil Statistik, Visualisasi Data & Statistical Disclosure Control",
    "sub": "ANALISIS",
    "id": "MA31",
    "topic": "Pemilihan Grafik Komposisi Proporsi Lintas Waktu",
    "stem": "Seorang statistisi ingin memvisualisasikan perubahan <b>struktur/pangsa persentase (total selalu 100%)</b> dari 3 sektor utama (Pertanian, Industri, dan Jasa) terhadap PDB Indonesia setiap tahun selama 10 tahun (2016–2025) dalam satu grafik yang ringkas dan mudah dibaca. Jenis grafik yang paling tepat adalah...",
    "options": [
      {
        "key": "A",
        "text": "10 buah Pie Chart terpisah yang dijejerkan dalam satu halaman"
      },
      {
        "key": "B",
        "text": "Scatter Plot dengan 3 warna titik"
      },
      {
        "key": "C",
        "text": "Histogram 10 kelas"
      },
      {
        "key": "D",
        "text": "100% Stacked Area Chart atau 100% Stacked Column Chart"
      },
      {
        "key": "E",
        "text": "Boxplot tunggal"
      }
    ],
    "answer": "D",
    "humanSummary": "Untuk menampilkan evolusi komposisi bagian-terhadap-keseluruhan (total 100%) dari sedikit kategori (3 sektor) sepanjang waktu (10 tahun), 100% Stacked Area Chart atau 100% Stacked Column Chart adalah standar paling jernih.",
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
                  "eq": "Dimensi data: 1 dimensi waktu (10 tahun) × 3 kategori sektor yang selalu berjumlah 100%",
                  "why": "Kombinasi tren waktu + komposisi part-to-whole"
                },
                {
                  "eq": "Menjejerkan 10 Pie Chart memaksa mata melompat-lompat membandingkan 30 sudut irisan",
                  "why": "Sangat tidak efektif (menggugurkan opsi A)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "100% Stacked Area / 100% Stacked Column Chart menampakkan langsung penyusutan pangsa Pertanian & perluasan pangsa Jasa dari kiri ke kanan",
                  "why": "Jumlah kategori hanya 3 sehingga sangat bersih dan terbaca"
                },
                {
                  "eq": "Sumbu Y mulai 0% hingga 100% tanpa distorsi",
                  "why": "Kaidah visualisasi anti-distorsi terpenuhi"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "Gunakan 100% Stacked Area Chart atau 100% Stacked Column Chart.",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Pemilihan Grafik Komposi</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Untuk menampilkan evolusi komposisi bagian-terhadap-keseluruhan (total 100%) dari sedikit kategori (3 sektor) sepanjang waktu (10 tahun), 100% Stacked Area Chart atau 100% Stacked Column Chart adalah standar paling jernih.</div></div>"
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
                  "eq": "Komposisi 100% (sedikit kategori) + berubah sepanjang waktu = 100% Stacked Area/Column Chart → Opsi D.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Gunakan 100% Stacked Area Chart atau 100% Stacked Column Chart.",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Pemilihan Grafik Komposi</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Untuk menampilkan evolusi komposisi bagian-terhadap-keseluruhan (total 100%) dari sedikit kategori (3 sektor) sepanjang waktu (10 tahun), 100% Stacked Area Chart atau 100% Stacked Column Chart adalah standar paling jernih.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>10 buah Pie Chart terpisah yang dijejerkan dalam satu halaman</div></div><div class='text-xs text-[var(--muted-foreground)]'>10 Pie Chart berdampingan sangat buruk untuk membaca tren perubahan proporsi lintas waktu.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Scatter Plot dengan 3 warna titik</div></div><div class='text-xs text-[var(--muted-foreground)]'>Scatter Plot untuk korelasi 2 variabel numerik, bukan komposisi 100% lintas waktu.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Histogram 10 kelas</div></div><div class='text-xs text-[var(--muted-foreground)]'>Histogram untuk distribusi frekuensi 1 variabel numerik kontinu.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>100% Stacked Area Chart atau 100% Stacked Column Chart</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; tepat memadukan pesan komposisi 100% dan pergeseran waktu dalam satu tampilan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Boxplot tunggal</div></div><div class='text-xs text-[var(--muted-foreground)]'>Boxplot untuk ringkasan 5 angka & outlier, bukan pangsa 3 sektor.</div></div></div>"
  },
  {
    "babId": "analisis_04",
    "babCode": "KK 8",
    "babTitle": "Diseminasi Hasil Statistik, Visualisasi Data & Statistical Disclosure Control",
    "sub": "ANALISIS",
    "id": "MA32",
    "topic": "Klasifikasi Teknik SDC: Non-Perturbatif vs Perturbatif",
    "stem": "Dalam metodologi <i>Statistical Disclosure Control</i> (SDC) untuk berkas mikrodata, teknik SDC dibagi menjadi metode <b>Non-Perturbatif</b> (mengurangi detail tanpa memodifikasi nilai menjadi angka baru yang berbeda) dan metode <b>Perturbatif</b> (memodifikasi/mengusik nilai asli secara terkontrol). Manakah pasangan teknik yang <b>keduanya termasuk metode Perturbatif</b>?",
    "options": [
      {
        "key": "A",
        "text": "Top-Coding dan Global Recoding"
      },
      {
        "key": "B",
        "text": "Local Suppression dan Global Recoding"
      },
      {
        "key": "C",
        "text": "Penghapusan Direct Identifiers dan Top-Coding"
      },
      {
        "key": "D",
        "text": "Bottom-Coding dan Primary Suppression"
      },
      {
        "key": "E",
        "text": "Noise Addition (Penambahan Derau Acak) dan Data Swapping (Pertukaran Nilai Antar-Unit)"
      }
    ],
    "answer": "E",
    "humanSummary": "Noise Addition (menambah galat acak terkontrol ke angka pendapatan/omzet) dan Data Swapping (menukar atribut antar-responden mirip) sama-sama mengubah/mengusik nilai asli observasi sehingga keduanya termasuk metode SDC Perturbatif.",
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
                  "eq": "SDC Non-Perturbatif: Global Recoding, Top/Bottom-Coding, Local Suppression, Sampling",
                  "why": "Tidak pernah menulis angka palsu; hanya memperkasar kategori atau menyembunyikan nilai"
                },
                {
                  "eq": "SDC Perturbatif: Noise Addition, Data Swapping, Microaggregation, Post-Randomization (PRAM)",
                  "why": "Mengusik/memodifikasi nilai asli dengan menjaga struktur statistik agregat (mean/varians/korelasi)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Cek opsi A–D: seluruhnya hanya berisi Top/Bottom-Coding, Recoding, Suppression, & penghapusan ID (semuanya Non-Perturbatif)",
                  "why": "Hanya Opsi E yang murni berisi pasangan metode Perturbatif"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi E",
              "color": "green",
              "lines": [
                {
                  "eq": "Noise Addition dan Data Swapping keduanya termasuk metode SDC Perturbatif.",
                  "why": "Kunci sahih: Opsi E"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Klasifikasi Teknik SDC: </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Noise Addition (menambah galat acak terkontrol ke angka pendapatan/omzet) dan Data Swapping (menukar atribut antar-responden mirip) sama-sama mengubah/mengusik nilai asli observasi sehingga keduanya termasuk metode SDC Perturbatif.</div></div>"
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
                  "eq": "Ingat arti 'Perturb' = mengusik/mengubah nilai asli (Noise Addition, Data Swapping, Microaggregation) → Opsi E.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Noise Addition dan Data Swapping keduanya termasuk metode SDC Perturbatif.",
                  "why": "Opsi E ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Klasifikasi Teknik SDC: </div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Noise Addition (menambah galat acak terkontrol ke angka pendapatan/omzet) dan Data Swapping (menukar atribut antar-responden mirip) sama-sama mengubah/mengusik nilai asli observasi sehingga keduanya termasuk metode SDC Perturbatif.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Top-Coding dan Global Recoding</div></div><div class='text-xs text-[var(--muted-foreground)]'>Keduanya adalah metode Non-Perturbatif (memperkasar rentang kategori).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Local Suppression dan Global Recoding</div></div><div class='text-xs text-[var(--muted-foreground)]'>Keduanya adalah metode Non-Perturbatif.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Penghapusan Direct Identifiers dan Top-Coding</div></div><div class='text-xs text-[var(--muted-foreground)]'>Keduanya adalah metode Non-Perturbatif.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Bottom-Coding dan Primary Suppression</div></div><div class='text-xs text-[var(--muted-foreground)]'>Keduanya adalah metode Non-Perturbatif.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>E &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Noise Addition (Penambahan Derau Acak) dan Data Swapping (Pertukaran Nilai Antar-Unit)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; Noise Addition dan Data Swapping adalah dua contoh utama metode SDC Perturbatif.</div></div></div>"
  },
  {
    "babId": "analisis_04",
    "babCode": "KK 8",
    "babTitle": "Diseminasi Hasil Statistik, Visualisasi Data & Statistical Disclosure Control",
    "sub": "ANALISIS",
    "id": "MA33",
    "topic": "Konsep k-Anonymity dalam Proteksi Mikrodata",
    "stem": "Tim SDC BPS memastikan bahwa berkas mikrodata survei tenaga kerja yang akan dirilis memenuhi kriteria <b><i>k</i>-anonymity dengan k = 5</b> terhadap himpunan <i>Quasi-Identifiers</i> (Kabupaten/Kota, Kelompok Umur, Jenis Kelamin). Makna teknis dari jaminan <b>5-anonymity</b> tersebut adalah...",
    "options": [
      {
        "key": "A",
        "text": "Setiap kombinasi nilai Kabupaten/Kota, Kelompok Umur, dan Jenis Kelamin yang muncul di dalam dataset minimal dimiliki oleh 5 responden yang identik, sehingga peluang menebak satu individu tertentu dari kombinasi tersebut maksimal 1/5 (20%)"
      },
      {
        "key": "B",
        "text": "Hanya 5 variabel saja yang boleh dipertahankan di dalam seluruh berkas mikrodata"
      },
      {
        "key": "C",
        "text": "Sebanyak 5% responden acak di dalam berkas mikrodata dihapus dari dataset"
      },
      {
        "key": "D",
        "text": "Maksimal hanya 5 peneliti yang diizinkan mengunduh berkas mikrodata tersebut"
      },
      {
        "key": "E",
        "text": "Seluruh angka upah dibulatkan ke kelipatan Rp 5 juta"
      }
    ],
    "answer": "A",
    "humanSummary": "k-anonymity (k = 5) menjamin setiap kelas ekuivalensi (kombinasi unik Quasi-Identifiers) berisi sedikitnya 5 individu yang tak dapat dibedakan, sehingga probabilitas identifikasi langsung dari quasi-identifiers maksimal 1/5 = 20%.",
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
                  "eq": "Definisi k-anonymity (Sweeney): tiap kombinasi Quasi-Identifiers muncul ≥ k kali di dalam tabel mikrodata",
                  "why": "Tidak boleh ada kombinasi unik (1 orang) atau < 5 orang!"
                },
                {
                  "eq": "Dengan k = 5: tiap profil (Kab/Kota + Kelompok Umur + Jenis Kelamin) berbaur dalam kelompok minimal 5 orang",
                  "why": "Risiko identifikasi ≤ 1/k = 1/5 = 20%"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Cara mencapai k-anonymity: generalisasi/recoding kategori atau local suppression pada profil yang frekuensinya < 5",
                  "why": "Standar baku SDC mikrodata internasional (sdcMicro)"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Setiap kombinasi Quasi-Identifiers dimiliki oleh minimal 5 responden identik sehingga risiko tebak langsung maksimal 1/5.",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Konsep k-Anonymity dalam</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>k-anonymity (k = 5) menjamin setiap kelas ekuivalensi (kombinasi unik Quasi-Identifiers) berisi sedikitnya 5 individu yang tak dapat dibedakan, sehingga probabilitas identifikasi langsung dari quasi-identifiers maksimal 1/5 = 20%.</div></div>"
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
                  "eq": "k-anonymity = 'bersembunyi dalam kerumunan minimal k orang yang sama profil quasi-identifier-nya' → Opsi A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Setiap kombinasi Quasi-Identifiers dimiliki oleh minimal 5 responden identik sehingga risiko tebak langsung maksimal 1/5.",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Konsep k-Anonymity dalam</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>k-anonymity (k = 5) menjamin setiap kelas ekuivalensi (kombinasi unik Quasi-Identifiers) berisi sedikitnya 5 individu yang tak dapat dibedakan, sehingga probabilitas identifikasi langsung dari quasi-identifiers maksimal 1/5 = 20%.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Setiap kombinasi nilai Kabupaten/Kota, Kelompok Umur, dan Jenis Kelamin yang muncul di dalam dataset minimal dimiliki oleh 5 responden yang identik, sehingga peluang menebak satu individu tertentu dari kombinasi tersebut maksimal 1/5 (20%)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; tepat mendefinisikan konsep formal k-anonymity (k = 5) pada proteksi mikrodata.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Hanya 5 variabel saja yang boleh dipertahankan di dalam seluruh berkas mikrodata</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; k = 5 bukan jumlah variabel, melainkan ukuran minimum kelompok kelas ekuivalensi.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Sebanyak 5% responden acak di dalam berkas mikrodata dihapus dari dataset</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; bukan penghapusan 5% responden secara acak.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Maksimal hanya 5 peneliti yang diizinkan mengunduh berkas mikrodata tersebut</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; tidak ada hubungannya dengan kuota jumlah peneliti pengunduh.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Seluruh angka upah dibulatkan ke kelipatan Rp 5 juta</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; pembulatan angka adalah rounding, bukan definisi k-anonymity.</div></div></div>"
  },
  {
    "babId": "analisis_04",
    "babCode": "KK 8",
    "babTitle": "Diseminasi Hasil Statistik, Visualisasi Data & Statistical Disclosure Control",
    "sub": "ANALISIS",
    "id": "MA34",
    "topic": "Pemilihan Skema Warna Visualisasi: Sequential vs Diverging Palette",
    "stem": "Seorang desainer infografis BPS membuat dua peta Choropleth provinsi Indonesia: Peta 1 menampilkan <b>Persentase Penduduk Miskin (P<sub>0</sub>, skala 3% hingga 28%)</b>, sedangkan Peta 2 menampilkan <b>Pertumbuhan Ekonomi q-to-q (rentang −4,5% kontraksi hingga +6,2% ekspansi, dengan titik netral 0%)</b>. Skema palet warna yang paling tepat dan ramah pembaca untuk Peta 1 dan Peta 2 berturut-turut adalah...",
    "options": [
      {
        "key": "A",
        "text": "Palet pelangi (rainbow) acak untuk keduanya agar tampak meriah"
      },
      {
        "key": "B",
        "text": "Sequential Palette (gradasi terang ke gelap satu arah) untuk Peta 1, dan Diverging Palette (dua rona kontras yang memancar dari warna netral di titik 0%) untuk Peta 2"
      },
      {
        "key": "C",
        "text": "Diverging Palette untuk Peta 1, dan Categorical/Qualitative Palette untuk Peta 2"
      },
      {
        "key": "D",
        "text": "Satu warna solid yang sama untuk seluruh provinsi di kedua peta"
      },
      {
        "key": "E",
        "text": "Palet merah-hijau terang tanpa gradasi untuk keduanya"
      }
    ],
    "answer": "B",
    "humanSummary": "Data searah tanpa titik tengah nol (P0: 3%–28%) wajib memakai Sequential Palette (terang→gelap); data berarah dua kutub di sekitar titik kritis 0% (kontraksi negatif vs ekspansi positif) wajib memakai Diverging Palette (misal biru–putih–oranye yang ramah buta warna).",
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
                  "eq": "Peta 1 (P0: 3% s.d. 28%): besaran searah dari rendah ke tinggi",
                  "why": "Skema ideal: Sequential Palette (gradasi intensitas satu rona)"
                },
                {
                  "eq": "Peta 2 (q-to-q: −4,5% s.d. +6,2%, pusat kritis 0%): dua kutub berlawanan (negatif vs positif)",
                  "why": "Skema ideal: Diverging Palette (dua rona berbeda memancar dari warna netral terang di 0%)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Hindari Rainbow Palette (tidak memiliki urutan persepsi kecerahan alami) & hindari Merah–Hijau murni (sulit dibedakan penyandang buta warna)",
                  "why": "Gunakan pasangan ramah buta warna seperti Biru–Oranye atau Viridis"
                },
                {
                  "eq": "Sequential untuk Peta 1 & Diverging untuk Peta 2 adalah kaidah baku kartografi statistik",
                  "why": "Jernih, intuitif, dan aksesibel"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Gunakan Sequential Palette untuk Peta 1 (P0) dan Diverging Palette berpusat di 0% untuk Peta 2 (pertumbuhan q-to-q).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Pemilihan Skema Warna Vi</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Data searah tanpa titik tengah nol (P0: 3%–28%) wajib memakai Sequential Palette (terang→gelap); data berarah dua kutub di sekitar titik kritis 0% (kontraksi negatif vs ekspansi positif) wajib memakai Diverging Palette (misal biru–putih–oranye yang ramah buta warna).</div></div>"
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
                  "eq": "Searah (3%–28%) = Sequential; Dua arah (− vs + pusat 0%) = Diverging → Opsi B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Gunakan Sequential Palette untuk Peta 1 (P0) dan Diverging Palette berpusat di 0% untuk Peta 2 (pertumbuhan q-to-q).",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Pemilihan Skema Warna Vi</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Data searah tanpa titik tengah nol (P0: 3%–28%) wajib memakai Sequential Palette (terang→gelap); data berarah dua kutub di sekitar titik kritis 0% (kontraksi negatif vs ekspansi positif) wajib memakai Diverging Palette (misal biru–putih–oranye yang ramah buta warna).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Palet pelangi (rainbow) acak untuk keduanya agar tampak meriah</div></div><div class='text-xs text-[var(--muted-foreground)]'>Palet pelangi sangat buruk secara persepsi visual karena tidak menunjukkan urutan besar-kecil secara intuitif.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Sequential Palette (gradasi terang ke gelap satu arah) untuk Peta 1, dan Diverging Palette (dua rona kontras yang memancar dari warna netral di titik 0%) untuk Peta 2</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; tepat mencocokkan sifat data searah (Sequential) vs bipolar berpusat 0% (Diverging).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Diverging Palette untuk Peta 1, dan Categorical/Qualitative Palette untuk Peta 2</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; Qualitative Palette untuk kategori nominal tanpa urutan (misal nama pulau), bukan angka pertumbuhan numerik.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Satu warna solid yang sama untuk seluruh provinsi di kedua peta</div></div><div class='text-xs text-[var(--muted-foreground)]'>Satu warna solid menghilangkan seluruh informasi variasi spasial.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Palet merah-hijau terang tanpa gradasi untuk keduanya</div></div><div class='text-xs text-[var(--muted-foreground)]'>Merah–hijau tidak ramah bagi penyandang buta warna (colorblind-unfriendly) dan tanpa gradasi menghilangkan besaran.</div></div></div>"
  },
  {
    "babId": "analisis_04",
    "babCode": "KK 8",
    "babTitle": "Diseminasi Hasil Statistik, Visualisasi Data & Statistical Disclosure Control",
    "sub": "ANALISIS",
    "id": "MA35",
    "topic": "Prinsip Data-Ink Ratio & Anti-Chartjunk (Edward Tufte)",
    "stem": "Saat meninjau draf grafik infografis publikasi BPS sebelum rilis, kepala tim meminta agar <b>garis kisi (gridlines) hitam tebal, efek bayangan (drop shadow) pada batang, latar belakang foto penuh di belakang grafik, dan bingkai ganda</b> dihapus supaya pembaca langsung fokus pada angka dan tren data. Prinsip visualisasi data yang sedang diterapkan tersebut adalah...",
    "options": [
      {
        "key": "A",
        "text": "Prinsip Truncated Axis"
      },
      {
        "key": "B",
        "text": "Prinsip Dual-Axis Scaling"
      },
      {
        "key": "C",
        "text": "Memaksimalkan Data-Ink Ratio dan menghilangkan Chartjunk (Edward Tufte)"
      },
      {
        "key": "D",
        "text": "Prinsip Secondary Suppression"
      },
      {
        "key": "E",
        "text": "Prinsip Noise Addition"
      }
    ],
    "answer": "C",
    "humanSummary": "Menghapus elemen dekoratif tak bermakna (chartjunk seperti bayangan 3D, gridlines tebal, foto latar penuh) agar porsi tinta yang menyandikan data murni maksimal disebut prinsip Data-Ink Ratio (Edward Tufte).",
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
                  "eq": "Elemen dihapus: gridlines tebal, drop shadow, foto latar belakang, bingkai ganda",
                  "why": "Semuanya adalah CHARTJUNK (dekorasi yang mengganggu persepsi data)"
                },
                {
                  "eq": "Data-Ink Ratio = (Tinta yang mewakili data) / (Total tinta grafik)",
                  "why": "Prinsip Edward Tufte: maksimalkan Data-Ink Ratio setinggi wajarnya"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Dampak positif: beban kognitif pembaca turun drastis, pesan angka utama langsung menonjol dalam <3 detik",
                  "why": "Standar infografis publikasi modern BPS"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Prinsip tersebut adalah memaksimalkan Data-Ink Ratio dan menghilangkan Chartjunk.",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Prinsip Data-Ink Ratio &</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Menghapus elemen dekoratif tak bermakna (chartjunk seperti bayangan 3D, gridlines tebal, foto latar penuh) agar porsi tinta yang menyandikan data murni maksimal disebut prinsip Data-Ink Ratio (Edward Tufte).</div></div>"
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
                  "eq": "Hapus bayangan/foto latar/gridlines tebal biar fokus ke data = Data-Ink Ratio & anti-Chartjunk → Opsi C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Prinsip tersebut adalah memaksimalkan Data-Ink Ratio dan menghilangkan Chartjunk.",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Prinsip Data-Ink Ratio &</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Menghapus elemen dekoratif tak bermakna (chartjunk seperti bayangan 3D, gridlines tebal, foto latar penuh) agar porsi tinta yang menyandikan data murni maksimal disebut prinsip Data-Ink Ratio (Edward Tufte).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Prinsip Truncated Axis</div></div><div class='text-xs text-[var(--muted-foreground)]'>Truncated Axis adalah kesalahan memotong sumbu Y, bukan prinsip pembersihan dekorasi.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Prinsip Dual-Axis Scaling</div></div><div class='text-xs text-[var(--muted-foreground)]'>Dual-Axis adalah penggunaan dua sumbu Y.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Memaksimalkan Data-Ink Ratio dan menghilangkan Chartjunk (Edward Tufte)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; tepat sesuai konsep Data-Ink Ratio dan penghapusan Chartjunk dari Edward Tufte.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Prinsip Secondary Suppression</div></div><div class='text-xs text-[var(--muted-foreground)]'>Secondary Suppression adalah teknik SDC perlindungan kerahasiaan tabel.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Prinsip Noise Addition</div></div><div class='text-xs text-[var(--muted-foreground)]'>Noise Addition adalah teknik SDC perturbatif mikrodata.</div></div></div>"
  },
  {
    "babId": "analisis_04",
    "babCode": "KK 8",
    "babTitle": "Diseminasi Hasil Statistik, Visualisasi Data & Statistical Disclosure Control",
    "sub": "ANALISIS",
    "id": "MA36",
    "topic": "Membedakan Produk Diseminasi BPS: BRS, DDA, dan Publikasi Tematik",
    "stem": "Pemerintah Kabupaten X sedang menyusun dokumen RPJMD 5 tahunan dan membutuhkan <b>satu publikasi kompendium tahunan terpadu</b> yang merangkum data lengkap lintas sektor (geografi, iklim, pemerintahan, kependudukan, pendidikan, kesehatan, pertanian, industri, hingga keuangan daerah) gabungan hasil survei BPS dan kompilasi dinas/OPD. Produk diseminasi BPS yang paling tepat dirujuk adalah...",
    "options": [
      {
        "key": "A",
        "text": "Berita Resmi Statistik (BRS) Inflasi Bulanan"
      },
      {
        "key": "B",
        "text": "Berkas Mikrodata Sakernas mentah"
      },
      {
        "key": "C",
        "text": "Kuesioner Susenas Kor"
      },
      {
        "key": "D",
        "text": "Aplikasi ROMANTIK"
      },
      {
        "key": "E",
        "text": "Publikasi Kabupaten X Dalam Angka (DDA / Daerah Dalam Angka)"
      }
    ],
    "answer": "E",
    "humanSummary": "Publikasi Daerah Dalam Angka (DDA — Indonesia/Provinsi/Kabupaten/Kota Dalam Angka) adalah publikasi kompendium tahunan komprehensif BPS yang menghimpun data lintas sektor BPS dan kompilasi produk administrasi OPD.",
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
                  "eq": "Kebutuhan: kompendium tahunan terpadu lintas semua sektor (BPS + OPD) untuk perencanaan daerah",
                  "why": "Ciri khas utama publikasi Daerah Dalam Angka (DDA)"
                },
                {
                  "eq": "Perbedaan dengan BRS: BRS adalah rilis ringkas berkala untuk 1 indikator strategis tertentu (misal inflasi atau kemiskinan)",
                  "why": "Menggugurkan opsi A"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "DDA rutin terbit setiap tahun (umumnya akhir Februari) dan tersedia gratis dalam PDF/HTML di web BPS daerah",
                  "why": "Rujukan utama penyusunan RPJMD/RKPD"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi E",
              "color": "green",
              "lines": [
                {
                  "eq": "Produk diseminasi paling tepat adalah Publikasi Kabupaten X Dalam Angka (DDA).",
                  "why": "Kunci sahih: Opsi E"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Membedakan Produk Disemi</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Publikasi Daerah Dalam Angka (DDA — Indonesia/Provinsi/Kabupaten/Kota Dalam Angka) adalah publikasi kompendium tahunan komprehensif BPS yang menghimpun data lintas sektor BPS dan kompilasi produk administrasi OPD.</div></div>"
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
                  "eq": "Kompendium tahunan lintas sektor gabungan BPS + OPD = Daerah Dalam Angka (DDA) → Opsi E.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Produk diseminasi paling tepat adalah Publikasi Kabupaten X Dalam Angka (DDA).",
                  "why": "Opsi E ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Membedakan Produk Disemi</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi E &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Publikasi Daerah Dalam Angka (DDA — Indonesia/Provinsi/Kabupaten/Kota Dalam Angka) adalah publikasi kompendium tahunan komprehensif BPS yang menghimpun data lintas sektor BPS dan kompilasi produk administrasi OPD.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Berita Resmi Statistik (BRS) Inflasi Bulanan</div></div><div class='text-xs text-[var(--muted-foreground)]'>BRS Inflasi hanya memuat rilis ringkas perkembangan harga konsumen bulanan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Berkas Mikrodata Sakernas mentah</div></div><div class='text-xs text-[var(--muted-foreground)]'>Mikrodata Sakernas hanya berisi data mikro ketenagakerjaan, bukan kompendium lintas sektor.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Kuesioner Susenas Kor</div></div><div class='text-xs text-[var(--muted-foreground)]'>Kuesioner adalah instrumen pengumpulan data, bukan produk diseminasi statistik.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Aplikasi ROMANTIK</div></div><div class='text-xs text-[var(--muted-foreground)]'>ROMANTIK adalah aplikasi pengajuan rekomendasi statistik sektoral.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>E &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Publikasi Kabupaten X Dalam Angka (DDA / Daerah Dalam Angka)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; Daerah Dalam Angka (DDA) adalah publikasi kompendium tahunan lintas sektor resmi BPS.</div></div></div>"
  },
  {
    "babId": "analisis_04",
    "babCode": "KK 8",
    "babTitle": "Diseminasi Hasil Statistik, Visualisasi Data & Statistical Disclosure Control",
    "sub": "ANALISIS",
    "id": "MA37",
    "topic": "Keunggulan Controlled Rounding pada Tabular SDC",
    "stem": "Untuk mencegah terungkapnya jumlah responden sensitif bernilai kecil (1 atau 2 orang) pada tabel frekuensi demografi, metode <b>Controlled Rounding</b> (pembulatan terkendali ke kelipatan 5) lebih diunggulkan dibandingkan pembulatan biasa (<i>conventional rounding</i>) pada tiap sel secara terpisah. Alasan utamanya adalah...",
    "options": [
      {
        "key": "A",
        "text": "Controlled Rounding tetap menjaga konsistensi penjumlahan (additivity) sehingga jumlah seluruh sel yang dibulatkan pada setiap baris dan kolom tetap tepat sama dengan angka Total yang dibulatkan"
      },
      {
        "key": "B",
        "text": "Controlled Rounding tidak pernah mengubah angka 1 dan 2 sama sekali"
      },
      {
        "key": "C",
        "text": "Controlled Rounding menghapus seluruh angka Total baris dan kolom"
      },
      {
        "key": "D",
        "text": "Controlled Rounding mengubah tabel frekuensi menjadi grafik Scatter Plot"
      },
      {
        "key": "E",
        "text": "Controlled Rounding hanya membulatkan baris Total tanpa menyentuh sel dalam"
      }
    ],
    "answer": "A",
    "humanSummary": "Pembulatan independen pada tiap sel sering menyebabkan jumlah sel-sel yang dibulatkan tidak sama dengan Totalnya (misal 0+0+0 ≠ 5); Controlled Rounding menyelesaikan optimasi agar sifat aditivitas baris/kolom tetap terjaga sambil melindungi angka kecil.",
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
                  "eq": "Kelemahan pembulatan biasa (independen): misal 3 sel bernilai 2, 2, 2 (Total = 6)",
                  "why": "Jika dibulatkan ke kelipatan 5 terdekat secara terpisah: 0 + 0 + 0 = 0 ≠ 5 (Total = 5)! Tidak konsisten!"
                },
                {
                  "eq": "Mekanisme Controlled Rounding: membulatkan ke kelipatan 5 atas/bawah secara terkoordinasi (misal 5 + 0 + 0 = 5)",
                  "why": "Additivity baris & kolom tetap 100% konsisten dengan Total!"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Selain konsisten secara aritmetika, nilai asli (1 atau 2) tetap tersamarkan sehingga aman dari disclosure",
                  "why": "Unggul dalam kredibilitas tabel publikasi"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Controlled Rounding menjaga sifat aditivitas sehingga jumlah sel yang dibulatkan tetap konsisten dengan angka Totalnya.",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Keunggulan Controlled Ro</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pembulatan independen pada tiap sel sering menyebabkan jumlah sel-sel yang dibulatkan tidak sama dengan Totalnya (misal 0+0+0 ≠ 5); Controlled Rounding menyelesaikan optimasi agar sifat aditivitas baris/kolom tetap terjaga sambil melindungi angka kecil.</div></div>"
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
                  "eq": "Kata kunci 'Controlled' pada Rounding = penjumlahan baris/kolom TETAP KONSISTEN (additivity preserved) dengan Total → Opsi A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Controlled Rounding menjaga sifat aditivitas sehingga jumlah sel yang dibulatkan tetap konsisten dengan angka Totalnya.",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Keunggulan Controlled Ro</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pembulatan independen pada tiap sel sering menyebabkan jumlah sel-sel yang dibulatkan tidak sama dengan Totalnya (misal 0+0+0 ≠ 5); Controlled Rounding menyelesaikan optimasi agar sifat aditivitas baris/kolom tetap terjaga sambil melindungi angka kecil.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Controlled Rounding tetap menjaga konsistensi penjumlahan (additivity) sehingga jumlah seluruh sel yang dibulatkan pada setiap baris dan kolom tetap tepat sama dengan angka Total yang dibulatkan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; menjaga additivity baris dan kolom adalah keunggulan inti Controlled Rounding dibanding pembulatan biasa.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Controlled Rounding tidak pernah mengubah angka 1 dan 2 sama sekali</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; angka 1 dan 2 justru dibulatkan ke 0 atau 5 untuk menyamarkan frekuensi kecil.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Controlled Rounding menghapus seluruh angka Total baris dan kolom</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; angka Total tetap dipertahankan dan konsisten.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Controlled Rounding mengubah tabel frekuensi menjadi grafik Scatter Plot</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; Controlled Rounding adalah teknik SDC tabel, bukan perubahan ke grafik.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Controlled Rounding hanya membulatkan baris Total tanpa menyentuh sel dalam</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah; sel dalam justru yang menjadi target proteksi pembulatan.</div></div></div>"
  },
  {
    "babId": "analisis_04",
    "babCode": "KK 8",
    "babTitle": "Diseminasi Hasil Statistik, Visualisasi Data & Statistical Disclosure Control",
    "sub": "ANALISIS",
    "id": "MA38",
    "topic": "Membedakan Sub-Proses GSBPM 7.4 (Promote) vs 7.5 (Manage User Support)",
    "stem": "Dua aktivitas tim diseminasi BPS Provinsi pada pekan rilis sensus adalah:<br>1) Menyelenggarakan <b>konferensi pers rilis BRS</b>, menyebarkan infografis ringkas di media sosial, serta mengirim siaran pers ke media lokal.<br>2) Melayani <b>pertanyaan konsultasi metodologi dari dosen dan permintaan khusus tabel/mikrodata</b> melalui loket daring Pelayanan Statistik Terpadu (PST).<br>Dalam GSBPM v5.1 Fase 7 (<i>Disseminate</i>), kedua aktivitas tersebut berturut-turut masuk ke sub-proses...",
    "options": [
      {
        "key": "A",
        "text": "7.1 (Update output systems) dan 7.2 (Produce dissemination products)"
      },
      {
        "key": "B",
        "text": "7.4 (Promote dissemination products) dan 7.5 (Manage user support)"
      },
      {
        "key": "C",
        "text": "7.5 (Manage user support) dan 7.4 (Promote dissemination products)"
      },
      {
        "key": "D",
        "text": "7.2 (Produce dissemination products) dan 7.3 (Manage release)"
      },
      {
        "key": "E",
        "text": "7.3 (Manage release) dan 8.1 (Gather evaluation inputs)"
      }
    ],
    "answer": "B",
    "humanSummary": "Aktivitas (1) sosialisasi, konferensi pers, dan media sosial termasuk 7.4 (Promote dissemination products), sedangkan aktivitas (2) konsultasi pengguna dan layanan permintaan data di PST termasuk 7.5 (Manage user support).",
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
                  "eq": "Urutan 5 sub-proses Fase 7: 7.1 Update output → 7.2 Produce products → 7.3 Manage release → 7.4 Promote → 7.5 Manage user support",
                  "why": "Peta lengkap GSBPM Fase 7"
                },
                {
                  "eq": "Aktivitas (1): konferensi pers + media sosial + siaran pers = PROMOSI produk (7.4)",
                  "why": "Memperluas jangkauan dan literasi publik"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Aktivitas (2): konsultasi dosen + permintaan data di PST = LAYANAN PENGGUNA / User Support (7.5)",
                  "why": "Menangani kebutuhan spesifik dan umpan balik pengguna"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Aktivitas (1) = GSBPM 7.4 (Promote) dan Aktivitas (2) = GSBPM 7.5 (Manage user support).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Membedakan Sub-Proses GS</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Aktivitas (1) sosialisasi, konferensi pers, dan media sosial termasuk 7.4 (Promote dissemination products), sedangkan aktivitas (2) konsultasi pengguna dan layanan permintaan data di PST termasuk 7.5 (Manage user support).</div></div>"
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
                  "eq": "Konferensi pers/medsos = 7.4 Promote; Konsultasi/PST = 7.5 User Support → Opsi B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Aktivitas (1) = GSBPM 7.4 (Promote) dan Aktivitas (2) = GSBPM 7.5 (Manage user support).",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Membedakan Sub-Proses GS</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Aktivitas (1) sosialisasi, konferensi pers, dan media sosial termasuk 7.4 (Promote dissemination products), sedangkan aktivitas (2) konsultasi pengguna dan layanan permintaan data di PST termasuk 7.5 (Manage user support).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>7.1 (Update output systems) dan 7.2 (Produce dissemination products)</div></div><div class='text-xs text-[var(--muted-foreground)]'>7.1 dan 7.2 adalah tahap persiapan sistem database dan penyusunan publikasi sebelum rilis.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>7.4 (Promote dissemination products) dan 7.5 (Manage user support)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; tepat memetakan 7.4 (Promote) dan 7.5 (Manage user support).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>7.5 (Manage user support) dan 7.4 (Promote dissemination products)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Terbalik urutannya antara 7.4 dan 7.5.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>7.2 (Produce dissemination products) dan 7.3 (Manage release)</div></div><div class='text-xs text-[var(--muted-foreground)]'>7.2 produksi publikasi dan 7.3 pengelolaan jadwal rilis/embargo (ARC).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>7.3 (Manage release) dan 8.1 (Gather evaluation inputs)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah pada keduanya; konsultasi PST berada di Fase 7.5, bukan 8.1.</div></div></div>"
  },
  {
    "babId": "analisis_04",
    "babCode": "KK 8",
    "babTitle": "Diseminasi Hasil Statistik, Visualisasi Data & Statistical Disclosure Control",
    "sub": "ANALISIS",
    "id": "MA39",
    "topic": "Jebakan Visualisasi: Cherry-Picking Rentang Waktu pada Line Chart",
    "stem": "Untuk mempromosikan keberhasilan sektor pariwisata, sebuah laporan menampilkan grafik garis kunjungan wisatawan yang <b>sengaja hanya dimulai dari Mei 2020 (titik terendah penutupan pandemi) hingga Mei 2022</b> lalu mengklaim terjadi 'rekor pertumbuhan sepanjang masa', sambil menyembunyikan data tahun 2018–2019 yang sebenarnya masih 3 kali lebih tinggi dari capaian Mei 2022. Bentuk distorsi penyajian data ini dikenal sebagai...",
    "options": [
      {
        "key": "A",
        "text": "Truncated Y-Axis"
      },
      {
        "key": "B",
        "text": "Dominance Disclosure"
      },
      {
        "key": "C",
        "text": "Cherry-Picking Rentang Waktu (Selective Time Framing)"
      },
      {
        "key": "D",
        "text": "Over-Smoothing Moving Average"
      },
      {
        "key": "E",
        "text": "Data Swapping"
      }
    ],
    "answer": "C",
    "humanSummary": "Memilih titik awal/akhir sumbu waktu secara selektif (dari titik palung krisis Mei 2020) sambil memotong konteks historis normal (2018–2019) demi membangun narasi bombastis disebut Cherry-Picking rentang waktu.",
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
                  "eq": "Manipulasi yang dilakukan: memotong sumbu X (waktu) persis di titik terendah krisis Mei 2020",
                  "why": "Menyembunyikan fakta bahwa level 2022 masih jauh di bawah level normal 2019!"
                },
                {
                  "eq": "Nama baku distorsi: Cherry-Picking rentang waktu (Selective Time Framing)",
                  "why": "Melanggar prinsip objektivitas dan konteks historis lengkap"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Solusi integritas visual BPS: tampilkan rentang historis memadai (misal 2018–2022) dan beri garis acuan pra-pandemi",
                  "why": "Pembaca langsung melihat pemulihan vs level pra-krisis secara jujur"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Distorsi tersebut adalah Cherry-Picking rentang waktu (Selective Time Framing).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Jebakan Visualisasi: Che</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Memilih titik awal/akhir sumbu waktu secara selektif (dari titik palung krisis Mei 2020) sambil memotong konteks historis normal (2018–2019) demi membangun narasi bombastis disebut Cherry-Picking rentang waktu.</div></div>"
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
                  "eq": "Pilih rentang tanggal 'menguntungkan' saja sambil sembunyikan tahun normal = Cherry-Picking rentang waktu → Opsi C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Distorsi tersebut adalah Cherry-Picking rentang waktu (Selective Time Framing).",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Jebakan Visualisasi: Che</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Memilih titik awal/akhir sumbu waktu secara selektif (dari titik palung krisis Mei 2020) sambil memotong konteks historis normal (2018–2019) demi membangun narasi bombastis disebut Cherry-Picking rentang waktu.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Truncated Y-Axis</div></div><div class='text-xs text-[var(--muted-foreground)]'>Truncated Y-Axis memotong sumbu vertikal nilai, sedangkan kasus ini memotong rentang sumbu horizontal waktu.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Dominance Disclosure</div></div><div class='text-xs text-[var(--muted-foreground)]'>Dominance Disclosure adalah kebocoran kerahasiaan tabel SDC, bukan bias grafik waktu.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Cherry-Picking Rentang Waktu (Selective Time Framing)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; tepat mengidentifikasi praktik Cherry-Picking rentang waktu.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Over-Smoothing Moving Average</div></div><div class='text-xs text-[var(--muted-foreground)]'>Over-smoothing adalah pemulusan berlebih pada deret waktu.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Data Swapping</div></div><div class='text-xs text-[var(--muted-foreground)]'>Data Swapping adalah teknik SDC perturbatif.</div></div></div>"
  },
  {
    "babId": "analisis_04",
    "babCode": "KK 8",
    "babTitle": "Diseminasi Hasil Statistik, Visualisasi Data & Statistical Disclosure Control",
    "sub": "ANALISIS",
    "id": "MA40",
    "topic": "Tata Kelola Insiden Kebocoran SDC & Perbaikan Siklus GSBPM",
    "stem": "Sehari setelah publikasi tabel sektor pertambangan tingkat kabupaten diunggah ke situs web, auditor internal menemukan satu sel tabel yang <b>melanggar <i>Dominance Rule</i></b> (1 perusahaan menguasai 96% produksi sel tersebut sehingga omzetnya dapat diperkirakan pesaing). Langkah korektif profesional yang paling sesuai dengan UU No. 16/1997 Pasal 21 dan siklus kualitas GSBPM adalah...",
    "options": [
      {
        "key": "A",
        "text": "Membiarkan tabel tetap tayang karena sudah telanjur diunduh sebagian pengguna"
      },
      {
        "key": "B",
        "text": "Menghapus seluruh publikasi ekonomi BPS secara permanen tanpa perbaikan"
      },
      {
        "key": "C",
        "text": "Mengganti angka produksi perusahaan tersebut dengan angka karangan tanpa catatan apa pun"
      },
      {
        "key": "D",
        "text": "Segera menarik/memperbaiki tabel dengan menerapkan Primary & Secondary Suppression (atau agregasi klasifikasi) disertai catatan errata transparan, serta memasukkan aturan validasi SDC otomatis ke rencana aksi GSBPM Fase 8.3 agar tidak terulang"
      },
      {
        "key": "E",
        "text": "Meminta perusahaan dominan tersebut menandatangani persetujuan mundur agar tidak melapor ke pengadilan"
      }
    ],
    "answer": "D",
    "humanSummary": "Sesuai amanat kerahasiaan Pasal 21 UU 16/1997 dan GSBPM, insiden pelanggaran SDC harus segera dimitigasi (tarik/perbaiki tabel dengan suppression/agregasi + errata transparan) dan dijadikan bahan perbaikan sistemik otomatis pada Fase 8.3.",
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
                  "eq": "Pelanggaran terdeteksi: sel melanggar Dominance Rule (96% dikuasai 1 perusahaan) → melanggar kerahasiaan Pasal 21 UU 16/1997",
                  "why": "Tidak boleh dibiarkan tayang (gugurkan opsi A)"
                },
                {
                  "eq": "Tindakan segera (mitigasi): tarik & ganti dengan tabel yang sudah menerapkan Primary+Secondary Suppression atau agregasi sektor/wilayah + catatan errata",
                  "why": "Menjaga integritas tanpa memalsukan angka (gugurkan opsi C)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Tindakan sistemik (GSBPM Fase 8.3): tanamkan pemeriksaan otomatis threshold & dominance rule di pipeline pengolahan/diseminasi (Fase 6.4)",
                  "why": "Mencegah insiden serupa di seluruh rilis berikutnya"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "Segera perbaiki tabel dengan suppression/agregasi disertai errata transparan dan integrasikan audit SDC otomatis pada rencana aksi GSBPM Fase 8.3.",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Tata Kelola Insiden Kebo</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Sesuai amanat kerahasiaan Pasal 21 UU 16/1997 dan GSBPM, insiden pelanggaran SDC harus segera dimitigasi (tarik/perbaiki tabel dengan suppression/agregasi + errata transparan) dan dijadikan bahan perbaikan sistemik otomatis pada Fase 8.3.</div></div>"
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
                  "eq": "Respons berintegritas terhadap insiden SDC: Mitigasi cepat (suppression/agregasi + errata jujur) + Pencegahan sistemik otomatis (Fase 8.3) → Opsi D.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Segera perbaiki tabel dengan suppression/agregasi disertai errata transparan dan integrasikan audit SDC otomatis pada rencana aksi GSBPM Fase 8.3.",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Tata Kelola Insiden Kebo</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Sesuai amanat kerahasiaan Pasal 21 UU 16/1997 dan GSBPM, insiden pelanggaran SDC harus segera dimitigasi (tarik/perbaiki tabel dengan suppression/agregasi + errata transparan) dan dijadikan bahan perbaikan sistemik otomatis pada Fase 8.3.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Membiarkan tabel tetap tayang karena sudah telanjur diunduh sebagian pengguna</div></div><div class='text-xs text-[var(--muted-foreground)]'>Membiarkan kebocoran berlanjut melanggar langsung kewajiban kerahasiaan Pasal 21 UU 16/1997.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Menghapus seluruh publikasi ekonomi BPS secara permanen tanpa perbaikan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Terlalu reaktif dan merugikan kebutuhan data publik atas indikator lain yang aman.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Mengganti angka produksi perusahaan tersebut dengan angka karangan tanpa catatan apa pun</div></div><div class='text-xs text-[var(--muted-foreground)]'>Memalsukan data karangan melanggar kode etik integritas statistik resmi.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Segera menarik/memperbaiki tabel dengan menerapkan Primary & Secondary Suppression (atau agregasi klasifikasi) disertai catatan errata transparan, serta memasukkan aturan validasi SDC otomatis ke rencana aksi GSBPM Fase 8.3 agar tidak terulang</div></div><div class='text-xs text-[var(--muted-foreground)]'>Benar; menggabungkan mitigasi kerahasiaan cepat, transparansi errata, dan perbaikan sistemik GSBPM 8.3.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Meminta perusahaan dominan tersebut menandatangani persetujuan mundur agar tidak melapor ke pengadilan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tidak menyelesaikan kegagalan sistem SDC internal BPS.</div></div></div>"
  },
  {
    "babId": "analisis_01",
    "babCode": "KK 5",
    "babTitle": "Indikator Makro BPS: Inflasi & PDB",
    "sub": "ANALISIS",
    "id": "MA41",
    "topic": "Parameter Resmi IHK BPS 2022=100",
    "stem": "Sejak Januari 2024, penghitungan Indeks Harga Konsumen (IHK) resmi BPS hasil Survei Biaya Hidup (SBH) 2022 menggunakan tahun dasar, cakupan wilayah, dan jumlah kelompok pengeluaran COICOP sebanyak ...",
    "options": [
      {
        "key": "A",
        "text": "2018 = 100 · 90 kota · 11 kelompok"
      },
      {
        "key": "B",
        "text": "2022 = 100 · 150 kab/kota · 11 kelompok"
      },
      {
        "key": "C",
        "text": "2022 = 100 · 90 kota · 7 kelompok"
      },
      {
        "key": "D",
        "text": "2020 = 100 · 150 kab/kota · 10 kelompok"
      },
      {
        "key": "E",
        "text": "2022 = 100 · 38 provinsi · 17 kelompok"
      }
    ],
    "answer": "B",
    "humanSummary": "IHK BPS terbaru (mulai Jan 2024) memakai Tahun Dasar 2022 = 100, mencakup 150 kab/kota (38 kota provinsi + 112 kab/kota), 847 komoditas, dan 11 kelompok pengeluaran COICOP 2018.",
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
                  "eq": "SBH 2022 → Tahun Dasar 2022 = 100",
                  "why": "Berlaku sejak Januari 2024"
                },
                {
                  "eq": "Cakupan: 150 kab/kota, 11 kelompok COICOP",
                  "why": "Naik dari sebelumnya 90 kota (2018=100)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Pasangan resmi: 2022 = 100 · 150 kab/kota · 11 kelompok",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "2022 = 100 · 150 kab/kota · 11 kelompok (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Parameter Resmi IHK BPS 20</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>IHK BPS terbaru (mulai Jan 2024) memakai Tahun Dasar 2022 = 100, mencakup 150 kab/kota (38 kota provinsi + 112 kab/kota), 847 komoditas, dan 11 kelompok pengeluaran COICOP 2018.</div></div>"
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
                  "eq": "IHK baru BPS = 2022=100, 150 kab/kota, 11 kelompok -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — 2022 = 100 · 150 kab/kota · 11 kelompok",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Parameter Resmi IHK BPS 20</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>IHK BPS terbaru (mulai Jan 2024) memakai Tahun Dasar 2022 = 100, mencakup 150 kab/kota (38 kota provinsi + 112 kab/kota), 847 komoditas, dan 11 kelompok pengeluaran COICOP 2018.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>2018 = 100 · 90 kota · 11 kelompok</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 2018=100 dan 90 kota adalah tahun dasar lama sebelum Jan 2024.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>2022 = 100 · 150 kab/kota · 11 kelompok</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. IHK SBH 2022 memakai 2022=100, 150 kab/kota, dan 11 kelompok COICOP.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>2022 = 100 · 90 kota · 7 kelompok</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Cakupan sudah diperluas menjadi 150 kab/kota dan 11 kelompok.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>2020 = 100 · 150 kab/kota · 10 kelompok</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tahun dasar bukan 2020.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>2022 = 100 · 38 provinsi · 17 kelompok</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 17 kategori adalah Lapangan Usaha PDB, bukan kelompok IHK.</div></div></div>"
  },
  {
    "babId": "analisis_01",
    "babCode": "KK 5",
    "babTitle": "Indikator Makro BPS: Inflasi & PDB",
    "sub": "ANALISIS",
    "id": "MA42",
    "topic": "Hitung Inflasi y-on-y",
    "stem": "Diketahui IHK Kota X pada Oktober 2025 adalah 110,00 dan pada Oktober 2026 menjadi 113,30. Berapakah tingkat inflasi tahunan (year-on-year / y-on-y) Kota X pada Oktober 2026?",
    "options": [
      {
        "key": "A",
        "text": "2,91%"
      },
      {
        "key": "B",
        "text": "3,00%"
      },
      {
        "key": "C",
        "text": "3,30%"
      },
      {
        "key": "D",
        "text": "3,10%"
      },
      {
        "key": "E",
        "text": "2,75%"
      }
    ],
    "answer": "B",
    "humanSummary": "Inflasi y-on-y = (113,30 − 110,00) ÷ 110,00 × 100% = 3,30 ÷ 110,00 × 100% = 3,00%.",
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
                  "eq": "IHK Okt 2025 = 110,00; IHK Okt 2026 = 113,30",
                  "why": "Bulan sama tahun sebelumnya (y-on-y)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Selisih = 3,30; Inflasi = (3,30 ÷ 110) × 100% = 3,00%",
                  "why": "Jangan terkecoh 3,30% (itu selisih poin indeks)!"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "3,00% (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Hitung Inflasi y-on-y</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Inflasi y-on-y = (113,30 − 110,00) ÷ 110,00 × 100% = 3,30 ÷ 110,00 × 100% = 3,00%.</div></div>"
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
                  "eq": "(113,3 − 110) / 110 × 100% = 3,3 / 110 = 3,00% -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — 3,00%",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Hitung Inflasi y-on-y</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Inflasi y-on-y = (113,30 − 110,00) ÷ 110,00 × 100% = 3,30 ÷ 110,00 × 100% = 3,00%.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>2,91%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 2,91% adalah jebakan membagi dengan IHK akhir 113,30!</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>3,00%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. (3,30 ÷ 110,00) × 100% = 3,00%.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>3,30%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 3,30 adalah selisih poin indeks, belum dibagi 110.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>3,10%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Perhitungan pembagian keliru.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>2,75%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Perhitungan pembagian keliru.</div></div></div>"
  },
  {
    "babId": "analisis_01",
    "babCode": "KK 5",
    "babTitle": "Indikator Makro BPS: Inflasi & PDB",
    "sub": "ANALISIS",
    "id": "MA43",
    "topic": "PDB ADHB vs ADHK",
    "stem": "Seorang analis ekonomi ingin mengetahui: (1) berapa persen laju pertumbuhan ekonomi riil Provinsi Z tahun 2025, dan (2) berapa persen kontribusi sektor Pertanian terhadap total PDRB tahun 2025. Jenis PDRB yang tepat dipakai untuk tujuan (1) dan (2) secara berurutan adalah ...",
    "options": [
      {
        "key": "A",
        "text": "ADHB dan ADHK"
      },
      {
        "key": "B",
        "text": "ADHK dan ADHB"
      },
      {
        "key": "C",
        "text": "Keduanya ADHB"
      },
      {
        "key": "D",
        "text": "Keduanya ADHK"
      },
      {
        "key": "E",
        "text": "Deflator PDB dan ADHK"
      }
    ],
    "answer": "B",
    "humanSummary": "Pertumbuhan ekonomi riil WAJIB memakai ADHK (menghilangkan efek inflasi), sedangkan struktur/distribusi/kontribusi sektor memakai ADHB (harga berlaku tahun berjalan).",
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
                  "eq": "(1) Pertumbuhan riil → ADHK (Harga Konstan)",
                  "why": "Bebas inflasi"
                },
                {
                  "eq": "(2) Struktur/kontribusi sektor → ADHB (Harga Berlaku)",
                  "why": "Mencerminkan nilai transaksi aktual"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Urutan: ADHK lalu ADHB",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "ADHK dan ADHB (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>PDB ADHB vs ADHK</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pertumbuhan ekonomi riil WAJIB memakai ADHK (menghilangkan efek inflasi), sedangkan struktur/distribusi/kontribusi sektor memakai ADHB (harga berlaku tahun berjalan).</div></div>"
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
                  "eq": "Pertumbuhan = ADHK; Struktur/kontribusi = ADHB -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — ADHK dan ADHB",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>PDB ADHB vs ADHK</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pertumbuhan ekonomi riil WAJIB memakai ADHK (menghilangkan efek inflasi), sedangkan struktur/distribusi/kontribusi sektor memakai ADHB (harga berlaku tahun berjalan).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>ADHB dan ADHK</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Urutannya terbalik.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>ADHK dan ADHB</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Pertumbuhan riil memakai ADHK dan struktur/kontribusi memakai ADHB.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Keduanya ADHB</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. ADHB masih tercampur inflasi sehingga tidak sah untuk pertumbuhan riil.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Keduanya ADHK</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Struktur ekonomi tahun berjalan dihitung memakai ADHB.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Deflator PDB dan ADHK</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Deflator adalah rasio ADHB/ADHK untuk mengukur inflasi PDB.</div></div></div>"
  },
  {
    "babId": "analisis_01",
    "babCode": "KK 5",
    "babTitle": "Indikator Makro BPS: Inflasi & PDB",
    "sub": "ANALISIS",
    "id": "MA44",
    "topic": "Laju Pertumbuhan c-to-c vs q-to-q vs y-on-y",
    "stem": "Dalam rilis BRS Pertumbuhan Ekonomi Triwulan III-2026, BPS membandingkan total kumulatif PDB Triwulan I–III 2026 terhadap total kumulatif PDB Triwulan I–III 2025. Jenis laju pertumbuhan ini disebut ...",
    "options": [
      {
        "key": "A",
        "text": "q-to-q (quarter-to-quarter)"
      },
      {
        "key": "B",
        "text": "y-on-y (year-on-year)"
      },
      {
        "key": "C",
        "text": "c-to-c (cumulative-to-cumulative)"
      },
      {
        "key": "D",
        "text": "m-to-m (month-to-month)"
      },
      {
        "key": "E",
        "text": "y-to-d (year-to-date)"
      }
    ],
    "answer": "C",
    "humanSummary": "Membandingkan kumulatif beberapa triwulan tahun berjalan (Triwulan I–III 2026) terhadap periode kumulatif yang sama tahun lalu (Triwulan I–III 2025) disebut c-to-c (cumulative-to-cumulative).",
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
                  "eq": "Kumulatif Q1–Q3 2026 vs Kumulatif Q1–Q3 2025",
                  "why": "Perbandingan kumulatif antar tahun"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Kumulatif vs kumulatif = c-to-c",
                  "why": "q-to-q = vs triwulan lalu; y-on-y = Q3 2026 vs Q3 2025"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "c-to-c (cumulative-to-cumulative) (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Laju Pertumbuhan c-to-c vs</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Membandingkan kumulatif beberapa triwulan tahun berjalan (Triwulan I–III 2026) terhadap periode kumulatif yang sama tahun lalu (Triwulan I–III 2025) disebut c-to-c (cumulative-to-cumulative).</div></div>"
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
                  "eq": "Kumulatif Q1–Q3 vs Q1–Q3 tahun lalu = c-to-c -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — c-to-c (cumulative-to-cumulative)",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Laju Pertumbuhan c-to-c vs</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Membandingkan kumulatif beberapa triwulan tahun berjalan (Triwulan I–III 2026) terhadap periode kumulatif yang sama tahun lalu (Triwulan I–III 2025) disebut c-to-c (cumulative-to-cumulative).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>q-to-q (quarter-to-quarter)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. q-to-q membandingkan Q3 2026 terhadap Q2 2026.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>y-on-y (year-on-year)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. y-on-y membandingkan Q3 2026 terhadap Q3 2025 saja.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>c-to-c (cumulative-to-cumulative)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Perbandingan kumulatif Q1–Q3 terhadap Q1–Q3 tahun lalu adalah c-to-c.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>m-to-m (month-to-month)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. m-to-m untuk data bulanan (inflasi).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>y-to-d (year-to-date)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. y-to-d membandingkan terhadap Desember tahun lalu (inflasi).</div></div></div>"
  },
  {
    "babId": "analisis_01",
    "babCode": "KK 5",
    "babTitle": "Indikator Makro BPS: Inflasi & PDB",
    "sub": "ANALISIS",
    "id": "MA45",
    "topic": "Nilai Tukar Petani (NTP)",
    "stem": "Diketahui Indeks Harga yang Diterima Petani (It) = 126 dan Indeks Harga yang Dibayar Petani (Ib) = 120. Nilai Tukar Petani (NTP) dan maknanya adalah ...",
    "options": [
      {
        "key": "A",
        "text": "NTP = 105,0 (petani mengalami surplus daya tukar karena harga jual naik lebih cepat dari biaya)"
      },
      {
        "key": "B",
        "text": "NTP = 95,2 (petani mengalami defisit daya tukar)"
      },
      {
        "key": "C",
        "text": "NTP = 106,0 (pendapatan petani naik Rp6 juta)"
      },
      {
        "key": "D",
        "text": "NTP = 105,0 (petani mengalami defisit karena Ib > 100)"
      },
      {
        "key": "E",
        "text": "NTP = 123,0 (rata-rata indeks harga pertanian)"
      }
    ],
    "answer": "A",
    "humanSummary": "NTP = (It ÷ Ib) × 100 = (126 ÷ 120) × 100 = 105,0. Karena NTP > 100, petani mengalami surplus (kenaikan harga produksi lebih besar daripada kenaikan harga konsumsinya).",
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
                  "eq": "It = 126, Ib = 120; Rumus NTP = (It / Ib) × 100",
                  "why": "Diterima dibagi Dibayar"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "NTP = (126 / 120) × 100 = 1,05 × 100 = 105,0 (>100 = surplus)",
                  "why": "Kunci Opsi A"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "NTP = 105,0 (petani mengalami surplus daya tukar karena harga jual naik lebih cepat dari biaya) (Opsi A).",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Nilai Tukar Petani (NTP)</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>NTP = (It ÷ Ib) × 100 = (126 ÷ 120) × 100 = 105,0. Karena NTP > 100, petani mengalami surplus (kenaikan harga produksi lebih besar daripada kenaikan harga konsumsinya).</div></div>"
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
                  "eq": "NTP = (126/120)×100 = 105 (>100 = surplus) -> A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi A — NTP = 105,0 (petani mengalami surplus daya tukar karena harga jual naik lebih cepat dari biaya)",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Nilai Tukar Petani (NTP)</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>NTP = (It ÷ Ib) × 100 = (126 ÷ 120) × 100 = 105,0. Karena NTP > 100, petani mengalami surplus (kenaikan harga produksi lebih besar daripada kenaikan harga konsumsinya).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>NTP = 105,0 (petani mengalami surplus daya tukar karena harga jual naik lebih cepat dari biaya)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. NTP = (126/120)×100 = 105,0 (>100 menandakan surplus daya tukar petani).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>NTP = 95,2 (petani mengalami defisit daya tukar)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 95,2 adalah rumus terbalik (Ib/It).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>NTP = 106,0 (pendapatan petani naik Rp6 juta)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 106 adalah selisih 126−120+100 (keliru).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>NTP = 105,0 (petani mengalami defisit karena Ib > 100)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. NTP > 100 berarti surplus, bukan defisit.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>NTP = 123,0 (rata-rata indeks harga pertanian)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. NTP bukan rata-rata aritmetika It dan Ib.</div></div></div>"
  },
  {
    "babId": "analisis_02",
    "babCode": "KK 6",
    "babTitle": "IPM, Kemiskinan, Gini & Sakernas",
    "sub": "ANALISIS",
    "id": "MA46",
    "topic": "Alasan Geometric Mean pada IPM",
    "stem": "Sejak metode baru (2014), BPS mengganti rata-rata aritmetika menjadi rata-rata geometrik (akar pangkat tiga perkalian 3 indeks dimensi) dalam menghitung IPM. Alasan metodologis utamanya adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Agar nilai IPM Indonesia otomatis melonjak di atas 80"
      },
      {
        "key": "B",
        "text": "Agar ketertinggalan di satu dimensi tidak dapat ditutupi sepenuhnya oleh capaian tinggi di dimensi lain"
      },
      {
        "key": "C",
        "text": "Karena data dimensi pendidikan berskala nominal"
      },
      {
        "key": "D",
        "text": "Untuk menghilangkan dimensi standar hidup layak dari perhitungan"
      },
      {
        "key": "E",
        "text": "Agar perhitungan IPM lebih mudah dihitung tanpa kalkulator"
      }
    ],
    "answer": "B",
    "humanSummary": "Rata-rata geometrik (³√(I_kes × I_pend × I_peng)) bersifat sensitif terhadap ketimpangan antar dimensi: capaian rendah pada satu dimensi tidak bisa disubsidi/ditutupi penuh oleh dimensi lainnya.",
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
                  "eq": "IPM = ³√(I_kes × I_pend × I_peng) × 100",
                  "why": "Ketiga dimensi sama-sama vital"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Geometric mean menghukum ketidakseimbangan antar dimensi",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Agar ketertinggalan di satu dimensi tidak dapat ditutupi sepenuhnya oleh capaian tinggi di dimensi lain (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Alasan Geometric Mean pada</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Rata-rata geometrik (³√(I_kes × I_pend × I_peng)) bersifat sensitif terhadap ketimpangan antar dimensi: capaian rendah pada satu dimensi tidak bisa disubsidi/ditutupi penuh oleh dimensi lainnya.</div></div>"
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
                  "eq": "Geometric Mean IPM = dimensi lemah tak bisa ditutupi dimensi tinggi -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Agar ketertinggalan di satu dimensi tidak dapat ditutupi sepenuhnya oleh capaian tinggi di dimensi lain",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Alasan Geometric Mean pada</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Rata-rata geometrik (³√(I_kes × I_pend × I_peng)) bersifat sensitif terhadap ketimpangan antar dimensi: capaian rendah pada satu dimensi tidak bisa disubsidi/ditutupi penuh oleh dimensi lainnya.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Agar nilai IPM Indonesia otomatis melonjak di atas 80</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Geometric mean justru selalu ≤ arithmetic mean.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Agar ketertinggalan di satu dimensi tidak dapat ditutupi sepenuhnya oleh capaian tinggi di dimensi lain</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Rata-rata geometrik mencegah substitusi sempurna antar dimensi IPM.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Karena data dimensi pendidikan berskala nominal</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. HLS dan RLS berskala rasio.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Untuk menghilangkan dimensi standar hidup layak dari perhitungan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Ketiga dimensi tetap dihitung.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Agar perhitungan IPM lebih mudah dihitung tanpa kalkulator</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Justru secara manual akar pangkat tiga lebih kompleks daripada aritmetika.</div></div></div>"
  },
  {
    "babId": "analisis_02",
    "babCode": "KK 6",
    "babTitle": "IPM, Kemiskinan, Gini & Sakernas",
    "sub": "ANALISIS",
    "id": "MA47",
    "topic": "Kategori Status IPM BPS",
    "stem": "Suatu kabupaten mencatat nilai IPM sebesar 73,45. Menurut klasifikasi resmi BPS/UNDP, status pembangunan manusia kabupaten tersebut berada pada kategori ...",
    "options": [
      {
        "key": "A",
        "text": "Rendah"
      },
      {
        "key": "B",
        "text": "Sedang"
      },
      {
        "key": "C",
        "text": "Tinggi"
      },
      {
        "key": "D",
        "text": "Sangat Tinggi"
      },
      {
        "key": "E",
        "text": "Transisi"
      }
    ],
    "answer": "C",
    "humanSummary": "Kategori IPM: Rendah (<60), Sedang (60–<70), Tinggi (70–<80), Sangat Tinggi (≥80). Maka 73,45 termasuk kategori Tinggi.",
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
                  "eq": "Batas IPM: <60 Rendah | 60–<70 Sedang | 70–<80 Tinggi | ≥80 Sangat Tinggi",
                  "why": "Hafalkan batas 60–70–80"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "70 ≤ 73,45 < 80 → Kategori Tinggi",
                  "why": "Kunci Opsi C"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Tinggi (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Kategori Status IPM BPS</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Kategori IPM: Rendah (<60), Sedang (60–<70), Tinggi (70–<80), Sangat Tinggi (≥80). Maka 73,45 termasuk kategori Tinggi.</div></div>"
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
                  "eq": "70–<80 = Tinggi -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — Tinggi",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Kategori Status IPM BPS</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Kategori IPM: Rendah (<60), Sedang (60–<70), Tinggi (70–<80), Sangat Tinggi (≥80). Maka 73,45 termasuk kategori Tinggi.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Rendah</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Rendah adalah < 60.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Sedang</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Sedang adalah 60 s.d. < 70.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Tinggi</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Rentang 70 ≤ IPM < 80 adalah kategori Tinggi.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Sangat Tinggi</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Sangat Tinggi adalah ≥ 80.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Transisi</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tidak ada kategori Transisi.</div></div></div>"
  },
  {
    "babId": "analisis_02",
    "babCode": "KK 6",
    "babTitle": "IPM, Kemiskinan, Gini & Sakernas",
    "sub": "ANALISIS",
    "id": "MA48",
    "topic": "Makna P0, P1, dan P2 Kemiskinan",
    "stem": "Dalam rilis kemiskinan September 2025, persentase penduduk miskin (P₀) Provinsi Y turun dari 9,2% menjadi 8,9%, namun Indeks Keparahan Kemiskinan (P₂) naik dari 0,31 menjadi 0,38. Interpretasi paling tepat dari kondisi ini adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Seluruh penduduk miskin kini sudah keluar dari garis kemiskinan"
      },
      {
        "key": "B",
        "text": "Meski jumlah penduduk miskin berkurang, ketimpangan pengeluaran di antara sesama penduduk yang masih miskin makin melebar"
      },
      {
        "key": "C",
        "text": "Garis Kemiskinan Makanan diturunkan di bawah 2.100 kkal"
      },
      {
        "key": "D",
        "text": "Rata-rata pengeluaran seluruh penduduk provinsi menurun tajam"
      },
      {
        "key": "E",
        "text": "Gini Ratio provinsi pasti turun menjadi 0"
      }
    ],
    "answer": "B",
    "humanSummary": "P₀ = persentase miskin, P₁ = kedalaman, P₂ = keparahan (ketimpangan di antara sesama penduduk miskin). Naiknya P₂ meski P₀ turun berarti jurang antar penduduk miskin makin melebar.",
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
                  "eq": "P₀ turun (persentase miskin berkurang)",
                  "why": "Headcount membaik"
                },
                {
                  "eq": "P₂ naik (keparahan kemiskinan meningkat)",
                  "why": "Ketimpangan antar sesama miskin melebar"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "P₂ mengukur disparitas di antara penduduk miskin",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Meski jumlah penduduk miskin berkurang, ketimpangan pengeluaran di antara sesama penduduk yang masih miskin makin melebar (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Makna P0, P1, dan P2 Kemis</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>P₀ = persentase miskin, P₁ = kedalaman, P₂ = keparahan (ketimpangan di antara sesama penduduk miskin). Naiknya P₂ meski P₀ turun berarti jurang antar penduduk miskin makin melebar.</div></div>"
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
                  "eq": "P₂ naik meski P₀ turun = ketimpangan di antara sesama miskin makin melebar -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Meski jumlah penduduk miskin berkurang, ketimpangan pengeluaran di antara sesama penduduk yang masih miskin makin melebar",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Makna P0, P1, dan P2 Kemis</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>P₀ = persentase miskin, P₁ = kedalaman, P₂ = keparahan (ketimpangan di antara sesama penduduk miskin). Naiknya P₂ meski P₀ turun berarti jurang antar penduduk miskin makin melebar.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Seluruh penduduk miskin kini sudah keluar dari garis kemiskinan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Masih ada 8,9% penduduk miskin.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Meski jumlah penduduk miskin berkurang, ketimpangan pengeluaran di antara sesama penduduk yang masih miskin makin melebar</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. P₂ mencerminkan ketimpangan pengeluaran di antara sesama penduduk miskin.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Garis Kemiskinan Makanan diturunkan di bawah 2.100 kkal</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Standar GKM BPS tetap 2.100 kkal/kapita/hari.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Rata-rata pengeluaran seluruh penduduk provinsi menurun tajam</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. P₂ hanya mengukur kelompok di bawah Garis Kemiskinan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Gini Ratio provinsi pasti turun menjadi 0</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Gini Ratio tidak otomatis menjadi nol.</div></div></div>"
  },
  {
    "babId": "analisis_02",
    "babCode": "KK 6",
    "babTitle": "IPM, Kemiskinan, Gini & Sakernas",
    "sub": "ANALISIS",
    "id": "MA49",
    "topic": "Hitung TPT & TPAK Sakernas",
    "stem": "Di Kabupaten K, penduduk usia 15 tahun ke atas terdiri dari 190 ribu orang Bekerja, 10 ribu orang Pengangguran Terbuka, dan 50 ribu orang Bukan Angkatan Kerja (pelajar/IRT). Berapakah TPT dan TPAK Kabupaten K?",
    "options": [
      {
        "key": "A",
        "text": "TPT = 4,0% dan TPAK = 80,0%"
      },
      {
        "key": "B",
        "text": "TPT = 5,0% dan TPAK = 80,0%"
      },
      {
        "key": "C",
        "text": "TPT = 5,0% dan TPAK = 76,0%"
      },
      {
        "key": "D",
        "text": "TPT = 5,26% dan TPAK = 80,0%"
      },
      {
        "key": "E",
        "text": "TPT = 4,0% dan TPAK = 76,0%"
      }
    ],
    "answer": "B",
    "humanSummary": "Angkatan Kerja (AK) = 190 + 10 = 200 ribu; Usia Kerja 15+ = 200 + 50 = 250 ribu. TPT = (10/200)×100% = 5,0%; TPAK = (200/250)×100% = 80,0%.",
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
                  "eq": "AK = 190 + 10 = 200 rb; Usia Kerja 15+ = 200 + 50 = 250 rb",
                  "why": "Hitung dua penyebut berbeda"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "TPT = (10 ÷ 200) × 100% = 5,0%",
                  "why": "Penyebut = Angkatan Kerja (200)!"
                },
                {
                  "eq": "TPAK = (200 ÷ 250) × 100% = 80,0%",
                  "why": "Penyebut = Usia Kerja 15+ (250)"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "TPT = 5,0% dan TPAK = 80,0% (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Hitung TPT & TPAK Sakernas</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Angkatan Kerja (AK) = 190 + 10 = 200 ribu; Usia Kerja 15+ = 200 + 50 = 250 ribu. TPT = (10/200)×100% = 5,0%; TPAK = (200/250)×100% = 80,0%.</div></div>"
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
                  "eq": "TPT = 10/200 = 5%; TPAK = 200/250 = 80% -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — TPT = 5,0% dan TPAK = 80,0%",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Hitung TPT & TPAK Sakernas</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Angkatan Kerja (AK) = 190 + 10 = 200 ribu; Usia Kerja 15+ = 200 + 50 = 250 ribu. TPT = (10/200)×100% = 5,0%; TPAK = (200/250)×100% = 80,0%.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>TPT = 4,0% dan TPAK = 80,0%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. TPT 4,0% adalah jebakan 10/250 (membagi dengan Usia Kerja!).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>TPT = 5,0% dan TPAK = 80,0%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. TPT = 10/200 = 5,0% dan TPAK = 200/250 = 80,0%.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>TPT = 5,0% dan TPAK = 76,0%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. TPAK 76% lupa memasukkan pengangguran ke Angkatan Kerja.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>TPT = 5,26% dan TPAK = 80,0%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 5,26% adalah 10/190 (membagi dengan pekerja saja).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>TPT = 4,0% dan TPAK = 76,0%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Kedua persentase keliru penyebut.</div></div></div>"
  },
  {
    "babId": "analisis_02",
    "babCode": "KK 6",
    "babTitle": "IPM, Kemiskinan, Gini & Sakernas",
    "sub": "ANALISIS",
    "id": "MA50",
    "topic": "Klasifikasi Bukan Angkatan Kerja Sakernas",
    "stem": "Seorang mahasiswa S1 penuh waktu berusia 21 tahun yang selama seminggu terakhir tidak bekerja, tidak mencari pekerjaan, dan tidak bersedia bekerja karena fokus kuliah, dalam Sakernas BPS diklasifikasikan sebagai ...",
    "options": [
      {
        "key": "A",
        "text": "Pengangguran Terbuka"
      },
      {
        "key": "B",
        "text": "Setengah Pengangguran"
      },
      {
        "key": "C",
        "text": "Bukan Angkatan Kerja (Sekolah)"
      },
      {
        "key": "D",
        "text": "Pekerja Keluarga Tak Dibayar"
      },
      {
        "key": "E",
        "text": "Angkatan Kerja Pasif"
      }
    ],
    "answer": "C",
    "humanSummary": "Penduduk usia 15+ yang kegiatannya bersekolah penuh, mengurus rumah tangga, atau lainnya (tidak bekerja dan tidak mencari kerja) masuk kategori Bukan Angkatan Kerja.",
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
                  "eq": "Usia 21 (≥15 th), tidak bekerja, tidak mencari kerja, fokus kuliah",
                  "why": "Kriteria Sakernas BPS"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Mahasiswa penuh waktu yang tidak mencari kerja = Bukan Angkatan Kerja",
                  "why": "Bukan pengangguran!"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Bukan Angkatan Kerja (Sekolah) (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Klasifikasi Bukan Angkatan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Penduduk usia 15+ yang kegiatannya bersekolah penuh, mengurus rumah tangga, atau lainnya (tidak bekerja dan tidak mencari kerja) masuk kategori Bukan Angkatan Kerja.</div></div>"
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
                  "eq": "Mahasiswa penuh waktu tidak cari kerja = Bukan Angkatan Kerja -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — Bukan Angkatan Kerja (Sekolah)",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Klasifikasi Bukan Angkatan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Penduduk usia 15+ yang kegiatannya bersekolah penuh, mengurus rumah tangga, atau lainnya (tidak bekerja dan tidak mencari kerja) masuk kategori Bukan Angkatan Kerja.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Pengangguran Terbuka</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Pengangguran harus sedang mencari kerja/mempersiapkan usaha/putus asa.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Setengah Pengangguran</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Setengah pengangguran adalah orang yang bekerja <35 jam dan masih mencari tambahan kerja.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Bukan Angkatan Kerja (Sekolah)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Kegiatan utama bersekolah tanpa bekerja/mencari kerja = Bukan Angkatan Kerja.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Pekerja Keluarga Tak Dibayar</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tidak bekerja di usaha keluarga.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Angkatan Kerja Pasif</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Bukan istilah resmi klasifikasi Sakernas.</div></div></div>"
  },
  {
    "babId": "analisis_03",
    "babCode": "KK 7",
    "babTitle": "Deret Waktu, Multivariat & Interpretasi",
    "sub": "ANALISIS",
    "id": "MA51",
    "topic": "Komponen Deret Waktu (Musiman vs Siklus)",
    "stem": "Lonjakan rutin angka inflasi transportasi udara dan tingkat hunian hotel yang selalu berulang setiap bulan Desember dan menjelang Idulfitri tiap tahun merupakan cerminan komponen deret waktu ...",
    "options": [
      {
        "key": "A",
        "text": "Tren Sekuler (Trend)"
      },
      {
        "key": "B",
        "text": "Variasi Musiman (Seasonal)"
      },
      {
        "key": "C",
        "text": "Variasi Siklis (Cyclical)"
      },
      {
        "key": "D",
        "text": "Komponen Acak (Irregular)"
      },
      {
        "key": "E",
        "text": "White Noise"
      }
    ],
    "answer": "B",
    "humanSummary": "Pola naik-turun yang berulang secara teratur dalam periode waktu tetap kurang dari atau sama dengan 1 tahun (seperti tiap Desember/Lebaran) disebut Variasi Musiman (Seasonal).",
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
                  "eq": "Pola berulang teratur setiap tahun (Desember / hari raya)",
                  "why": "Periode tetap ≤ 1 tahun"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Berulang tetap tiap tahun = Variasi Musiman (Seasonal)",
                  "why": "Siklis berdurasi multi-tahun (mis. resesi ekonomi)"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Variasi Musiman (Seasonal) (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Komponen Deret Waktu (Musi</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pola naik-turun yang berulang secara teratur dalam periode waktu tetap kurang dari atau sama dengan 1 tahun (seperti tiap Desember/Lebaran) disebut Variasi Musiman (Seasonal).</div></div>"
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
                  "eq": "Berulang teratur tiap tahun/bulan tertentu = Musiman (Seasonal) -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Variasi Musiman (Seasonal)",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Komponen Deret Waktu (Musi</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pola naik-turun yang berulang secara teratur dalam periode waktu tetap kurang dari atau sama dengan 1 tahun (seperti tiap Desember/Lebaran) disebut Variasi Musiman (Seasonal).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Tren Sekuler (Trend)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tren adalah arah pergerakan jangka panjang naik/turun.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Variasi Musiman (Seasonal)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Fluktuasi berulang dengan periode tetap dalam setahun adalah variasi musiman.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Variasi Siklis (Cyclical)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Siklis terjadi dalam rentang beberapa tahun dengan durasi tidak tetap.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Komponen Acak (Irregular)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Irregular adalah guncangan tak terduga (mis. gempa/pandemi).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>White Noise</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. White noise adalah galat acak tanpa pola.</div></div></div>"
  },
  {
    "babId": "analisis_03",
    "babCode": "KK 7",
    "babTitle": "Deret Waktu, Multivariat & Interpretasi",
    "sub": "ANALISIS",
    "id": "MA52",
    "topic": "Stasioneritas & Differencing ARIMA(p,d,q)",
    "stem": "Pada model deret waktu ARIMA(1, 1, 2), arti dari angka tengah d = 1 adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Model menggunakan 1 variabel independen eksternal"
      },
      {
        "key": "B",
        "text": "Data deret waktu perlu dilakukan pembedaan (differencing) sebanyak 1 kali agar menjadi stasioner"
      },
      {
        "key": "C",
        "text": "Model memiliki 1 komponen Moving Average"
      },
      {
        "key": "D",
        "text": "Ramalan hanya berlaku untuk 1 periode ke depan"
      },
      {
        "key": "E",
        "text": "Terdapat 1 puncak musiman per tahun"
      }
    ],
    "answer": "B",
    "humanSummary": "Pada ARIMA(p, d, q): p = orde AR (autoregressive), d = orde differencing (pembedaan agar stasioner), q = orde MA (moving average).",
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
                  "eq": "ARIMA(p=1, d=1, q=2)",
                  "why": "p=AR, d=Integrated/Differencing, q=MA"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "d = 1 berarti dilakukan 1 kali differencing (Y_t − Y_{t-1}) untuk stasioneritas",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Data deret waktu perlu dilakukan pembedaan (differencing) sebanyak 1 kali agar menjadi stasioner (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Stasioneritas & Differenci</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada ARIMA(p, d, q): p = orde AR (autoregressive), d = orde differencing (pembedaan agar stasioner), q = orde MA (moving average).</div></div>"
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
                  "eq": "ARIMA(p,d,q): d = jumlah differencing agar stasioner -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Data deret waktu perlu dilakukan pembedaan (differencing) sebanyak 1 kali agar menjadi stasioner",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Stasioneritas & Differenci</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada ARIMA(p, d, q): p = orde AR (autoregressive), d = orde differencing (pembedaan agar stasioner), q = orde MA (moving average).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Model menggunakan 1 variabel independen eksternal</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. ARIMA univariat tidak memakai prediktor eksternal (itu ARIMAX).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Data deret waktu perlu dilakukan pembedaan (differencing) sebanyak 1 kali agar menjadi stasioner</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. d = 1 menyatakan orde differencing satu kali agar deret stasioner.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Model memiliki 1 komponen Moving Average</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Orde MA adalah q = 2, bukan d.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Ramalan hanya berlaku untuk 1 periode ke depan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Horizon ramalan tidak ditentukan oleh d.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Terdapat 1 puncak musiman per tahun</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Komponen musiman ditulis pada SARIMA.</div></div></div>"
  },
  {
    "babId": "analisis_03",
    "babCode": "KK 7",
    "babTitle": "Deret Waktu, Multivariat & Interpretasi",
    "sub": "ANALISIS",
    "id": "MA53",
    "topic": "Tujuan Principal Component Analysis (PCA)",
    "stem": "Peneliti BPS memiliki 25 indikator sosial-ekonomi kabupaten yang saling berkorelasi kuat dan ingin mereduksinya menjadi 3 komponen utama yang saling tak berkorelasi dengan mempertahankan sebagian besar informasi varians. Metode multivariat yang paling tepat adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Regresi Linear Sederhana"
      },
      {
        "key": "B",
        "text": "Principal Component Analysis (PCA)"
      },
      {
        "key": "C",
        "text": "Uji Wilcoxon Signed-Rank"
      },
      {
        "key": "D",
        "text": "Analisis Varians Satu Arah"
      },
      {
        "key": "E",
        "text": "Exponential Smoothing"
      }
    ],
    "answer": "B",
    "humanSummary": "Reduksi dimensi dari banyak variabel berkorelasi menjadi beberapa komponen utama yang saling ortogonal (tak berkorelasi) adalah fungsi utama Principal Component Analysis (PCA).",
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
                  "eq": "25 variabel berkorelasi → diringkas jadi 3 komponen tak berkorelasi",
                  "why": "Reduksi dimensi"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Reduksi dimensi sambil mempertahankan varians = PCA",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Principal Component Analysis (PCA) (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Tujuan Principal Component</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Reduksi dimensi dari banyak variabel berkorelasi menjadi beberapa komponen utama yang saling ortogonal (tak berkorelasi) adalah fungsi utama Principal Component Analysis (PCA).</div></div>"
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
                  "eq": "Reduksi banyak variabel jadi beberapa komponen utama = PCA -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Principal Component Analysis (PCA)",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Tujuan Principal Component</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Reduksi dimensi dari banyak variabel berkorelasi menjadi beberapa komponen utama yang saling ortogonal (tak berkorelasi) adalah fungsi utama Principal Component Analysis (PCA).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Regresi Linear Sederhana</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Regresi sederhana hanya 1 X dan 1 Y.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Principal Component Analysis (PCA)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. PCA mereduksi dimensi variabel berkorelasi menjadi komponen utama ortogonal.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Uji Wilcoxon Signed-Rank</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Wilcoxon adalah uji beda 2 sampel berpasangan.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Analisis Varians Satu Arah</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. ANOVA adalah uji beda rata-rata ≥3 kelompok.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Exponential Smoothing</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Exponential smoothing untuk peramalan deret waktu.</div></div></div>"
  },
  {
    "babId": "analisis_03",
    "babCode": "KK 7",
    "babTitle": "Deret Waktu, Multivariat & Interpretasi",
    "sub": "ANALISIS",
    "id": "MA54",
    "topic": "Regresi Logistik & Odds Ratio",
    "stem": "Dalam model Regresi Logistik untuk memprediksi status kemiskinan rumah tangga (1 = Miskin, 0 = Tidak Miskin), variabel 'Kepala RT Tidak Tamat SD' menghasilkan Odds Ratio (OR) = 2,5 (p < 0,01). Interpretasi yang tepat adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Pendapatan rumah tangga turun tepat 2,5 juta Rupiah"
      },
      {
        "key": "B",
        "text": "Kecenderungan (odds) rumah tangga menjadi miskin 2,5 kali lebih besar dibandingkan kelompok referensi, ceteris paribus"
      },
      {
        "key": "C",
        "text": "Sebanyak 2,5% rumah tangga di wilayah tersebut pasti miskin"
      },
      {
        "key": "D",
        "text": "Peluang menjadi miskin meningkat sebesar 250% secara mutlak"
      },
      {
        "key": "E",
        "text": "Model menjelaskan 25% variasi kemiskinan"
      }
    ],
    "answer": "B",
    "humanSummary": "Odds Ratio = 2,5 pada regresi logistik berarti odds (rasio peluang) kejadian Y = 1 adalah 2,5 kali lebih besar dibanding kategori referensi dengan variabel lain tetap (ceteris paribus).",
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
                  "eq": "Y = 1 (Miskin) vs 0 (Tidak), OR = 2,5, p < 0,01",
                  "why": "Signifikan secara statistik"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "OR = 2,5 → odds menjadi miskin 2,5× lebih besar dari kategori pembanding",
                  "why": "Bukan perubahan Rupiah maupun persentase populasi"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Kecenderungan (odds) rumah tangga menjadi miskin 2,5 kali lebih besar dibandingkan kelompok referensi, ceteris paribus (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Regresi Logistik & Odds Ra</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Odds Ratio = 2,5 pada regresi logistik berarti odds (rasio peluang) kejadian Y = 1 adalah 2,5 kali lebih besar dibanding kategori referensi dengan variabel lain tetap (ceteris paribus).</div></div>"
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
                  "eq": "OR = 2,5 = odds (kecenderungan) 2,5× lebih besar dari referensi -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Kecenderungan (odds) rumah tangga menjadi miskin 2,5 kali lebih besar dibandingkan kelompok referensi, ceteris paribus",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Regresi Logistik & Odds Ra</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Odds Ratio = 2,5 pada regresi logistik berarti odds (rasio peluang) kejadian Y = 1 adalah 2,5 kali lebih besar dibanding kategori referensi dengan variabel lain tetap (ceteris paribus).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Pendapatan rumah tangga turun tepat 2,5 juta Rupiah</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Y adalah status biner, bukan Rupiah.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Kecenderungan (odds) rumah tangga menjadi miskin 2,5 kali lebih besar dibandingkan kelompok referensi, ceteris paribus</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. OR = 2,5 berarti odds menjadi miskin 2,5 kali lebih tinggi dibanding referensi.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Sebanyak 2,5% rumah tangga di wilayah tersebut pasti miskin</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. OR bukan persentase kemiskinan wilayah.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Peluang menjadi miskin meningkat sebesar 250% secara mutlak</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Odds bukan peluang mutlak dan kenaikannya 150% (2,5×), bukan 250% mutlak.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Model menjelaskan 25% variasi kemiskinan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Variasi dijelaskan oleh Pseudo-R², bukan OR.</div></div></div>"
  },
  {
    "babId": "analisis_03",
    "babCode": "KK 7",
    "babTitle": "Deret Waktu, Multivariat & Interpretasi",
    "sub": "ANALISIS",
    "id": "MA55",
    "topic": "Analisis Klaster (K-Means)",
    "stem": "Untuk mengelompokkan 38 provinsi di Indonesia ke dalam 3 klaster tingkat pembangunan (Maju, Berkembang, Tertinggal) tanpa adanya label kelas awal sebelumnya, metode yang paling tepat adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Analisis Klaster (mis. K-Means / Hierarchical Clustering)"
      },
      {
        "key": "B",
        "text": "Regresi Logistik Biner"
      },
      {
        "key": "C",
        "text": "Uji t Berpasangan"
      },
      {
        "key": "D",
        "text": "Indeks Harga Laspeyres"
      },
      {
        "key": "E",
        "text": "Chi-Square Goodness-of-Fit"
      }
    ],
    "answer": "A",
    "humanSummary": "Mengelompokkan objek berdasarkan kemiripan karakteristik tanpa label awal (unsupervised learning) dilakukan dengan Analisis Klaster (K-Means / Hierarchical).",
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
                  "eq": "38 provinsi dikelompokkan jadi 3 grup tanpa label awal",
                  "why": "Unsupervised clustering"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Pengelompokan tanpa label awal = Analisis Klaster",
                  "why": "Kunci Opsi A"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Analisis Klaster (mis. K-Means / Hierarchical Clustering) (Opsi A).",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Analisis Klaster (K-Means)</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Mengelompokkan objek berdasarkan kemiripan karakteristik tanpa label awal (unsupervised learning) dilakukan dengan Analisis Klaster (K-Means / Hierarchical).</div></div>"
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
                  "eq": "Kelompokkan wilayah tanpa label awal = Analisis Klaster -> A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi A — Analisis Klaster (mis. K-Means / Hierarchical Clustering)",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Analisis Klaster (K-Means)</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Mengelompokkan objek berdasarkan kemiripan karakteristik tanpa label awal (unsupervised learning) dilakukan dengan Analisis Klaster (K-Means / Hierarchical).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Analisis Klaster (mis. K-Means / Hierarchical Clustering)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Analisis Klaster mengelompokkan objek berdasarkan kedekatan fitur tanpa label awal.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Regresi Logistik Biner</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Regresi logistik membutuhkan label Y biner (supervised).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Uji t Berpasangan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Uji t berpasangan untuk membandingkan 2 pengukuran.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Indeks Harga Laspeyres</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Laspeyres untuk angka indeks harga.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Chi-Square Goodness-of-Fit</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Chi-Square GoF untuk uji kecocokan distribusi frekuensi.</div></div></div>"
  },
  {
    "babId": "analisis_04",
    "babCode": "KK 8",
    "babTitle": "Diseminasi, Visualisasi & Kerahasiaan",
    "sub": "ANALISIS",
    "id": "MA56",
    "topic": "Posisi SDC di GSBPM v5.1",
    "stem": "Sebelum tabel publikasi dirilis, statistisi menerapkan Statistical Disclosure Control (SDC) untuk menyamarkan sel yang hanya berisi 1–2 perusahaan besar agar omzetnya tidak dapat ditebak pihak luar. Dalam GSBPM v5.1, SDC berada pada fase ...",
    "options": [
      {
        "key": "A",
        "text": "Fase 4 · Collect"
      },
      {
        "key": "B",
        "text": "Fase 5 · Process"
      },
      {
        "key": "C",
        "text": "Fase 6 · Analyse (Sub-proses 6.4)"
      },
      {
        "key": "D",
        "text": "Fase 7 · Disseminate"
      },
      {
        "key": "E",
        "text": "Fase 8 · Evaluate"
      }
    ],
    "answer": "C",
    "humanSummary": "Jebakan legendaris FR BPS: Apply Disclosure Control (SDC) berada pada GSBPM Fase 6 (Analyse, Sub-proses 6.4), BUKAN Fase 7 (Disseminate)!",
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
                  "eq": "Aktivitas: Statistical Disclosure Control (SDC)",
                  "why": "Dilakukan sebelum finalisasi output dirilis"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "GSBPM v5.1 Sub-proses 6.4 = Apply Disclosure Control → Fase 6 (Analyse)",
                  "why": "Kunci Opsi C"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Fase 6 · Analyse (Sub-proses 6.4) (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Posisi SDC di GSBPM v5.1</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Jebakan legendaris FR BPS: Apply Disclosure Control (SDC) berada pada GSBPM Fase 6 (Analyse, Sub-proses 6.4), BUKAN Fase 7 (Disseminate)!</div></div>"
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
                  "eq": "SDC = GSBPM Fase 6 (Analyse · 6.4), BUKAN Fase 7! -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — Fase 6 · Analyse (Sub-proses 6.4)",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Posisi SDC di GSBPM v5.1</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Jebakan legendaris FR BPS: Apply Disclosure Control (SDC) berada pada GSBPM Fase 6 (Analyse, Sub-proses 6.4), BUKAN Fase 7 (Disseminate)!</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Fase 4 · Collect</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Fase 4 adalah pengumpulan data.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Fase 5 · Process</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Fase 5 adalah pengolahan mikro (editing/coding/weighting).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Fase 6 · Analyse (Sub-proses 6.4)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Sub-proses 6.4 Apply Disclosure Control berada di Fase 6 (Analyse).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Fase 7 · Disseminate</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Ini pengecoh paling sering dipilih — Fase 7 adalah rilis/publikasi setelah lolos SDC.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Fase 8 · Evaluate</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Fase 8 adalah evaluasi.</div></div></div>"
  },
  {
    "babId": "analisis_04",
    "babCode": "KK 8",
    "babTitle": "Diseminasi, Visualisasi & Kerahasiaan",
    "sub": "ANALISIS",
    "id": "MA57",
    "topic": "Memilih Grafik Statistik yang Tepat",
    "stem": "Seorang statistisi ingin menyajikan hubungan antara persentase penduduk miskin (sumbu X, numerik) dengan angka IPM (sumbu Y, numerik) pada 38 provinsi Indonesia. Jenis grafik yang paling tepat adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Diagram Lingkaran (Pie Chart)"
      },
      {
        "key": "B",
        "text": "Diagram Batang Bertumpuk (Stacked Bar)"
      },
      {
        "key": "C",
        "text": "Diagram Pencar (Scatter Plot)"
      },
      {
        "key": "D",
        "text": "Diagram Garis Waktu (Line Chart)"
      },
      {
        "key": "E",
        "text": "Piktogram 3D"
      }
    ],
    "answer": "C",
    "humanSummary": "Untuk menampilkan pola hubungan (korelasi) antara dua variabel numerik kontinu pada banyak unit wilayah, jenis grafik yang paling tepat adalah Scatter Plot (Diagram Pencar).",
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
                  "eq": "2 variabel numerik: % Miskin (X) vs IPM (Y) pada 38 provinsi",
                  "why": "Cek pola hubungan / korelasi"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Hubungan 2 numerik = Scatter Plot",
                  "why": "Line chart untuk tren waktu; Pie untuk proporsi 100%"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Diagram Pencar (Scatter Plot) (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Memilih Grafik Statistik y</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Untuk menampilkan pola hubungan (korelasi) antara dua variabel numerik kontinu pada banyak unit wilayah, jenis grafik yang paling tepat adalah Scatter Plot (Diagram Pencar).</div></div>"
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
                  "eq": "Hubungan 2 variabel angka = Scatter Plot -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — Diagram Pencar (Scatter Plot)",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Memilih Grafik Statistik y</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Untuk menampilkan pola hubungan (korelasi) antara dua variabel numerik kontinu pada banyak unit wilayah, jenis grafik yang paling tepat adalah Scatter Plot (Diagram Pencar).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Diagram Lingkaran (Pie Chart)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Pie chart hanya untuk komposisi proporsi satu variabel kategori.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Diagram Batang Bertumpuk (Stacked Bar)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Stacked bar untuk membandingkan komposisi antar kategori.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Diagram Pencar (Scatter Plot)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Scatter plot paling akurat menampilkan hubungan dua variabel numerik.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Diagram Garis Waktu (Line Chart)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Line chart digunakan untuk tren deret waktu.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Piktogram 3D</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Piktogram 3D justru menyebabkan distorsi visual.</div></div></div>"
  },
  {
    "babId": "analisis_04",
    "babCode": "KK 8",
    "babTitle": "Diseminasi, Visualisasi & Kerahasiaan",
    "sub": "ANALISIS",
    "id": "MA58",
    "topic": "Jebakan Grafik Menyesatkan (Truncated Y-Axis)",
    "stem": "Sebuah grafik batang menampilkan tingkat literasi dua wilayah (89% vs 91%) dengan sumbu Y dimulai dari 88% hingga 92%, sehingga batang wilayah kedua tampak 3 kali lebih tinggi. Cacat visualisasi ini disebut ...",
    "options": [
      {
        "key": "A",
        "text": "Overplotting"
      },
      {
        "key": "B",
        "text": "Truncated Y-Axis (Pemotongan Sumbu Y)"
      },
      {
        "key": "C",
        "text": "Simpson's Paradox"
      },
      {
        "key": "D",
        "text": "Ecological Fallacy"
      },
      {
        "key": "E",
        "text": "Data Suppression"
      }
    ],
    "answer": "B",
    "humanSummary": "Memotong sumbu Y pada Grafik Batang tidak dari angka 0 (Truncated Y-Axis) mendistorsi rasio panjang batang sehingga selisih kecil 2% terlihat seolah 3 kali lipat.",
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
                  "eq": "Bar chart 89% vs 91%, sumbu Y mulai dari 88% (bukan 0)",
                  "why": "Selisih kecil tampak raksasa"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Sumbu Y bar chart terpotong = Truncated Y-Axis",
                  "why": "Bar chart WAJIB mulai dari 0"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Truncated Y-Axis (Pemotongan Sumbu Y) (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Jebakan Grafik Menyesatkan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Memotong sumbu Y pada Grafik Batang tidak dari angka 0 (Truncated Y-Axis) mendistorsi rasio panjang batang sehingga selisih kecil 2% terlihat seolah 3 kali lipat.</div></div>"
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
                  "eq": "Bar chart tidak mulai dari 0 = Truncated Y-Axis -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Truncated Y-Axis (Pemotongan Sumbu Y)",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Jebakan Grafik Menyesatkan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Memotong sumbu Y pada Grafik Batang tidak dari angka 0 (Truncated Y-Axis) mendistorsi rasio panjang batang sehingga selisih kecil 2% terlihat seolah 3 kali lipat.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Overplotting</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Overplotting adalah penumpukan titik padat pada scatter plot.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Truncated Y-Axis (Pemotongan Sumbu Y)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Memotong pangkal sumbu Y pada grafik batang adalah Truncated Y-Axis.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Simpson's Paradox</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Simpson's Paradox adalah berbaliknya arah tren saat data diagregasi.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Ecological Fallacy</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Ecological fallacy adalah menyimpulkan individu dari data agregat wilayah.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Data Suppression</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Data suppression adalah penyensoran sel kecil pada SDC.</div></div></div>"
  },
  {
    "babId": "analisis_04",
    "babCode": "KK 8",
    "babTitle": "Diseminasi, Visualisasi & Kerahasiaan",
    "sub": "ANALISIS",
    "id": "MA59",
    "topic": "Teknik Suppression pada SDC",
    "stem": "Pada tabel jumlah perusahaan menurut kecamatan dan golongan industri, satu sel hanya berisi 2 perusahaan sehingga salah satu perusahaan dapat menghitung omzet pesaingnya dengan mengurangi total sel. Teknik SDC paling baku untuk melindungi sel tersebut adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Menampilkan nama kedua perusahaan agar transparan"
      },
      {
        "key": "B",
        "text": "Cell Suppression (penyensoran sel primer sekaligus sel pelengkap/sekunder)"
      },
      {
        "key": "C",
        "text": "Mengganti nilai omzet dengan angka acak ribuan"
      },
      {
        "key": "D",
        "text": "Menghapus seluruh kecamatan dari peta publikasi"
      },
      {
        "key": "E",
        "text": "Membagikan data mentah hanya melalui media sosial"
      }
    ],
    "answer": "B",
    "humanSummary": "Sel sensitif (<3 unit) wajib disensor (Primary Suppression) disertai penyensoran sel pelengkap (Secondary Suppression) agar nilainya tidak bisa dihitung balik dari total baris/kolom.",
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
                  "eq": "Sel hanya berisi 2 unit (<3) → rawan kebocoran identitas/omzet",
                  "why": "Aturan ambang batas SDC"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Lakukan Primary + Secondary Cell Suppression",
                  "why": "Agar tidak bisa dikurangkan balik dari total baris/kolom"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Cell Suppression (penyensoran sel primer sekaligus sel pelengkap/sekunder) (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Teknik Suppression pada SD</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Sel sensitif (<3 unit) wajib disensor (Primary Suppression) disertai penyensoran sel pelengkap (Secondary Suppression) agar nilainya tidak bisa dihitung balik dari total baris/kolom.</div></div>"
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
                  "eq": "Sel <3 unit = Cell Suppression (primer + sekunder) -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Cell Suppression (penyensoran sel primer sekaligus sel pelengkap/sekunder)",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Teknik Suppression pada SD</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Sel sensitif (<3 unit) wajib disensor (Primary Suppression) disertai penyensoran sel pelengkap (Secondary Suppression) agar nilainya tidak bisa dihitung balik dari total baris/kolom.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Menampilkan nama kedua perusahaan agar transparan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Melanggar keras Pasal 21 UU 16/1997 tentang kerahasiaan responden.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Cell Suppression (penyensoran sel primer sekaligus sel pelengkap/sekunder)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Cell suppression primer dan sekunder mencegah rekonstruksi nilai sel dari total.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Mengganti nilai omzet dengan angka acak ribuan</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Mengganti angka acak merusak integritas total tabel.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Menghapus seluruh kecamatan dari peta publikasi</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Menghapus seluruh kecamatan berlebihan dan menghilangkan informasi sah.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Membagikan data mentah hanya melalui media sosial</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Membocorkan data mikro melanggar hukum.</div></div></div>"
  },
  {
    "babId": "analisis_04",
    "babCode": "KK 8",
    "babTitle": "Diseminasi, Visualisasi & Kerahasiaan",
    "sub": "ANALISIS",
    "id": "MA60",
    "topic": "Produk Diseminasi Resmi BPS (BRS vs SKD)",
    "stem": "Untuk mengukur tingkat kepuasan dan kebutuhan pengguna data terhadap layanan Pelayanan Statistik Terpadu (PST) serta kualitas data BPS setiap tahun, BPS menyelenggarakan ...",
    "options": [
      {
        "key": "A",
        "text": "Berita Resmi Statistik (BRS)"
      },
      {
        "key": "B",
        "text": "Survei Kebutuhan Data (SKD)"
      },
      {
        "key": "C",
        "text": "Daerah Dalam Angka (DDA)"
      },
      {
        "key": "D",
        "text": "Survei Biaya Hidup (SBH)"
      },
      {
        "key": "E",
        "text": "Sensus Ekonomi (SE)"
      }
    ],
    "answer": "B",
    "humanSummary": "Survei Kebutuhan Data (SKD) adalah survei resmi BPS untuk mengukur kepuasan konsumen terhadap layanan PST dan mengidentifikasi kebutuhan data pengguna (mendukung GSBPM Fase 8 Evaluate).",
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
                  "eq": "Tujuan: ukur kepuasan pengguna PST & kebutuhan data",
                  "why": "Evaluasi layanan diseminasi BPS"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Survei evaluasi kepuasan pengguna data BPS = SKD",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Survei Kebutuhan Data (SKD) (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Produk Diseminasi Resmi BP</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Survei Kebutuhan Data (SKD) adalah survei resmi BPS untuk mengukur kepuasan konsumen terhadap layanan PST dan mengidentifikasi kebutuhan data pengguna (mendukung GSBPM Fase 8 Evaluate).</div></div>"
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
                  "eq": "Ukur kepuasan pengguna layanan PST BPS = SKD -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Survei Kebutuhan Data (SKD)",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Produk Diseminasi Resmi BP</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Survei Kebutuhan Data (SKD) adalah survei resmi BPS untuk mengukur kepuasan konsumen terhadap layanan PST dan mengidentifikasi kebutuhan data pengguna (mendukung GSBPM Fase 8 Evaluate).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Berita Resmi Statistik (BRS)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. BRS adalah siaran pers rilis indikator makro/sosial.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Survei Kebutuhan Data (SKD)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. SKD mengukur kepuasan pengguna layanan PST dan kualitas data BPS.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Daerah Dalam Angka (DDA)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. DDA adalah buku publikasi tabel statistik tahunan wilayah.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Survei Biaya Hidup (SBH)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. SBH untuk menyusun diagram timbang IHK.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Sensus Ekonomi (SE)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. SE adalah sensus usaha 10-tahunan (tahun akhir 6).</div></div></div>"
  },
  {
    "babId": "analisis_01",
    "babCode": "KK 5",
    "babTitle": "Indikator Makro BPS: Inflasi & PDB",
    "sub": "ANALISIS",
    "id": "MA61",
    "topic": "3 Komponen Inflasi Disagregasi BPS",
    "stem": "Dalam Berita Resmi Statistik (BRS) Inflasi, BPS menyajikan disagregasi inflasi berdasarkan komponennya menjadi 3 kelompok resmi, yaitu ...",
    "options": [
      {
        "key": "A",
        "text": "Inflasi Inti (Core), Harga Diatur Pemerintah (Administered), dan Harga Bergejolak (Volatile Food)"
      },
      {
        "key": "B",
        "text": "Inflasi Primer, Sekunder, dan Tersier"
      },
      {
        "key": "C",
        "text": "Inflasi Desa, Kota, dan Nasional"
      },
      {
        "key": "D",
        "text": "Inflasi Produksi, Distribusi, dan Konsumsi"
      },
      {
        "key": "E",
        "text": "Inflasi Ringan, Sedang, dan Hiperinflasi"
      }
    ],
    "answer": "A",
    "humanSummary": "Disagregasi komponen inflasi resmi BPS terdiri atas 3 komponen: Inflasi Inti (Core), Harga Diatur Pemerintah (Administered Prices, mis. BBM/tarif listrik), dan Harga Bergejolak (Volatile Food, mis. cabai/bawang).",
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
                  "eq": "3 Komponen Inflasi BPS: Core + Administered + Volatile Food",
                  "why": "Digunakan BI & Pemerintah untuk kebijakan moneter/fiskal"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Inti, Harga Diatur Pemerintah, dan Harga Bergejolak",
                  "why": "Kunci Opsi A"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Inflasi Inti (Core), Harga Diatur Pemerintah (Administered), dan Harga Bergejolak (Volatile Food) (Opsi A).",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>3 Komponen Inflasi Disagre</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Disagregasi komponen inflasi resmi BPS terdiri atas 3 komponen: Inflasi Inti (Core), Harga Diatur Pemerintah (Administered Prices, mis. BBM/tarif listrik), dan Harga Bergejolak (Volatile Food, mis. cabai/bawang).</div></div>"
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
                  "eq": "3 Komponen Inflasi = Inti (Core), Administered, Volatile -> A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi A — Inflasi Inti (Core), Harga Diatur Pemerintah (Administered), dan Harga Bergejolak (Volatile Food)",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>3 Komponen Inflasi Disagre</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Disagregasi komponen inflasi resmi BPS terdiri atas 3 komponen: Inflasi Inti (Core), Harga Diatur Pemerintah (Administered Prices, mis. BBM/tarif listrik), dan Harga Bergejolak (Volatile Food, mis. cabai/bawang).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Inflasi Inti (Core), Harga Diatur Pemerintah (Administered), dan Harga Bergejolak (Volatile Food)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Ketiganya adalah 3 komponen disagregasi inflasi resmi BPS.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Inflasi Primer, Sekunder, dan Tersier</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Bukan nomenklatur komponen inflasi BPS.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Inflasi Desa, Kota, dan Nasional</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Itu wilayah, bukan komponen inflasi.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Inflasi Produksi, Distribusi, dan Konsumsi</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Itu tahapan rantai pasok.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Inflasi Ringan, Sedang, dan Hiperinflasi</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Itu klasifikasi tingkat keparahan inflasi buku teks.</div></div></div>"
  },
  {
    "babId": "analisis_01",
    "babCode": "KK 5",
    "babTitle": "Indikator Makro BPS: Inflasi & PDB",
    "sub": "ANALISIS",
    "id": "MA62",
    "topic": "Hitung Laju Pertumbuhan Ekonomi (PDB ADHK)",
    "stem": "Diketahui PDRB ADHK Provinsi X tahun 2024 sebesar Rp200 triliun dan tahun 2025 sebesar Rp211 triliun (sementara ADHB naik dari Rp250T ke Rp275T). Laju pertumbuhan ekonomi riil Provinsi X tahun 2025 adalah ...",
    "options": [
      {
        "key": "A",
        "text": "5,00%"
      },
      {
        "key": "B",
        "text": "5,21%"
      },
      {
        "key": "C",
        "text": "5,50%"
      },
      {
        "key": "D",
        "text": "10,00%"
      },
      {
        "key": "E",
        "text": "11,00%"
      }
    ],
    "answer": "C",
    "humanSummary": "Pertumbuhan ekonomi riil WAJIB pakai ADHK: (211 − 200) ÷ 200 × 100% = 11 ÷ 200 × 100% = 5,50% (abaikan jebakan ADHB 10%!).",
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
                  "eq": "ADHK 2024 = 200 T; ADHK 2025 = 211 T",
                  "why": "Abaikan angka ADHB (jebakan!)"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Pertumbuhan = (211 − 200) ÷ 200 × 100% = 11/200 × 100% = 5,50%",
                  "why": "Kunci Opsi C"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "5,50% (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Hitung Laju Pertumbuhan Ek</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pertumbuhan ekonomi riil WAJIB pakai ADHK: (211 − 200) ÷ 200 × 100% = 11 ÷ 200 × 100% = 5,50% (abaikan jebakan ADHB 10%!).</div></div>"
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
                  "eq": "Pakai ADHK: (211−200)/200 × 100% = 5,50% (abaikan ADHB 10%!) -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — 5,50%",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Hitung Laju Pertumbuhan Ek</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pertumbuhan ekonomi riil WAJIB pakai ADHK: (211 − 200) ÷ 200 × 100% = 11 ÷ 200 × 100% = 5,50% (abaikan jebakan ADHB 10%!).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>5,00%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 10/200 = 5%, padahal selisihnya 11.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>5,21%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 11/211 = 5,21% salah membagi dengan tahun akhir!</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>5,50%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. (211 − 200) ÷ 200 × 100% = 5,50%.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>10,00%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 10,00% adalah jebakan menghitung pakai ADHB (25/250)!</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>11,00%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 11 adalah selisih triliun, belum dibagi 200.</div></div></div>"
  },
  {
    "babId": "analisis_01",
    "babCode": "KK 5",
    "babTitle": "Indikator Makro BPS: Inflasi & PDB",
    "sub": "ANALISIS",
    "id": "MA63",
    "topic": "Prinsip Anti Double-Counting PDB",
    "stem": "Petani menjual gandum Rp100 juta ke pabrik tepung; pabrik menjual tepung Rp160 juta ke toko roti; toko roti menjual roti ke konsumen akhir Rp250 juta. Kontribusi seluruh rangkaian tersebut ke PDB adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Rp100 juta"
      },
      {
        "key": "B",
        "text": "Rp160 juta"
      },
      {
        "key": "C",
        "text": "Rp250 juta"
      },
      {
        "key": "D",
        "text": "Rp410 juta"
      },
      {
        "key": "E",
        "text": "Rp510 juta"
      }
    ],
    "answer": "C",
    "humanSummary": "Untuk mencegah penghitungan ganda (double counting), PDB hanya menghitung nilai barang AKHIR (Rp250 juta) atau menjumlahkan Nilai Tambah tiap tahap (100 + 60 + 90 = Rp250 juta).",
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
                  "eq": "Nilai Tambah: Petani (100) + Pabrik (160−100=60) + Toko (250−160=90)",
                  "why": "Jumlah Nilai Tambah = Harga Barang Akhir"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "100 + 60 + 90 = Rp250 juta",
                  "why": "Jangan jumlahkan 100+160+250 = 510 juta!"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Rp250 juta (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Prinsip Anti Double-Counti</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Untuk mencegah penghitungan ganda (double counting), PDB hanya menghitung nilai barang AKHIR (Rp250 juta) atau menjumlahkan Nilai Tambah tiap tahap (100 + 60 + 90 = Rp250 juta).</div></div>"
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
                  "eq": "PDB = Nilai Barang Akhir = Jumlah Nilai Tambah = Rp250 juta -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — Rp250 juta",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Prinsip Anti Double-Counti</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Untuk mencegah penghitungan ganda (double counting), PDB hanya menghitung nilai barang AKHIR (Rp250 juta) atau menjumlahkan Nilai Tambah tiap tahap (100 + 60 + 90 = Rp250 juta).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Rp100 juta</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Baru nilai tahap pertama saja.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Rp160 juta</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Baru sampai tahap tepung.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Rp250 juta</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Nilai tambah total (100+60+90) sama dengan nilai barang akhir Rp250 juta.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Rp410 juta</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Terjadi double counting.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Rp510 juta</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Rp510 juta adalah jebakan double counting menjumlahkan semua transaksi!</div></div></div>"
  },
  {
    "babId": "analisis_01",
    "babCode": "KK 5",
    "babTitle": "Indikator Makro BPS: Inflasi & PDB",
    "sub": "ANALISIS",
    "id": "MA64",
    "topic": "Deflator PDB (Implisit)",
    "stem": "Jika suatu daerah memiliki PDRB ADHB = Rp330 triliun dan PDRB ADHK = Rp300 triliun pada tahun yang sama, berapakah nilai Indeks Implisit (Deflator PDRB) daerah tersebut?",
    "options": [
      {
        "key": "A",
        "text": "90,9"
      },
      {
        "key": "B",
        "text": "100,0"
      },
      {
        "key": "C",
        "text": "110,0"
      },
      {
        "key": "D",
        "text": "130,0"
      },
      {
        "key": "E",
        "text": "30,0"
      }
    ],
    "answer": "C",
    "humanSummary": "Deflator PDB/PDRB (Indeks Implisit) = (ADHB ÷ ADHK) × 100 = (330 ÷ 300) × 100 = 110,0 (menunjukkan tingkat harga umum naik 10% dibanding tahun dasar).",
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
                  "eq": "ADHB = 330 T; ADHK = 300 T",
                  "why": "Deflator = (ADHB / ADHK) × 100"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Deflator = (330 ÷ 300) × 100 = 1,10 × 100 = 110,0",
                  "why": "Kunci Opsi C"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "110,0 (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Deflator PDB (Implisit)</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Deflator PDB/PDRB (Indeks Implisit) = (ADHB ÷ ADHK) × 100 = (330 ÷ 300) × 100 = 110,0 (menunjukkan tingkat harga umum naik 10% dibanding tahun dasar).</div></div>"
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
                  "eq": "Deflator = (ADHB / ADHK) × 100 = (330/300)×100 = 110 -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — 110,0",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Deflator PDB (Implisit)</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Deflator PDB/PDRB (Indeks Implisit) = (ADHB ÷ ADHK) × 100 = (330 ÷ 300) × 100 = 110,0 (menunjukkan tingkat harga umum naik 10% dibanding tahun dasar).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>90,9</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 90,9 adalah rumus terbalik ADHK/ADHB.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>100,0</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 100 hanya terjadi jika ADHB = ADHK (tahun dasar).</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>110,0</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. (330 ÷ 300) × 100 = 110,0.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>130,0</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Bukan 130.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>30,0</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 30 adalah selisih nominalnya.</div></div></div>"
  },
  {
    "babId": "analisis_01",
    "babCode": "KK 5",
    "babTitle": "Indikator Makro BPS: Inflasi & PDB",
    "sub": "ANALISIS",
    "id": "MA65",
    "topic": "Inflasi y-to-d (Year-to-Date)",
    "stem": "Inflasi tahun kalender atau year-to-date (y-to-d) pada bulan Agustus 2026 dihitung dengan membandingkan IHK Agustus 2026 terhadap IHK pada ...",
    "options": [
      {
        "key": "A",
        "text": "Juli 2026"
      },
      {
        "key": "B",
        "text": "Agustus 2025"
      },
      {
        "key": "C",
        "text": "Desember 2025"
      },
      {
        "key": "D",
        "text": "Januari 2026"
      },
      {
        "key": "E",
        "text": "Rata-rata IHK tahun 2022"
      }
    ],
    "answer": "C",
    "humanSummary": "Definisi resmi BPS: Inflasi y-to-d bulan t tahun berjalan selalu dibandingkan terhadap IHK bulan DESEMBER tahun sebelumnya (di sini Desember 2025), BUKAN Januari 2026!",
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
                  "eq": "mtm = vs bulan lalu (Jul 2026); yoy = vs bln sama th lalu (Agu 2025)",
                  "why": "Bandingkan 3 definisi"
                },
                {
                  "eq": "ytd = akumulasi sejak akhir tahun lalu → vs DESEMBER 2025",
                  "why": "Jebakan klasik: sering dikira Januari 2026!"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "y-to-d Agustus 2026 = (IHK Agu 2026 − IHK Des 2025) ÷ IHK Des 2025 × 100%",
                  "why": "Kunci Opsi C"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "Desember 2025 (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Inflasi y-to-d (Year-to-Da</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Definisi resmi BPS: Inflasi y-to-d bulan t tahun berjalan selalu dibandingkan terhadap IHK bulan DESEMBER tahun sebelumnya (di sini Desember 2025), BUKAN Januari 2026!</div></div>"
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
                  "eq": "Inflasi y-to-d = selalu dibandingkan dengan DESEMBER tahun lalu -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — Desember 2025",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 5</div><div class='vblock-sub'>Inflasi y-to-d (Year-to-Da</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Definisi resmi BPS: Inflasi y-to-d bulan t tahun berjalan selalu dibandingkan terhadap IHK bulan DESEMBER tahun sebelumnya (di sini Desember 2025), BUKAN Januari 2026!</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Juli 2026</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Terhadap Juli 2026 adalah inflasi m-to-m.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Agustus 2025</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Terhadap Agustus 2025 adalah inflasi y-on-y.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Desember 2025</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. y-to-d selalu dibandingkan terhadap Desember tahun sebelumnya (Desember 2025).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Januari 2026</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Ini jebakan paling umum: jika dibanding Januari, inflasi bulan Januari sendiri hilang!</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Rata-rata IHK tahun 2022</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Terhadap 2022=100 adalah angka IHK itu sendiri.</div></div></div>"
  },
  {
    "babId": "analisis_02",
    "babCode": "KK 6",
    "babTitle": "IPM, Kemiskinan, Gini & Sakernas",
    "sub": "ANALISIS",
    "id": "MA66",
    "topic": "Hitung Sub-Indeks Kesehatan IPM (UHH)",
    "stem": "Batas minimum dan maksimum Umur Harapan Hidup (UHH) pada metodologi IPM BPS adalah 20 tahun dan 85 tahun. Jika suatu kota memiliki UHH = 72 tahun, berapakah nilai Indeks Kesehatan kota tersebut?",
    "options": [
      {
        "key": "A",
        "text": "0,72"
      },
      {
        "key": "B",
        "text": "0,80"
      },
      {
        "key": "C",
        "text": "0,85"
      },
      {
        "key": "D",
        "text": "0,65"
      },
      {
        "key": "E",
        "text": "0,75"
      }
    ],
    "answer": "B",
    "humanSummary": "Rumus sub-indeks IPM: I_kes = (UHH − Min) ÷ (Max − Min) = (72 − 20) ÷ (85 − 20) = 52 ÷ 65 = 4/5 = 0,80.",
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
                  "eq": "UHH = 72; Min = 20; Max = 85 → Rentang = 65",
                  "why": "Batas baku UNDP/BPS"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "I_kes = (72 − 20) ÷ (85 − 20) = 52 ÷ 65 = 0,80",
                  "why": "52 = 4×13 dan 65 = 5×13 → 4/5 = 0,80"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "0,80 (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Hitung Sub-Indeks Kesehata</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Rumus sub-indeks IPM: I_kes = (UHH − Min) ÷ (Max − Min) = (72 − 20) ÷ (85 − 20) = 52 ÷ 65 = 4/5 = 0,80.</div></div>"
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
                  "eq": "(72 − 20) / (85 − 20) = 52 / 65 = 4/5 = 0,80 -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — 0,80",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Hitung Sub-Indeks Kesehata</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Rumus sub-indeks IPM: I_kes = (UHH − Min) ÷ (Max − Min) = (72 − 20) ÷ (85 − 20) = 52 ÷ 65 = 4/5 = 0,80.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>0,72</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 72/100 bukan rumus normalisasi min–max.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>0,80</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. (72 − 20) ÷ (85 − 20) = 52 ÷ 65 = 0,80.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>0,85</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 72/85 lupa mengurangi batas minimum 20!</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>0,65</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Perhitungan keliru.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>0,75</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Perhitungan keliru.</div></div></div>"
  },
  {
    "babId": "analisis_02",
    "babCode": "KK 6",
    "babTitle": "IPM, Kemiskinan, Gini & Sakernas",
    "sub": "ANALISIS",
    "id": "MA67",
    "topic": "Batas Usia HLS vs RLS pada IPM",
    "stem": "Pada dimensi Pendidikan IPM metode baru BPS, Harapan Lama Sekolah (HLS) dihitung untuk penduduk usia berapa, dan Rata-rata Lama Sekolah (RLS) dihitung untuk penduduk usia berapa?",
    "options": [
      {
        "key": "A",
        "text": "HLS untuk usia 7 tahun ke atas; RLS untuk usia 25 tahun ke atas"
      },
      {
        "key": "B",
        "text": "HLS untuk usia 15 tahun ke atas; RLS untuk usia 18 tahun ke atas"
      },
      {
        "key": "C",
        "text": "Keduanya dihitung untuk seluruh penduduk usia 0 tahun ke atas"
      },
      {
        "key": "D",
        "text": "HLS untuk usia 25 tahun ke atas; RLS untuk usia 7 tahun ke atas"
      },
      {
        "key": "E",
        "text": "HLS untuk usia 5 tahun ke atas; RLS untuk usia 15 tahun ke atas"
      }
    ],
    "answer": "A",
    "humanSummary": "Ketentuan baku IPM BPS: HLS (Harapan Lama Sekolah) dihitung untuk anak usia 7 tahun ke atas (batas 0–18 tahun), sedangkan RLS (Rata-rata Lama Sekolah) untuk penduduk usia 25 tahun ke atas (batas 0–15 tahun).",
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
                  "eq": "HLS = usia 7+ (ekspektasi sekolah anak usia masuk SD)",
                  "why": "Batas 0–18 th"
                },
                {
                  "eq": "RLS = usia 25+ (dianggap sudah menuntaskan pendidikan formal)",
                  "why": "Batas 0–15 th"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "HLS 7+ dan RLS 25+ → Kunci Opsi A",
                  "why": "Hafal pasangan 7+ & 25+"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "HLS untuk usia 7 tahun ke atas; RLS untuk usia 25 tahun ke atas (Opsi A).",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Batas Usia HLS vs RLS pada</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Ketentuan baku IPM BPS: HLS (Harapan Lama Sekolah) dihitung untuk anak usia 7 tahun ke atas (batas 0–18 tahun), sedangkan RLS (Rata-rata Lama Sekolah) untuk penduduk usia 25 tahun ke atas (batas 0–15 tahun).</div></div>"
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
                  "eq": "IPM Pendidikan: HLS = usia 7+; RLS = usia 25+ -> A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi A — HLS untuk usia 7 tahun ke atas; RLS untuk usia 25 tahun ke atas",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Batas Usia HLS vs RLS pada</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Ketentuan baku IPM BPS: HLS (Harapan Lama Sekolah) dihitung untuk anak usia 7 tahun ke atas (batas 0–18 tahun), sedangkan RLS (Rata-rata Lama Sekolah) untuk penduduk usia 25 tahun ke atas (batas 0–15 tahun).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>HLS untuk usia 7 tahun ke atas; RLS untuk usia 25 tahun ke atas</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. HLS dihitung untuk usia 7 tahun ke atas dan RLS untuk usia 25 tahun ke atas.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>HLS untuk usia 15 tahun ke atas; RLS untuk usia 18 tahun ke atas</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Usia 15+ adalah batas usia kerja Sakernas, bukan HLS/RLS.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Keduanya dihitung untuk seluruh penduduk usia 0 tahun ke atas</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Bukan usia 0+.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>HLS untuk usia 25 tahun ke atas; RLS untuk usia 7 tahun ke atas</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Urutan HLS dan RLS terbalik.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>HLS untuk usia 5 tahun ke atas; RLS untuk usia 15 tahun ke atas</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Batas usia tidak tepat.</div></div></div>"
  },
  {
    "babId": "analisis_02",
    "babCode": "KK 6",
    "babTitle": "IPM, Kemiskinan, Gini & Sakernas",
    "sub": "ANALISIS",
    "id": "MA68",
    "topic": "Standar Kalori Garis Kemiskinan Makanan (GKM)",
    "stem": "Dalam metode Cost of Basic Needs (CBN) BPS, Garis Kemiskinan Makanan (GKM) ditetapkan sebagai nilai pengeluaran minimum kebutuhan makanan yang disetarakan dengan standar energi sebesar ...",
    "options": [
      {
        "key": "A",
        "text": "1.800 kilokalori per kapita per hari"
      },
      {
        "key": "B",
        "text": "2.100 kilokalori per kapita per hari"
      },
      {
        "key": "C",
        "text": "2.500 kilokalori per kapita per hari"
      },
      {
        "key": "D",
        "text": "2.100 kilokalori per rumah tangga per hari"
      },
      {
        "key": "E",
        "text": "1.500 kilokalori per kapita per hari"
      }
    ],
    "answer": "B",
    "humanSummary": "Standar baku GKM BPS (CBN) adalah setara 2.100 kilokalori per KAPITA per HARI (paket 52 jenis komoditas makanan).",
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
                  "eq": "GKM BPS = 2.100 kkal / kapita / hari",
                  "why": "Bukan per rumah tangga!"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "2.100 kkal per kapita per hari → Kunci Opsi B",
                  "why": "Angka langganan FR setiap tahun"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "2.100 kilokalori per kapita per hari (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Standar Kalori Garis Kemis</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Standar baku GKM BPS (CBN) adalah setara 2.100 kilokalori per KAPITA per HARI (paket 52 jenis komoditas makanan).</div></div>"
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
                  "eq": "GKM BPS = 2.100 kkal / kapita / hari -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — 2.100 kilokalori per kapita per hari",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Standar Kalori Garis Kemis</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Standar baku GKM BPS (CBN) adalah setara 2.100 kilokalori per KAPITA per HARI (paket 52 jenis komoditas makanan).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>1.800 kilokalori per kapita per hari</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Standar BPS adalah 2.100 kkal, bukan 1.800.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>2.100 kilokalori per kapita per hari</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. GKM setara 2.100 kilokalori per kapita per hari.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>2.500 kilokalori per kapita per hari</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Terlalu tinggi dari standar resmi BPS.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>2.100 kilokalori per rumah tangga per hari</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Jebakan satuan: per KAPITA, bukan per rumah tangga!</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>1.500 kilokalori per kapita per hari</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Terlalu rendah.</div></div></div>"
  },
  {
    "babId": "analisis_02",
    "babCode": "KK 6",
    "babTitle": "IPM, Kemiskinan, Gini & Sakernas",
    "sub": "ANALISIS",
    "id": "MA69",
    "topic": "Kurva Lorenz & Gini Ratio",
    "stem": "Jika Kurva Lorenz distribusi pengeluaran suatu provinsi bergerak semakin MENDEKATI garis diagonal 45° (garis pemerataan sempurna) dari tahun 2024 ke 2026, maka dapat disimpulkan bahwa ...",
    "options": [
      {
        "key": "A",
        "text": "Gini Ratio semakin mendekati 1 dan ketimpangan memburuk"
      },
      {
        "key": "B",
        "text": "Gini Ratio semakin mengecil (mendekati 0) dan pemerataan pengeluaran membaik"
      },
      {
        "key": "C",
        "text": "Persentase penduduk miskin pasti menjadi 0%"
      },
      {
        "key": "D",
        "text": "Seluruh penduduk provinsi tersebut kini berpendapatan nol"
      },
      {
        "key": "E",
        "text": "PDRB provinsi mengalami kontraksi"
      }
    ],
    "answer": "B",
    "humanSummary": "Makin dekat Kurva Lorenz ke garis diagonal 45°, makin kecil luas area ketimpangan → Gini Ratio makin mendekati 0 (distribusi pengeluaran makin merata).",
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
                  "eq": "Garis 45° = pemerataan sempurna (Gini = 0)",
                  "why": "Makin jauh dari 45° → Gini mendekati 1"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Kurva Lorenz mendekati 45° → Gini turun mendekati 0 (lebih merata)",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Gini Ratio semakin mengecil (mendekati 0) dan pemerataan pengeluaran membaik (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Kurva Lorenz & Gini Ratio</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Makin dekat Kurva Lorenz ke garis diagonal 45°, makin kecil luas area ketimpangan → Gini Ratio makin mendekati 0 (distribusi pengeluaran makin merata).</div></div>"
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
                  "eq": "Lorenz dekat garis 45° = Gini mengecil (mendekati 0) = makin merata -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Gini Ratio semakin mengecil (mendekati 0) dan pemerataan pengeluaran membaik",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Kurva Lorenz & Gini Ratio</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Makin dekat Kurva Lorenz ke garis diagonal 45°, makin kecil luas area ketimpangan → Gini Ratio makin mendekati 0 (distribusi pengeluaran makin merata).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Gini Ratio semakin mendekati 1 dan ketimpangan memburuk</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Mendekati 1 terjadi bila kurva makin menjauh/melengkung ke pojok kanan bawah.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Gini Ratio semakin mengecil (mendekati 0) dan pemerataan pengeluaran membaik</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Semakin dekat ke garis diagonal 45°, Gini Ratio semakin kecil (pemerataan membaik).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Persentase penduduk miskin pasti menjadi 0%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Gini mengukur ketimpangan relatif, bukan tingkat kemiskinan absolut.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Seluruh penduduk provinsi tersebut kini berpendapatan nol</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tidak berarti pendapatan nol.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>PDRB provinsi mengalami kontraksi</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tidak otomatis terkait kontraksi PDRB.</div></div></div>"
  },
  {
    "babId": "analisis_02",
    "babCode": "KK 6",
    "babTitle": "IPM, Kemiskinan, Gini & Sakernas",
    "sub": "ANALISIS",
    "id": "MA70",
    "topic": "Konsep Bekerja Sakernas (Minimal 1 Jam)",
    "stem": "Dalam konsep Sakernas BPS (mengacu standar ILO), seorang penduduk usia 15+ dikategorikan 'Bekerja' apabila selama seminggu terakhir melakukan kegiatan ekonomi dengan maksud memperoleh penghasilan paling sedikit ...",
    "options": [
      {
        "key": "A",
        "text": "1 jam berturut-turut dalam seminggu terakhir"
      },
      {
        "key": "B",
        "text": "15 jam dalam seminggu terakhir"
      },
      {
        "key": "C",
        "text": "35 jam dalam seminggu terakhir"
      },
      {
        "key": "D",
        "text": "40 jam dalam seminggu terakhir"
      },
      {
        "key": "E",
        "text": "8 jam setiap hari kerja"
      }
    ],
    "answer": "A",
    "humanSummary": "Standar ILO/Sakernas BPS: batas minimal kategori 'Bekerja' adalah minimal 1 jam berturut-turut dalam seminggu terakhir (sedangkan 35 jam adalah batas pekerja penuh waktu vs tidak penuh/setengah pengangguran).",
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
                  "eq": "Bekerja = minimal 1 jam berturut-turut dalam seminggu terakhir",
                  "why": "Standar internasional ILO"
                },
                {
                  "eq": "35 jam = batas pekerja penuh waktu",
                  "why": "Jebakan paling sering tertukar!"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Minimal 1 jam berturut-turut dalam seminggu → Kunci Opsi A",
                  "why": "Terverifikasi metodologi Sakernas"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "1 jam berturut-turut dalam seminggu terakhir (Opsi A).",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Konsep Bekerja Sakernas (M</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Standar ILO/Sakernas BPS: batas minimal kategori 'Bekerja' adalah minimal 1 jam berturut-turut dalam seminggu terakhir (sedangkan 35 jam adalah batas pekerja penuh waktu vs tidak penuh/setengah pengangguran).</div></div>"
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
                  "eq": "Definisi Bekerja Sakernas = minimal 1 jam berturut-turut seminggu terakhir -> A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi A — 1 jam berturut-turut dalam seminggu terakhir",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 6</div><div class='vblock-sub'>Konsep Bekerja Sakernas (M</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Standar ILO/Sakernas BPS: batas minimal kategori 'Bekerja' adalah minimal 1 jam berturut-turut dalam seminggu terakhir (sedangkan 35 jam adalah batas pekerja penuh waktu vs tidak penuh/setengah pengangguran).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>1 jam berturut-turut dalam seminggu terakhir</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Batas minimal 'Bekerja' menurut ILO/Sakernas adalah 1 jam berturut-turut dalam seminggu terakhir.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>15 jam dalam seminggu terakhir</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tidak ada ambang 15 jam.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>35 jam dalam seminggu terakhir</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 35 jam adalah batas jam kerja penuh waktu (di bawah 35 jam = pekerja tidak penuh).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>40 jam dalam seminggu terakhir</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 40 jam adalah jam kerja formal kantor.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>8 jam setiap hari kerja</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Bukan definisi Sakernas.</div></div></div>"
  },
  {
    "babId": "analisis_03",
    "babCode": "KK 7",
    "babTitle": "Deret Waktu, Multivariat & Interpretasi",
    "sub": "ANALISIS",
    "id": "MA71",
    "topic": "Simple Moving Average (SMA) Peramalan",
    "stem": "Data penjualan bulanan (unit) selama 4 bulan terakhir berturut-turut adalah: Jan = 40, Feb = 50, Mar = 45, Apr = 55. Ramalan penjualan bulan Mei menggunakan Simple Moving Average orde 3 (3-Month SMA) adalah ...",
    "options": [
      {
        "key": "A",
        "text": "45,0 unit"
      },
      {
        "key": "B",
        "text": "47,5 unit"
      },
      {
        "key": "C",
        "text": "50,0 unit"
      },
      {
        "key": "D",
        "text": "52,5 unit"
      },
      {
        "key": "E",
        "text": "55,0 unit"
      }
    ],
    "answer": "C",
    "humanSummary": "3-Month SMA merata-ratakan 3 periode paling terakhir (Feb, Mar, Apr): (50 + 45 + 55) ÷ 3 = 150 ÷ 3 = 50,0 unit.",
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
                  "eq": "3 bulan terakhir: Feb (50), Mar (45), Apr (55)",
                  "why": "Abaikan Jan (40)!"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "SMA(3) = (50 + 45 + 55) ÷ 3 = 150 ÷ 3 = 50,0 unit",
                  "why": "Kunci Opsi C"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "50,0 unit (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Simple Moving Average (SMA</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>3-Month SMA merata-ratakan 3 periode paling terakhir (Feb, Mar, Apr): (50 + 45 + 55) ÷ 3 = 150 ÷ 3 = 50,0 unit.</div></div>"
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
                  "eq": "3 bulan terakhir: (50+45+55)/3 = 150/3 = 50 -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — 50,0 unit",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Simple Moving Average (SMA</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>3-Month SMA merata-ratakan 3 periode paling terakhir (Feb, Mar, Apr): (50 + 45 + 55) ÷ 3 = 150 ÷ 3 = 50,0 unit.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>45,0 unit</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 45 adalah rata-rata 3 bulan pertama (Jan–Mar), salah jendela!</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>47,5 unit</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 47,5 adalah rata-rata semua 4 bulan.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>50,0 unit</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Rata-rata 3 bulan terakhir (50+45+55)/3 = 50,0 unit.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>52,5 unit</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Rata-rata 2 bulan terakhir adalah 50 juga, bukan 52,5.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>55,0 unit</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 55 adalah metode Naive (ambil bulan terakhir saja).</div></div></div>"
  },
  {
    "babId": "analisis_03",
    "babCode": "KK 7",
    "babTitle": "Deret Waktu, Multivariat & Interpretasi",
    "sub": "ANALISIS",
    "id": "MA72",
    "topic": "Ukuran Akurasi Ramalan (MAPE)",
    "stem": "Untuk membandingkan akurasi peramalan dua deret waktu yang memiliki satuan berbeda (misalnya peramalan jumlah wisatawan dalam ribuan orang vs nilai ekspor dalam jutaan USD), metrik galat ramalan yang paling tepat adalah ...",
    "options": [
      {
        "key": "A",
        "text": "MSE (Mean Squared Error)"
      },
      {
        "key": "B",
        "text": "MAE (Mean Absolute Error)"
      },
      {
        "key": "C",
        "text": "MAPE (Mean Absolute Percentage Error)"
      },
      {
        "key": "D",
        "text": "Sum of Squared Errors (SSE)"
      },
      {
        "key": "E",
        "text": "Durbin-Watson"
      }
    ],
    "answer": "C",
    "humanSummary": "MAPE mengukur rata-rata persentase galat absolut sehingga bebas satuan (scale-independent), cocok untuk membandingkan akurasi peramalan antar deret berbeda satuan.",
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
                  "eq": "MSE, MAE, SSE bergantung satuan (orang vs USD)",
                  "why": "Tidak bisa dibanding lintas satuan"
                },
                {
                  "eq": "MAPE dinyatakan dalam % (bebas satuan)",
                  "why": "Scale-independent"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Banding akurasi lintas satuan = MAPE",
                  "why": "Kunci Opsi C"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "MAPE (Mean Absolute Percentage Error) (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Ukuran Akurasi Ramalan (MA</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>MAPE mengukur rata-rata persentase galat absolut sehingga bebas satuan (scale-independent), cocok untuk membandingkan akurasi peramalan antar deret berbeda satuan.</div></div>"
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
                  "eq": "Banding akurasi ramalan beda satuan = MAPE (persen, bebas satuan) -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — MAPE (Mean Absolute Percentage Error)",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Ukuran Akurasi Ramalan (MA</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>MAPE mengukur rata-rata persentase galat absolut sehingga bebas satuan (scale-independent), cocok untuk membandingkan akurasi peramalan antar deret berbeda satuan.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>MSE (Mean Squared Error)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. MSE bersatuan kuadrat dari data asli.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>MAE (Mean Absolute Error)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. MAE bergantung pada skala/satuan data asli.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>MAPE (Mean Absolute Percentage Error)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. MAPE berbasis persentase (bebas satuan) sehingga sah membandingkan deret berbeda skala.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Sum of Squared Errors (SSE)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. SSE bergantung ukuran dan jumlah periode.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Durbin-Watson</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Durbin-Watson untuk uji autokorelasi.</div></div></div>"
  },
  {
    "babId": "analisis_03",
    "babCode": "KK 7",
    "babTitle": "Deret Waktu, Multivariat & Interpretasi",
    "sub": "ANALISIS",
    "id": "MA73",
    "topic": "Uji Stasioneritas Deret Waktu (ADF Test)",
    "stem": "Sebelum mengestimasi model ARIMA, peneliti melakukan Augmented Dickey-Fuller (ADF) Test untuk memeriksa apakah deret waktu sudah stasioner. Hipotesis Nol (H₀) pada uji ADF adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Deret waktu sudah stasioner"
      },
      {
        "key": "B",
        "text": "Deret waktu memiliki akar unit (tidak stasioner), sehingga p-value < α berarti Tolak H₀ (data sudah stasioner!)"
      },
      {
        "key": "C",
        "text": "Residual berdistribusi Normal sempurna"
      },
      {
        "key": "D",
        "text": "Tidak ada variasi musiman dalam deret waktu"
      },
      {
        "key": "E",
        "text": "Semua koefisien AR bernilai nol"
      }
    ],
    "answer": "B",
    "humanSummary": "Jebakan sering terbalik: pada uji ADF, H₀ = ada akar unit (TIDAK stasioner). Maka kita justru menginginkan p-value < α agar Tolak H₀ → menyimpulkan data SUDAH stasioner!",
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
                  "eq": "Uji ADF: H₀ = memiliki unit root (tidak stasioner)",
                  "why": "H₁ = stasioner"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "p-value < α → Tolak H₀ → data SUDAH stasioner",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Deret waktu memiliki akar unit (tidak stasioner), sehingga p-value < α berarti Tolak H₀ (data sudah stasioner!) (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Uji Stasioneritas Deret Wa</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Jebakan sering terbalik: pada uji ADF, H₀ = ada akar unit (TIDAK stasioner). Maka kita justru menginginkan p-value < α agar Tolak H₀ → menyimpulkan data SUDAH stasioner!</div></div>"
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
                  "eq": "ADF Test: H₀ = tidak stasioner → p < 0,05 berarti SUDAH stasioner -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Deret waktu memiliki akar unit (tidak stasioner), sehingga p-value < α berarti Tolak H₀ (data sudah stasioner!)",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Uji Stasioneritas Deret Wa</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Jebakan sering terbalik: pada uji ADF, H₀ = ada akar unit (TIDAK stasioner). Maka kita justru menginginkan p-value < α agar Tolak H₀ → menyimpulkan data SUDAH stasioner!</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Deret waktu sudah stasioner</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. H₀ stasioner adalah uji KPSS, kebalikan dari ADF!</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Deret waktu memiliki akar unit (tidak stasioner), sehingga p-value < α berarti Tolak H₀ (data sudah stasioner!)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Pada uji ADF, H₀ adalah adanya unit root (tidak stasioner).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Residual berdistribusi Normal sempurna</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Normalitas residual diuji Jarque-Bera/Shapiro-Wilk.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Tidak ada variasi musiman dalam deret waktu</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. ADF menguji stasioneritas akar unit.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Semua koefisien AR bernilai nol</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Bukan hipotesis ADF.</div></div></div>"
  },
  {
    "babId": "analisis_03",
    "babCode": "KK 7",
    "babTitle": "Deret Waktu, Multivariat & Interpretasi",
    "sub": "ANALISIS",
    "id": "MA74",
    "topic": "Kriteria Pemilihan Model (AIC / BIC)",
    "stem": "Dari tiga kandidat model ARIMA untuk meramal inflasi diperoleh nilai AIC masing-masing: Model 1 (AIC = 142,5), Model 2 (AIC = 136,8), dan Model 3 (AIC = 151,2). Model terbaik berdasarkan kriteria AIC adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Model 3 karena nilai AIC-nya paling besar"
      },
      {
        "key": "B",
        "text": "Model 2 karena nilai AIC-nya paling kecil (136,8)"
      },
      {
        "key": "C",
        "text": "Model 1 karena berada tepat di tengah"
      },
      {
        "key": "D",
        "text": "Ketiganya sama baiknya karena AIC > 100"
      },
      {
        "key": "E",
        "text": "Model dengan parameter terbanyak tanpa melihat AIC"
      }
    ],
    "answer": "B",
    "humanSummary": "Pada kriteria informasi AIC (Akaike) dan BIC (Bayesian), aturan bakunya adalah 'Smaller is Better': model dengan nilai AIC/BIC terkecil adalah model terbaik (keseimbangan fit dan kesederhanaan).",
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
                  "eq": "Model 1 = 142,5; Model 2 = 136,8; Model 3 = 151,2",
                  "why": "Aturan AIC/BIC: makin kecil makin baik"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "136,8 terkecil → Model 2 terbaik",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Model 2 karena nilai AIC-nya paling kecil (136,8) (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Kriteria Pemilihan Model (</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada kriteria informasi AIC (Akaike) dan BIC (Bayesian), aturan bakunya adalah 'Smaller is Better': model dengan nilai AIC/BIC terkecil adalah model terbaik (keseimbangan fit dan kesederhanaan).</div></div>"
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
                  "eq": "AIC / BIC = makin KECIL makin baik → Model 2 (136,8) -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Model 2 karena nilai AIC-nya paling kecil (136,8)",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Kriteria Pemilihan Model (</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Pada kriteria informasi AIC (Akaike) dan BIC (Bayesian), aturan bakunya adalah 'Smaller is Better': model dengan nilai AIC/BIC terkecil adalah model terbaik (keseimbangan fit dan kesederhanaan).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Model 3 karena nilai AIC-nya paling besar</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. AIC besar berarti penalti/error lebih buruk.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Model 2 karena nilai AIC-nya paling kecil (136,8)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Model dengan nilai AIC terkecil (136,8) adalah yang terbaik.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Model 1 karena berada tepat di tengah</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tidak memilih nilai tengah.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Ketiganya sama baiknya karena AIC > 100</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Nilai absolut AIC selalu dibandingkan relatif antar model (terkecil menang).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Model dengan parameter terbanyak tanpa melihat AIC</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Parameter terlalu banyak memicu overfitting.</div></div></div>"
  },
  {
    "babId": "analisis_03",
    "babCode": "KK 7",
    "babTitle": "Deret Waktu, Multivariat & Interpretasi",
    "sub": "ANALISIS",
    "id": "MA75",
    "topic": "Membaca Confusion Matrix Klasifikasi",
    "stem": "Model klasifikasi prediksi rumah tangga miskin diuji pada 100 sampel: True Positive (TP) = 35, False Positive (FP) = 15, False Negative (FN) = 5, dan True Negative (TN) = 45. Berapakah Akurasi keseluruhan model tersebut?",
    "options": [
      {
        "key": "A",
        "text": "70%"
      },
      {
        "key": "B",
        "text": "75%"
      },
      {
        "key": "C",
        "text": "80%"
      },
      {
        "key": "D",
        "text": "85%"
      },
      {
        "key": "E",
        "text": "90%"
      }
    ],
    "answer": "C",
    "humanSummary": "Akurasi = (TP + TN) ÷ Total = (35 + 45) ÷ 100 = 80 ÷ 100 = 80%.",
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
                  "eq": "Tebakan benar: TP (35) + TN (45) = 80; Total = 100",
                  "why": "Akurasi = Benar / Total"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Akurasi = (35 + 45) ÷ 100 = 80%",
                  "why": "Kunci Opsi C"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi C",
              "color": "green",
              "lines": [
                {
                  "eq": "80% (Opsi C).",
                  "why": "Kunci sahih: Opsi C"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Membaca Confusion Matrix K</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Akurasi = (TP + TN) ÷ Total = (35 + 45) ÷ 100 = 80 ÷ 100 = 80%.</div></div>"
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
                  "eq": "Akurasi = (TP + TN) / Total = (35 + 45) / 100 = 80% -> C.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi C — 80%",
                  "why": "Opsi C ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 7</div><div class='vblock-sub'>Membaca Confusion Matrix K</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi C &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Akurasi = (TP + TN) ÷ Total = (35 + 45) ÷ 100 = 80 ÷ 100 = 80%.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>70%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. 35/50 = 70% adalah Precision, bukan Akurasi!</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>75%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Perhitungan keliru.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>C &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>80%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. (35 + 45) ÷ 100 = 80%.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>85%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Perhitungan keliru.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>90%</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Perhitungan keliru.</div></div></div>"
  },
  {
    "babId": "analisis_04",
    "babCode": "KK 8",
    "babTitle": "Diseminasi, Visualisasi & Kerahasiaan",
    "sub": "ANALISIS",
    "id": "MA76",
    "topic": "Peta Tematik Wilayah (Choropleth Map)",
    "stem": "Untuk memvisualisasikan sebaran angka IPM atau persentase kemiskinan di 38 provinsi Indonesia menggunakan gradasi warna gelap-terang pada batas administratif peta Indonesia, jenis visualisasi yang digunakan adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Scatter Plot"
      },
      {
        "key": "B",
        "text": "Choropleth Map (Peta Tematik Gradasi Warna)"
      },
      {
        "key": "C",
        "text": "Histogram"
      },
      {
        "key": "D",
        "text": "Boxplot"
      },
      {
        "key": "E",
        "text": "Radar Chart"
      }
    ],
    "answer": "B",
    "humanSummary": "Peta wilayah administratif yang diwarnai bergradasi sesuai besaran nilai indikator statistik (seperti persentase kemiskinan atau IPM per provinsi/kabupaten) disebut Choropleth Map.",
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
                  "eq": "Peta 38 provinsi dengan gradasi warna nilai indikator",
                  "why": "Visualisasi spasial BPS"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Peta gradasi warna wilayah = Choropleth Map",
                  "why": "Kunci Opsi B"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi B",
              "color": "green",
              "lines": [
                {
                  "eq": "Choropleth Map (Peta Tematik Gradasi Warna) (Opsi B).",
                  "why": "Kunci sahih: Opsi B"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Peta Tematik Wilayah (Chor</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Peta wilayah administratif yang diwarnai bergradasi sesuai besaran nilai indikator statistik (seperti persentase kemiskinan atau IPM per provinsi/kabupaten) disebut Choropleth Map.</div></div>"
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
                  "eq": "Peta gradasi warna per wilayah = Choropleth Map -> B.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi B — Choropleth Map (Peta Tematik Gradasi Warna)",
                  "why": "Opsi B ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Peta Tematik Wilayah (Chor</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi B &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Peta wilayah administratif yang diwarnai bergradasi sesuai besaran nilai indikator statistik (seperti persentase kemiskinan atau IPM per provinsi/kabupaten) disebut Choropleth Map.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Scatter Plot</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Scatter plot untuk 2 variabel numerik pada sumbu X–Y.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>B &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Choropleth Map (Peta Tematik Gradasi Warna)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Choropleth Map memetakan indikator wilayah melalui gradasi warna.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Histogram</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Histogram untuk distribusi frekuensi 1 variabel numerik.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Boxplot</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Boxplot untuk ringkasan kuartil dan outlier.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Radar Chart</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Radar chart untuk membandingkan banyak dimensi kategori.</div></div></div>"
  },
  {
    "babId": "analisis_04",
    "babCode": "KK 8",
    "babTitle": "Diseminasi, Visualisasi & Kerahasiaan",
    "sub": "ANALISIS",
    "id": "MA77",
    "topic": "Perbedaan Histogram vs Bar Chart",
    "stem": "Perbedaan visual dan konseptual paling mendasar antara Histogram dengan Diagram Batang (Bar Chart) adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Batang pada Histogram saling MENEMPEL karena menyajikan distribusi data numerik kontinu berkelompok, sedangkan batang pada Bar Chart terpisah celah untuk data kategori"
      },
      {
        "key": "B",
        "text": "Histogram hanya boleh dibuat dalam bentuk 3D, sedangkan Bar Chart 2D"
      },
      {
        "key": "C",
        "text": "Bar Chart wajib memakai sumbu X waktu, sedangkan Histogram memakai kategori"
      },
      {
        "key": "D",
        "text": "Histogram tidak memiliki sumbu Y frekuensi"
      },
      {
        "key": "E",
        "text": "Tidak ada perbedaan sama sekali antara keduanya"
      }
    ],
    "answer": "A",
    "humanSummary": "Histogram menampilkan distribusi 1 variabel numerik kontinu sehingga batas kelasnya bersambung (batang menempel tanpa celah), sedangkan Bar Chart membandingkan antar kategori diskrit (batang berjarak).",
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
                  "eq": "Histogram = data numerik kontinu (batang menempel)",
                  "why": "Menunjukkan bentuk distribusi/skewness"
                },
                {
                  "eq": "Bar Chart = data kategorik (batang terpisah celah)",
                  "why": "Membandingkan antar kategori"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Batang menempel (numerik kontinu) vs bercelah (kategori) → Kunci Opsi A",
                  "why": "Terverifikasi kaidah visualisasi"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Batang pada Histogram saling MENEMPEL karena menyajikan distribusi data numerik kontinu berkelompok, sedangkan batang pada Bar Chart terpisah celah untuk data kategori (Opsi A).",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Perbedaan Histogram vs Bar</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Histogram menampilkan distribusi 1 variabel numerik kontinu sehingga batas kelasnya bersambung (batang menempel tanpa celah), sedangkan Bar Chart membandingkan antar kategori diskrit (batang berjarak).</div></div>"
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
                  "eq": "Histogram = numerik kontinu (batang nempel); Bar Chart = kategori (bercelah) -> A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi A — Batang pada Histogram saling MENEMPEL karena menyajikan distribusi data numerik kontinu berkelompok, sedangkan batang pada Bar Chart terpisah celah untuk data kategori",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Perbedaan Histogram vs Bar</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Histogram menampilkan distribusi 1 variabel numerik kontinu sehingga batas kelasnya bersambung (batang menempel tanpa celah), sedangkan Bar Chart membandingkan antar kategori diskrit (batang berjarak).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Batang pada Histogram saling MENEMPEL karena menyajikan distribusi data numerik kontinu berkelompok, sedangkan batang pada Bar Chart terpisah celah untuk data kategori</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Batang Histogram saling menempel (kontinu), sedangkan Bar Chart terpisah (kategori).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Histogram hanya boleh dibuat dalam bentuk 3D, sedangkan Bar Chart 2D</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Grafik 3D justru dihindari karena mendistorsi sudut pandang.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Bar Chart wajib memakai sumbu X waktu, sedangkan Histogram memakai kategori</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tren waktu paling tepat memakai Line Chart.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Histogram tidak memiliki sumbu Y frekuensi</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Sumbu Y Histogram adalah frekuensi atau densitas.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Tidak ada perbedaan sama sekali antara keduanya</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Keduanya berbeda fungsi maupun tipe datanya.</div></div></div>"
  },
  {
    "babId": "analisis_04",
    "babCode": "KK 8",
    "babTitle": "Diseminasi, Visualisasi & Kerahasiaan",
    "sub": "ANALISIS",
    "id": "MA78",
    "topic": "Top-Coding pada Statistical Disclosure Control",
    "stem": "Sebelum merilis data mikro Susenas kepada peneliti, BPS mengganti seluruh nilai pendapatan rumah tangga yang berada di atas Rp100 juta/bulan menjadi satu label kategori '≥ Rp100 juta' agar konglomerat di suatu kabupaten tidak dapat dikenali. Teknik SDC ini disebut ...",
    "options": [
      {
        "key": "A",
        "text": "Top-Coding"
      },
      {
        "key": "B",
        "text": "Cell Suppression"
      },
      {
        "key": "C",
        "text": "Data Swapping"
      },
      {
        "key": "D",
        "text": "Imputasi Hot-Deck"
      },
      {
        "key": "E",
        "text": "Post-Stratification"
      }
    ],
    "answer": "A",
    "humanSummary": "Memangkas/membatasi nilai ekstrem atas di atas ambang tertentu menjadi satu kategori batas atas ('≥ Rp100 juta') untuk melindungi identitas responden superkaya pada mikrodata disebut Top-Coding.",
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
                  "eq": "Pendapatan > Rp100 juta disatukan ke batas atas '≥ Rp100 juta'",
                  "why": "Melindungi identitas ekstrem atas di mikrodata"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Pembatasan nilai ekstrem atas pada SDC = Top-Coding",
                  "why": "Kunci Opsi A"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Top-Coding (Opsi A).",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Top-Coding pada Statistica</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Memangkas/membatasi nilai ekstrem atas di atas ambang tertentu menjadi satu kategori batas atas ('≥ Rp100 juta') untuk melindungi identitas responden superkaya pada mikrodata disebut Top-Coding.</div></div>"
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
                  "eq": "Potong nilai ekstrem atas jadi '≥ batas' di SDC = Top-Coding -> A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi A — Top-Coding",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Top-Coding pada Statistica</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Memangkas/membatasi nilai ekstrem atas di atas ambang tertentu menjadi satu kategori batas atas ('≥ Rp100 juta') untuk melindungi identitas responden superkaya pada mikrodata disebut Top-Coding.</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Top-Coding</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Top-Coding menyamarkan nilai ekstrem atas agar responden unik tidak teridentifikasi.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Cell Suppression</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Cell suppression menyensor sel tabel agregat (<3 unit).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Data Swapping</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Data swapping menukar nilai antar catatan mirip.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Imputasi Hot-Deck</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Hot-Deck adalah imputasi data hilang.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Post-Stratification</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Post-stratification adalah kalibrasi bobot.</div></div></div>"
  },
  {
    "babId": "analisis_04",
    "babCode": "KK 8",
    "babTitle": "Diseminasi, Visualisasi & Kerahasiaan",
    "sub": "ANALISIS",
    "id": "MA79",
    "topic": "Prinsip Akses Setara (Simultaneous Release) Diseminasi",
    "stem": "BPS mengumumkan jadwal rilis Berita Resmi Statistik (BRS) Inflasi tepat setiap hari kerja pertama awal bulan pukul 11.00 WIB melalui Advance Release Calendar (ARC) bagi seluruh pengguna data secara serentak. Prinsip Fundamental Official Statistics PBB yang ditegakkan adalah ...",
    "options": [
      {
        "key": "A",
        "text": "Akses yang setara dan tidak memihak (Impartiality & Equal Access)"
      },
      {
        "key": "B",
        "text": "Kerahasiaan total terhadap publik"
      },
      {
        "key": "C",
        "text": "Prioritas eksklusif hanya bagi investor swasta"
      },
      {
        "key": "D",
        "text": "Pengumpulan data berbasis snowball"
      },
      {
        "key": "E",
        "text": "Penghapusan metadata metodologi"
      }
    ],
    "answer": "A",
    "humanSummary": "Advance Release Calendar (ARC) dan rilis serentak menjamin prinsip Impartiality & Equal Access (semua warga, media, akademisi, dan pasar menerima data resmi di saat yang sama tanpa bocoran istimewa).",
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
                  "eq": "Jadwal rilis diumumkan di awal (ARC) & dirilis serentak ke seluruh publik",
                  "why": "Anti informasi orang dalam"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "Prinsip Official Statistics = Impartiality & Equal Access",
                  "why": "Kunci Opsi A"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi A",
              "color": "green",
              "lines": [
                {
                  "eq": "Akses yang setara dan tidak memihak (Impartiality & Equal Access) (Opsi A).",
                  "why": "Kunci sahih: Opsi A"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Prinsip Akses Setara (Simu</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Advance Release Calendar (ARC) dan rilis serentak menjamin prinsip Impartiality & Equal Access (semua warga, media, akademisi, dan pasar menerima data resmi di saat yang sama tanpa bocoran istimewa).</div></div>"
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
                  "eq": "Rilis serentak terjadwal (ARC) = Impartiality & Equal Access -> A.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi A — Akses yang setara dan tidak memihak (Impartiality & Equal Access)",
                  "why": "Opsi A ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>Prinsip Akses Setara (Simu</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi A &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Advance Release Calendar (ARC) dan rilis serentak menjamin prinsip Impartiality & Equal Access (semua warga, media, akademisi, dan pasar menerima data resmi di saat yang sama tanpa bocoran istimewa).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>A &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Akses yang setara dan tidak memihak (Impartiality & Equal Access)</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Rilis serentak terjadwal menjamin akses yang setara dan tidak memihak.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Kerahasiaan total terhadap publik</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Data agregat justru dibuka untuk publik, yang rahasia adalah data individu.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Prioritas eksklusif hanya bagi investor swasta</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Melanggar prinsip kesetaraan akses.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>D &bull; SALAH</span><div class='text-sm font-bold'>Pengumpulan data berbasis snowball</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Tidak terkait snowball.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Penghapusan metadata metodologi</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Metadata justru wajib disertakan saat diseminasi.</div></div></div>"
  },
  {
    "babId": "analisis_04",
    "babCode": "KK 8",
    "babTitle": "Diseminasi, Visualisasi & Kerahasiaan",
    "sub": "ANALISIS",
    "id": "MA80",
    "topic": "GSBPM Fase 8 (Evaluate)",
    "stem": "Setelah seluruh publikasi survei selesai dirilis, tim BPS mengumpulkan umpan balik dari pengguna data, menilai ketepatan jadwal & anggaran pencacahan, lalu menyusun dokumen Rencana Aksi Perbaikan untuk survei tahun depan. Kegiatan ini berada pada GSBPM v5.1 fase ...",
    "options": [
      {
        "key": "A",
        "text": "Fase 5 · Process"
      },
      {
        "key": "B",
        "text": "Fase 6 · Analyse"
      },
      {
        "key": "C",
        "text": "Fase 7 · Disseminate"
      },
      {
        "key": "D",
        "text": "Fase 8 · Evaluate"
      },
      {
        "key": "E",
        "text": "Fase 1 · Specify Needs"
      }
    ],
    "answer": "D",
    "humanSummary": "Mengumpulkan masukan evaluasi (8.1), melakukan evaluasi proses bisnis (8.2), dan menyetujui rencana aksi perbaikan (8.3) adalah GSBPM Fase 8 (Evaluate).",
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
                  "eq": "Mengumpulkan masukan + evaluasi proses + susun rencana aksi perbaikan",
                  "why": "Penutup siklus GSBPM"
                }
              ]
            },
            {
              "label": "Tahap 2 · Proses Utuh Tanpa Lompat",
              "color": "amber",
              "lines": [
                {
                  "eq": "GSBPM Fase 8 (Evaluate) = 8.1 Gather inputs, 8.2 Conduct evaluation, 8.3 Agree action plan",
                  "why": "Kunci Opsi D"
                }
              ]
            },
            {
              "label": "Tahap 3 · Kesimpulan & Kunci Opsi D",
              "color": "green",
              "lines": [
                {
                  "eq": "Fase 8 · Evaluate (Opsi D).",
                  "why": "Kunci sahih: Opsi D"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>GSBPM Fase 8 (Evaluate)</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Mengumpulkan masukan evaluasi (8.1), melakukan evaluasi proses bisnis (8.2), dan menyetujui rencana aksi perbaikan (8.3) adalah GSBPM Fase 8 (Evaluate).</div></div>"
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
                  "eq": "Kumpul masukan + evaluasi + rencana aksi = Fase 8 (Evaluate) -> D.",
                  "why": "Langsung kunci tanpa tersesat pengecoh"
                },
                {
                  "eq": "Kunci: Opsi D — Fase 8 · Evaluate",
                  "why": "Opsi D ✓"
                }
              ]
            }
          ],
          "visualHtml": "<div class='viz-box'><div class='layer-head lh-viz'>&#128065; Alur Ringkas A&rarr;Z</div><div class='vflow'><div class='vblock vb-blue'><div class='vblock-tag'>1. Modal</div><div class='vblock-val'>KK 8</div><div class='vblock-sub'>GSBPM Fase 8 (Evaluate)</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-amber'><div class='vblock-tag'>2. Kaidah</div><div class='vblock-val'>Evaluasi Tepat</div><div class='vblock-sub'>Bebas jebakan</div></div><span class='varr-pill'>&rarr;</span><div class='vblock vb-green'><div class='vblock-tag'>3. Kunci</div><div class='vblock-val'>Opsi D &#10003;</div><div class='vblock-sub'>Terverifikasi</div></div></div><div class='vcap'>Mengumpulkan masukan evaluasi (8.1), melakukan evaluasi proses bisnis (8.2), dan menyetujui rencana aksi perbaikan (8.3) adalah GSBPM Fase 8 (Evaluate).</div></div>"
        }
      }
    ],
    "layer2": "<div class='space-y-2'><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>A &bull; SALAH</span><div class='text-sm font-bold'>Fase 5 · Process</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Fase 5 adalah pengolahan data.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>B &bull; SALAH</span><div class='text-sm font-bold'>Fase 6 · Analyse</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Fase 6 adalah analisis dan SDC.</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>C &bull; SALAH</span><div class='text-sm font-bold'>Fase 7 · Disseminate</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Fase 7 adalah rilis dan promosi publikasi.</div></div><div class='vopt-card vopt-win'><div class='flex items-center gap-2'><span class='vchip vb-green'>D &bull; KUNCI &#10003;</span><div class='text-sm font-bold'>Fase 8 · Evaluate</div></div><div class='text-xs text-[var(--muted-foreground)]'>Tepat. Evaluasi proses dan penyusunan action plan perbaikan adalah Fase 8 (Evaluate).</div></div><div class='vopt-card vopt-lose'><div class='flex items-center gap-2'><span class='vchip vb-red'>E &bull; SALAH</span><div class='text-sm font-bold'>Fase 1 · Specify Needs</div></div><div class='text-xs text-[var(--muted-foreground)]'>Salah. Fase 1 adalah identifikasi kebutuhan di awal siklus.</div></div></div>"
  }
]);
