/* Service landing page. HomeView.html({lang, prices}) -> markup. Buttons carry data-s="TAROT|COMPATIBILITY|WEEKLY" (wire them in shop.js). */
(function () {
  "use strict";
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const L = {
    e: { spark: "✦ ✧ ✦", title: "Springtime Readings", lead: "Pick a reading, pay securely, and read it right here on your phone.", pills: ["⚡ Ready right after payment", "🔒 Secure checkout"], tz: "Prices in SGD",
      s: {
        TAROT: { n: "One-Card Tarot Reading", d: "One card, drawn just for you, with a message for your love, career and money, plus a gentle suggestion and lucky notes.", c: ["No details needed", "Overall · Love · Career · Money"], w: "Draw my card" },
        COMPATIBILITY: { n: "Compatibility Reading", d: "Two birthdays, one story. Western sun signs and BaZi pillars read together, with a love score, side-meters and advice for you two.", c: ["2 birthdays", "Star signs + BaZi"], w: "Read our story" },
        WEEKLY: { n: "Full Weekly Fortune", d: "Your next seven days, day by day: the week's theme, your brightest days, love, career, money, wellbeing and a tarot card for the week.", c: ["Your birthday", "7 days from today"], w: "Read my week", rb: "Most detailed" },
      },
      how: "How it works", st: ["Choose your reading", "Pay with PayNow or card", "Read it instantly"], trust: "Your birthday is never saved on our server. Readings are for reflection and entertainment.", ig: "Questions, or want to know more? Say hello on Instagram", choose: "Choose" },
    z: { spark: "✦ ✧ ✦", title: "Springtime 占卜", lead: "选择一项解读，安全付款，直接在手机上阅读。", pills: ["⚡ 付款后即时阅读", "🔒 安全收银台"], tz: "价格以新加坡元计",
      s: {
        TAROT: { n: "单张塔罗解读", d: "为你抽一张牌，解读总体、爱情、事业与财运，并附小建议与幸运提示。", c: ["无需填写资料", "总体 · 爱情 · 事业 · 财运"], w: "抽我的牌" },
        COMPATIBILITY: { n: "合盘解读", d: "输入两人生日，星座与八字合参，附缘分评分、三项侧面指标与相处建议。", c: ["两个生日", "星座 + 八字"], w: "读我们的故事" },
        WEEKLY: { n: "完整周运势", d: "从今天起的七天逐日解读：本周主题、最亮的日子、爱情、事业、财运、身心，以及本周一张塔罗牌。", c: ["你的生日", "未来 7 天"], w: "读我的这一周", rb: "最详尽" },
      },
      how: "如何进行", st: ["选择解读", "PayNow 或银行卡付款", "即时阅读"], trust: "你的生日不会保存在我们的服务器。解读仅供自我观照与娱乐。", ig: "有疑问，或想了解更多？欢迎到 Instagram 打个招呼", choose: "选择" },
  };
  const art = {
    TAROT: `<div class="fan"><i></i><i></i><i></i></div>`,
    COMPATIBILITY: `<div class="rings"><i>♉</i><i>☯︎</i><b>♥</b></div>`,
    WEEKLY: `<div class="mini">${[52, 70, 88, 64, 78, 58, 44].map((h) => `<i style="height:${h}%"></i>`).join("")}</div>`,
  };
  const cls = { TAROT: "s-tarot", COMPATIBILITY: "s-compat", WEEKLY: "s-week" };
  function html(opt) {
    const T = L[opt && opt.lang === "z" ? "z" : "e"], pr = (opt && opt.prices) || {}, money = (c) => "S$" + (c / 100).toFixed(2);
    return `<div class="hv fade"><div class="top"><div class="spark">${T.spark}</div><h1>${esc(T.title)}</h1><p class="lead">${esc(T.lead)}</p><div class="pills">${T.pills.map((p) => `<span class="pill">${esc(p)}</span>`).join("")}</div></div>
${["TAROT", "COMPATIBILITY", "WEEKLY"].map((k) => { const s = T.s[k]; return `<div class="svc ${cls[k]}"><div class="art">${art[k]}${s.rb ? `<span class="ribbon">${esc(s.rb)}</span>` : ""}</div><div class="body"><h2>${esc(s.n)}</h2><p>${esc(s.d)}</p><div class="chips">${s.c.map((c) => `<span>${esc(c)}</span>`).join("")}</div><div class="buy"><div class="price">${money(pr[k])}<small>${esc(T.tz)}</small></div><button class="go" data-s="${k}">${esc(s.w)}</button></div></div></div>`; }).join("")}
<h3>${esc(T.how)}</h3><div class="steps">${T.st.map((s, i) => `<div class="st"><b>${i + 1}</b><span>${esc(s)}</span></div>`).join("")}</div>
<p class="trust">${esc(T.trust)}</p>
<div class="ig">${esc(T.ig)}<br><a href="https://instagram.com/springtime_daisies" target="_blank" rel="noopener">@springtime_daisies</a></div></div>`;
  }
  window.HomeView = { html };
})();
