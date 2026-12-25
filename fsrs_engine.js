// FSRS-4.5 Spaced Repetition & Smart Remedial Scheduler for SKB Statistisi Ahli Pertama (100% Isolated)
(function () {
  const W = [0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046, 1.54575, 0.1192, 1.01925, 1.9395, 0.11, 0.29605, 2.2698, 0.2315, 2.9898, 0.51655, 0.6621];
  const DECAY = -0.5;
  const FACTOR = 19 / 81;
  const TARGET_RETENTION = 0.90;

  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }
  function retrievability(elapsedDays, stability) {
    if (!stability || stability <= 0) return 0;
    return Math.pow(1 + FACTOR * (Math.max(0, elapsedDays) / stability), DECAY);
  }
  function nextIntervalDays(stability) {
    const ivl = (stability / FACTOR) * (Math.pow(TARGET_RETENTION, 1 / DECAY) - 1);
    return Math.max(1, Math.round(ivl));
  }

  function schedule(prevCard, rating, nowMs) {
    const now = nowMs || Date.now();
    const r = clamp(Math.round(rating), 1, 4);
    let s, d, reps, lapses, intervalDays;

    if (!prevCard || !prevCard.s) {
      s = W[r - 1];
      d = clamp(W[4] - Math.exp(W[5] * (r - 1)) + 1, 1, 10);
      reps = 1;
      lapses = r === 1 ? 1 : 0;
      intervalDays = r === 1 ? 0 : (r === 2 ? 1 : nextIntervalDays(s));
    } else {
      const elapsedDays = Math.max(0, (now - (prevCard.lastReview || now)) / 86400000);
      const R = retrievability(elapsedDays, prevCard.s);
      const nextD = clamp(prevCard.d - W[6] * (r - 3), 1, 10);
      d = clamp(W[7] * W[4] + (1 - W[7]) * nextD, 1, 10);
      reps = (prevCard.reps || 0) + 1;
      lapses = (prevCard.lapses || 0) + (r === 1 ? 1 : 0);

      if (r === 1) {
        s = Math.max(0.2, W[11] * Math.pow(d, -W[12]) * (Math.pow(prevCard.s + 1, W[13]) - 1) * Math.exp(W[14] * (1 - R)));
        intervalDays = 0;
      } else {
        const hardPen = r === 2 ? W[15] : 1;
        const easyBon = r === 4 ? W[16] : 1;
        const growth = Math.exp(W[8]) * (11 - d) * Math.pow(prevCard.s, -W[9]) * (Math.exp(W[10] * (1 - R)) - 1) * hardPen * easyBon;
        s = Math.max(prevCard.s + 0.1, prevCard.s * (1 + growth));
        intervalDays = nextIntervalDays(s);
      }
    }

    const dueMs = r === 1 ? (now + 15 * 60 * 1000) : (now + intervalDays * 86400000);
    return {
      s: Number(s.toFixed(3)),
      d: Number(d.toFixed(3)),
      reps,
      lapses,
      rating: r,
      intervalDays,
      lastReview: now,
      due: dueMs
    };
  }

  function autoRatingFromResult(quad, sec) {
    if (quad === "wrong_sure" || quad === "wrong_flag") return 1;
    if (quad === "lucky_flag") return 2;
    if ((sec || 0) > 60) return 3;
    return 4;
  }

  function getDueQueue(chaptersObj, catalogChapters) {
    const now = Date.now();
    const due = [];
    const upcoming = [];
    const catMap = {};
    (catalogChapters || []).forEach(c => { catMap[c.id] = c; });

    Object.entries(chaptersObj || {}).forEach(([cid, cData]) => {
      const meta = catMap[cid];
      if (!meta || meta.status !== "ready") return;
      Object.entries(cData.items || {}).forEach(([qid, item]) => {
        const f = item.fsrs || schedule(null, autoRatingFromResult(item.quad, item.sec), item.ts ? Date.parse(item.ts) : now);
        const elapsed = Math.max(0, (now - (f.lastReview || now)) / 86400000);
        const R = retrievability(elapsed, f.s);
        const rec = {
          babId: cid,
          code: meta.code,
          babTitle: meta.shortTitle || meta.title,
          qid: Number(qid),
          tier: item.tier || 1,
          quad: item.quad,
          confused: !!item.confused,
          due: f.due,
          intervalDays: f.intervalDays,
          retrievability: Math.round(R * 100),
          rating: f.rating
        };
        if (f.due <= now || item.confused || item.quad !== "correct_sure") {
          due.push(rec);
        } else {
          upcoming.push(rec);
        }
      });
    });

    due.sort((a, b) => (a.retrievability - b.retrievability) || (a.due - b.due));
    upcoming.sort((a, b) => a.due - b.due);
    return { due, upcoming };
  }

  function fmtDueLabel(dueMs) {
    const diff = dueMs - Date.now();
    if (diff <= 0) return "Jatuh tempo sekarang";
    const hrs = Math.round(diff / 3600000);
    if (hrs < 24) return `${Math.max(1, hrs)} jam lagi`;
    return `${Math.round(diff / 86400000)} hari lagi`;
  }

  function downloadStudyIcs(scheduleItems, dueItems) {
    const pad = n => String(n).padStart(2, "0");
    const fmtDate = (d, hh, mm) => `${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}T${pad(hh)}${pad(mm)}00`;
    const now = new Date();
    const events = [];

    events.push([
      "BEGIN:VEVENT",
      `UID:skb-stat-subuh-${now.getTime()}@skbstat2026.local`,
      `DTSTART;TZID=Asia/Jakarta:${fmtDate(now, 4, 0)}`,
      `DTEND;TZID=Asia/Jakarta:${fmtDate(now, 6, 0)}`,
      "RRULE:FREQ=DAILY;COUNT=50",
      "SUMMARY:SKB Statistisi · Sesi Subuh (04.00–06.00 · Micro-Sprint Konsep)",
      "DESCRIPTION:Portal SKB Statistisi Ahli Pertama — 20 menit aktif + 5 menit istirahat.",
      "BEGIN:VALARM", "TRIGGER:-PT10M", "ACTION:DISPLAY", "DESCRIPTION:10 menit lagi Sesi Subuh SKB Statistisi!", "END:VALARM",
      "END:VEVENT"
    ].join("\r\n"));

    events.push([
      "BEGIN:VEVENT",
      `UID:skb-stat-malam-${now.getTime()}@skbstat2026.local`,
      `DTSTART;TZID=Asia/Jakarta:${fmtDate(now, 18, 0)}`,
      `DTEND;TZID=Asia/Jakarta:${fmtDate(now, 21, 0)}`,
      "RRULE:FREQ=DAILY;COUNT=50",
      "SUMMARY:SKB Statistisi · Sesi Malam (18.00–21.00 · Mini TO & Remedial FSRS)",
      "DESCRIPTION:Portal SKB Statistisi Ahli Pertama — Tutup tepat jam 21.00 WIB.",
      "BEGIN:VALARM", "TRIGGER:-PT10M", "ACTION:DISPLAY", "DESCRIPTION:Waktunya Sesi Malam SKB Statistisi!", "END:VALARM",
      "END:VEVENT"
    ].join("\r\n"));

    if (dueItems && dueItems.length) {
      const tom = new Date(now.getTime() + 86400000);
      const listStr = dueItems.slice(0, 8).map(x => `${x.code} No.${x.qid}`).join(", ");
      events.push([
        "BEGIN:VEVENT",
        `UID:skb-stat-fsrs-${now.getTime()}@skbstat2026.local`,
        `DTSTART;TZID=Asia/Jakarta:${fmtDate(tom, 18, 15)}`,
        `DTEND;TZID=Asia/Jakarta:${fmtDate(tom, 18, 45)}`,
        `SUMMARY:Remedial FSRS SKB Statistisi (${dueItems.length} Soal Wajib Ulang)`,
        `DESCRIPTION:Soal prioritas sebelum lupa: ${listStr}.`,
        "BEGIN:VALARM", "TRIGGER:-PT5M", "ACTION:DISPLAY", "DESCRIPTION:Waktunya Remedial FSRS SKB Statistisi!", "END:VALARM",
        "END:VEVENT"
      ].join("\r\n"));
    }

    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//SKB Statistisi Ahli Pertama 2026//Learning OS//ID",
      "CALSCALE:GREGORIAN",
      ...events,
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "Jadwal_Belajar_&_Remedial_SKB_Statistisi_2026.ics";
    a.click();
  }

  window.SKB_STAT_FSRS = { schedule, autoRatingFromResult, getDueQueue, fmtDueLabel, retrievability, downloadStudyIcs };
})();
