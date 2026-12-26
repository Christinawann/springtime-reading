/* Builds the 2027 Year Reading as a real A4 PDF file inside the browser (no print dialog, so it looks the same on iPhone, Android and desktop).
   Each page is drawn on a canvas (browser fonts, so Chinese works), saved as JPEG, and packed into a minimal PDF.
   YearPdf.make(reading, {lang}, onProgress) -> Promise<Blob>.  Needs the card pictures (<id>.jpg) and logo.png next to it. */
(function () {
  "use strict";
  const W = 1240, H = 1754, M = 100, CW = W - 2 * M;           // A4 at 150 dpi
  const SERIF = 'Georgia,"Noto Serif SC","Songti SC","Source Han Serif SC","PingFang SC","Times New Roman",serif';
  const INK = "#4A3427", MUTE = "#8A7566", GOLD = "#C9A36B", ROSE = "#C9707F", BRN = "#8C6A4A", PAPER = "#FFFDF9", PURP = "#6E4F80";
  let K = 1;
  const font = (px, w, it) => `${it ? "italic " : ""}${w || 400} ${Math.round(px * K)}px ${SERIF}`;
  const CJK = /[\u3000-\u9fff\uff00-\uffef]/, NOSTART = "\uff0c\u3002\uff01\uff1f\uff1b\uff1a\u3001\uff09\u300b\u201d\u300d\u300f%,.!?;:)";

  function loadImg(src) { return new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; }); }
  function tokens(segs) {
    const out = [];
    segs.forEach((s) => { const m = String(s.t).match(/[\u3000-\u9fff\uff00-\uffef]|[^\s\u3000-\u9fff\uff00-\uffef]+|\s+/g) || []; m.forEach((t) => out.push({ s: t, f: s.f, c: s.c })); });
    return out;
  }

  class Page {
    constructor(ctx) { this.c = ctx; this.x = M; this.w = CW; this.y = 0; this.dry = false; }
    wrap(segs, maxW) {                                       // -> array of lines, each an array of tokens with widths
      const c = this.c, lines = [[]]; let cur = 0;
      tokens(segs).forEach((tk) => {
        c.font = tk.f; tk.w = c.measureText(tk.s).width; const sp = /^\s+$/.test(tk.s);
        if (sp && cur === 0) return;
        if (cur + tk.w > maxW && !sp && cur > 0 && !(NOSTART.includes(tk.s) && tk.w < 40)) { lines.push([]); cur = 0; }
        lines[lines.length - 1].push(tk); cur += tk.w;
      });
      return lines;
    }
    rich(segs, o) {                                          // segs: [{t, b?, it?, c?}]
      o = Object.assign({ size: 24, lh: 1.5, color: INK, gap: 0, align: "left" }, o);
      const sg = segs.map((s) => ({ t: s.t, f: font(s.size || o.size, s.b ? 700 : o.w || 400, s.it || o.it), c: s.c || o.color }));
      const lines = this.wrap(sg, this.w), lh = Math.round(o.size * K * o.lh), c = this.c;
      if (!this.dry) lines.forEach((ln, i) => {
        while (ln.length && /^\s+$/.test(ln[ln.length - 1].s)) ln.pop();
        const tw = ln.reduce((a, t) => a + t.w, 0); let x = o.align === "center" ? this.x + (this.w - tw) / 2 : this.x;
        ln.forEach((t) => { c.font = t.f; c.fillStyle = t.c; c.textBaseline = "alphabetic"; c.textAlign = "left"; c.fillText(t.s, x, this.y + i * lh + o.size * K * 1.02); x += t.w; });
      });
      this.y += lines.length * lh + o.gap;
    }
    text(t, o) { this.rich([{ t }], o); }
    gap(n) { this.y += n; }
    box(o, fn) {
      const pad = o.pad || 26, px = this.x, pw = this.w, y0 = this.y, d = this.dry;
      this.dry = true; this.x = px + pad; this.w = pw - 2 * pad; this.y = y0 + pad; fn.call(this); const h = this.y - y0 + pad;
      this.dry = d; if (!d) rr(this.c, px, y0, pw, h, o.r || 18, o.bg, o.line);
      this.x = px + pad; this.w = pw - 2 * pad; this.y = y0 + pad; fn.call(this);
      this.x = px; this.w = pw; this.y = y0 + h + (o.gap || 0); return h;
    }
    swatches(label, list, label2, list2) {                   // coloured dots with names, on one line
      const c = this.c; if (this.dry) { this.y += 44 * K; return; }
      let x = this.x; const y = this.y + 22;
      const put = (l, arr) => {
        c.font = font(23, 700); c.fillStyle = INK; c.textAlign = "left"; c.textBaseline = "middle"; c.fillText(l, x, y); x += c.measureText(l).width + 16;
        arr.forEach((s) => { c.beginPath(); c.arc(x + 15, y, 15, 0, 7); c.fillStyle = s.hex; c.fill(); c.lineWidth = 2; c.strokeStyle = "rgba(74,52,39,.35)"; c.stroke(); x += 38; c.font = font(23); c.fillStyle = INK; c.fillText(s.name, x, y); x += c.measureText(s.name).width + 22; });
      };
      put(label, list); if (list2 && list2.length) { x += 8; put(label2, list2); }
      this.y += 44 * K;
    }
  }
  function rr(c, x, y, w, h, r, fill, line) {
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); } if (line) { c.lineWidth = 2; c.strokeStyle = line; c.stroke(); }
  }
  function hline(c, x, y, w, col, lw) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.lineWidth = lw || 2; c.strokeStyle = col; c.stroke(); }

  function frame(P, u, n, N) {                               // paper, border, running header and footer
    const c = P.c; c.fillStyle = PAPER; c.fillRect(0, 0, W, H); rr(c, 38, 38, W - 76, H - 76, 22, null, GOLD);
    c.font = font(19, 400); c.fillStyle = ROSE; c.textAlign = "center"; c.textBaseline = "alphabetic";
    c.fillText(("Springtime Daisies \u00b7 " + u.title).toUpperCase().split("").join(u.title.match(CJK) ? "" : "\u200A"), W / 2, 96); hline(c, M, 116, CW, GOLD);
    hline(c, M, H - 104, CW, "rgba(201,163,107,.6)", 2); c.font = font(20); c.fillStyle = MUTE; c.textAlign = "left"; c.fillText("Springtime Daisies \u00b7 2027", M, H - 66); c.textAlign = "right"; c.fillText(n + " / " + N, W - M, H - 66);
    P.x = M; P.w = CW; P.y = 160;
  }
  const body = (P, t, o) => P.text(t, Object.assign({ size: 24, lh: 1.5, gap: 12 }, o));
  const h3 = (P, t) => { P.gap(8); P.text(t, { size: 24, w: 700, color: BRN, gap: 6 }); };

  async function make(r, opt, onProgress) {
    const z = r.lang === "z" || (opt && opt.lang === "z"), u = r.ui, N = 16, jpgs = [];
    const logo = await loadImg("logo.png"), cards = await Promise.all(r.months.map((m) => loadImg(m.card.id + ".jpg")));
    const cv = document.createElement("canvas"); cv.width = W; cv.height = H; const ctx = cv.getContext("2d"), P = new Page(ctx), maxY = [];
    const done = async (n) => { maxY.push(P.y); jpgs.push(await new Promise((res) => cv.toBlob((b) => b.arrayBuffer().then((a) => res(new Uint8Array(a))), "image/jpeg", 0.9))); if (onProgress) onProgress(n, N); await new Promise((q) => setTimeout(q, 0)); };
    const bd = r.born || {};

    // 1 cover
    frame(P, u, 1, N); P.y = 250; if (logo) { const hh = 250, ww = (logo.width / logo.height) * hh; ctx.drawImage(logo, (W - ww) / 2, P.y, ww, hh); } P.y += 290;
    P.text(u.eyebrow.toUpperCase(), { size: 22, color: ROSE, align: "center", gap: 26 }); P.text(u.title, { size: 64, lh: 1.25, align: "center", gap: 18 }); P.text(u.coverSub, { size: 26, color: MUTE, align: "center", gap: 60 });
    const cells = [[u.born, (bd.date || "") + (bd.time ? " " + bd.time : "")], [u.placeL, bd.place || ""], [u.status, r.married ? u.married : u.single], [u.dmH, r.chart.dm]], cw = (CW - 24) / 2;
    cells.forEach((cl, i) => { const x = M + (i % 2) * (cw + 24), y = P.y + Math.floor(i / 2) * 128; rr(ctx, x, y, cw, 108, 18, null, GOLD); ctx.textAlign = "center"; ctx.font = font(20); ctx.fillStyle = MUTE; ctx.fillText(cl[0], x + cw / 2, y + 38); ctx.font = font(28, 600); ctx.fillStyle = INK; ctx.fillText(cl[1], x + cw / 2, y + 80); });
    await done(1);

    // 2 chart
    K = 1.1; frame(P, u, 2, N); P.text(u.chartH, { size: 40, color: BRN, gap: 12 }); hline(ctx, M, P.y - 4, CW, "rgba(201,163,107,.5)"); P.gap(16);
    const pw = (CW - 3 * 18) / 4; r.chart.pillars.forEach((p, i) => { const x = M + i * (pw + 18); rr(ctx, x, P.y, pw, 150, 18, null, GOLD); ctx.textAlign = "center"; ctx.font = font(20); ctx.fillStyle = MUTE; ctx.fillText(p[0], x + pw / 2, P.y + 38); ctx.font = font(60); ctx.fillStyle = INK; ctx.fillText(p[1], x + pw / 2, P.y + 110); }); P.gap(176);
    h3(P, u.dmH + " \u00b7 " + r.chart.dm); body(P, r.chart.dmText);
    h3(P, u.elemH); const mx = Math.max(1, ...r.chart.elements.map((e) => e[1]));
    r.chart.elements.forEach((e) => { const y = P.y + 18; ctx.textAlign = "left"; ctx.font = font(23); ctx.fillStyle = INK; ctx.fillText(e[0], M, y + 8); rr(ctx, M + 150, y - 8, CW - 230, 18, 9, "rgba(201,163,107,.25)"); if (e[1]) { const g = ctx.createLinearGradient(M + 150, 0, M + CW - 80, 0); g.addColorStop(0, GOLD); g.addColorStop(1, ROSE); rr(ctx, M + 150, y - 8, Math.max(18, ((CW - 230) * e[1]) / mx), 18, 9, g); } ctx.textAlign = "right"; ctx.fillStyle = MUTE; ctx.fillText(String(e[1]), M + CW, y + 8); P.y += 40; });
    P.gap(6); r.chart.missing.forEach((m) => body(P, m, { size: 21, color: MUTE, gap: 8 }));
    h3(P, u.strengthH); body(P, r.chart.strengthText);
    h3(P, u.balYearH); body(P, r.chart.balance.text); P.swatches(u.luckyYearH + ":", r.chart.balance.colours, u.avoidH + ":", r.chart.balance.avoid); P.gap(8); body(P, r.chart.balance.tip, { size: 20, color: MUTE });
    if (r.chart.method) body(P, r.chart.method, { size: 20, color: MUTE });
    await done(2);

    // 3 overview
    K = 1.08; frame(P, u, 3, N); P.text(u.ovH, { size: 40, color: BRN, gap: 8 }); hline(ctx, M, P.y, CW, "rgba(201,163,107,.5)"); P.gap(14); P.text(u.ovSub, { size: 23, color: MUTE, align: "center", gap: 14 });
    body(P, r.overview.text); h3(P, u.loveYearH); body(P, r.overview.love); h3(P, u.zodH); body(P, r.overview.zodiac);
    h3(P, u.easeH); const by = P.y + 20, bh = 220, bw = (CW - 11 * 12) / 12;
    r.months.forEach((m, i) => { const x = M + i * (bw + 12), hh = (m.ease / 5) * bh, g = ctx.createLinearGradient(0, by + bh - hh, 0, by + bh); g.addColorStop(0, ROSE); g.addColorStop(1, GOLD); rr(ctx, x, by + bh - hh, bw, hh, 8, g); ctx.textAlign = "center"; ctx.font = font(19); ctx.fillStyle = MUTE; ctx.fillText(z ? String(m.m) : m.name.slice(0, 3), x + bw / 2, by + bh + 32); });
    P.y = by + bh + 70; const hw = (CW - 24) / 2, nm = (a) => a.map((k) => r.months[k - 1].name).join(z ? "\u3001" : ", ");
    [[u.bestH, nm(r.overview.best)], [u.toughH, nm(r.overview.tough)]].forEach((b, i) => { const x = M + i * (hw + 24); rr(ctx, x, P.y, hw, 130, 18, null, GOLD); ctx.textAlign = "left"; ctx.font = font(23, 700); ctx.fillStyle = INK; ctx.fillText(b[0], x + 24, P.y + 46); ctx.font = font(24); ctx.fillText(b[1], x + 24, P.y + 90); });
    await done(3);

    K = 1; // 4..15 months
    for (let k = 0; k < 12; k++) {
      const m = r.months[k], c = m.card, B = m.balance; K = 1.17; frame(P, u, 4 + k, N);
      ctx.textAlign = "left"; ctx.font = font(50); ctx.fillStyle = BRN; ctx.fillText(m.name, M, P.y + 42); const nw = ctx.measureText(m.name).width; ctx.font = font(22); ctx.fillStyle = MUTE; ctx.fillText("2027", M + nw + 14, P.y + 42);
      ctx.textAlign = "center"; ctx.font = font(24); ctx.fillStyle = MUTE; ctx.fillText(m.pillar + " \u00b7 " + m.animal + (z ? "\u6708" : " month"), W / 2 + 30, P.y + 40);
      ctx.textAlign = "right"; ctx.font = font(22); ctx.fillStyle = MUTE; ctx.fillText(m.easeLabel, W - M, P.y + 40); const lw = ctx.measureText(m.easeLabel).width;
      for (let d = 0; d < 5; d++) { ctx.beginPath(); ctx.arc(W - M - lw - 20 - (4 - d) * 26 - 9, P.y + 32, 9, 0, 7); if (d < m.ease) { ctx.fillStyle = ROSE; ctx.fill(); } else { ctx.lineWidth = 2; ctx.strokeStyle = ROSE; ctx.stroke(); } }
      P.y += 74; hline(ctx, M, P.y - 12, CW, "rgba(201,163,107,.6)"); P.text(m.theme, { size: 25, it: true, color: ROSE, gap: 6 }); body(P, m.open, { size: 23, lh: 1.45, gap: 14 });
      P.box({ bg: "rgba(242,224,191,.45)", pad: 22, gap: 16 }, function () {
        const ih = 188, iw = cards[k] ? (cards[k].width / cards[k].height) * ih : 110, y0 = this.y, x0 = this.x;
        if (!this.dry && cards[k]) { ctx.save(); ctx.translate(x0 + iw / 2, y0 + ih / 2); if (c.rev) ctx.rotate(Math.PI); ctx.drawImage(cards[k], -iw / 2, -ih / 2, iw, ih); ctx.restore(); }
        const sx = this.x, sw = this.w; this.x += iw + 24; this.w -= iw + 24; const ys = this.y;
        this.text(u.cardH + ": " + c.name + " (" + (c.rev ? u.rev : u.up) + ")", { size: 22, w: 700, gap: 6 }); this.text(c.general, { size: 21, lh: 1.4, gap: 6 });
        this.rich([{ t: (z ? "\u611f\u60c5" : "Love") + ": ", b: 1, c: BRN }, { t: c.love + " " }, { t: (z ? "\u5de5\u4f5c\u4e0e\u8d22\u8fd0" : "Work") + ": ", b: 1, c: BRN }, { t: c.work }], { size: 21, lh: 1.4 });
        this.x = sx; this.w = sw; this.y = Math.max(this.y, ys + ih);
      });
      P.box({ bg: "rgba(233,221,243,.35)", line: "rgba(140,106,158,.45)", pad: 22, gap: 12 }, function () {
        this.text(u.balH, { size: 22, w: 700, color: PURP, gap: 4 }); this.text(B.verdict, { size: 21, lh: 1.42, gap: 6 });
        this.rich([{ t: u.addH + " " + B.need + ": ", b: 1 }, { t: B.add[0] + "; " + B.add[1] + "." }], { size: 21, lh: 1.42, gap: 6 });
        if (B.ease) this.rich([{ t: u.easeH2 + ": ", b: 1 }, { t: B.ease }], { size: 21, lh: 1.42, gap: 6 });
        this.swatches(u.luckyH + ":", B.colours, u.avoidH + ":", B.avoid); this.text(B.tip, { size: 18, color: MUTE, lh: 1.4 });
      });
      const rows = [[r.married ? u.loveM : u.loveS, [{ t: m.love }]], [u.workH, [{ t: m.work }]], [u.bodyH, [{ t: m.body }]], [u.tryH + " / " + u.skipH, [{ t: u.tryH + ": ", b: 1 }, { t: m.tryIt + " " }, { t: u.skipH + ": ", b: 1 }, { t: m.skipIt }]], [u.goodH, [{ t: (m.good.join(z ? "\u3001" : ", ") || "\u2014") + "   " }, { t: u.slowH + ": ", b: 1 }, { t: m.slow.join(z ? "\u3001" : ", ") || "\u2014" }]]];
      rows.forEach((rw) => { hline(ctx, M, P.y, CW, "rgba(201,163,107,.35)", 1.5); P.gap(9); const y0 = P.y; ctx.textAlign = "left"; ctx.font = font(20, 700); ctx.fillStyle = BRN; const lab = P.wrap([{ t: rw[0], f: font(20, 700), c: BRN }], 215); lab.forEach((ln, i) => { let lx = M; ln.forEach((t) => { ctx.fillText(t.s, lx, y0 + 20 * K + i * 26 * K); lx += t.w; }); }); const sx = P.x, sw = P.w; P.x = M + 240; P.w = CW - 240; P.rich(rw[1], { size: 21, lh: 1.42, gap: 9 }); P.x = sx; P.w = sw; });
      P.text(u.shifts + ": " + (z ? `${m.m} \u6708 ${m.shift} \u65e5 ${m.shiftTime}` : `${m.name} ${m.shift}, ${m.shiftTime}`), { size: 18, color: MUTE });
      await done(4 + k);
    }

    K = 1; // 16 closing
    frame(P, u, 16, N); P.text(u.closeH, { size: 40, color: BRN, gap: 8 }); hline(ctx, M, P.y, CW, "rgba(201,163,107,.5)"); P.gap(24); P.text(r.close, { size: 30, lh: 1.75, gap: 40 });
    if (logo) { const hh = 190, ww = (logo.width / logo.height) * hh; ctx.drawImage(logo, (W - ww) / 2, P.y, ww, hh); P.y += hh + 30; } P.text(u.foot, { size: 20, color: MUTE, align: "center" });
    await done(16);
    return { blob: pdf(jpgs), maxY };
  }

  // minimal PDF: one JPEG per A4 page
  function pdf(jpgs) {
    const enc = new TextEncoder(), parts = [], offs = []; let len = 0;
    const put = (x) => { const b = typeof x === "string" ? enc.encode(x) : x; parts.push(b); len += b.length; };
    const obj = (n, body) => { offs[n] = len; put(`${n} 0 obj\n${body}\nendobj\n`); };
    put("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n"); const n = jpgs.length, kids = jpgs.map((_, i) => `${3 + i * 3} 0 R`).join(" ");
    obj(1, "<< /Type /Catalog /Pages 2 0 R >>"); obj(2, `<< /Type /Pages /Kids [${kids}] /Count ${n} >>`);
    jpgs.forEach((j, i) => {
      const p = 3 + i * 3, content = "q 595.28 0 0 841.89 0 0 cm /Im0 Do Q";
      obj(p, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 ${p + 2} 0 R >> >> /Contents ${p + 1} 0 R >>`);
      obj(p + 1, `<< /Length ${content.length} >>\nstream\n${content}\nendstream`);
      offs[p + 2] = len; put(`${p + 2} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${W} /Height ${H} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${j.length} >>\nstream\n`); put(j); put("\nendstream\nendobj\n");
    });
    const total = 3 + n * 3, xr = len; let t = `xref\n0 ${total}\n0000000000 65535 f \n`; for (let i = 1; i < total; i++) t += String(offs[i]).padStart(10, "0") + " 00000 n \n";
    put(t + `trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xr}\n%%EOF\n`);
    return new Blob(parts, { type: "application/pdf" });
  }
  function download(blob, name) {
    const url = URL.createObjectURL(blob), a = document.createElement("a"); a.href = url; a.download = name; a.rel = "noopener"; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }
  window.YearPdf = { make, download };
})();
