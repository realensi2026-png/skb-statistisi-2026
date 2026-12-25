// SKB Statistisi Ahli Pertama 2026 — Isolated Account Gate + Real-Time Cloud Sync
// 100% SEPARATE from SKD (uses skb_stat_* localStorage & user_skb_statistisi_state Supabase table!)
(function () {
  const SUPABASE_URL = "https://ojslglhtuljplhbrubcf.supabase.co";
  const SUPABASE_KEY = "sb_publishable__TsCNX-dHili11jOErREgQ_HBwaVER4";
  const SUPABASE_TABLE = "user_skb_statistisi_state";
  const OFFLINE_HASH = "b0d5287e183bc72c9720e4fe43f763066590ead5c22f150e035a04ddb456a131";
  const OFFLINE_KEY = "skb_stat_offline_grant_v1";
  const LIB_KEY = "skb_stat_master_library_v1";
  const SCHED_KEY = "skb_stat_daily_schedule_v1";
  const DRILL_KEY = "skb_stat_drill_refleks_v1";
  const MINI_TO_KEY = "skb_stat_mini_to_history_v1";
  const MINI_USED_KEY = "skb_stat_mini_to_used_v1";
  const DAILY_CHAL_KEY = "skb_stat_daily_challenge_v1";
  const TRACKER_KEY = "skb_stat_tracker_v1";
  const LAST_UID_KEY = "skb_stat_active_uid_v1";
  const LAST_EMAIL_KEY = "skb_stat_active_email_v1";
  const MASTER_EMAIL = "pnsbps2027@gmail.com";

  function clearAccountLocalCaches() {
    try {
      const toRemove = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i) || "";
        if (k.startsWith("skb_stat_") && k !== "skb_stat_theme_pref") toRemove.push(k);
      }
      toRemove.forEach(k => localStorage.removeItem(k));
    } catch {}
  }

  function ensureLocalBelongsToUser(uid, email) {
    try {
      const prev = localStorage.getItem(LAST_UID_KEY);
      if (prev && prev !== uid) clearAccountLocalCaches();
      localStorage.setItem(LAST_UID_KEY, uid);
      if (email) localStorage.setItem(LAST_EMAIL_KEY, email.toLowerCase());
    } catch {}
  }

  const isLocalFile = location.protocol === "file:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
  let sbClient = null;
  const TAB_CLIENT_ID = "skbtab_" + Math.random().toString(36).slice(2, 10) + "_" + Date.now().toString(36);
  let lastPushedStamp = "";
  let curUser = null;
  let realtimeChan = null;
  let syncTimer = null;
  let tableReady = true;
  const listeners = new Set();

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  function sha256(str) {
    const bytes = new TextEncoder().encode(str);
    const l = bytes.length * 8;
    const padLen = ((bytes.length + 9 + 63) >> 6) << 6;
    const msg = new Uint8Array(padLen);
    msg.set(bytes); msg[bytes.length] = 0x80;
    const dv = new DataView(msg.buffer);
    dv.setUint32(padLen - 4, l >>> 0, false);
    dv.setUint32(padLen - 8, Math.floor(l / 4294967296), false);
    const K = [
      0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
    ];
    let H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    const W = new Uint32Array(64);
    const rotr = (x, n) => (x >>> n) | (x << (32 - n));
    for (let o = 0; o < padLen; o += 64) {
      for (let i = 0; i < 16; i++) W[i] = dv.getUint32(o + i * 4, false);
      for (let i = 16; i < 64; i++) {
        const s0 = rotr(W[i-15], 7) ^ rotr(W[i-15], 18) ^ (W[i-15] >>> 3);
        const s1 = rotr(W[i-2], 17) ^ rotr(W[i-2], 19) ^ (W[i-2] >>> 10);
        W[i] = (W[i-16] + s0 + W[i-7] + s1) >>> 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let i = 0; i < 64; i++) {
        const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        const ch = (e & f) ^ (~e & g);
        const t1 = (h + S1 + ch + K[i] + W[i]) >>> 0;
        const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0;
        d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      H = [(H[0]+a)>>>0,(H[1]+b)>>>0,(H[2]+c)>>>0,(H[3]+d)>>>0,(H[4]+e)>>>0,(H[5]+f)>>>0,(H[6]+g)>>>0,(H[7]+h)>>>0];
    }
    return H.map(x => x.toString(16).padStart(8, "0")).join("");
  }

  function notify() {
    const snap = { configured: true, user: curUser, online: !!sbClient && !!curUser && tableReady, table: SUPABASE_TABLE };
    listeners.forEach(fn => { try { fn(snap); } catch {} });
  }

  function lockPageVeil() {
    if (document.getElementById("skb-auth-hide")) return;
    const st = document.createElement("style");
    st.id = "skb-auth-hide";
    st.textContent = "html.skb-locked body > *:not(#skb-auth-overlay) { visibility: hidden !important; pointer-events: none !important; } html.skb-locked body { overflow: hidden !important; }";
    document.documentElement.classList.add("skb-locked");
    document.head.appendChild(st);
  }
  function unlockPageVeil() {
    document.documentElement.classList.remove("skb-locked");
    const st = document.getElementById("skb-auth-hide"); if (st) st.remove();
    const ov = document.getElementById("skb-auth-overlay"); if (ov) ov.remove();
  }

  // On local file:// or localhost, allow instant access without friction; on HTTPS require login!
  let hasSavedSession = isLocalFile;
  if (!hasSavedSession) {
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i) || "";
        if (k.startsWith("sb-") && k.endsWith("-auth-token")) {
          const val = JSON.parse(localStorage.getItem(k) || "null");
          if (val && val.access_token) { hasSavedSession = true; break; }
        }
      }
    } catch {}
  }
  if (!hasSavedSession) lockPageVeil();

  function loadSupabaseSdk() {
    return new Promise((resolve, reject) => {
      if (window.supabase && window.supabase.createClient) { resolve(window.supabase); return; }
      const sc = document.createElement("script");
      sc.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js";
      sc.onload = () => window.supabase ? resolve(window.supabase) : reject(new Error("SDK gagal dimuat"));
      sc.onerror = () => reject(new Error("Offline / tanpa internet"));
      document.head.appendChild(sc);
    });
  }

  function getUserTrackerKey() {
    const em = (curUser && curUser.email) || (function () { try { return localStorage.getItem(LAST_EMAIL_KEY) || ""; } catch { return ""; } })();
    return `${TRACKER_KEY}_${(em || (isLocalFile ? MASTER_EMAIL : "guest")).toLowerCase()}`;
  }

  function readLocalPayload() {
    const safeJson = k => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch { return null; } };
    return {
      library: safeJson(LIB_KEY) || { chapters: {}, history: [] },
      schedule: safeJson(SCHED_KEY) || null,
      drillRec: safeJson(DRILL_KEY) || null,
      miniToHistory: safeJson(MINI_TO_KEY) || [],
      miniToUsed: safeJson(MINI_USED_KEY) || { items: {}, updatedAt: "" },
      dailyChallenge: safeJson(DAILY_CHAL_KEY) || { done: {}, updatedAt: "" },
      tracker: safeJson(getUserTrackerKey()) || null,
      updatedAt: new Date().toISOString()
    };
  }

  function smartMergeLibrary(localLib, cloudLib) {
    if (!cloudLib) return localLib;
    const out = localLib ? JSON.parse(JSON.stringify(localLib)) : { chapters: {}, delta: { startedAt: new Date().toISOString(), chapters: {} }, history: [] };
    if (!out.chapters) out.chapters = {};
    Object.entries(cloudLib.chapters || {}).forEach(([cid, cData]) => {
      if (!out.chapters[cid]) out.chapters[cid] = { readSec: 0, studySec: 0, items: {}, methodHits: { normal:0, mentor:0, master:0 }, lastTouch: "" };
      const loc = out.chapters[cid];
      loc.readSec = Math.max(loc.readSec || 0, cData.readSec || 0);
      loc.studySec = Math.max(loc.studySec || 0, cData.studySec || 0);
      if ((cData.lastTouch || "") > (loc.lastTouch || "")) loc.lastTouch = cData.lastTouch;
      if (cData.kitabProgress) {
        const lk = loc.kitabProgress || { lessonsSeen: [], miniQuizRight: 0, miniQuizTotal: 2, completedAt: "" };
        const rk = cData.kitabProgress;
        const seen = Array.from(new Set([...(lk.lessonsSeen || []), ...(rk.lessonsSeen || [])])).sort();
        loc.kitabProgress = {
          lessonsSeen: seen,
          miniQuizRight: Math.max(lk.miniQuizRight || 0, rk.miniQuizRight || 0),
          miniQuizTotal: Math.max(lk.miniQuizTotal || 2, rk.miniQuizTotal || 2),
          completedAt: (lk.completedAt || "") > (rk.completedAt || "") ? lk.completedAt : (rk.completedAt || lk.completedAt || "")
        };
      }
      if (cData.examBest) {
        if (!loc.examBest || (cData.examBest.sureOk || 0) > (loc.examBest.sureOk || 0)) loc.examBest = cData.examBest;
      }
      Object.entries(cData.items || {}).forEach(([qid, cItem]) => {
        const lItem = loc.items[qid];
        if (!lItem || ((cItem.ts || "") > (lItem.ts || ""))) loc.items[qid] = { ...cItem, synced: true };
      });
    });
    const hMap = new Map();
    [...(cloudLib.history || []), ...(out.history || [])].forEach(h => hMap.set(`${h.date}|${h.device}|${h.summary}`, h));
    out.history = [...hMap.values()].slice(-30);
    if (localLib && localLib.delta) out.delta = localLib.delta;
    return out;
  }

  async function pullAndMerge() {
    if (!sbClient || !curUser || !tableReady) return false;
    ensureLocalBelongsToUser(curUser.id, curUser.email);
    const { data, error } = await sbClient
      .from(SUPABASE_TABLE)
      .select("payload, updated_at")
      .eq("user_id", curUser.id)
      .maybeSingle();
    if (error) {
      if (/404|PGRST205|does not exist|relation/i.test(error.message || error.code || "")) {
        tableReady = false;
        notify();
      }
      window.dispatchEvent(new CustomEvent("skb_stat:cloud-merged"));
      return false;
    }
    if (!data || !data.payload) {
      window.dispatchEvent(new CustomEvent("skb_stat:cloud-merged"));
      return false;
    }
    const remote = data.payload;
    const local = readLocalPayload();
    const mergedLib = smartMergeLibrary(local.library, remote.library);
    try { localStorage.setItem(LIB_KEY, JSON.stringify(mergedLib)); } catch {}
    if (remote.schedule && (!local.schedule || (remote.schedule.updatedAt || "") > (local.schedule.updatedAt || ""))) {
      try { localStorage.setItem(SCHED_KEY, JSON.stringify(remote.schedule)); } catch {}
    }
    if (remote.drillRec) {
      const mergedDrill = (window.SKB_STAT_AUTO && window.SKB_STAT_AUTO.smartMergeDrill)
        ? window.SKB_STAT_AUTO.smartMergeDrill(local.drillRec, remote.drillRec)
        : ((!local.drillRec || (remote.drillRec.right || 0) > (local.drillRec.right || 0)) ? remote.drillRec : local.drillRec);
      try { localStorage.setItem(DRILL_KEY, JSON.stringify(mergedDrill)); } catch {}
    }
    if (Array.isArray(remote.miniToHistory)) {
      const mMap = new Map();
      [...(remote.miniToHistory || []), ...(local.miniToHistory || [])].forEach(m => { if (m && m.id) mMap.set(m.id, m); });
      const mergedMini = [...mMap.values()].sort((a, b) => (b.finishedAt || "").localeCompare(a.finishedAt || "")).slice(0, 30);
      try { localStorage.setItem(MINI_TO_KEY, JSON.stringify(mergedMini)); } catch {}
    }
    if (remote.miniToUsed && remote.miniToUsed.items) {
      const locU = (local.miniToUsed && local.miniToUsed.items) || {};
      const mergedItems = Object.assign({}, locU);
      Object.entries(remote.miniToUsed.items).forEach(([qid, rIt]) => {
        const lIt = mergedItems[qid];
        if (!lIt || ((rIt.ts || "") > (lIt.ts || ""))) mergedItems[qid] = rIt;
      });
      try { localStorage.setItem(MINI_USED_KEY, JSON.stringify({ items: mergedItems, updatedAt: new Date().toISOString() })); } catch {}
    }
    if (remote.dailyChallenge && remote.dailyChallenge.done) {
      const locD = (local.dailyChallenge && local.dailyChallenge.done) || {};
      const mergedDone = Object.assign({}, locD, remote.dailyChallenge.done);
      try { localStorage.setItem(DAILY_CHAL_KEY, JSON.stringify({ done: mergedDone, updatedAt: new Date().toISOString() })); } catch {}
    }
    if (remote.tracker) {
      const mergedTrk = (window.SKB_STAT_AUTO && window.SKB_STAT_AUTO.smartMergeTracker)
        ? window.SKB_STAT_AUTO.smartMergeTracker(local.tracker, remote.tracker)
        : remote.tracker;
      try { localStorage.setItem(getUserTrackerKey(), JSON.stringify(mergedTrk)); } catch {}
    }
    window.dispatchEvent(new CustomEvent("skb_stat:cloud-merged"));
    return true;
  }

  async function pushNow() {
    if (!sbClient || !curUser || !tableReady) return false;
    const payload = readLocalPayload();
    const stamp = new Date().toISOString();
    payload._origin = TAB_CLIENT_ID;
    payload.updatedAt = stamp;
    lastPushedStamp = stamp;
    const { error } = await sbClient
      .from(SUPABASE_TABLE)
      .upsert({ user_id: curUser.id, payload, updated_at: stamp }, { onConflict: "user_id" });
    if (error && /404|PGRST205|does not exist|relation/i.test(error.message || error.code || "")) {
      tableReady = false;
    }
    if (!error) notify();
    return !error;
  }

  function schedulePush() {
    if (!sbClient || !curUser || !tableReady) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => { pushNow(); }, 2000);
  }

  function subscribeRealtime() {
    if (!sbClient || !curUser || realtimeChan || !tableReady) return;
    realtimeChan = sbClient
      .channel("skb-stat-state-sync")
      .on("postgres_changes", { event: "*", schema: "public", table: SUPABASE_TABLE, filter: `user_id=eq.${curUser.id}` }, (change) => {
        const incoming = change && change.new && change.new.payload;
        if (incoming && (incoming._origin === TAB_CLIENT_ID || (lastPushedStamp && incoming.updatedAt === lastPushedStamp))) return;
        pullAndMerge();
      })
      .subscribe();
  }

  function mountLoginOverlay(offlineMode) {
    if (!document.body) { document.addEventListener("DOMContentLoaded", () => mountLoginOverlay(offlineMode)); return; }
    lockPageVeil();
    const old = document.getElementById("skb-auth-overlay"); if (old) old.remove();
    const dark = (function () { try { return localStorage.getItem("skb_stat_theme_pref") === "dark"; } catch { return false; } })();
    const bg = dark ? "#071318" : "#f6f9f9";
    const card = dark ? "#0f2027" : "#ffffff";
    const brd = dark ? "#1f3742" : "#dce6e8";
    const ink = dark ? "#f0f7f7" : "#0f172a";
    const mut = dark ? "#94a3b8" : "#64748b";

    let mode = offlineMode ? "offline" : "login";
    const ov = document.createElement("div");
    ov.id = "skb-auth-overlay";
    ov.style.cssText = `position:fixed;inset:0;z-index:999999;background:${bg};color:${ink};display:flex;align-items:center;justify-content:center;padding:20px;font-family:-apple-system,BlinkMacSystemFont,"Inter","Segoe UI",Roboto,sans-serif;overflow-y:auto;`;

    function renderForm() {
      const isOff = mode === "offline";
      ov.innerHTML = `
        <div style="width:100%;max-width:380px;background:${card};border:1px solid ${brd};border-radius:20px;padding:28px 24px;box-shadow:0 12px 32px rgba(0,0,0,0.08);">
          <div style="width:42px;height:42px;border-radius:12px;background:#0d9488;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:20px;margin-bottom:14px;">&Sigma;</div>
          <h2 style="margin:0;font-size:20px;font-weight:700;letter-spacing:-0.01em;">${isOff ? "Mode Offline PC" : "Masuk Portal SKB Statistisi"}</h2>
          <p style="margin:6px 0 18px;font-size:13px;color:${mut};line-height:1.5;">${isOff ? "Masukkan kata sandi lokal untuk membuka portal SKB tanpa internet." : "Portal SKB Statistisi Ahli Pertama 100% terpisah dari SKD. Progres sinkron ke tabel khusus SKB."}</p>
          <form id="uAuthForm" autocomplete="off" style="display:flex;flex-direction:column;gap:11px;">
            ${!isOff ? `
              <div>
                <label style="display:block;font-size:12px;font-weight:600;color:${mut};margin-bottom:4px;">Email</label>
                <input id="uEmail" type="email" autocomplete="username" placeholder="nama@gmail.com" required
                  style="width:100%;box-sizing:border-box;padding:11px 13px;border-radius:12px;border:1.5px solid ${brd};background:${bg};color:${ink};font-size:14.5px;outline:none;" />
              </div>` : ""}
            <div>
              <label style="display:block;font-size:12px;font-weight:600;color:${mut};margin-bottom:4px;">Kata Sandi</label>
              <div style="position:relative;">
                <input id="uPass" type="password" autocomplete="current-password" placeholder="Ketik kata sandi..." minlength="6" required
                  style="width:100%;box-sizing:border-box;padding:11px 52px 11px 13px;border-radius:12px;border:1.5px solid ${brd};background:${bg};color:${ink};font-size:14.5px;outline:none;" />
                <button id="uEye1" type="button" style="position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:none;color:${mut};font-size:12px;font-weight:600;cursor:pointer;padding:4px;">Lihat</button>
              </div>
            </div>
            <div id="uMsg" style="display:none;font-size:12.5px;font-weight:600;line-height:1.45;"></div>
            <button id="uSubmit" type="submit" style="width:100%;padding:12px;border-radius:12px;border:none;background:#0d9488;color:#ffffff;font-size:15px;font-weight:600;cursor:pointer;margin-top:4px;">${isOff ? "Buka Offline" : "Masuk"}</button>
          </form>
          <div style="margin-top:16px;padding-top:14px;border-top:1px solid ${brd};display:flex;justify-content:space-between;align-items:center;font-size:12px;color:${mut};">
            <span>Akses privat · Database terpisah SKB</span>
            ${isLocalFile && !isOff ? `<button id="uToOff" type="button" style="background:none;border:none;color:${mut};text-decoration:underline;cursor:pointer;padding:0;">Offline</button>` : ""}
          </div>
        </div>`;

      const p1 = ov.querySelector("#uPass");
      const eye = ov.querySelector("#uEye1");
      const msg = ov.querySelector("#uMsg");
      const btn = ov.querySelector("#uSubmit");
      const setMsg = (t, ok) => { msg.textContent = t; msg.style.display = "block"; msg.style.color = ok ? "#059669" : "#dc2626"; };
      eye.addEventListener("click", () => {
        const show = p1.type === "password";
        p1.type = show ? "text" : "password";
        eye.textContent = show ? "Tutup" : "Lihat";
      });
      const to = ov.querySelector("#uToOff");
      if (to) to.addEventListener("click", () => { mode = "offline"; renderForm(); });

      ov.querySelector("#uAuthForm").addEventListener("submit", async e => {
        e.preventDefault();
        msg.style.display = "none";
        if (mode === "offline") {
          if (sha256((p1.value || "").trim()) === OFFLINE_HASH) {
            try { localStorage.setItem(OFFLINE_KEY, OFFLINE_HASH); } catch {}
            unlockPageVeil();
          } else setMsg("Kata sandi lokal salah.", false);
          return;
        }
        const email = (ov.querySelector("#uEmail").value || "").trim();
        const pass = p1.value || "";
        btn.disabled = true; btn.textContent = "Memproses...";
        try {
          if (!sbClient) {
            const sdk = await loadSupabaseSdk();
            sbClient = sdk.createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: true, autoRefreshToken: true } });
          }
          const { data, error } = await sbClient.auth.signInWithPassword({ email, password: pass });
          if (error) {
            setMsg("Email atau kata sandi salah.", false);
            btn.disabled = false; btn.textContent = "Masuk";
            return;
          }
          curUser = data.user;
          ensureLocalBelongsToUser(curUser.id, curUser.email);
          await pullAndMerge(); subscribeRealtime(); notify(); unlockPageVeil();
        } catch (err) {
          setMsg("Gagal terhubung ke server akun: " + (err.message || "cek internet"), false);
          btn.disabled = false; btn.textContent = "Masuk";
        }
      });
    }

    renderForm();
    document.body.appendChild(ov);
  }

  async function signOutAndLock() {
    try { localStorage.removeItem(OFFLINE_KEY); } catch {}
    clearAccountLocalCaches();
    if (sbClient) {
      try { await sbClient.auth.signOut(); } catch {}
      if (realtimeChan) { sbClient.removeChannel(realtimeChan); realtimeChan = null; }
    }
    curUser = null;
    notify();
    mountLoginOverlay(isLocalFile);
  }

  async function init() {
    if (isLocalFile) {
      unlockPageVeil();
      try {
        const sdk = await loadSupabaseSdk();
        sbClient = sdk.createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: true, autoRefreshToken: true } });
        const { data } = await sbClient.auth.getSession();
        curUser = data?.session?.user || null;
        if (curUser) { await pullAndMerge(); subscribeRealtime(); }
      } catch {}
      notify();
      return;
    }
    try {
      const sdk = await loadSupabaseSdk();
      sbClient = sdk.createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: true, autoRefreshToken: true } });
      const { data } = await sbClient.auth.getSession();
      curUser = data?.session?.user || null;
      sbClient.auth.onAuthStateChange((_ev, session) => {
        curUser = session?.user || null;
        if (curUser) { unlockPageVeil(); pullAndMerge().then(() => subscribeRealtime()); }
        notify();
      });
      if (curUser) {
        unlockPageVeil();
        await pullAndMerge();
        subscribeRealtime();
      } else {
        mountLoginOverlay(false);
      }
      notify();
    } catch {
      mountLoginOverlay(true);
    }
  }

  window.SKB_STAT_IS_MASTER = () => {
    if (isLocalFile) return true;
    const em = (curUser && curUser.email) || (function () { try { return localStorage.getItem(LAST_EMAIL_KEY) || ""; } catch { return ""; } })();
    return em.toLowerCase() === MASTER_EMAIL;
  };
  window.SKB_STAT_LOCK_PORTAL = signOutAndLock;
  window.SKB_STAT_CLOUD = {
    init, pushNow, pullAndMerge, schedulePush,
    signOut: signOutAndLock,
    getUser: () => curUser,
    getConfig: () => ({ url: SUPABASE_URL, anonKey: SUPABASE_KEY, table: SUPABASE_TABLE, tableReady }),
    onChange: fn => { listeners.add(fn); return () => listeners.delete(fn); }
  };

  init();
})();
