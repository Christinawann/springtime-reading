/* Springtime Daisies web shop. The reading is produced by the sales server ONLY after payment is confirmed.
   Nothing here decides "paid": this page asks the server. */
"use strict";
const API = "https://springtime-sales.springtimely.workers.dev";   // <- your sales server (same as in the kiosk app)
const SDK = "https://static.airwallex.com/components/sdk/v1/index.js";
const ORDER_KEY = "springtime_shop_order";
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const DEFAULT_PRICES = { TAROT: 555, COMPATIBILITY: 888, WEEKLY: 1111, SPOUSE: 1999, TODAY: 666, YEAR: 4999 };
let prices = { ...DEFAULT_PRICES };

const T = {
  e: {
    foot: "Springtime Daisies · 万物复苏", note: "For reflection and entertainment only. Not professional, medical, legal or financial advice. Readings are generated for you on purchase.",
    homeTitle: "Springtime Readings", homeSub: "Pick a reading, pay securely, and read it right here.",
    p: {
      TAROT: ["One-Card Tarot Reading", "A single card drawn for you, with insight on overall, love, career, money, a gentle suggestion and lucky notes."],
      COMPATIBILITY: ["Compatibility Reading", "Two birthdays, one reading: Western sun signs and BaZi pillars, with scores, three side-meters and advice."],
      SPOUSE: ["My Future Spouse", "Your own BaZi (Chinese Four Pillars) birth chart, turned into a one-of-a-kind illustrated portrait and a story about the kind of person you may share life with."],
      YEAR: ["My 2027 Year Reading", "Your birth chart matched against each month of 2027, with a tarot card, love, work and body notes for every month. A multi-page reading you can download."],
      TODAY: ["Today's Little Secret", "Just your birthday. A tarot card, your mood of the day, and hints for love, career and money."],
      WEEKLY: ["Full Weekly Fortune", "The next seven days from today, day by day, with your week's theme, brightest and gentler days, love, career, money, wellbeing and a tarot card for the week."],
    },
    buy: "Choose", back: "← Back", pay: "Pay", paying: "Opening secure checkout…",
    birthday: "Your birthday", birthA: "Person A's birthday", birthB: "Person B's birthday", tarotNote: "No details needed. Your card is drawn once your payment is confirmed.",
    agree: "I understand this is a digital reading for entertainment, delivered straight after payment, and cannot be refunded once shown. I agree to the terms below.",
    terms: "Terms & refunds", termsBody: "Readings are for entertainment and reflection. They are generated the moment your payment is confirmed and are digital goods, so they cannot be refunded once displayed. If you were charged but could not see your reading, message us on Instagram @springtime_daisies with the time of payment and we will make it right. Your birthday is used only to produce your reading and is not stored on our server; it stays in your link and browser.",
    needBirth: "Please enter a valid birthday.", code: "Discount code", codeOn: "Discount code added", apply: "Apply", cancel: "Cancel", badCode: "That code is not valid.", free: "Continue", needAgree: "Please tick the box to continue.", failed: "Something went wrong. Please try again in a moment.",
    waiting: "Confirming your payment…", slow: "This is taking a little longer. Keep this page open; your reading will appear as soon as the payment is confirmed.",
    notPaid: "We did not receive a payment for this order.", again: "Start again", expired: "This order expired before payment was completed.",
    save: "Keep this link to open your reading again:", copy: "Copy link", copied: "Copied", more: "Get another reading", up: "upright", rev: "reversed",
    cTitle: "Your compatibility reading", sec: "Side meters",
    bTime: "Time of birth", bUnknown: "I don't know my birth time", bPlace: "Place of birth", bSeek: "Looking for", sHer: "Her", sHim: "Him", sAny: "Anyone", bSolar: "We use your birthplace to adjust your birth time to true solar time. Your details are used once to draw your reading and are never saved on our server.", bArt: "Good to know before you start: your portrait is an illustration drawn by computer from your chart. It shows the type of person your chart points to, not a photo of a real person and not a promise of who you will meet.", peekGo: "See my free preview", peekWait: "Preparing your preview…", agreeAge: "I'm 18 or over, and I understand this is a digital reading for reflection and enjoyment, delivered straight after payment and not refundable once shown. I agree to the terms.", needAge: "Please tick the box to continue.", todayNote: "Just your birthday. You will see a free preview first.", needTime: "Please enter your birth time, or tick “I don't know my birth time”.", needSeek: "Please choose who you are looking for.",
    bMar: "Your situation", mSingle: "Single", mMarried: "Married", needMar: "Please choose single or married.", yearNote: "See your chart, the 2027 overview and January free first. Pay only if you want the other 11 months.",
    tz: "Prices in SGD.", wrong: "This link does not look right.",
  },
  z: {
    foot: "万物复苏 · Springtime Daisies", note: "仅供自我观照与娱乐，不构成专业、医疗、法律或财务建议。解读在付款确认后为你即时生成。",
    homeTitle: "Springtime 占卜", homeSub: "选择一项解读，安全付款，直接在此阅读。",
    p: {
      TAROT: ["单张塔罗解读", "为你抽一张牌，解读总体、爱情、事业、财运，并附小建议与幸运提示。"],
      COMPATIBILITY: ["合盘解读", "输入两人生日：西方星座与八字合参，附评分、三项侧面指标与建议。"],
      SPOUSE: ["我的未来另一半", "用你自己的八字命盘，生成一幅独一无二的插画画像，并讲述你可能共度一生的那个人。"],
      YEAR: ["我的 2027 年度运势", "用你的命盘对照 2027 年每个月，每月配塔罗牌，附感情、工作与身体提示。一份可下载的多页解读。"],
      TODAY: ["今日小秘密", "只需生日：一张塔罗牌、今天的心情，以及爱情、事业与财运的小提示。"],
      WEEKLY: ["完整周运势", "从今天起的未来七天，逐日解读，含本周主题、最亮与宜放慢的日子、爱情、事业、财运、身心，以及本周一张塔罗牌。"],
    },
    buy: "选择", back: "← 返回", pay: "付款", paying: "正在打开安全收银台…",
    birthday: "你的生日", birthA: "甲方生日", birthB: "乙方生日", tarotNote: "无需填写资料，付款确认后为你抽牌。",
    agree: "我了解这是即时交付的数字解读，仅供娱乐，展示后不可退款，并同意下方条款。",
    terms: "条款与退款", termsBody: "解读仅供娱乐与自我观照。付款确认的一刻即为你生成，属于数字商品，展示后不可退款。若你已被扣款却未能看到解读，请在 Instagram @springtime_daisies 私信我们并附上付款时间，我们会妥善处理。你的生日仅用于生成解读，不会存储在我们的服务器，只保留在你的链接与浏览器中。",
    needBirth: "请填写有效的生日。", code: "优惠码", codeOn: "已添加优惠码", apply: "确定", cancel: "取消", badCode: "优惠码无效。", free: "继续", needAgree: "请先勾选同意。", failed: "出了点问题，请稍后再试。",
    waiting: "正在确认你的付款…", slow: "确认需要多一点时间。请保持此页面打开，付款一确认，解读就会出现。",
    notPaid: "我们没有收到此订单的付款。", again: "重新开始", expired: "此订单在付款完成前已过期。",
    save: "请保存此链接，以便再次打开你的解读：", copy: "复制链接", copied: "已复制", more: "再来一次解读", up: "正位", rev: "逆位",
    cTitle: "你们的合盘解读", sec: "侧面指标",
    bTime: "出生时间", bUnknown: "我不知道出生时间", bPlace: "出生地点", bSeek: "我想找", sHer: "她", sHim: "他", sAny: "不限", bSolar: "我们会根据出生地点，把出生时间校正为真太阳时。你的资料只用于为你绘制解读，不会保存在我们的服务器。", bArt: "开始前请知悉：你的画像是依据命盘由电脑绘制的插画，呈现的是命盘所指向的「类型」，不是真人照片，也不是对你将遇见谁的保证。", peekGo: "查看免费预览", peekWait: "正在准备预览…", agreeAge: "我已年满 18 岁，了解这是即时交付、仅供自我观照与娱乐的数字解读，展示后不可退款，并同意条款。", needAge: "请先勾选方框再继续。", todayNote: "只需填写生日，先看免费预览。", needTime: "请填写出生时间，或勾选“我不知道出生时间”。", needSeek: "请选择你想找的对象。",
    bMar: "你的状态", mSingle: "单身", mMarried: "已婚", needMar: "请选择单身或已婚。", yearNote: "先免费看你的命盘、2027 年总览和 1 月。想看其余 11 个月再付款。",
    tz: "价格以新加坡元计。", wrong: "这个链接似乎不太对。",
  },
};

