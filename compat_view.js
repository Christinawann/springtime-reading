/* Compatibility result view, shared by shop.html and index.html.
   CompatView.html(r, {lang}) -> markup;  CompatView.mount(rootElement, r, {lang, logo}) -> animations + "save as image".
   r = { title, sub, score, a, b, secMeters, meters:[{name,percent,note}], sections:[6], blessing } */
(function () {
  "use strict";
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const L = {
    e: { bazi: "BaZi", star: "Star signs", strength: "Your strengths", challenge: "Room to grow", star_t: "Star sign energy", bazi_t: "BaZi cross-reference", adv: "Gentle advice for you two", lucky: "Lucky notes", colour: "Lucky colour", number: "Lucky number", save: "Save as image",
      moreH: "Want to know more about your story?", moreP: "Find out more details about your connection, your timing and what the stars have in store. Say hello to us on Instagram and we will be glad to tell you more.", moreB: "Contact us @springtime_daisies" },
    z: { bazi: "八字", star: "星座", strength: "你们的优势", challenge: "可以成长的地方", star_t: "星座能量", bazi_t: "八字对照", adv: "给你们的小建议", lucky: "幸运提示", colour: "幸运色", number: "幸运数字", save: "保存为图片",
      moreH: "想更深入了解你们的故事吗？", moreP: "想知道更多关于你们缘分的细节、相处时机与星象的安排？欢迎到 Instagram 和我们打个招呼，我们很乐意为你详细解答。", moreB: "联系我们 @springtime_daisies" },
  };
  const ICONS = ["🔥", "✦", "∞"];
  const COL = [[/emerald|翠|绿/i, "#2E8B6E"], [/teal|青/i, "#2A8C8C"], [/red|红/i, "#D2433B"], [/orange|橙/i, "#EE8A2E"], [/cream|奶|米/i, "#F4E6C8"], [/coffee|brown|咖|棕/i, "#6F4A33"], [/moon|白/i, "#EFEAE0"], [/gold|金/i, "#D6AE55"], [/indigo|靛|蓝/i, "#3B4A8C"], [/black|黑/i, "#2B2B30"]];
  const colourOf = (n) => { for (const [r, h] of COL) if (r.test(n)) return h; return "#C9A36B"; };

  function parse(r) {
    const s = r.sections, ov = (s[2] ? s[2].body : "").split("\n"), nums = (ov[0].match(/\d+/g) || []).map(Number);
    const grab = (re) => { const l = ov.find((x) => re.test(x)); return l ? l.replace(re, "").trim() : ""; };
    const lucky = s[4] ? s[4].body : "";
    const colour = (lucky.split(/[:：]/)[1] || "").split(/\s{2,}|\u3000/)[0].trim(), number = (lucky.match(/(\d+)\s*$/) || [])[1] || "";
    const sp = (x) => { const p = String(x).split(" · "); const a = p[0].split(" "); return { em: a[0], nm: a.slice(1).join(" "), pil: p.slice(1).join(" · ") }; };
    return { total: Number(r.score) || nums[0] || 0, bazi: nums[1], west: nums.length >= 5 ? nums[3] : nums[2], headline: ov[1] || "", strengths: grab(/^(Strengths|优势)[:：]\s*/), challenges: grab(/^(Challenges|挑战)[:：]\s*/), A: sp(r.a), B: sp(r.b), colour, number, advice: (s[3] ? s[3].body : "").split("\n").filter(Boolean) };
  }
  function para(body) {
    return String(body).split("\n").map((l) => {
      const m = l.match(/^(You|They|你|TA)\s*[:：]/);
      if (m) return `<p><span class="tag">${esc(m[1])}</span>${esc(l.slice(m[0].length).trim())}</p>`;
      const m2 = l.match(/^([^:：]{2,34})[:：]\s*(.+)$/);
      if (m2 && /Day|Year|日|年/.test(m2[1])) return `<p><span class="tag">${esc(m2[1])}</span>${esc(m2[2])}</p>`;
      return `<p>${esc(l)}</p>`;
    }).join("");
  }
  function html(r, opt) {
    const T = L[(opt && opt.lang) === "z" ? "z" : "e"], p = parse(r), R = 2 * Math.PI * 78, logo = (opt && opt.logo) || "logo.png";
    return `<div class="cx">
  <div class="hero"><div class="eyebrow">${esc(r.title)}</div>
   <div class="gauge"><svg width="176" height="176" viewBox="0 0 176 176" aria-hidden="true"><defs><linearGradient id="cxg" x1="0" x2="1"><stop offset="0" stop-color="#C9A36B"/><stop offset="1" stop-color="#C9707F"/></linearGradient></defs><circle cx="88" cy="88" r="78" fill="none" stroke="rgba(201,163,107,.25)" stroke-width="11"/><circle class="cxarc" cx="88" cy="88" r="78" fill="none" stroke="url(#cxg)" stroke-width="11" stroke-linecap="round" stroke-dasharray="${R}" stroke-dashoffset="${R}" style="transition:stroke-dashoffset 1.4s cubic-bezier(.2,.8,.2,1)"/></svg><div class="n"><b class="cxcnt">${p.total}</b><span>/ 100</span></div></div>
   <div class="tier">${esc(r.sub)}</div><p class="headline">${esc(p.headline)}</p>
   <div class="mix"><span class="chip">${esc(T.bazi)} ${p.bazi}</span><span class="chip">${esc(T.star)} ${p.west}</span></div>
   <div class="duo"><div class="who"><div class="sg">${esc(p.A.em)}</div><div class="nm">${esc(p.A.nm)}</div><div class="pl">${esc(p.A.pil)}</div></div><div class="link">♥</div><div class="who"><div class="sg">${esc(p.B.em)}</div><div class="nm">${esc(p.B.nm)}</div><div class="pl">${esc(p.B.pil)}</div></div></div></div>
  <h3>${esc(r.secMeters)}</h3>${r.meters.map((m, i) => `<div class="meter"><div class="row"><span class="ic">${ICONS[i] || "✦"}</span><span class="nm">${esc(m.name)}</span><b>${m.percent}%</b></div><div class="track"><div class="fill" data-w="${m.percent}"></div></div><p>${esc(m.note)}</p></div>`).join("")}
  <h3>${esc(T.strength)} · ${esc(T.challenge)}</h3><div class="two"><div class="good"><h4>✦ ${esc(T.strength)}</h4>${esc(p.strengths)}</div><div class="grow"><h4>❀ ${esc(T.challenge)}</h4>${esc(p.challenges)}</div></div>
  <h3>${esc(T.adv)}</h3><div class="advice"><ul>${p.advice.map((a) => `<li>${esc(a)}</li>`).join("")}</ul></div>
  <h3>${esc(T.lucky)}</h3><div class="lucky"><div class="sw"><span class="dot" style="background:${colourOf(p.colour)}"></span><span>${esc(T.colour)}<br><b style="font-weight:400;color:var(--ok)">${esc(p.colour)}</b></span></div><div class="sw"><span class="num">${esc(p.number)}</span><span>${esc(T.number)}</span></div></div>
  <h3>${esc(T.star_t)} · ${esc(T.bazi_t)}</h3>
  <details open><summary><span class="sico">✦</span>${esc(T.star_t)}</summary><div class="para">${para(r.sections[0].body)}</div></details>
  <details><summary><span class="sico">☯︎</span>${esc(T.bazi_t)}</summary><div class="para">${para(r.sections[1].body)}</div></details>
  <div class="bless"><img src="${esc(logo)}" alt=""><p>${esc(r.blessing)}</p></div>
  <div class="more"><h4>${esc(T.moreH)}</h4><p>${esc(T.moreP)}</p><a href="https://instagram.com/springtime_daisies" target="_blank" rel="noopener">${esc(T.moreB)}</a></div>
  <div class="cta"><button class="cxbtn" type="button">${esc(T.save)}</button></div>
  <p class="cxnote">${esc(r.sections[5] ? r.sections[5].body : "")}</p></div>`;
  }
  function share(r, p, opt) {
    const W = 1080, H = 1350, c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d");
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#FBF5EC"); g.addColorStop(1, "#F1E2CB"); x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.strokeStyle = "#C9A36B"; x.lineWidth = 4; x.strokeRect(40, 40, W - 80, H - 80);
    const ink = "#4A3427", ff = 'Georgia,"Songti SC","Noto Serif CJK SC",serif'; x.textAlign = "center";
    const img = new Image();
    const draw = (withLogo) => {
      if (withLogo) x.drawImage(img, W / 2 - 80, 90, 160, 160 * img.height / img.width);
      x.fillStyle = "#8A7566"; x.font = `28px ${ff}`; x.fillText(String(r.title).toUpperCase(), W / 2, 330);
      const gr = x.createLinearGradient(300, 0, 780, 0); gr.addColorStop(0, "#C9A36B"); gr.addColorStop(1, "#C9707F");
      x.lineWidth = 22; x.lineCap = "round"; x.strokeStyle = "rgba(201,163,107,.25)"; x.beginPath(); x.arc(W / 2, 560, 170, 0, 7); x.stroke();
      x.strokeStyle = gr; x.beginPath(); x.arc(W / 2, 560, 170, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * p.total / 100); x.stroke();
      x.fillStyle = ink; x.font = `110px ${ff}`; x.fillText(p.total, W / 2, 598); x.fillStyle = "#8A7566"; x.font = `28px ${ff}`; x.fillText("/ 100", W / 2, 640);
      x.fillStyle = "#8C6A4A"; x.font = `54px ${ff}`; x.fillText(r.sub, W / 2, 810);
      x.fillStyle = ink; x.font = `80px ${ff}`; x.fillText(p.A.em, W / 2 - 250, 960); x.fillText(p.B.em, W / 2 + 250, 960); x.fillStyle = "#C9707F"; x.fillText("♥", W / 2, 960);
      x.fillStyle = ink; x.font = `34px ${ff}`; x.fillText(p.A.nm, W / 2 - 250, 1020); x.fillText(p.B.nm, W / 2 + 250, 1020);
      x.fillStyle = "#C9707F"; x.font = `italic 30px ${ff}`;
      const words = String(r.blessing).split(/(?<=[，。—-])|\s+/), lines = []; let cur = "";
      for (const w of words) { if (x.measureText(cur + w).width > 820) { lines.push(cur); cur = w; } else cur += (cur && /^[A-Za-z]/.test(w) ? " " : "") + w; } lines.push(cur);
      lines.slice(0, 3).forEach((l, i) => x.fillText(l, W / 2, 1130 + i * 44));
      x.fillStyle = "#8A7566"; x.font = `24px ${ff}`; x.fillText("@springtime_daisies", W / 2, 1270);
      const a = document.createElement("a"); a.download = "springtime-compatibility.png"; a.href = c.toDataURL("image/png"); document.body.appendChild(a); a.click(); a.remove();
    };
    img.onload = () => draw(true); img.onerror = () => draw(false); img.src = (opt && opt.logo) || "logo.png";
  }
  function mount(root, r, opt) {
    const p = parse(r), R = 2 * Math.PI * 78, cx = root.querySelector(".cx"); if (!cx) return;
    requestAnimationFrame(() => setTimeout(() => {
      const arc = cx.querySelector(".cxarc"); if (arc) arc.style.strokeDashoffset = R * (1 - p.total / 100);
      cx.querySelectorAll(".fill").forEach((f) => { f.style.width = f.dataset.w + "%"; });
      const c = cx.querySelector(".cxcnt"), t0 = performance.now();
      (function tick(t) { const k = Math.min(1, (t - t0) / 1300); c.textContent = Math.round(p.total * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); })(t0);
    }, 60));
    const b = cx.querySelector(".cxbtn"); if (b) b.onclick = () => share(r, p, opt);
  }
  window.CompatView = { html, mount };
})();
