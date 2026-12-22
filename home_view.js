/* Service landing page. HomeView.html({lang, prices}) -> markup. Buttons carry data-s="TAROT|COMPATIBILITY|WEEKLY" (wire them in shop.js). */
(function () {
  "use strict";
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const L = {
    e: { spark: "✦ ✧ ✦", title: "Springtime Readings", lead: "Pick a reading, pay securely, and read it right here on your phone.", pills: ["⚡ Ready right after payment", "🔒 Secure checkout"], tz: "Prices in SGD",
      s: {
        TAROT: { n: "One-Card Tarot Reading", d: "One card, drawn just for you, with a message for your love, career and money, plus a gentle suggestion and lucky notes.", c: ["No details needed", "Overall · Love · Career · Money"], w: "Draw my card" },
        COMPATIBILITY: { n: "Compatibility Reading", d: "Two birthdays, one story. Western sun signs and BaZi pillars read together, with a love score, side-meters and advice for you two.", c: ["2 birthdays", "Star signs + BaZi"], w: "Read our story" },
        SPOUSE: { n: "My Future Spouse", d: "Your birth date, time and place, read through BaZi: an illustrated portrait of the kind of person you may share your life with, how they think, where you may meet and the years to watch.", c: ["Date · time · place", "Illustrated portrait"], w: "Meet them", rb: "New" },
        WEEKLY: { n: "Full Weekly Fortune", d: "Your next seven days, day by day: the week's theme, your brightest days, love, career, money, wellbeing and a tarot card for the week.", c: ["Your birthday", "7 days from today"], w: "Read my week", rb: "Most detailed" },
      },
      how: "How it works", st: ["Choose your reading", "Pay with PayNow or card", "Read it instantly"], trust: "Your birthday is never saved on our server. Readings are for reflection and entertainment.", ig: "Questions, or want to know more? Say hello on Instagram", choose: "Choose" },
    z: { spark: "✦ ✧ ✦", title: "Springtime 占卜", lead: "选择一项解读，安全付款，直接在手机上阅读。", pills: ["⚡ 付款后即时阅读", "🔒 安全收银台"], tz: "价格以新加坡元计",
      s: {
        TAROT: { n: "单张塔罗解读", d: "为你抽一张牌，解读总体、爱情、事业与财运，并附小建议与幸运提示。", c: ["无需填写资料", "总体 · 爱情 · 事业 · 财运"], w: "抽我的牌" },
        COMPATIBILITY: { n: "合盘解读", d: "输入两人生日，星座与八字合参，附缘分评分、三项侧面指标与相处建议。", c: ["两个生日", "星座 + 八字"], w: "读我们的故事" },
        SPOUSE: { n: "我的未来另一半", d: "用你的出生日期、时间与地点，以八字推演：为你绘出未来另一半的画像，读懂 TA 的性格、可能相遇的场合，以及值得留意的年份。", c: ["日期 · 时间 · 地点", "手绘风画像"], w: "遇见 TA", rb: "新" },
        WEEKLY: { n: "完整周运势", d: "从今天起的七天逐日解读：本周主题、最亮的日子、爱情、事业、财运、身心，以及本周一张塔罗牌。", c: ["你的生日", "未来 7 天"], w: "读我的这一周", rb: "最详尽" },
      },
      how: "如何进行", st: ["选择解读", "PayNow 或银行卡付款", "即时阅读"], trust: "你的生日不会保存在我们的服务器。解读仅供自我观照与娱乐。", ig: "有疑问，或想了解更多？欢迎到 Instagram 打个招呼", choose: "选择" },
  };
  const art = {
    TAROT: `<div class="fan"><i></i><i></i><i></i></div>`,
    COMPATIBILITY: `<div class="rings"><i>♉</i><i>☯︎</i><b>♥</b></div>`,
    SPOUSE: `<div class="sp">${window.SpousePortrait ? window.SpousePortrait.svg({ face: "oval", eyes: "almond", brows: "soft", nose: "small", mouth: "smile", hair: "#1b1916", hairstyle: "wavy", fringe: "curtain", cloth: "#D9776B", neckline: "v", skin: "#F2CBA8", earrings: true }) : ""}</div>`,
    WEEKLY: `<div class="mini">${[52, 70, 88, 64, 78, 58, 44].map((h) => `<i style="height:${h}%"></i>`).join("")}</div>`,
  };
  const cls = { TAROT: "s-tarot", COMPATIBILITY: "s-compat", SPOUSE: "s-spouse", WEEKLY: "s-week" };
  function html(opt) {
    const T = L[opt && opt.lang === "z" ? "z" : "e"], pr = (opt && opt.prices) || {}, money = (c) => "S$" + (c / 100).toFixed(2);
    return `<div class="hv fade"><div class="top"><div class="spark">${T.spark}</div><h1>${esc(T.title)}</h1><p class="lead">${esc(T.lead)}</p><div class="pills">${T.pills.map((p) => `<span class="pill">${esc(p)}</span>`).join("")}</div></div>
${["TAROT", "COMPATIBILITY", "SPOUSE", "WEEKLY"].map((k) => { const s = T.s[k]; return `<div class="svc ${cls[k]}"><div class="art">${art[k]}${s.rb ? `<span class="ribbon">${esc(s.rb)}</span>` : ""}</div><div class="body"><h2>${esc(s.n)}</h2><p>${esc(s.d)}</p><div class="chips">${s.c.map((c) => `<span>${esc(c)}</span>`).join("")}</div><div class="buy"><div class="price">${money(pr[k])}<small>${esc(T.tz)}</small></div><button class="go" data-s="${k}">${esc(s.w)}</button></div></div></div>`; }).join("")}
<h3>${esc(T.how)}</h3><div class="steps">${T.st.map((s, i) => `<div class="st"><b>${i + 1}</b><span>${esc(s)}</span></div>`).join("")}</div>
<p class="trust">${esc(T.trust)}</p>
<div class="ig">${esc(T.ig)}<br><a href="https://instagram.com/springtime_daisies" target="_blank" rel="noopener">@springtime_daisies</a></div></div>`;
  }

  /* ---- shooting stars + two little ducks (decorative; removed when the landing page is left) ---- */
  const DUCK = `<svg viewBox="0 0 38 36" aria-hidden="true"><g stroke="#C9751B" stroke-width="2" stroke-linecap="round"><path d="M14 28v6M24 28v6"/></g><path d="M8 33h12M18 33h12" stroke="#F08A24" stroke-width="3" stroke-linecap="round"/><ellipse cx="18" cy="21" rx="14" ry="9.5" fill="#FFD84A"/><path d="M4 18c-3-2-4-5-3-7 3 0 6 2 7 4z" fill="#FFD84A"/><circle cx="26" cy="11" r="7.5" fill="#FFD84A"/><path d="M31 11.5c4-.5 6.5.5 6.5 2s-3 2.6-6.5 1.8z" fill="#F7931E"/><circle cx="27.5" cy="9.6" r="1.3" fill="#3B2A20"/><circle cx="24.4" cy="13.4" r="1.7" fill="#FFA6A0" opacity=".7"/><path d="M10 20c4 5 12 5 16 0-1 6-6 8-10 7-3-1-5-3-6-7z" fill="#F5C42C"/></svg>`;
  function fx() {
    const old = document.querySelector(".fxl"); if (old) old.remove();
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const layer = document.createElement("div"); layer.className = "fxl"; document.body.appendChild(layer);
    const timers = []; let alive = true;
    const later = (f, ms) => { const id = setTimeout(() => { if (alive) f(); }, ms); timers.push(id); return id; };
    const stop = () => { alive = false; timers.forEach(clearTimeout); clearInterval(watch); layer.remove(); };
    const watch = setInterval(() => { if (!document.body.classList.contains("landing") || !layer.isConnected) stop(); }, 700);
    const W = () => window.innerWidth, H = () => window.innerHeight, rnd = (a, b) => a + Math.random() * (b - a);
    /* twinkling fairy-dust field */
    const COL = ["#FFF1C9", "#FFFFFF", "#FFD9E2", "#F3D9A4"];
    for (let i = 0; i < 34; i++) {
      const el = document.createElement("span"), dot = i % 3 === 0, sz = dot ? rnd(2, 4) : rnd(7, 15);
      el.className = "tw" + (dot ? " dot" : ""); el.textContent = dot ? "" : "✦";
      el.style.cssText = `left:${rnd(2, 98)}%;top:${rnd(2, 96)}%;font-size:${sz}px;${dot ? `width:${sz}px;height:${sz}px;` : ""}color:${COL[i % 4]};--t:${rnd(2.2, 5.2)}s;--dl:${rnd(0, 5)}s;--o:${rnd(0.5, 1)}`;
      layer.appendChild(el);
    }
    /* shooting stars with a glitter trail */
    const star = (extra) => {
      const el = document.createElement("div"), t = rnd(1.0, 1.6), a = rnd(24, 44), d = rnd(300, 470), sx = rnd(W() * 0.2, W() * 0.98), sy = rnd(6, H() * 0.55), rad = a * Math.PI / 180;
      el.className = "ss"; el.style.cssText = `left:${sx}px;top:${sy}px;--a:${a}deg;--d:${d}px;--t:${t}s`;
      layer.appendChild(el); el.addEventListener("animationend", () => el.remove());
      const t0 = performance.now(), iv = setInterval(() => {
        const k = (performance.now() - t0) / (t * 1000);
        if (!alive || k >= 0.95) return clearInterval(iv);
        const p = 1 - Math.pow(1 - Math.min(1, k * 1.05), 2), hx = sx + Math.cos(rad) * d * p, hy = sy + Math.sin(rad) * d * p;
        for (let j = 0; j < 1; j++) {
          const g = document.createElement("i"); g.className = "gl";
          g.style.cssText = `left:${hx + rnd(-6, 6)}px;top:${hy + rnd(-6, 6)}px;--s:${rnd(2, 4.5)}px;--c:${COL[(Math.random() * 4) | 0]};--dx:${rnd(-14, 14)}px;--dy:${rnd(12, 34)}px;--t:${rnd(0.7, 1.2)}s`;
          layer.appendChild(g); g.addEventListener("animationend", () => g.remove());
        }
      }, 65); timers.push(iv);
      if (!extra) { if (Math.random() < 0.45) later(() => star(true), rnd(200, 600)); later(() => star(false), rnd(1100, 2800)); }
    };
    star(false);
    /* two ducks */
    const SPEED = 38;
    [0, 1].forEach((n) => {
      const w = document.createElement("div"); w.className = "duckw"; const dk = document.createElement("div"); dk.className = "dk"; dk.innerHTML = DUCK; w.appendChild(dk); layer.appendChild(w);
      let x = n ? W() * 0.7 : W() * 0.18, y = H() * (n ? 0.78 : 0.86);
      w.style.transition = "none"; w.style.transform = `translate(${x}px,${y}px)`;
      (function wander() {
        const tx = Math.min(W() - 44, Math.max(4, x + rnd(-W() * 0.7, W() * 0.7))), ty = Math.min(H() - 46, Math.max(H() * 0.3, y + rnd(-H() * 0.3, H() * 0.3)));
        const dist = Math.hypot(tx - x, ty - y), dur = Math.max(1.5, dist / SPEED);
        dk.classList.toggle("left", tx < x); dk.classList.add("walk");
        w.style.transition = `transform ${dur}s linear`; void w.offsetWidth; w.style.transform = `translate(${tx}px,${ty}px)`;
        x = tx; y = ty;
        later(() => { dk.classList.remove("walk"); later(wander, rnd(1200, 3200)); }, dur * 1000);
      })();
    });
  }
  window.HomeView = { html, fx };
})();