const qs = () => new URLSearchParams(location.search);
let lang = (qs().get("l") || (/^zh/i.test(navigator.language || "") ? "z" : "e")) === "z" ? "z" : "e";
const t = () => T[lang];
const money = (c) => "S$" + (c / 100).toFixed(2);
const api = async (path, opt) => { const r = await fetch(API + path, opt); let j = null; try { j = await r.json(); } catch { /* empty */ } return { status: r.status, j }; };
const post = (path, body) => api(path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });

function setLang(l) { lang = l; const u = new URL(location.href); u.searchParams.set("l", l); history.replaceState(null, "", u); main(); }
let promo = "", taps = 0, tapT = 0;
try { promo = sessionStorage.getItem("sd_code") || ""; } catch { /* private mode */ }   // kept for this browser tab, so "get another reading" still has it
// Hidden: press the "English" button 7 times (each press within 2.5 s of the last) to be asked for a discount code.
function askCode() {
  const x = t(), o = document.createElement("div");
  o.style.cssText = "position:fixed;inset:0;z-index:9999;background:rgba(40,28,20,.6);display:flex;align-items:center;justify-content:center;padding:20px";
  o.innerHTML = `<div style="background:#FBF5EC;border-radius:16px;padding:20px;max-width:320px;width:100%;box-shadow:0 10px 40px rgba(0,0,0,.35)"><label style="display:block;margin-bottom:8px;font-weight:600">${esc(x.code)}</label><input type="text" id="cdx" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="40" style="width:100%;box-sizing:border-box;padding:11px;border:1px solid #C9A36B;border-radius:10px;font-size:16px"><div style="display:flex;gap:10px;margin-top:14px;justify-content:flex-end"><button type="button" class="ghost" id="cdn">${esc(x.cancel)}</button><button type="button" class="cta" id="cdy">${esc(x.apply)}</button></div></div>`;
  document.body.appendChild(o); $("#cdx").focus();
  const done = (v) => { o.remove(); if (v === null) return; promo = v.trim(); try { sessionStorage.setItem("sd_code", promo); } catch { /* ok */ } if (promo && $("#err")) $("#err").textContent = "✓ " + x.codeOn; };
  $("#cdn").onclick = () => done(null); $("#cdy").onclick = () => done($("#cdx").value); $("#cdx").onkeydown = (e) => { if (e.key === "Enter") done($("#cdx").value); };
}
$("#bEn").onclick = () => { const n = Date.now(); taps = n - tapT < 2500 ? taps + 1 : 1; tapT = n; if (taps >= 7) { taps = 0; askCode(); } if (lang !== "e") setLang("e"); };
$("#bZh").onclick = () => setLang("z");

