/* Tarot result view, shared by shop.html and index.html (needs compat_view.css + compat_view.js loaded for shared styles).
   TarotView.html(r,{lang,logo,img}) -> markup;  TarotView.mount(root,r,{lang,logo,img}) -> "save as image".
   r = { title, sub, cardId, rev, sections:[7: insight, overall, love, career, money, suggestion, lucky], blessing } */
(function () {
  "use strict";
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const L = {
    e: { eyebrow: "Your card", arc: "Card meaning", ov: "The big picture", topics: "What it says about…", love: "Love", career: "Career", money: "Money", sug: "A gentle suggestion for today", lucky: "Lucky notes", colour: "Lucky colour", number: "Lucky number", dir: "Lucky direction", rev: "Reversed ↻", up: "Upright", save: "Save as image",
      moreH: "Want a deeper reading of your card?", moreP: "Find out more details about what this card means for your love, your work and your timing. Say hello to us on Instagram and we will be glad to tell you more.", moreB: "Contact us @springtime_daisies" },
    z: { eyebrow: "你的牌", arc: "牌面深意", ov: "整体指引", topics: "它对你说…", love: "爱情", career: "事业", money: "财运", sug: "今日小建议", lucky: "幸运提示", colour: "幸运色", number: "幸运数字", dir: "幸运方位", rev: "逆位 ↻", up: "正位", save: "保存为图片",
      moreH: "想更深入解读你的这张牌吗？", moreP: "想知道这张牌对你的感情、事业与时机更详细的指引？欢迎到 Instagram 和我们打个招呼，我们很乐意为你详细解答。", moreB: "联系我们 @springtime_daisies" },
  };
  const COL = [[/emerald|翠|绿|green/i, "#2E8B6E"], [/teal|青/i, "#2A8C8C"], [/red|红/i, "#D2433B"], [/pink|粉/i, "#E58FA6"], [/orange|橙/i, "#EE8A2E"], [/yellow|黄/i, "#E8C547"], [/cream|奶|米/i, "#F4E6C8"], [/coffee|brown|咖|棕/i, "#6F4A33"], [/silver|moon|白|银/i, "#DAD6CE"], [/gold|金/i, "#D6AE55"], [/indigo|靛|蓝|blue/i, "#3B4A8C"], [/purple|violet|紫/i, "#7A56A8"], [/black|黑/i, "#2B2B30"]];
  const colourOf = (n) => { for (const [r, h] of COL) if (r.test(n)) return h; return "#C9A36B"; };
  function parse(r) {
    const s = r.sections, val = (x) => String(x || "").split(/[:：]/).slice(1).join(":").trim();
    const lk = String(s[6] ? s[6].body : "").split(/\s{2,}|\u3000/).map((x) => x.trim()).filter(Boolean);
    const insight = String(s[0] ? s[0].body : "").split("\n").filter(Boolean);
    return { colour: val(lk[0]), number: (val(lk[1]).match(/\d+/) || [""])[0], dir: val(lk[2]), arcana: (insight[0] || "").split(/\s*[·•]\s*/)[0], insight };
  }
  function html(r, opt) {
    const T = L[(opt && opt.lang) === "z" ? "z" : "e"], p = parse(r), s = r.sections, logo = (opt && opt.logo) || "logo.png";
    const src = (opt && opt.img) || encodeURIComponent(r.cardId) + ".jpg";
    const topic = (cls, ic, name, i) => `<div class="topic ${cls}"><span class="ti">${ic}</span><div><h4>${esc(name)}</h4><p>${esc(s[i] ? s[i].body : "")}</p></div></div>`;
    return `<div class="cx tx">
  <div class="hero"><div class="eyebrow">${esc(T.eyebrow)}</div>
   <div class="cardwrap"><img class="${r.rev ? "rv" : ""}" src="${esc(src)}" alt="${esc(r.title)}"></div>
   <div class="cname">${esc(r.title)}</div>
   <div class="mix"><span class="chip">${r.rev ? T.rev : T.up}</span>${p.arcana ? `<span class="chip">${esc(p.arcana)}</span>` : ""}</div>
   <div class="ov"><b>${esc(T.ov)}</b>${esc(s[1] ? s[1].body : "")}</div></div>
  <h3>${esc(T.topics)}</h3>
  ${topic("t-love", "♥", T.love, 2)}${topic("t-career", "◆", T.career, 3)}${topic("t-money", "✿", T.money, 4)}
  <h3>${esc(T.sug)}</h3><div class="advice"><p style="margin:0">${esc(s[5] ? s[5].body : "")}</p></div>
  <h3>${esc(T.lucky)}</h3><div class="lucky"><div class="sw"><span class="dot" style="background:${colourOf(p.colour)}"></span><span>${esc(T.colour)}<br><b style="font-weight:400;color:var(--ok)">${esc(p.colour)}</b></span></div><div class="sw"><span class="num">${esc(p.number)}</span><span>${esc(T.number)}</span></div><div class="sw"><span class="dir">🧭</span><span>${esc(T.dir)}<br><b style="font-weight:400;color:var(--ok)">${esc(p.dir)}</b></span></div></div>
  <h3>${esc(T.arc)}</h3>
  <details open><summary><span class="sico">❖</span>${esc(s[0] ? s[0].title : T.arc)}</summary><div class="para">${p.insight.map((l) => { const m = l.match(/^([^:：]{2,40})[:：]\s*(.+)$/); return m ? `<p><span class="tag">${esc(m[1])}</span>${esc(m[2])}</p>` : `<p>${esc(l)}</p>`; }).join("")}</div></details>
  <div class="bless"><img src="${esc(logo)}" alt=""><p>${esc(r.blessing)}</p></div>
  <div class="more"><h4>${esc(T.moreH)}</h4><p>${esc(T.moreP)}</p><a href="https://instagram.com/springtime_daisies" target="_blank" rel="noopener">${esc(T.moreB)}</a></div>
  <div class="cta"><button class="cxbtn" type="button">${esc(T.save)}</button></div></div>`;
  }
  function share(r, opt) {
    const T = L[(opt && opt.lang) === "z" ? "z" : "e"], p = parse(r), W = 1080, H = 1350, c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d");
    const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#FBF5EC"); g.addColorStop(1, "#F1E2CB"); x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.strokeStyle = "#C9A36B"; x.lineWidth = 4; x.strokeRect(40, 40, W - 80, H - 80);
    const ink = "#4A3427", ff = 'Georgia,"Songti SC","Noto Serif CJK SC",serif'; x.textAlign = "center";
    const card = new Image(), logo = new Image();
    const wrap = (txt, maxW, n) => { const words = String(txt).split(/(?<=[，。,.;；!！?？])|\s+/), lines = []; let cur = ""; for (const w of words) { if (x.measureText(cur + w).width > maxW) { lines.push(cur); cur = w; } else cur += (cur && /^[A-Za-z]/.test(w) ? " " : "") + w; } lines.push(cur); return lines.slice(0, n); };
    const finish = (hasCard, hasLogo) => {
      if (hasLogo) x.drawImage(logo, W / 2 - 70, 80, 140, 140 * logo.height / logo.width);
      x.fillStyle = "#8A7566"; x.font = `28px ${ff}`; x.fillText(T.eyebrow.toUpperCase(), W / 2, 285);
      if (hasCard) { const ch = 640, cw = ch * card.width / card.height, cy = 310; x.save(); x.shadowColor = "rgba(74,52,39,.35)"; x.shadowBlur = 40; x.shadowOffsetY = 14; x.translate(W / 2, cy + ch / 2); if (r.rev) x.rotate(Math.PI); x.drawImage(card, -cw / 2, -ch / 2, cw, ch); x.restore(); x.strokeStyle = "#C9A36B"; x.lineWidth = 3; x.save(); x.translate(W / 2, cy + ch / 2); if (r.rev) x.rotate(Math.PI); x.strokeRect(-cw / 2, -ch / 2, cw, ch); x.restore(); }
      x.fillStyle = ink; x.font = `64px ${ff}`; x.fillText(r.title, W / 2, 1025);
      x.fillStyle = "#8C6A4A"; x.font = `34px ${ff}`; x.fillText(r.rev ? T.rev : T.up, W / 2, 1075);
      x.fillStyle = ink; x.font = `30px ${ff}`; wrap(r.sections[1] ? r.sections[1].body : "", 840, 2).forEach((l, i) => x.fillText(l, W / 2, 1140 + i * 42));
      x.fillStyle = "#C9707F"; x.font = `italic 27px ${ff}`; wrap(r.blessing, 840, 1).forEach((l) => x.fillText(l, W / 2, 1245));
      x.fillStyle = "#8A7566"; x.font = `24px ${ff}`; x.fillText("@springtime_daisies", W / 2, 1292);
      const a = document.createElement("a"); a.download = "springtime-tarot.png"; a.href = c.toDataURL("image/png"); document.body.appendChild(a); a.click(); a.remove();
    };
    let st = { card: null, logo: null }; const done = () => { if (st.card !== null && st.logo !== null) finish(st.card, st.logo); };
    card.onload = () => { st.card = true; done(); }; card.onerror = () => { st.card = false; done(); };
    logo.onload = () => { st.logo = true; done(); }; logo.onerror = () => { st.logo = false; done(); };
    card.src = (opt && opt.img) || encodeURIComponent(r.cardId) + ".jpg"; logo.src = (opt && opt.logo) || "logo.png";
  }
  function mount(root, r, opt) { const b = root.querySelector(".cx.tx .cxbtn"); if (b) b.onclick = () => share(r, opt); }
  window.TarotView = { html, mount };
})();
