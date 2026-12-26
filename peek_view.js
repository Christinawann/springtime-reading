/* Free "peek" pages for My Future Spouse and Today's Little Secret.
   PeekView.html(peek,{lang,price}) -> markup. The locked parts hold ONLY a few real words; the rest is scrambled filler drawn here and blurred.
   Hook-up (done by shop.js): #pkgo = unlock button, #pkok = agree checkbox. */
(function () {
  "use strict";
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = (c) => "S$" + (c / 100).toFixed(2);
  const FILL = "lorem ipsum dolor amet sit tempus aurora velum caelum nox lumen ventus mare terra ignis vita amor stella umbra rosa";
  function scramble(n, seed, zh) {
    const w = FILL.split(" "); let s = 0; for (const ch of String(seed)) s = (s * 31 + ch.charCodeAt(0)) >>> 0;
    const out = []; for (let i = 0; i < Math.max(6, Math.min(n, 40)); i++) { s = (s * 1103515245 + 12345) >>> 0; out.push(zh ? "████" : w[s % w.length]); }
    return out.join(zh ? "" : " ");
  }
  const lockBox = (l, zh, ui) => `<div class="pklock"><h4>🔒 ${esc(l.title || l.name)}</h4><p>${l.head ? `<span class="pkreal">${esc(l.head)}</span> ` : l.text ? `<span class="pkreal">${esc(l.text)}</span> ` : ""}<span class="pkblur" aria-hidden="true">${esc(scramble(l.n || (l.lines || 2) * 9, l.key + (l.head || ""), zh))}</span></p></div>`;
  const bar = (u, price, free) => `<div class="pkbar"><div><b>${esc(u.unlock)}</b><small>${money(price)} · ${esc(u.barSub)}</small></div><button type="button" class="cta" id="pkgo2">${esc(u.unlock)}</button></div>`;
  function unlockBox(u, price, agree) {
    return `<div class="pkbox" id="pkbox"><h3 style="margin-top:0">${esc(u.moreH || u.lockTitle)}</h3><p>${esc(u.moreP || "")}</p>
    <ul class="pklist">${(u.list || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
    <label class="chk"><input type="checkbox" id="pkok"><span>${esc(agree)}</span></label>
    <div class="err" id="pkerr"></div><button type="button" class="cta big" id="pkgo">${esc(u.unlock)} · ${money(price)}</button><p class="cxnote">${esc(u.once)}</p></div>`;
  }
  function spouse(r, opt) {
    const zh = opt.lang === "z", u = r.ui, k = u.pk, svg = window.SpousePortrait.svg(r.spec);
    const pu = Object.assign({}, k, { list: r.list, cta: u.cta });
    return `<div class="cx sx pk">
  <div class="hero"><div class="eyebrow">${esc(u.eyebrow)} · <b class="pkfree">${esc(k.free)}</b></div>
   <div class="arch">${svg}</div><div class="art">${esc(u.art)}</div>
   <div class="cname">${esc(r.title)}</div>
   <div class="mix">${(r.chips || []).map((c) => `<span class="chip">${esc(c)}</span>`).join("")}</div></div>
  <div class="advice"><p style="margin:0;font-size:17px">${esc(r.hello)}</p></div>
  <div class="mix" style="margin-top:8px"><span class="chip">${esc(u.palace)} ${esc(r.palace)}</span><span class="chip">${esc(u.hour)} ${esc(r.hour)}</span></div>
  <p class="cxnote" style="text-align:left">${esc(r.hourNote)}</p>
  <h3>${esc(u.notice)}</h3><div class="star"><span class="ti">👁</span><div>${esc(r.first)}</div></div>
  ${r.luckyLine ? `<div class="star" style="margin-top:10px"><span class="ti">✦</span><div>${esc(r.luckyLine)}</div></div>` : ""}
  <details class="why"><summary>${esc(u.madeH)}</summary><div class="para"><p>${esc(u.made)}</p></div></details>
  <h3>${esc(k.moreH)}</h3>${r.locks.map((l) => lockBox(l, zh, u)).join("")}
  ${unlockBox(pu, opt.price, k.agree)}
  <p class="cxnote">${esc(u.foot)}</p><div style="height:70px"></div>${bar(k, opt.price)}</div>`;
  }
  function today(r, opt) {
    const zh = opt.lang === "z", u = r.ui, k = r.card;
    return `<div class="cx tdx pk">
  <div class="hero"><div class="eyebrow">${esc(u.eyebrow)} · <b class="pkfree">${esc(u.free)}</b></div>
   <div class="cname">${esc(r.sign.emoji)} ${esc(k.name)}${k.reversed ? ` <small>(${esc(u.reversed)})</small>` : ""}</div>
   <div class="mix"><span class="chip">${esc(r.day)}</span><span class="chip">${esc(r.sign.name)}</span></div>
   <div class="ov"><b>${esc(u.mood)}</b>${r.energy}% · ${esc(r.label)}</div></div>
  <div class="tdrow"><div class="tdbox"><small>${esc(u.mood)}</small><b>${r.energy}%</b><span>${esc(r.label)}</span></div>
   <div class="tdbox"><small>${esc(u.colour)}</small><i class="sw2" style="background:${esc(r.colour.hex)}"></i><span>${esc(r.colour.name)}</span></div></div>
  <div class="advice"><p style="margin:0;font-size:17px">${esc(r.message)}</p></div>
  <h3>${esc(u.all)}</h3><p class="cxnote" style="text-align:left">${esc(u.allSub)}</p>
  ${r.teasers.map((t) => lockBox({ key: t.key, title: t.name, head: t.head + " …", n: t.n }, zh, u)).join("")}
  ${unlockBox({ moreH: u.lockTitle, moreP: "", list: u.lockList, unlock: u.unlock, once: u.once }, opt.price, opt.agree)}
  <p class="cxnote">${esc(u.foot)}</p><div style="height:70px"></div>${bar({ unlock: u.unlock, barSub: u.barSub }, opt.price)}</div>`;
  }
  function year(r, opt) {
    const zh = opt.lang === "z", u = r.ui, k = u.pk, c = r.chart, max = Math.max(1, ...c.elements.map((e) => e[1])), j = r.jan;
    const pu = Object.assign({}, k, { list: r.list, moreH: k.moreH, moreP: k.moreP });
    return `<div class="cx yx pk ypk">
  <div class="hero"><div class="eyebrow">${esc(u.eyebrow)} · <b class="pkfree">${esc(k.free)}</b></div><div class="cname">${esc(r.title)}</div><p class="sub" style="margin:4px 0 0">${esc(r.sub)}</p></div>
  <h3>${esc(u.chartH)}</h3>
  <div class="ypil">${c.pillars.map((p) => `<div><small>${esc(p[0])}</small><b>${esc(p[1])}</b></div>`).join("")}</div>
  <div class="advice"><p style="margin:0"><b>${esc(u.dmH)} · ${esc(c.dm)}.</b> ${esc(c.dmText)}</p></div>
  <div class="yel" style="margin-top:10px">${c.elements.map(([n, v]) => `<div><span>${esc(n)}</span><i><u style="width:${Math.round((v / max) * 100)}%"></u></i><em>${v}</em></div>`).join("")}</div>
  ${c.missing.map((m) => `<p class="cxnote" style="text-align:left">${esc(m)}</p>`).join("")}
  <p style="margin:8px 0">${esc(c.strengthText)}</p>
  <h3>${esc(u.balYearH)}</h3><div class="advice"><p style="margin:0">${esc(c.balance.text)}</p></div>
  <div class="mcol"><b>${esc(u.luckyYearH)}:</b> ${c.balance.colours.map((x) => `<span class="sw"><i style="background:${esc(x.hex)}"></i>${esc(x.name)}</span>`).join("")}</div>${c.method ? `<p class="cxnote" style="text-align:left">${esc(c.method)}</p>` : ""}
  <h3>${esc(u.ovH)}</h3><p class="cxnote" style="text-align:left;margin-top:0">${esc(u.ovSub)}</p>
  <div class="star"><span class="ti">✦</span><div>${esc(r.overview.text)}</div></div>
  <div class="star" style="margin-top:10px"><span class="ti">♥</span><div>${esc(r.overview.love)}</div></div>
  <div class="star" style="margin-top:10px"><span class="ti">☯</span><div>${esc(r.overview.zodiac)}</div></div>
  <h3>${esc(j.name)} · ${esc(j.pillar)} · ${esc(j.animal)}${zh ? "月" : " month"}</h3><p class="mt" style="font-style:italic;color:var(--rose);margin:0">${esc(j.theme)}</p>
  <div class="advice"><p style="margin:0">${esc(j.open)}</p></div><div class="topic t-love"><span class="ti">♥</span><div><p>${esc(j.love)}</p></div></div>
  <h3>${esc(k.moreH)}</h3>
  ${lockBox({ key: "jan", title: r.janLock.title, head: "", n: 28 }, zh, u)}
  ${r.locks.map((l) => lockBox(l, zh, u)).join("")}
  ${unlockBox(pu, opt.price, opt.agree)}
  <p class="cxnote">${esc(u.foot)}</p><div style="height:70px"></div>${bar(k, opt.price)}</div>`;
  }
  function html(p, opt) { return p.kind === "today-peek" ? today(p, opt) : p.kind === "year-peek" ? year(p, opt) : spouse(p, opt); }
  window.PeekView = { html };
})();