/* ---------- home & form ---------- */
function home() {
  document.body.classList.add("landing");
  $("#out").innerHTML = window.HomeView.html({ lang, prices });
  document.querySelectorAll("button[data-s]").forEach((b) => (b.onclick = () => form(b.dataset.s)));
  if (window.HomeView.fx) window.HomeView.fx();
}

function form(service) {
  document.body.classList.remove("landing");
  const x = t(), today = new Date().toISOString().slice(0, 10);
  const peeky = service === "SPOUSE" || service === "TODAY" || service === "YEAR";
  const inputs = service === "TAROT" ? `<p class="sub">${esc(x.tarotNote)}</p>`
    : service === "COMPATIBILITY" ? `<label>${esc(x.birthA)}</label><input type="date" id="da" max="${today}"><label>${esc(x.birthB)}</label><input type="date" id="db" max="${today}">`
    : service === "YEAR" ? `<label>${esc(x.birthday)}</label><input type="date" id="da" max="${today}">
      <label>${esc(x.bTime)}</label><input type="time" id="tm" value="12:00"><label class="chk" style="margin-top:6px"><input type="checkbox" id="tu"><span>${esc(x.bUnknown)}</span></label>
      <label>${esc(x.bPlace)}</label><select id="pl" class="sel">${window.SpouseEngine.PLACES.map((p, i) => `<option value="${i}">${esc(lang === "z" ? p[1] : p[0])}</option>`).join("")}</select>
      <label>${esc(x.bMar)}</label><div class="seg" id="ms"><button type="button" data-v="s">${esc(x.mSingle)}</button><button type="button" data-v="m">${esc(x.mMarried)}</button></div>
      `
    : service === "SPOUSE" ? `<label>${esc(x.birthday)}</label><input type="date" id="da" max="${today}">
      <label>${esc(x.bTime)}</label><input type="time" id="tm" value="12:00"><label class="chk" style="margin-top:6px"><input type="checkbox" id="tu"><span>${esc(x.bUnknown)}</span></label>
      <label>${esc(x.bPlace)}</label><select id="pl" class="sel">${window.SpouseEngine.PLACES.map((p, i) => `<option value="${i}">${esc(lang === "z" ? p[1] : p[0])}</option>`).join("")}</select>
      <label>${esc(x.bSeek)}</label><div class="seg" id="sk"><button type="button" data-v="her">${esc(x.sHer)}</button><button type="button" data-v="him">${esc(x.sHim)}</button><button type="button" data-v="either">${esc(x.sAny)}</button></div>
      <p class="sub" style="font-size:13px;margin:10px 0 0">${esc(x.bSolar)}</p><p class="sub" style="font-size:13px;margin:8px 0 0"><b>${esc(x.bArt)}</b></p>`
    : `<label>${esc(x.birthday)}</label><input type="date" id="da" max="${today}">`;
  $("#out").innerHTML = `<div class="fade"><h1>${esc(x.p[service][0])}</h1><p class="sub">${peeky ? esc(service === "YEAR" ? x.yearNote : x.todayNote) : money(prices[service])}</p><div class="box">${inputs}
    ${promo ? `<p class="sub" style="font-size:13px;margin:10px 0 0">✓ ${esc(x.codeOn)}</p>` : ""}
    ${peeky ? "" : `<label class="chk"><input type="checkbox" id="ok"><span>${esc(x.agree)}</span></label>
    <details><summary>${esc(x.terms)}</summary><p class="legal">${esc(x.termsBody)}</p></details>`}
    <div class="err" id="err"></div><div class="row2"><button class="ghost" id="back">${esc(x.back)}</button><button class="cta" id="pay">${peeky ? esc(x.peekGo) : `${esc(x.pay)} ${money(prices[service])}`}</button></div></div></div>`;
  $("#back").onclick = home;
  if (service === "YEAR") {
    $("#tu").onchange = () => { $("#tm").disabled = $("#tu").checked; };
    document.querySelectorAll("#ms button").forEach((b) => (b.onclick = () => { document.querySelectorAll("#ms button").forEach((o) => o.setAttribute("aria-pressed", o === b)); }));
  }
  if (service === "SPOUSE") {
    $("#tu").onchange = () => { $("#tm").disabled = $("#tu").checked; };
    document.querySelectorAll("#sk button").forEach((b) => (b.onclick = () => { document.querySelectorAll("#sk button").forEach((o) => o.setAttribute("aria-pressed", o === b)); }));
  }
  $("#pay").onclick = () => (peeky ? peek(service) : pay(service));
}

