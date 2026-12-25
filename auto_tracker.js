// SKB Statistisi Ahli Pertama 2026 — Unified Auto-Tracker & Smart Progress Engine (100% Isolated from SKD)
(function () {
  const LIB_KEY = "skb_stat_master_library_v1";
  const DRILL_KEY = "skb_stat_drill_refleks_v1";
  const TRACKER_PREFIX = "skb_stat_tracker_v1_";
  const MASTER_EMAIL = "pnsbps2027@gmail.com";

  function getActiveEmail() {
    if (typeof location !== "undefined" && (location.protocol === "file:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) return MASTER_EMAIL;
    try {
      const em = (localStorage.getItem("skb_stat_active_email_v1") || "").trim().toLowerCase();
      if (em) return em;
    } catch {}
    return "guest";
  }

  function isMasterAccount() {
    if (typeof window !== "undefined" && typeof window.SKB_STAT_IS_MASTER === "function") return window.SKB_STAT_IS_MASTER();
    return getActiveEmail() === MASTER_EMAIL;
  }

  function getTrackerKey() {
    return TRACKER_PREFIX + getActiveEmail();
  }

  function fmtWib(dateObj) {
    const d = dateObj || new Date();
    const months = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
    return `${String(d.getDate()).padStart(2, "0")} ${months[d.getMonth()]} ${d.getFullYear()} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")} WIB`;
  }

  function isoDay(dateObj) {
    const d = dateObj || new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function addDaysIso(days) {
    const d = new Date();
    d.setDate(d.getDate() + (days || 1));
    return isoDay(d);
  }

  function safeRead(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch { return fallback; }
  }

  function safeWrite(key, obj) {
    try { localStorage.setItem(key, JSON.stringify(obj)); } catch {}
    if (typeof window !== "undefined" && window.SKB_STAT_CLOUD && typeof window.SKB_STAT_CLOUD.schedulePush === "function") {
      window.SKB_STAT_CLOUD.schedulePush();
    }
  }

  function inferSubFromBab(babId) {
    if (!babId) return "UMUM";
    if (babId.startsWith("proses")) return "PROSES";
    if (babId.startsWith("analisis")) return "ANALISIS";
    if (babId.startsWith("regulasi")) return "REGULASI";
    return "UMUM";
  }

  function ensureTrackerShape(raw) {
    const base = {
      startDate: isoDay(),
      verifiedStudyMinutes: 0,
      baseVerifiedMinutes: 0,
      studyLogs: [],
      checkedTasks: {},
      skippedTasks: {},
      taskMeta: {},
      manualOverrides: {},
      checkedGates: {},
      dayNotes: {},
      tryouts: [],
      errors: [],
      customDays: {},
      dayFeedback: {},
      lastUpdatedIso: "",
      lastAppliedAiIso: ""
    };
    const st = Object.assign({}, base, raw || {});
    if (!Array.isArray(st.studyLogs)) st.studyLogs = [];
    if (!Array.isArray(st.tryouts)) st.tryouts = [];
    if (!Array.isArray(st.errors)) st.errors = [];
    if (!st.checkedTasks || typeof st.checkedTasks !== "object") st.checkedTasks = {};
    if (!st.skippedTasks || typeof st.skippedTasks !== "object") st.skippedTasks = {};
    if (!st.taskMeta || typeof st.taskMeta !== "object") st.taskMeta = {};
    if (!st.manualOverrides || typeof st.manualOverrides !== "object") st.manualOverrides = {};
    if (!st.checkedGates || typeof st.checkedGates !== "object") st.checkedGates = {};
    if (!st.dayNotes || typeof st.dayNotes !== "object") st.dayNotes = {};
    if (!st.customDays || typeof st.customDays !== "object") st.customDays = {};
    if (!st.dayFeedback || typeof st.dayFeedback !== "object") st.dayFeedback = {};
    if (typeof st.baseVerifiedMinutes !== "number") st.baseVerifiedMinutes = 0;
    return st;
  }

  function readTracker() { return ensureTrackerShape(safeRead(getTrackerKey(), null)); }
  function readLibrary() {
    const lib = safeRead(LIB_KEY, null) || { chapters: {}, history: [] };
    if (!lib.chapters) lib.chapters = {};
    return lib;
  }
  function readDrill() {
    const rec = safeRead(DRILL_KEY, null) || {};
    if (!Array.isArray(rec.sessions)) rec.sessions = [];
    return rec;
  }

  function recomputeVerifiedMinutes(st, lib, drill) {
    const baseMin = typeof st.baseVerifiedMinutes === "number" ? st.baseVerifiedMinutes : 0;
    const babSec = Object.values((lib && lib.chapters) || {}).reduce((s, r) => s + (Number(r.readSec) || 0) + (Number(r.studySec) || 0), 0);
    const drillSec = ((drill && drill.sessions) || []).reduce((s, x) => s + (Number(x.durSec) || 0), 0);
    const autoCatMin = (st.studyLogs || []).filter(l => l && l.autoSource === "cat").reduce((s, l) => s + (Number(l.durationMin) || 0), 0);
    st.verifiedStudyMinutes = baseMin + Math.round((babSec + drillSec) / 60) + autoCatMin;
    return st.verifiedStudyMinutes;
  }

  function saveTracker(st) {
    recomputeVerifiedMinutes(st, readLibrary(), readDrill());
    st.lastUpdatedIso = new Date().toISOString();
    safeWrite(getTrackerKey(), st);
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("skb_stat:tracker-updated", { detail: { email: getActiveEmail() } }));
    }
    return st;
  }

  function upsertError(st, entry) {
    const idx = st.errors.findIndex(e => (e.uid && entry.uid && e.uid === entry.uid) || (!e.uid && e.topic === entry.topic));
    if (idx >= 0) {
      const prev = st.errors[idx];
      const wasMastered = !!prev.mastered;
      const relapses = (prev.relapses || 0) + (wasMastered && !entry.mastered ? 1 : 0);
      st.errors[idx] = Object.assign({}, prev, entry, { relapses, updatedAt: new Date().toISOString() });
    } else {
      st.errors.unshift(Object.assign({ relapses: 0, updatedAt: new Date().toISOString() }, entry));
    }
  }

  function upsertStudyLog(st, log) {
    const idx = st.studyLogs.findIndex(l => l.uid && log.uid && l.uid === log.uid);
    if (idx >= 0) st.studyLogs[idx] = Object.assign({}, st.studyLogs[idx], log);
    else st.studyLogs.unshift(log);
    if (st.studyLogs.length > 80) st.studyLogs = st.studyLogs.slice(0, 80);
  }

  function upsertTryout(st, to) {
    const idx = st.tryouts.findIndex(x => (x.uid && to.uid && x.uid === to.uid) || (x.name === to.name && x.date === to.date));
    if (idx >= 0) st.tryouts[idx] = Object.assign({}, st.tryouts[idx], to);
    else st.tryouts.push(to);
  }

  function currentStudyDayNumber(st) {
    try {
      const start = new Date((st.startDate || isoDay()) + "T00:00:00");
      const now = new Date();
      const diff = Math.floor((now - start) / 86400000) + 1;
      return Math.max(1, Math.min(50, diff));
    } catch { return 1; }
  }

  function mapQuadToConf(quad, sec) {
    if (quad === "wrong_sure") return "SALAH_YAKIN";
    if (quad === "wrong_flag") return "SALAH_RAGU";
    if (quad === "lucky_flag") return "BENAR_RAGU";
    if (sec > 75) return "BENAR_RAGU";
    return "SALAH_RAGU";
  }

  function recordBabAnswer(info) {
    if (!info || !info.babId || !info.qid) return;
    const st = readTracker();
    const uid = `bab:${info.babId}:q${info.qid}`;
    const sec = Math.max(0, Math.round(Number(info.sec) || 0));
    const isCleanMastery = info.quad === "correct_sure" && sec <= 75 && !info.confused;
    const code = info.babCode || info.babId.toUpperCase();
    const sub = info.babSub || inferSubFromBab(info.babId);
    const href = `./Perpustakaan_Master_SKB_Statistisi_2026.html#${info.babId}:${info.qid}`;
    const existing = st.errors.find(e => e.uid === uid);

    if (isCleanMastery) {
      if (existing) {
        existing.mastered = true;
        existing.srStage = "SELESAI";
        existing.masteredAt = fmtWib();
        existing.note = `✓ Lulus otomatis (${fmtWib()}, ${sec}d · Benar & Yakin). Catatan sebelumnya: ${(existing.rawReason || existing.note || "").slice(0, 140)}`;
        saveTracker(st);
      }
      return;
    }

    const reasonParts = [];
    if (info.quad === "wrong_sure") reasonParts.push(`Salah tapi Yakin (jawab ${info.userAns || "-"}, kunci ${info.answerKey || "-"})`);
    else if (info.quad === "wrong_flag") reasonParts.push(`Salah & Ragu (jawab ${info.userAns || "-"}, kunci ${info.answerKey || "-"})`);
    else if (info.quad === "lucky_flag") reasonParts.push(`Benar tapi Ragu/Hoki (${sec}d)`);
    else if (sec > 75) reasonParts.push(`Benar tapi Lambat (${sec}d > 75d)`);
    if (info.confused) reasonParts.push("Ditandai Masih Bingung");

    const reasonText = reasonParts.join(" · ") || "Perlu diulang";
    upsertError(st, {
      uid, autoSource: "bab", babId: info.babId, sub,
      conf: mapQuadToConf(info.quad, sec),
      topic: `${code} No.${info.qid}: ${info.topic || info.babTitle || code}`,
      rawReason: reasonText,
      note: `${reasonText}. Diulang otomatis lewat jadwal FSRS — klik 'Ulang Soal' untuk membuktikan paham & lulus otomatis.`,
      href,
      srStage: existing && existing.relapses > 0 ? "KAMBUH" : "H+1",
      nextReview: info.nextReview || addDaysIso(1),
      mastered: false
    });
    saveTracker(st);
  }

  function recordBabKitab(info) {
    if (!info || !info.babId) return;
    const st = readTracker();
    const today = isoDay();
    const code = info.babCode || info.babId.toUpperCase();
    const min = Math.max(1, Math.round((Number(info.readSec) || 0) / 60));
    upsertStudyLog(st, {
      uid: `kitab:${info.babId}:${today}`,
      autoSource: "bab_kitab",
      babId: info.babId,
      time: fmtWib(),
      day: currentStudyDayNumber(st),
      block: `kitab_${info.babId}`,
      type: "MATERI_AZ",
      durationMin: min,
      pace: `Pelajaran ${(info.lessonsSeen || []).length}/5 · Mini-Cek ${info.miniQuizRight || 0}/${info.miniQuizTotal || 3}`,
      summary: `Auto-Catat Materi A-Z ${code} (${info.babTitle || ""}): ${(info.lessonsSeen || []).length}/5 pelajaran dibaca, Mini-Cek ${info.miniQuizRight || 0}/${info.miniQuizTotal || 3} benar.`
    });
    saveTracker(st);
  }

  function recordBabExam(info) {
    if (!info || !info.babId) return;
    const st = readTracker();
    const today = isoDay();
    const code = info.babCode || info.babId.toUpperCase();
    const min = Math.max(1, Math.round((Number(info.durSec) || 0) / 60));
    const avg = info.total ? Math.round((Number(info.durSec) || 0) / info.total) : 0;
    const passed = (info.sureOk || 0) >= 17;
    upsertStudyLog(st, {
      uid: `exam:${info.babId}:${today}`,
      autoSource: "bab_exam",
      babId: info.babId,
      time: fmtWib(),
      day: currentStudyDayNumber(st),
      block: `exam_${info.babId}`,
      type: passed ? "UJIAN_BAB_LULUS" : "UJIAN_BAB",
      durationMin: min,
      pace: `${avg}d/soal · ${info.sureOk}/${info.total} paham`,
      summary: `Auto-Catat Ujian Bab ${code}: ${info.sureOk}/${info.total} Benar & Yakin (${passed ? "LULUS >=17/20 ✓" : "Belum tembus 17/20 — perlu ulang"}).`
    });
    saveTracker(st);
  }

  function recordDrillSession(info) {
    if (!info) return;
    const today = isoDay();
    const drill = readDrill();
    const uid = `drill:${today}:${info.cat || "MIX"}:${Date.now()}`;
    const sess = {
      uid, date: today, ts: new Date().toISOString(),
      cat: info.cat || "MIX",
      durSec: Math.max(0, Math.round(Number(info.durSec) || 0)),
      right: Number(info.right) || 0,
      total: Number(info.total) || 0,
      acc: Number(info.acc) || 0,
      avgSec: Number(info.avgSec) || 0,
      topicStats: info.topicStats || {}
    };
    drill.sessions.push(sess);
    if (drill.sessions.length > 50) drill.sessions = drill.sessions.slice(-50);
    drill.lastDate = today;
    if (!drill.right || sess.right >= drill.right) {
      drill.right = sess.right; drill.acc = sess.acc; drill.spd = sess.avgSec; drill.date = today;
    }
    safeWrite(DRILL_KEY, drill);

    const st = readTracker();
    const durMin = Math.max(1, Math.round(sess.durSec / 60));
    upsertStudyLog(st, {
      uid: `drill_day:${today}:${sess.cat}`,
      autoSource: "drill",
      time: fmtWib(),
      day: currentStudyDayNumber(st),
      block: `drill_${today}`,
      type: "DRILL_AUTO",
      durationMin: durMin,
      pace: `${sess.avgSec}d/soal · ${sess.right}/${sess.total} (${sess.acc}%)`,
      summary: `Auto-Catat Drill Refleks Statistisi (${sess.cat}): ${sess.right}/${sess.total} benar (${sess.acc}%), rata-rata ${sess.avgSec}d/soal.`
    });

    Object.entries(sess.topicStats || {}).forEach(([tKey, ts]) => {
      if (!ts || !ts.total) return;
      const tAvg = Math.round((ts.sec || 0) / ts.total);
      const tAcc = Math.round(((ts.right || 0) / ts.total) * 100);
      const eUid = `drill:${tKey}`;
      const existing = st.errors.find(e => e.uid === eUid);
      if (tAvg <= 18 && tAcc >= 95) {
        if (existing) {
          existing.mastered = true;
          existing.srStage = "SELESAI";
          existing.note = `✓ Lulus otomatis Drill (${fmtWib()}): kecepatan ${tAvg}d/soal (${tAcc}% benar).`;
        }
      } else if (tAvg > 25 || tAcc < 80) {
        upsertError(st, {
          uid: eUid, autoSource: "drill", sub: "UMUM",
          conf: tAcc < 80 ? "SALAH_RAGU" : "BENAR_RAGU",
          topic: `Drill Refleks [${tKey}]: ${tAvg}d/soal (${tAcc}% benar)`,
          note: `Topik ${tKey} masih lambat/keliru (${tAvg}d/soal, target <=18d & >=95%). Latih 3 menit di Drill Refleks Statistisi.`,
          href: "./Drill_Refleks_Statistisi.html",
          srStage: "H+1", nextReview: addDaysIso(1), mastered: false
        });
      }
    });
    saveTracker(st);
  }

  function recordCatQuiz(info) {
    if (!info || !info.storeKey) return;
    const st = readTracker();
    const today = isoDay();
    const durMin = Math.max(1, Math.round((Number(info.durSec) || 0) / 60));
    const isFullTo = !!info.isTryout || (Number(info.totalQuestions) || 0) >= 20;
    if (isFullTo) {
      upsertTryout(st, {
        uid: `cat_to:${info.storeKey}:${today}`,
        name: info.title || info.storeKey,
        date: today,
        umum: Number(info.umum) || 0,
        proses: Number(info.proses) || 0,
        analisis: Number(info.analisis) || 0,
        regulasi: Number(info.regulasi) || 0,
        total: Number(info.total) || 0,
        note: info.note || `Auto-Catat Mini TO SKB (${durMin} mnt · ${info.avgSec || 0}d/soal).`
      });
    }
    upsertStudyLog(st, {
      uid: `cat:${info.storeKey}:${today}`,
      autoSource: "cat",
      storeKey: info.storeKey,
      time: fmtWib(),
      day: currentStudyDayNumber(st),
      block: info.storeKey,
      type: isFullTo ? "TRYOUT_AUTO" : "SESI_CAT_AUTO",
      durationMin: durMin,
      pace: `${info.avgSec || 0}d/soal · Proyeksi ${info.total || 0}/500`,
      summary: `Auto-Catat ${info.title || info.storeKey}: Proyeksi ${info.total || 0}/500 (${durMin} mnt, ${info.avgSec || 0}d/soal).`
    });
    (info.details || []).forEach(d => {
      const uid = `cat:${info.storeKey}:q${d.id}`;
      const sec = Math.max(0, Math.round(Number(d.sec) || 0));
      const clean = d.quad === "correct_sure" && sec <= 75;
      const existing = st.errors.find(e => e.uid === uid);
      if (clean) {
        if (existing) {
          existing.mastered = true; existing.srStage = "SELESAI";
          existing.note = `✓ Lulus otomatis saat ulang sesi (${fmtWib()}, ${sec}d).`;
        }
        return;
      }
      upsertError(st, {
        uid, autoSource: "cat", storeKey: info.storeKey,
        sub: d.sub || "UMUM",
        conf: mapQuadToConf(d.quad, sec),
        topic: `${info.shortTitle || info.title || "Mini TO SKB"} · ${d.topic || d.id}`.slice(0, 110),
        note: `Status: ${d.quad} · Waktu: ${sec}d · Skor: ${d.pts}/5.`,
        href: info.href || "./Mini_TO_Harian.html",
        srStage: "H+1", nextReview: addDaysIso(1), mastered: false
      });
    });
    saveTracker(st);
  }

  function purgeDiscardedChapter(babId) {
    if (!babId) return;
    const st = readTracker();
    st.errors = st.errors.filter(e => !(e.autoSource === "bab" && e.babId === babId && !e.mastered));
    st.studyLogs = st.studyLogs.filter(l => !(l.babId === babId && (l.autoSource === "bab_kitab" || l.autoSource === "bab_exam")));
    saveTracker(st);
  }

  function evalRule(rule, ctx) {
    if (!rule) return { met: false, progressText: "" };
    const { lib, drill, tracker } = ctx;
    if (rule.type === "bab_kitab") {
      const rec = lib.chapters[rule.bab] || {};
      const kp = rec.kitabProgress || {};
      const seen = Array.isArray(kp.lessonsSeen) ? kp.lessonsSeen.length : 0;
      const mqOk = Number(kp.miniQuizRight) || 0;
      const mqTot = Number(kp.miniQuizTotal) || 3;
      const met = (seen >= 5 && mqOk >= 2) || !!kp.completedAt || (Number(rec.readSec) || 0) >= 300;
      const label = seen > 0 ? `Materi ${seen}/5${mqOk > 0 ? ` · Cek ${mqOk}/${mqTot}` : ""}` : ((rec.readSec || 0) > 0 ? `Baca ${Math.round(rec.readSec / 60)}m` : "");
      return { met, progressText: label, durMin: Math.round((rec.readSec || 0) / 60), pace: label || "Materi tuntas", ts: kp.completedAt || rec.lastTouch || "" };
    }
    if (rule.type === "bab_learn") {
      const rec = lib.chapters[rule.bab] || {};
      const items = Object.values(rec.items || {});
      const done = items.length;
      const sure = items.filter(x => x.quad === "correct_sure").length;
      const need = rule.minDone || 20;
      const met = done >= need;
      return { met, progressText: done > 0 ? `${done}/${need} soal · ${sure} paham` : "", durMin: Math.round(((rec.readSec || 0) + (rec.studySec || 0)) / 60), pace: `${sure}/${need} paham`, ts: rec.lastTouch || "" };
    }
    if (rule.type === "bab_exam") {
      const rec = lib.chapters[rule.bab] || {};
      const eb = rec.examBest || null;
      const items = Object.values(rec.items || {});
      const sure = eb ? (eb.sureOk || 0) : items.filter(x => x.quad === "correct_sure").length;
      const need = rule.minSure || 17;
      const met = eb ? (eb.sureOk >= need) : (items.length >= 20 && sure >= need);
      return { met, progressText: eb ? `Ujian: ${eb.sureOk}/20` : (items.length > 0 ? `${sure}/20 paham` : ""), durMin: eb ? Math.round((eb.durSec || 0) / 60) : Math.round((rec.studySec || 0) / 60), pace: `Ujian ${sure}/20`, ts: (eb && eb.ts) || rec.lastTouch || "" };
    }
    if (rule.type === "to_count") {
      const cnt = (tracker.tryouts || []).length;
      return { met: cnt >= (rule.minCount || 1), progressText: cnt > 0 ? `${cnt} Mini TO/TO tercatat` : "", durMin: 25, pace: `${cnt} TO`, ts: "" };
    }
    if (rule.type === "drill_any") {
      const cnt = (drill.sessions || []).length;
      return { met: cnt >= (rule.minRuns || 1), progressText: cnt > 0 ? `${cnt} sesi Drill` : "", durMin: 3, pace: `${cnt} sesi Drill`, ts: drill.lastDate || "" };
    }
    if (rule.type === "all" && Array.isArray(rule.rules)) {
      const res = rule.rules.map(r => evalRule(r, ctx));
      return {
        met: res.every(r => r.met),
        progressText: res.map(r => r.progressText).filter(Boolean).join(" · "),
        durMin: res.reduce((s, r) => s + (r.durMin || 0), 0),
        pace: res.map(r => r.progressText).filter(Boolean).join(" | "),
        ts: res.map(r => r.ts || "").sort().pop() || ""
      };
    }
    return { met: false, progressText: "" };
  }

  function reconcileTracker(trackerState, daysList) {
    const st = ensureTrackerShape(trackerState);
    const lib = readLibrary();
    const drill = readDrill();
    const ctx = { lib, drill, tracker: st };
    const progressMap = {};
    let changed = false;

    (daysList || []).forEach(d => {
      (d.tasks || []).forEach(task => {
        if (!task.autoRule) return;
        const ev = evalRule(task.autoRule, ctx);
        progressMap[task.id] = ev;
        const uncheckAt = st.manualOverrides[task.id];
        if (ev.met && !st.checkedTasks[task.id]) {
          if (!uncheckAt || (ev.ts && ev.ts > uncheckAt)) {
            st.checkedTasks[task.id] = true;
            st.taskMeta[task.id] = { completedAt: "Auto · " + fmtWib(), durationMin: ev.durMin || 0, pace: ev.pace || "Tuntas otomatis" };
            delete st.manualOverrides[task.id];
            changed = true;
          }
        }
      });
    });

    const masteredChs = Object.values(lib.chapters || {}).filter(rec => Object.values(rec.items || {}).filter(x => x.quad === "correct_sure").length >= 17).length;
    if (masteredChs >= 6 && !st.checkedGates.g1_2) { st.checkedGates.g1_2 = true; changed = true; }
    if ((st.tryouts || []).length >= 1 && !st.checkedGates.g1_1) { st.checkedGates.g1_1 = true; changed = true; }
    const prevMin = st.verifiedStudyMinutes;
    recomputeVerifiedMinutes(st, lib, drill);
    if (st.verifiedStudyMinutes !== prevMin) changed = true;
    return { state: st, progressMap, changed };
  }

  function smartMergeTracker(localRaw, remoteRaw) {
    if (!remoteRaw) return ensureTrackerShape(localRaw);
    if (!localRaw) return ensureTrackerShape(remoteRaw);
    const loc = ensureTrackerShape(localRaw);
    const rem = ensureTrackerShape(remoteRaw);
    const out = ensureTrackerShape(loc);
    out.startDate = loc.startDate || rem.startDate || isoDay();
    out.baseVerifiedMinutes = Math.max(loc.baseVerifiedMinutes || 0, rem.baseVerifiedMinutes || 0);
    const allTaskIds = new Set([...Object.keys(loc.checkedTasks), ...Object.keys(rem.checkedTasks), ...Object.keys(loc.manualOverrides), ...Object.keys(rem.manualOverrides)]);
    allTaskIds.forEach(id => {
      const lUn = loc.manualOverrides[id] || "", rUn = rem.manualOverrides[id] || "";
      const maxUn = lUn > rUn ? lUn : rUn;
      if (maxUn) out.manualOverrides[id] = maxUn;
      if (loc.checkedTasks[id] || rem.checkedTasks[id]) {
        const lMeta = loc.taskMeta[id], rMeta = rem.taskMeta[id];
        out.checkedTasks[id] = true;
        out.taskMeta[id] = (rMeta && (!lMeta || (rMeta.completedAt || "") > (lMeta.completedAt || ""))) ? rMeta : (lMeta || rMeta);
      }
      if (maxUn && !loc.checkedTasks[id] && !rem.checkedTasks[id]) delete out.checkedTasks[id];
    });
    out.checkedGates = Object.assign({}, rem.checkedGates, loc.checkedGates);
    out.skippedTasks = Object.assign({}, rem.skippedTasks, loc.skippedTasks);
    out.dayFeedback = Object.assign({}, rem.dayFeedback, loc.dayFeedback);
    out.customDays = Object.assign({}, rem.customDays, loc.customDays);
    const allDayKeys = new Set([...Object.keys(loc.dayNotes), ...Object.keys(rem.dayNotes)]);
    allDayKeys.forEach(k => { const a = loc.dayNotes[k] || "", b = rem.dayNotes[k] || ""; out.dayNotes[k] = a.length >= b.length ? a : b; });
    const errMap = new Map();
    [...rem.errors, ...loc.errors].forEach(e => {
      if (!e) return;
      const k = e.uid || `topic:${e.topic}`;
      const prev = errMap.get(k);
      if (!prev || ((e.updatedAt || "") >= (prev.updatedAt || ""))) errMap.set(k, e);
    });
    out.errors = [...errMap.values()];
    const toMap = new Map();
    [...rem.tryouts, ...loc.tryouts].forEach(x => { if (x) toMap.set(x.uid || `${x.name}|${x.date}`, x); });
    out.tryouts = [...toMap.values()].sort((a, b) => String(a.date || "").localeCompare(String(b.date || "")));
    const logMap = new Map();
    [...rem.studyLogs, ...loc.studyLogs].forEach(l => { if (l) logMap.set(l.uid || `${l.time}|${l.block}`, l); });
    out.studyLogs = [...logMap.values()].slice(0, 80);
    out.verifiedStudyMinutes = Math.max(loc.verifiedStudyMinutes || 0, rem.verifiedStudyMinutes || 0);
    out.lastUpdatedIso = (loc.lastUpdatedIso || "") > (rem.lastUpdatedIso || "") ? loc.lastUpdatedIso : rem.lastUpdatedIso;
    return out;
  }

  function smartMergeDrill(localD, remoteD) {
    if (!remoteD) return localD;
    if (!localD) return remoteD;
    const out = Object.assign({}, remoteD, localD);
    if ((remoteD.right || 0) > (localD.right || 0)) {
      out.right = remoteD.right; out.acc = remoteD.acc; out.spd = remoteD.spd; out.date = remoteD.date;
    }
    const sMap = new Map();
    [...(remoteD.sessions || []), ...(localD.sessions || [])].forEach(s => { if (s && s.uid) sMap.set(s.uid, s); });
    out.sessions = [...sMap.values()].sort((a, b) => String(a.ts || "").localeCompare(String(b.ts || ""))).slice(-50);
    out.lastDate = (localD.lastDate || "") > (remoteD.lastDate || "") ? localD.lastDate : remoteD.lastDate;
    return out;
  }

  window.SKB_STAT_AUTO = {
    getTrackerKey, readTracker, saveTracker, recomputeVerifiedMinutes,
    recordBabAnswer, recordBabKitab, recordBabExam, recordDrillSession, recordCatQuiz,
    purgeDiscardedChapter, reconcileTracker, smartMergeTracker, smartMergeDrill
  };
})();
