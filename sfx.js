// SKB Statistisi Ahli Pertama 2026 — Offline Web Audio Sound FX + Soft Rain Deep-Focus Engine
(function () {
  const MUTE_KEY = "skb_stat_sfx_muted";
  let ctx = null;
  let rainNode = null;
  let rainGain = null;
  let rainActive = false;

  function isMuted() {
    try { return localStorage.getItem(MUTE_KEY) === "1"; } catch { return false; }
  }
  function setMuted(val) {
    try { localStorage.setItem(MUTE_KEY, val ? "1" : "0"); } catch {}
  }
  function getCtx(ignoreMute) {
    if (!ignoreMute && isMuted()) return null;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!ctx) ctx = new AC();
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      return ctx;
    } catch { return null; }
  }
  function toggle() {
    const next = !isMuted();
    setMuted(next);
    if (!next) tone(660, 0.08, "sine", 0.07);
    return next;
  }
  function tone(freq, dur, type, vol, delay) {
    const c = getCtx(false);
    if (!c) return;
    try {
      const t0 = c.currentTime + (delay || 0);
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type || "sine";
      osc.frequency.setValueAtTime(freq, t0);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(vol || 0.08, t0 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    } catch {}
  }

  function startRain() {
    const c = getCtx(true);
    if (!c || rainActive) return;
    try {
      const bufSize = c.sampleRate * 2;
      const buf = c.createBuffer(1, bufSize, c.sampleRate);
      const data = buf.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= 2.8;
      }
      const src = c.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      const filter = c.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 620;
      const gain = c.createGain();
      gain.gain.setValueAtTime(0.0001, c.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.055, c.currentTime + 0.6);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(c.destination);
      src.start();
      rainNode = src;
      rainGain = gain;
      rainActive = true;
    } catch {}
  }

  function stopRain() {
    if (!rainActive) return;
    try {
      if (rainGain && ctx) rainGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.25);
      const n = rainNode;
      setTimeout(() => { try { if (n) n.stop(); } catch {} }, 280);
    } catch {}
    rainNode = null;
    rainGain = null;
    rainActive = false;
  }

  window.SKB_STAT_SFX = {
    isMuted,
    toggle,
    isRainOn() { return rainActive; },
    toggleRain() { if (rainActive) stopRain(); else startRain(); return rainActive; },
    ok() { tone(587.3, 0.10, "sine", 0.07, 0); tone(880, 0.14, "sine", 0.07, 0.07); },
    combo(n) {
      const base = 523.3 * Math.pow(1.06, Math.min(10, Math.max(0, (n || 1) - 1)));
      tone(base, 0.09, "sine", 0.07, 0);
      tone(base * 1.25, 0.13, "sine", 0.075, 0.065);
    },
    bad() { tone(220, 0.14, "triangle", 0.08, 0); tone(185, 0.16, "triangle", 0.07, 0.09); },
    warn60() { tone(784, 0.09, "sine", 0.08, 0); tone(784, 0.12, "sine", 0.08, 0.13); },
    fanfare() { tone(523.3, 0.11, "sine", 0.07, 0); tone(659.3, 0.11, "sine", 0.07, 0.09); tone(784, 0.18, "sine", 0.08, 0.18); }
  };
})();