function collect(service, err) {
  const x = t(), a = $("#da") ? $("#da").value : "", b = $("#db") ? $("#db").value : "";
  if (service !== "TAROT" && !a) return err(x.needBirth), null;
  if (service === "COMPATIBILITY" && !b) return err(x.needBirth), null;
  let extra = {};
  if (service === "SPOUSE") {
    const sk = document.querySelector("#sk button[aria-pressed=true]"), unknown = $("#tu").checked, tm = unknown ? "" : $("#tm").value;
    if (!unknown && !tm) return err(x.needTime), null;
    if (!sk) return err(x.needSeek), null;
    extra = { time: tm, place: Number($("#pl").value), seek: sk.dataset.v };
  }
  if (service === "YEAR") {
    const mr = document.querySelector("#ms button[aria-pressed=true]"), unknown = $("#tu").checked, tm = unknown ? "" : $("#tm").value;
    if (!unknown && !tm) return err(x.needTime), null;
    if (!mr) return err(x.needMar), null;
    extra = { time: tm, place: Number($("#pl").value), mar: mr.dataset.v };
  }
  return { service, a, b, extra };
}
/* free preview first (Spouse, Today): the server sends only the free part; the rest is unlocked by paying */
async function peek(service) {
  const x = t(), err = (m) => ($("#err").textContent = m), c = collect(service, err); if (!c) return;
  const btn = $("#pay"); btn.disabled = true; err(x.peekWait);
  const r = await post("/web/peek", { service, a: c.a, ...c.extra, lang });
  if (r.status !== 200) { btn.disabled = false; return err(r.status === 400 ? x.needBirth : x.failed); }
  showPeek(c, r.j.peek);
}
function showPeek(c, pk) {
  const x = t(), k = pk.kind === "today-peek" ? null : pk.ui.pk;
  $("#out").innerHTML = `<div class="fade">${window.PeekView.html(pk, { lang, price: prices[c.service], agree: x.agreeAge })}</div>`;
  window.scrollTo(0, 0);
  const go = () => {
    if (!$("#pkok").checked) { $("#pkerr").textContent = x.needAge; $("#pkbox").scrollIntoView({ behavior: "smooth", block: "center" }); return; }
    $("#pkerr").textContent = ""; $("#pkgo").disabled = true; $("#pkgo2").disabled = true;
    pay(c.service, c, (m) => { $("#pkerr").textContent = m; if (m !== x.paying) { $("#pkgo").disabled = false; $("#pkgo2").disabled = false; } });
  };
  $("#pkgo").onclick = go; $("#pkgo2").onclick = go;
}

