/* "My Future Spouse" result. SpouseView.html(r,{lang,logo}) -> markup;  SpouseView.mount(root,r,{logo}) -> "save portrait as image".
   r comes from the reading engine (server for the web shop, spouse_engine.js on the phone link / kiosk): all words are in r.ui and r.*,
   the portrait is drawn here from r.spec (spouse_portrait.js). */
(function () {
  "use strict";
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function html(r, opt) {
    const u = r.ui, logo = (opt && opt.logo) || "logo.png", svg = window.SpousePortrait.svg(r.spec);
    return `<div class="cx sx">
  <div class="hero"><div class="eyebrow">${esc(u.eyebrow)}</div>
   <div class="arch">${svg}</div><div class="art">${esc(u.art)}</div>
   <div class="cname">${esc(r.title)}</div>
   <div class="mix"><span class="chip">${esc(u.palace)} ${esc(r.palace)}</span><span class="chip">${esc(u.hour)} ${esc(r.hour)}</span></div>
   <div class="ov"><b>${esc(u.glance)}</b>${esc(r.glance)}</div></div>
  ${r.hello ? `<div class="advice"><p style="margin:0;font-size:17px">${esc(r.hello)}</p></div><div class="mix" style="margin-top:8px">${(r.chips || []).map((c) => `<span class="chip">${esc(c)}</span>`).join("")}</div>${r.hourNote ? `<p class="cxnote" style="text-align:left">${esc(r.hourNote)}</p>` : ""}` : ""}
  <h3>${esc(u.first)}</h3>
  <dl class="feat">${r.features.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>
  ${r.luckyLine ? `<div class="star" style="margin-top:12px"><span class="ti">✦</span><div>${esc(r.luckyLine)}</div></div>` : ""}
  <details class="why"><summary>${esc(u.how)}</summary><div class="para">${r.why.map(([k, t, b]) => `<p><span class="tag">${esc(k)}</span>${t ? esc(t) + " · " : ""}<em>${esc(b)}</em></p>`).join("")}<p style="font-size:13px;color:var(--mute)">${esc(u.howNote)}</p></div></details>
  <h3>${esc(u.who)}</h3>
  <div class="topic t-love"><span class="ti">♥</span><div><h4>${esc(u.temper)}</h4><p>${esc(r.temper)}</p></div></div>
  <div class="topic t-career"><span class="ti">◆</span><div><h4>${esc(u.world)}</h4><p>${esc(r.works)}</p></div></div>
  <div class="topic t-money"><span class="ti">✿</span><div><h4>${esc(u.meet)}</h4><p>${esc(r.meet)}</p></div></div>
  <h3>${esc(u.drawn)}</h3><div class="star"><span class="ti">✦</span><div>${esc(r.star)}</div></div>
  ${r.years.length ? `<h3>${esc(u.years)}</h3><div class="yrs">${r.years.map((y) => `<div class="yr${y.good ? "" : " dim"}"><b>${y.y}</b><span>${esc(y.t)}<small>${esc(y.s)}</small></span></div>`).join("")}</div>` : ""}
  <h3>${esc(u.attract)}</h3><div class="advice"><p style="margin:0">${esc(r.attract)}</p></div>
  <h3>${esc(u.chart)}</h3><div class="chart">${r.pillars.map((p) => `<div class="pil"><span>${esc(p[0])}</span><b>${esc(p[1])}</b></div>`).join("")}</div>
  <p class="cxnote" style="margin-top:4px">${esc(r.method)}</p>
  <div class="cta"><button class="cxbtn" type="button">${esc(u.save)}</button></div>
  <div class="bless"><img src="${esc(logo)}" alt=""><p>${esc(r.blessing)}</p></div>
  <div class="more"><h4>${esc(u.moreH)}</h4><p>${esc(u.moreP)}</p><a href="https://instagram.com/springtime_daisies" target="_blank" rel="noopener">${esc(u.cta)}</a></div>
  <p class="cxnote">${esc(u.foot)}</p></div>`;
  }
  function share(r, opt) {
    const W = 1080, PAD = 100, TW = W - PAD * 2, ff = 'Georgia,"Songti SC","Noto Serif CJK SC","PingFang SC","Microsoft YaHei",serif', u = r.ui;
    let svg = window.SpousePortrait.svg(r.spec);
    if (!/^\s*<svg[^>]*xmlns=/.test(svg)) svg = svg.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');   // a second xmlns is an XML error that Safari refuses
    svg = svg.replace("<svg", '<svg width="600" height="720"');   // Safari needs an explicit size to draw an SVG picture
    const img = new Image();
    img.onerror = () => alert(/^zh/i.test(document.documentElement.lang || "") ? "无法生成图片，请截图保存。" : "Couldn't make the picture. Please take a screenshot instead.");
    img.onload = () => {
      // One layout routine, run twice: first to measure the height, then to paint.
      const layout = (x, paint, H) => {
        let y = 0;
        const wrap = (text, font, maxW) => { x.font = font; const out = []; let line = ""; for (const ch of String(text).split(/(\s+)/).flatMap((w) => (/[\u3400-\u9fff]/.test(w) ? [...w] : [w]))) { const t = line + ch; if (x.measureText(t).width > maxW && line.trim()) { out.push(line.trim()); line = ch.trimStart(); } else line = t; } if (line.trim()) out.push(line.trim()); return out; };
        const para = (text, size, color, o = {}) => { const font = `${o.italic ? "italic " : ""}${o.bold ? "bold " : ""}${size}px ${ff}`, lh = Math.round(size * 1.42), left = o.left ?? PAD, w = o.w ?? TW; const lines = wrap(text, font, w); lines.forEach((l, i) => { if (paint) { x.font = font; x.fillStyle = color; x.textAlign = o.center ? "center" : "left"; x.fillText(l, o.center ? W / 2 : left, y + size + i * lh); } }); y += lines.length * lh + (o.gap ?? 0); return lines.length; };
        const head = (t) => { y += 34; if (paint) { x.fillStyle = "#C9A36B"; x.fillRect(PAD, y + 12, 36, 3); } para(t.toUpperCase(), 25, "#8A7566", { left: PAD + 54, w: TW - 54, gap: 14 }); };
        if (paint) {
          const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#FBF5EC"); g.addColorStop(1, "#F1E2CB"); x.fillStyle = g; x.fillRect(0, 0, W, H);
          x.strokeStyle = "#C9A36B"; x.lineWidth = 4; x.strokeRect(40, 40, W - 80, H - 80);
        }
        y = 96; para(u.eyebrow.toUpperCase(), 28, "#8A7566", { center: true, gap: 22 });
        const pw = 440, ph = pw * 1.2, px = (W - pw) / 2, py = y;
        if (paint) {
          const rr = () => { x.beginPath(); x.roundRect ? x.roundRect(px, py, pw, ph, [pw / 2, pw / 2, 20, 20]) : x.rect(px, py, pw, ph); };
          x.save(); rr(); x.clip(); x.drawImage(img, px, py, pw, ph); x.restore(); x.strokeStyle = "#C9A36B"; x.lineWidth = 4; rr(); x.stroke();
        }
        y += ph + 24;
        para(r.title, 64, "#4A3427", { center: true, gap: 6 });
        para(`${u.palace} ${r.palace}   ·   ${u.hour} ${r.hour}`, 27, "#C9707F", { center: true, gap: 10 });
        para(u.art, 21, "#8A7566", { center: true, italic: true, left: PAD, w: TW, gap: 8 });
        head(u.glance); para(r.glance, 29, "#4A3427", { gap: 4 });
        head(u.first);
        r.features.forEach(([k, v]) => { const n = para(k, 25, "#C9707F", { bold: true, w: 160 }); y -= Math.round(25 * 1.42) * n; para(v, 27, "#4A3427", { left: PAD + 170, w: TW - 170, gap: 10 }); });
        head(u.who);
        [[u.temper, r.temper], [u.world, r.works], [u.meet, r.meet]].forEach(([k, v]) => { para(k, 25, "#C9707F", { bold: true }); para(v, 27, "#4A3427", { gap: 10 }); });
        head(u.drawn); para(r.star.split(". ").slice(0, 2).join(". ").replace(/\.?$/, "."), 27, "#4A3427", { gap: 4 });
        if (r.years.length) { head(u.years); r.years.forEach((yr) => { para(`${yr.y}  ·  ${yr.t}`, 27, yr.good ? "#4A3427" : "#8A7566", { gap: 4 }); }); }
        head(u.attract); para(r.attract, 29, "#4A3427", { gap: 4 });
        head(u.chart);
        const cw = (TW - 3 * 16) / 4; r.pillars.forEach((p, i) => { const cx = PAD + i * (cw + 16); if (paint) { x.fillStyle = "rgba(255,255,255,.6)"; x.strokeStyle = "#C9A36B"; x.lineWidth = 2; x.beginPath(); x.roundRect ? x.roundRect(cx, y, cw, 110, 16) : x.rect(cx, y, cw, 110); x.fill(); x.stroke(); x.textAlign = "center"; x.fillStyle = "#8A7566"; x.font = `20px ${ff}`; x.fillText(p[0].toUpperCase(), cx + cw / 2, y + 36); x.fillStyle = "#4A3427"; x.font = `40px ${ff}`; x.fillText(p[1], cx + cw / 2, y + 86); } });
        y += 110 + 40;
        para(r.blessing, 31, "#C9707F", { center: true, italic: true, gap: 14, left: PAD, w: TW });
        para("@springtime_daisies", 27, "#8A7566", { center: true, gap: 10 });
        para(u.foot, 19, "#8A7566", { center: true, left: PAD, w: TW, gap: 0 });
        return y + 80;
      };
      const probe = document.createElement("canvas").getContext("2d"); probe.canvas.width = W;
      const H = Math.ceil(layout(probe, false, 0)), c = document.createElement("canvas"); c.width = W; c.height = H;
      const x = c.getContext("2d"); layout(x, true, H);
      window.SaveImage(c, "springtime-future-spouse.png");
    };
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  function mount(root, r, opt) { const b = root.querySelector(".cx.sx .cxbtn"); if (b) b.onclick = () => share(r, opt); }
  window.SpouseView = { html, mount };
})();
