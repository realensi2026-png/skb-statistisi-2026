// Kertas Buram Digital (Floating CAT BKN Scratchpad — Mouse & Touch Ready, 100% Offline)
(function () {
  if (window.__SKB_SCRATCHPAD_MOUNTED) return;
  window.__SKB_SCRATCHPAD_MOUNTED = true;

  window.addEventListener("DOMContentLoaded", () => {
    const btn = document.createElement("button");
    btn.id = "skbScratchFab";
    btn.type = "button";
    btn.title = "Buka Kertas Buram Digital (Coret-Coret Hitung Manual)";
    btn.innerHTML = "✏️ <span>Buram</span>";
    btn.style.cssText = "position:fixed;right:14px;bottom:74px;z-index:45;display:inline-flex;align-items:center;gap:5px;padding:9px 13px;border-radius:999px;background:#0d9488;color:#fff;font-weight:700;font-size:12px;box-shadow:0 6px 18px rgba(13,148,136,0.35);border:1.5px solid rgba(255,255,255,0.25);cursor:pointer;font-family:system-ui,sans-serif;";
    document.body.appendChild(btn);

    const panel = document.createElement("div");
    panel.id = "skbScratchModal";
    panel.style.cssText = "display:none;position:fixed;inset:0;z-index:60;background:rgba(0,0,0,0.45);backdrop-filter:blur(2px);align-items:flex-end;justify-content:center;padding:12px;";
    panel.innerHTML = `
      <div style="width:100%;max-width:680px;background:var(--surface,#fff);color:var(--ink,#0f172a);border:1px solid var(--border,#e5e7eb);border-radius:20px;overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,0.3);display:flex;flex-direction:column;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;padding:10px 14px;border-bottom:1px solid var(--border,#e5e7eb);background:var(--surface-2,#f1f5f9);">
          <div style="font-weight:800;font-size:13px;">✏️ Kertas Buram Digital CAT BKN <span style="font-weight:500;font-size:11px;opacity:0.7;">(Coret pakai mouse/jari)</span></div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <button data-spcol="#0f172a" type="button" style="width:22px;height:22px;border-radius:999px;background:#0f172a;border:2px solid #0d9488;cursor:pointer;" title="Hitam"></button>
            <button data-spcol="#0d9488" type="button" style="width:22px;height:22px;border-radius:999px;background:#0d9488;border:2px solid transparent;cursor:pointer;" title="Teal"></button>
            <button data-spcol="#dc2626" type="button" style="width:22px;height:22px;border-radius:999px;background:#dc2626;border:2px solid transparent;cursor:pointer;" title="Merah"></button>
            <button id="spUndoBtn" type="button" style="padding:4px 9px;border-radius:8px;border:1px solid var(--border,#cbd5e1);background:var(--surface,#fff);font-size:11px;font-weight:700;cursor:pointer;">↩ Undo</button>
            <button id="spClearBtn" type="button" style="padding:4px 9px;border-radius:8px;border:1px solid rgba(220,38,38,0.4);color:#dc2626;background:var(--surface,#fff);font-size:11px;font-weight:700;cursor:pointer;">Bersihkan</button>
            <button id="spCloseBtn" type="button" style="padding:4px 10px;border-radius:8px;background:#0d9488;color:#fff;border:none;font-size:11px;font-weight:700;cursor:pointer;">Tutup</button>
          </div>
        </div>
        <div style="position:relative;background:#fffef8;background-image:radial-gradient(#cbd5e1 1px,transparent 1px);background-size:18px 18px;touch-action:none;">
          <canvas id="skbScratchCanvas" style="display:block;width:100%;height:340px;cursor:crosshair;touch-action:none;"></canvas>
        </div>
      </div>`;
    document.body.appendChild(panel);

    const canvas = panel.querySelector("#skbScratchCanvas");
    const ctx = canvas.getContext("2d");
    let penColor = "#0f172a";
    let drawing = false;
    let strokes = [];
    let curStroke = [];

    function resizeCanvas() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(300, Math.floor(rect.width * dpr));
      canvas.height = Math.floor(340 * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      redraw();
    }

    function redraw() {
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, 340);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (const st of strokes) {
        if (st.pts.length < 2) continue;
        ctx.strokeStyle = st.color;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(st.pts[0].x, st.pts[0].y);
        for (let i = 1; i < st.pts.length; i++) ctx.lineTo(st.pts[i].x, st.pts[i].y);
        ctx.stroke();
      }
    }

    function getPt(e) {
      const rect = canvas.getBoundingClientRect();
      const src = e.touches && e.touches[0] ? e.touches[0] : e;
      return { x: src.clientX - rect.left, y: src.clientY - rect.top };
    }

    function startDraw(e) {
      e.preventDefault();
      drawing = true;
      const pt = getPt(e);
      curStroke = { color: penColor, pts: [pt] };
      strokes.push(curStroke);
    }
    function moveDraw(e) {
      if (!drawing) return;
      e.preventDefault();
      const pt = getPt(e);
      curStroke.pts.push(pt);
      const pts = curStroke.pts;
      if (pts.length >= 2) {
        ctx.strokeStyle = curStroke.color;
        ctx.lineWidth = 2.6;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(pts[pts.length - 2].x, pts[pts.length - 2].y);
        ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
        ctx.stroke();
      }
    }
    function endDraw() { drawing = false; }

    canvas.addEventListener("mousedown", startDraw);
    canvas.addEventListener("mousemove", moveDraw);
    window.addEventListener("mouseup", endDraw);
    canvas.addEventListener("touchstart", startDraw, { passive: false });
    canvas.addEventListener("touchmove", moveDraw, { passive: false });
    window.addEventListener("touchend", endDraw);

    panel.querySelectorAll("[data-spcol]").forEach(b => b.addEventListener("click", () => {
      penColor = b.dataset.spcol;
      panel.querySelectorAll("[data-spcol]").forEach(x => { x.style.borderColor = x === b ? "#0d9488" : "transparent"; });
    }));
    panel.querySelector("#spUndoBtn").addEventListener("click", () => { strokes.pop(); redraw(); });
    panel.querySelector("#spClearBtn").addEventListener("click", () => { strokes = []; redraw(); });
    panel.querySelector("#spCloseBtn").addEventListener("click", () => { panel.style.display = "none"; });
    panel.addEventListener("click", e => { if (e.target === panel) panel.style.display = "none"; });
    btn.addEventListener("click", () => {
      panel.style.display = "flex";
      requestAnimationFrame(resizeCanvas);
    });
    window.addEventListener("resize", () => { if (panel.style.display === "flex") resizeCanvas(); });
  });
})();