async function pay(service, pre, errFn) {
  const x = t(), err = errFn || ((m) => ($("#err").textContent = m));
  const c = pre || collect(service, err); if (!c) return;
  const { a, b, extra } = c;
  if (!pre && !$("#ok").checked) return err(x.needAgree);
  const btn = pre ? { disabled: false } : $("#pay"); btn.disabled = true; err(x.paying);
  try {
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 20000);
    const r = await api("/web/orders", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ service, a, b, code: promo, ...extra }), signal: ctl.signal }); clearTimeout(timer);
    if (r.status !== 200) { btn.disabled = false; return err(r.status === 400 ? (r.j && r.j.error === "invalid code" ? x.badCode : x.needBirth) : x.failed); }
    const o = r.j;
    // The link we come back to after paying carries everything needed to open the reading again.
    const back = new URL(location.origin + location.pathname);
    back.searchParams.set("o", o.id); back.searchParams.set("k", o.binding); back.searchParams.set("v", service);
    if (a) back.searchParams.set("a", a); if (b) back.searchParams.set("b", b); back.searchParams.set("t", o.start); back.searchParams.set("l", lang);
    if (service === "SPOUSE") { if (extra.time) back.searchParams.set("tm", extra.time); back.searchParams.set("pl", extra.place); back.searchParams.set("sk", extra.seek); }
    if (service === "YEAR") { if (extra.time) back.searchParams.set("tm", extra.time); back.searchParams.set("pl", extra.place); back.searchParams.set("ms", extra.mar); }
    try { localStorage.setItem(ORDER_KEY, back.toString()); } catch { /* private mode: the link still works */ }
    if (o.free) { location.href = back.toString(); return; }   // discount code: nothing to pay
    await new Promise((res, rej) => { if (window.AirwallexComponentsSDK) return res(); const s = document.createElement("script"); s.src = SDK; s.onload = res; s.onerror = () => rej(new Error("sdk")); document.head.appendChild(s); });
    const init = await window.AirwallexComponentsSDK.init({ env: o.sdkEnv, enabledElements: ["payments"] });
    const payments = init.payments || init;
    payments.redirectToCheckout({
      env: o.sdkEnv, mode: "payment", currency: o.currency, intent_id: o.intentId, client_secret: o.clientSecret,
      successUrl: back.toString(), failUrl: back.toString() + "&f=1", locale: lang === "z" ? "zh" : "en",
      appearance: { mode: "light", variables: { colorBrand: "#C9A36B" } },
      applePayRequestOptions: { countryCode: "SG", buttonType: "buy", buttonColor: "black", totalPriceLabel: "Springtime Daisies" },
    });
  } catch { btn.disabled = false; err(x.failed); }
}

