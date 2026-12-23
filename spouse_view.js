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
  <h3>${esc(u.first)}</h3>
  <dl class="feat">${r.features.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>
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
    const W = 1080, H = 1500, c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d");
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#FBF5EC"); g.addColorStop(1, "#F1E2CB"); x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.strokeStyle = "#C9A36B"; x.lineWidth = 4; x.strokeRect(40, 40, W - 80, H - 80);
    const ff = 'Georgia,"Songti SC","Noto Serif CJK SC",serif'; x.textAlign = "center";
    let svg = window.SpousePortrait.svg(r.spec);
    if (!/^\s*<svg[^>]*xmlns=/.test(svg)) svg = svg.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');   // a second xmlns is an XML error that Safari refuses
    svg = svg.replace("<svg", '<svg width="600" height="720"');   // Safari needs an explicit size to draw an SVG picture
    const img = new Image();
    img.onload = () => {
      const pw = 560, ph = pw * 1.2, px = (W - pw) / 2, py = 150;
      x.save(); x.beginPath(); x.roundRect ? x.roundRect(px, py, pw, ph, [280, 280, 24, 24]) : x.rect(px, py, pw, ph); x.clip(); x.drawImage(img, px, py, pw, ph); x.restore();
      x.strokeStyle = "#C9A36B"; x.lineWidth = 4; x.beginPath(); x.roundRect ? x.roundRect(px, py, pw, ph, [280, 280, 24, 24]) : x.rect(px, py, pw, ph); x.stroke();
      x.fillStyle = "#8A7566"; x.font = `28px ${ff}`; x.fillText(r.ui.eyebrow.toUpperCase(), W / 2, 110);
      x.fillStyle = "#4A3427"; x.font = `66px ${ff}`; x.fillText(r.title, W / 2, py + ph + 100);
      x.fillStyle = "#8A7566"; x.font = `italic 28px ${ff}`; x.fillText(r.ui.art, W / 2, py + ph + 150);
      x.fillStyle = "#C9707F"; x.font = `italic 30px ${ff}`; x.fillText(r.blessing.length > 60 ? r.blessing.slice(0, r.blessing.indexOf(",") > 0 ? r.blessing.indexOf(",") + 1 : 60) : r.blessing, W / 2, H - 150);
      x.fillStyle = "#8A7566"; x.font = `26px ${ff}`; x.fillText("@springtime_daisies", W / 2, H - 90);
      window.SaveImage(c, "springtime-future-spouse.png");
    };
    img.onerror = () => alert(/^zh/i.test(document.documentElement.lang || "") ? "无法生成图片，请截图保存。" : "Couldn't make the picture. Please take a screenshot instead.");
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  function mount(root, r, opt) { const b = root.querySelector(".cx.sx .cxbtn"); if (b) b.onclick = () => share(r, opt); }
  window.SpouseView = { html, mount };
})();
