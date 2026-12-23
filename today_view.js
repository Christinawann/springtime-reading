/* "Today's Little Secret" result (full). TodayView.html(r,{lang}) -> markup. Words come from the reading engine (r.ui, r.*). Needs compat_view.css + tarot_view.css + peek_view.css */
(function () {
  "use strict";
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function html(r, opt) {
    const u = r.ui, logo = (opt && opt.logo) || "logo.png";
    return `<div class="cx tdx">
  <div class="hero"><div class="eyebrow">${esc(u.eyebrow)}</div>
   <div class="cname">${esc(r.sign.emoji)} ${esc(r.card.name)}${r.card.reversed ? ` <small>(${esc(u.reversed)})</small>` : ""}</div>
   <div class="mix"><span class="chip">${esc(r.day)}</span><span class="chip">${esc(r.sign.name)}</span></div>
   <div class="ov"><b>${esc(u.means)}</b>${esc(r.message)}</div></div>
  <div class="tdrow"><div class="tdbox"><small>${esc(u.mood)}</small><b>${r.energy}%</b><span>${esc(r.label)}</span></div>
   <div class="tdbox"><small>${esc(u.colour)}</small><i class="sw2" style="background:${esc(r.colour.hex)}"></i><span>${esc(r.colour.name)}</span></div></div>
  <div class="advice"><p style="margin:0">${esc(r.explain)}</p></div>
  <h3>${esc(u.all)}</h3>
  <div class="topic t-love"><span class="ti">♥</span><div><h4>${esc(u.love)}</h4><p>${esc(r.love)}</p></div></div>
  <div class="topic t-career"><span class="ti">◆</span><div><h4>${esc(u.career)}</h4><p>${esc(r.career)}</p></div></div>
  <div class="topic t-money"><span class="ti">✿</span><div><h4>${esc(u.money)}</h4><p>${esc(r.money)}</p></div></div>
  <h3>${esc(u.clue)}</h3><div class="star"><span class="ti">✦</span><div>${esc(r.clue)} ${esc(r.where)}</div></div>
  <div class="advice" style="margin-top:10px"><p style="margin:0"><b>${esc(u.match)}:</b> ${esc(r.mate.emoji)} ${esc(r.mate.name)}. ${esc(r.mate.trait)}.<br><b>${esc(u.portrait)}:</b> ${esc(r.portrait)}. <em>${esc(u.portraitTip)}</em></p></div>
  <h3>${esc(u.lucky)}</h3>
  <div class="tdrow"><div class="tdbox"><small>${esc(u.number)}</small><b>${r.number}</b></div><div class="tdbox"><small>${esc(u.hour)}</small><b style="font-size:20px">${esc(r.time)}</b></div></div>
  <div class="two"><div class="good"><h4>${esc(u.doIt)}</h4><p>${esc(r.doIt)}</p></div><div class="grow"><h4>${esc(u.dont)}</h4><p>${esc(r.dont)}</p></div></div>
  <p class="cxnote">${esc(u.back)}</p><p class="cxnote">${esc(u.foot)}</p>
  <div class="bless"><img src="${esc(logo)}" alt=""></div></div>`;
  }
  window.TodayView = { html, mount() {} };
})();