/* ---------- after payment: confirm, then fetch the reading ---------- */
async function result() {
  const q = qs(), x = t(), id = q.get("o"), service = q.get("v");
  if (!/^[0-9a-f-]{36}$/.test(id || "") || !["TAROT", "COMPATIBILITY", "WEEKLY", "SPOUSE", "TODAY", "YEAR"].includes(service)) { $("#out").innerHTML = `<div class="note"><p>${esc(x.wrong)}</p><button class="ghost" id="h">${esc(x.again)}</button></div>`; $("#h").onclick = () => (location.href = location.pathname); return; }
  $("#out").innerHTML = `<div class="note fade"><div class="spin"></div><p>${esc(x.waiting)}</p><p class="sub" id="slow"></p></div>`;
  const started = Date.now();
  for (;;) {
    const r = await api(`/web/orders/${id}`);
    if (r.status === 200 && r.j.status === "paid") break;
    if (r.status === 404 || (r.status === 200 && ["expired", "failed", "cancelled"].includes(r.j.status))) {
      $("#out").innerHTML = `<div class="note"><p>${esc(r.j && r.j.status === "expired" ? x.expired : x.notPaid)}</p><button class="cta" id="h">${esc(x.again)}</button></div>`;
      $("#h").onclick = () => (location.href = location.pathname); return;
    }
    if (q.get("f") && Date.now() - started > 15000) { $("#out").innerHTML = `<div class="note"><p>${esc(x.notPaid)}</p><button class="cta" id="h">${esc(x.again)}</button></div>`; $("#h").onclick = () => (location.href = location.pathname); return; }
    if (Date.now() - started > 20000 && $("#slow")) $("#slow").textContent = x.slow;
    await new Promise((res) => setTimeout(res, 2000));
  }
  const body = { binding: q.get("k"), a: q.get("a") || "", b: q.get("b") || "", start: q.get("t") || "", time: q.get("tm") || "", place: q.get("pl") || "", seek: q.get("sk") || "", mar: q.get("ms") || "", lang };
  const r = await post(`/web/orders/${id}/reading`, body);
  if (r.status !== 200) { $("#out").innerHTML = `<div class="note"><p>${esc(r.status === 403 ? x.wrong : x.failed)}</p></div>`; return; }
  render(r.j.reading);
}

/* ---------- renderers ---------- */
const secs = (list) => list.map((s) => `<section><h2>${esc(s.icon)} ${esc(s.title)}</h2><p>${esc(s.body)}</p></section>`).join("");
const bars = (days) => `<div class="chart">${days.map((d) => `<i style="height:${Math.max(5, d.score)}%" title="${esc(d.label)} · ${d.score}"></i>`).join("")}</div>`;
const mountView = (r) => { const V = r.kind === "tarot" ? window.TarotView : r.kind === "compat" ? window.CompatView : r.kind === "spouse" ? window.SpouseView : r.kind === "today" ? window.TodayView : r.kind === "year" ? window.YearView : window.WeeklyView; V.mount($("#out"), r, { lang }); };
function render(r, preview) {
  const x = t(); let h = "";
  if (r.kind === "tarot") h = window.TarotView.html(r, { lang });
  else if (r.kind === "compat") h = window.CompatView.html(r, { lang });
  else if (r.kind === "spouse") h = window.SpouseView.html(r, { lang });
  else if (r.kind === "today") h = window.TodayView.html(r, { lang });
  else if (r.kind === "year") h = window.YearView.html(r, { lang });
  else h = window.WeeklyView.html(r, { lang });
  const link = location.href;
  if (preview) { $("#out").innerHTML = `<div class="fade">${h}</div>`; mountView(r); return; }
  h += `<div class="box"><p style="margin:0 0 8px;font-size:15px">${esc(x.save)}</p><div class="row2"><button class="ghost" id="cp">${esc(x.copy)}</button><button class="ghost" id="more">${esc(x.more)}</button></div></div>`;
  $("#out").innerHTML = `<div class="fade">${h}</div>`;
  mountView(r);
  document.title = (r.title || "") + " · Springtime Daisies";
  $("#cp").onclick = async () => { try { await navigator.clipboard.writeText(link); $("#cp").textContent = x.copied; } catch { prompt(x.save, link); } };
  $("#more").onclick = () => (location.href = location.pathname + "?l=" + lang);
  try { localStorage.removeItem(ORDER_KEY); } catch { /* ignore */ }
}

