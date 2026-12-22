/* Weekly Fortune result view (needs compat_view.css, tarot_view.css, weekly_view.css).
   WeeklyView.html(r,{lang,logo,img}) -> markup;  WeeklyView.mount(root,r,{lang,logo,img}) -> animations, day picker, "save as image". */
(function () {
  "use strict";
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const L = {
    e: { eyebrow: "Your week", chart: "Your chart", days: "Day by day", tap: "Tap a day to read it", best: "Brightest days", care: "Take-it-easy days", topics: "Your week in…", over: "Overall", love: "Love", career: "Career", money: "Money", well: "Wellbeing", sug: "A gentle suggestion for the week", card: "Card of the week", rev: "Reversed ↻", up: "Upright", save: "Save as image", week: "Week energy",
      bless: "May your week unfold gently and bright - Springtime Daisies", moreH: "Want a closer look at your week?", moreP: "Find out more details about your timing, your best days to act and what the stars have in store. Say hello to us on Instagram and we will be glad to tell you more.", moreB: "Contact us @springtime_daisies" },
    z: { eyebrow: "你的这一周", chart: "你的命盘", days: "逐日一览", tap: "点一下某一天查看详情", best: "最亮的日子", care: "宜放慢的日子", topics: "这一周的…", over: "总体", love: "爱情", career: "事业", money: "财运", well: "身心", sug: "本周小建议", card: "本周塔罗牌", rev: "逆位 ↻", up: "正位", save: "保存为图片", week: "本周能量",
      bless: "愿你的这一周温柔而明亮 - Springtime Daisies", moreH: "想更仔细地看看你的这一周吗？", moreP: "想知道更多关于时机、最佳行动日与星象的安排？欢迎到 Instagram 和我们打个招呼，我们很乐意为你详细解答。", moreB: "联系我们 @springtime_daisies" },
  };
  const short = (lab) => { const p = String(lab).trim().split(/\s+/); return /[周星]/.test(lab) ? { wd: p[p.length - 1], dn: (p[0] || "").replace(/^\d+月/, "") } : { wd: p[0], dn: p[1] || "" }; };
  const byKey = (w, k) => (w.sections.find((s) => s.key === k) || {}).body || "";
  function html(r, opt) {
    const T = L[(opt && opt.lang) === "z" ? "z" : "e"], w = r.week, logo = (opt && opt.logo) || "logo.png", R = 2 * Math.PI * 64;
    const sp = String(r.sub).split(" · "), range = sp[1] || "", img = (opt && opt.img) || encodeURIComponent(w.card.id) + ".jpg";
    const topic = (cls, ic, name, k) => `<div class="topic ${cls}"><span class="ti">${ic}</span><div><h4>${esc(name)}</h4><p>${esc(byKey(w, k))}</p></div></div>`;
    const bestIdx = w.days.findIndex((d) => w.best.includes(d.label)), sel = bestIdx < 0 ? 0 : bestIdx;
    return `<div class="cx wx">
  <div class="hero"><div class="eyebrow">${esc(T.eyebrow)}</div><div class="theme">${esc(w.theme)}</div><span class="range">${esc(range)}</span>
   <div class="gauge"><svg width="150" height="150" viewBox="0 0 150 150" aria-hidden="true"><defs><linearGradient id="cxw" x1="0" x2="1"><stop offset="0" stop-color="#C9A36B"/><stop offset="1" stop-color="#C9707F"/></linearGradient></defs><circle cx="75" cy="75" r="64" fill="none" stroke="rgba(201,163,107,.25)" stroke-width="10"/><circle class="cxarc" cx="75" cy="75" r="64" fill="none" stroke="url(#cxw)" stroke-width="10" stroke-linecap="round" stroke-dasharray="${R}" stroke-dashoffset="${R}" style="transition:stroke-dashoffset 1.4s cubic-bezier(.2,.8,.2,1)"/></svg><div class="n"><b class="cxcnt">${w.score}</b><span>${esc(T.week)}</span></div></div></div>
  <div class="ov" style="margin-top:14px;text-align:left"><b style="display:block;font-weight:400;font-size:12.5px;letter-spacing:3px;text-transform:uppercase;color:var(--mute);margin-bottom:3px">${esc(T.chart)}</b>${esc(r.intro)}</div>
  <h3>${esc(T.days)}</h3>
  <div class="days">${w.days.map((d, i) => { const s = short(d.label), b = w.best.includes(d.label), c = w.care.includes(d.label); return `<button type="button" class="d${c ? " care" : ""}" data-i="${i}" aria-pressed="${i === sel}">${b ? '<span class="mk">★</span>' : c ? '<span class="mk">☾</span>' : ""}<span class="col"><i data-h="${Math.max(6, d.score) * 0.88}"></i></span><span class="sc">${d.score}</span><span class="dn">${esc(s.dn)}</span><span class="wd">${esc(s.wd)}</span></button>`; }).join("")}</div>
  <div class="dnote" id="cxdn"></div>
  <div class="two" style="margin-top:12px"><div class="good"><h4>★ ${esc(T.best)}</h4>${esc(w.best.join(" · "))}</div><div class="grow"><h4>☾ ${esc(T.care)}</h4>${esc(w.care.join(" · "))}</div></div>
  <h3>${esc(T.topics)}</h3>
  ${topic("t-over", "✦", T.over, "overall")}${topic("t-love", "♥", T.love, "love")}${topic("t-career", "◆", T.career, "career")}${topic("t-money", "✿", T.money, "money")}${topic("t-well", "❀", T.well, "wellbeing")}
  <h3>${esc(T.sug)}</h3><div class="advice"><p style="margin:0">${esc(byKey(w, "advice"))}</p></div>
  <h3>${esc(T.card)}</h3><div class="wc"><div class="im"><img class="${w.card.rev ? "rv" : ""}" src="${esc(img)}" alt="${esc(w.card.name)}"></div><div><h4>${esc(w.card.name)}</h4><span class="chip">${w.card.rev ? T.rev : T.up}</span><p>${esc(w.card.text)}</p></div></div>
  <div class="bless"><img src="${esc(logo)}" alt=""><p>${esc(T.bless)}</p></div>
  <div class="more"><h4>${esc(T.moreH)}</h4><p>${esc(T.moreP)}</p><a href="https://instagram.com/springtime_daisies" target="_blank" rel="noopener">${esc(T.moreB)}</a></div>
  <div class="cta"><button class="cxbtn" type="button">${esc(T.save)}</button></div>
  <p class="cxnote">${esc(r.disclaimer)}</p></div>`;
  }
  function share(r, opt) {
    const T = L[(opt && opt.lang) === "z" ? "z" : "e"], w = r.week, W = 1080, H = 1350, c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d");
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#FBF5EC"); g.addColorStop(1, "#F1E2CB"); x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.strokeStyle = "#C9A36B"; x.lineWidth = 4; x.strokeRect(40, 40, W - 80, H - 80);
    const ink = "#4A3427", ff = 'Georgia,"Songti SC","Noto Serif CJK SC",serif'; x.textAlign = "center";
    const logo = new Image();
    const draw = (hasLogo) => {
      if (hasLogo) x.drawImage(logo, W / 2 - 70, 80, 140, 140 * logo.height / logo.width);
      x.fillStyle = "#8A7566"; x.font = `28px ${ff}`; x.fillText(T.eyebrow.toUpperCase(), W / 2, 290);
      x.fillStyle = ink; x.font = `58px ${ff}`; x.fillText(w.theme, W / 2, 370);
      x.fillStyle = "#8A7566"; x.font = `28px ${ff}`; x.fillText(String(r.sub).split(" · ")[1] || "", W / 2, 420);
      const gr = x.createLinearGradient(380, 0, 700, 0); gr.addColorStop(0, "#C9A36B"); gr.addColorStop(1, "#C9707F");
      x.lineWidth = 20; x.lineCap = "round"; x.strokeStyle = "rgba(201,163,107,.25)"; x.beginPath(); x.arc(W / 2, 580, 105, 0, 7); x.stroke();
      x.strokeStyle = gr; x.beginPath(); x.arc(W / 2, 580, 105, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * w.score / 100); x.stroke();
      x.fillStyle = ink; x.font = `84px ${ff}`; x.fillText(w.score, W / 2, 610);
      const bw = 90, gap = 22, x0 = (W - (7 * bw + 6 * gap)) / 2, base = 1010;
      w.days.forEach((d, i) => { const h = 280 * d.score / 100, bx = x0 + i * (bw + gap), care = w.care.includes(d.label); const bg = x.createLinearGradient(0, base - h, 0, base); bg.addColorStop(0, care ? "#D9C9BC" : "#C9707F"); bg.addColorStop(1, care ? "#B9A99A" : "#C9A36B"); x.fillStyle = bg; x.beginPath(); x.roundRect ? x.roundRect(bx, base - h, bw, h, 16) : x.rect(bx, base - h, bw, h); x.fill(); x.fillStyle = ink; x.font = `26px ${ff}`; x.fillText(d.score, bx + bw / 2, base - h - 12); const s = short(d.label); x.fillStyle = "#8A7566"; x.font = `24px ${ff}`; x.fillText(s.wd, bx + bw / 2, base + 38); });
      x.fillStyle = "#8C6A4A"; x.font = `30px ${ff}`; x.fillText("★ " + w.best.join(" · "), W / 2, 1120);
      x.fillStyle = "#C9707F"; x.font = `italic 28px ${ff}`; x.fillText(T.bless, W / 2, 1210);
      x.fillStyle = "#8A7566"; x.font = `24px ${ff}`; x.fillText("@springtime_daisies", W / 2, 1275);
      const a = document.createElement("a"); a.download = "springtime-weekly.png"; a.href = c.toDataURL("image/png"); document.body.appendChild(a); a.click(); a.remove();
    };
    logo.onload = () => draw(true); logo.onerror = () => draw(false); logo.src = (opt && opt.logo) || "logo.png";
  }
  function mount(root, r, opt) {
    const cx = root.querySelector(".cx.wx"); if (!cx) return; const w = r.week, R = 2 * Math.PI * 64, T = L[(opt && opt.lang) === "z" ? "z" : "e"];
    const note = cx.querySelector("#cxdn"), btns = cx.querySelectorAll(".d");
    const pick = (i) => { const d = w.days[i]; btns.forEach((b, j) => b.setAttribute("aria-pressed", j === i)); note.innerHTML = `<span class="big">${d.score}</span><b>${esc(d.label)}</b><p>${esc(d.note)}</p>`; };
    btns.forEach((b, i) => (b.onclick = () => pick(i)));
    const first = Array.prototype.findIndex.call(btns, (b) => b.getAttribute("aria-pressed") === "true"); pick(first < 0 ? 0 : first);
    requestAnimationFrame(() => setTimeout(() => {
      const arc = cx.querySelector(".cxarc"); if (arc) arc.style.strokeDashoffset = R * (1 - w.score / 100);
      cx.querySelectorAll(".col i").forEach((i) => { i.style.height = i.dataset.h + "px"; });
      const c = cx.querySelector(".cxcnt"), t0 = performance.now();
      (function tick(t) { const k = Math.min(1, (t - t0) / 1300); c.textContent = Math.round(w.score * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); })(t0);
    }, 60));
    const b = cx.querySelector(".cxbtn"); if (b) b.onclick = () => share(r, opt);
  }
  window.WeeklyView = { html, mount };
})();