/* ---------- owner-only preview (?preview=1): needs your /admin password, no payment, nothing is logged ---------- */
let ownerPw = "";
function previewForm(last) {
  const x = t(), today = new Date().toISOString().slice(0, 10);
  $("#out").innerHTML = `<div class="fade"><h1>Owner preview</h1><p class="sub">Not a sale. Nothing is saved or charged.</p><div class="box">
    <label>Admin password (same as /admin)</label><input type="password" id="pw" value="${esc(ownerPw)}" style="font:inherit;width:100%;padding:10px 12px;border:1px solid var(--gold);border-radius:12px;background:var(--bg);color:var(--ink)">
    <label>Reading</label><select id="sv" style="font:inherit;width:100%;padding:10px 12px;border:1px solid var(--gold);border-radius:12px;background:var(--bg);color:var(--ink)">
      <option value="TAROT">${esc(x.p.TAROT[0])}</option><option value="COMPATIBILITY">${esc(x.p.COMPATIBILITY[0])}</option><option value="WEEKLY">${esc(x.p.WEEKLY[0])}</option><option value="SPOUSE">${esc(x.p.SPOUSE[0])}</option><option value="YEAR">${esc(x.p.YEAR[0])}</option></select>
    <label>${esc(x.birthA)}</label><input type="date" id="da" max="${today}" value="1990-05-17"><label>${esc(x.birthB)}</label><input type="date" id="db" max="${today}" value="1992-11-03">
    <div class="err" id="err"></div><div class="row2"><span></span><button class="cta" id="go">Show reading</button></div></div><div id="res"></div></div>`;
  if (last) $("#sv").value = last;
  $("#go").onclick = async () => {
    ownerPw = $("#pw").value; const sv = $("#sv").value;
    const r = await api("/web/preview", { method: "POST", headers: { "content-type": "application/json", Authorization: "Basic " + btoa("admin:" + ownerPw) }, body: JSON.stringify({ service: sv, a: $("#da").value, b: $("#db").value, time: "14:30", place: 0, seek: "her", mar: "s", lang }) });
    if (r.status !== 200) { $("#err").textContent = r.status === 401 ? "Wrong password." : t().failed; return; }
    $("#err").textContent = ""; const box = document.createElement("div"); render(r.j.reading, true);
    const out = $("#out").innerHTML; previewForm(sv); $("#res").innerHTML = out; $("#res").scrollIntoView({ behavior: "smooth" });
  };
}

async function main() {
  const x = t();
  document.body.classList.remove("landing");
  document.documentElement.lang = lang === "z" ? "zh" : "en";
  $("#bEn").setAttribute("aria-pressed", lang === "e"); $("#bZh").setAttribute("aria-pressed", lang === "z");
  $("#foot").innerHTML = `${esc(x.foot)} · <a href="https://instagram.com/springtime_daisies" rel="noopener">@springtime_daisies</a><br>${esc(x.note)}`;
  if (qs().get("preview")) return previewForm();
  if (qs().get("o")) return result();
  home();   // show the shop at once with the default prices; never wait for the server
  try {
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 5000);
    const r = await api("/web/config", { signal: ctl.signal }); clearTimeout(timer);
    if (r.status === 200 && r.j.prices) { prices = { ...DEFAULT_PRICES, ...r.j.prices }; if (document.querySelector("button[data-s]") && !$("#da")) home(); }
  } catch { /* keep the defaults */ }
}
main();
