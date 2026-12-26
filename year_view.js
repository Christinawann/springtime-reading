/* "My 2027 Year Reading" result, laid out as a document (cover, chart, overview, 12 months, closing). YearView.html(r,{lang}) -> markup; YearView.mount() wires the Save-as-PDF button.
   Needs year_view.css. The printed/PDF version is the same pages (A4). */
(function () {
  "use strict";
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const dots = (n) => "●".repeat(n) + "○".repeat(5 - n);
  const sw = (c) => `<span class="sw"><i style="background:${esc(c.hex)}"></i>${esc(c.name)}</span>`;
  const days = (a, z) => (a.length ? a.join(z ? "、" : ", ") : "—");
  function chartPage(r, u, z, n, N) {
    const c = r.chart, max = Math.max(1, ...c.elements.map((e) => e[1]));
    return `<section class="yp"><h2>${esc(u.chartH)}</h2>
  <div class="ypil">${c.pillars.map((p) => `<div><small>${esc(p[0])}</small><b>${esc(p[1])}</b></div>`).join("")}</div>
  <h3>${esc(u.dmH)} · ${esc(c.dm)}</h3><p>${esc(c.dmText)}</p>
  <h3>${esc(u.elemH)}</h3><div class="yel">${c.elements.map(([k, v]) => `<div><span>${esc(k)}</span><i><u style="width:${Math.round((v / max) * 100)}%"></u></i><em>${v}</em></div>`).join("")}</div>
  ${c.missing.map((m) => `<p class="ysm">${esc(m)}</p>`).join("")}
  <h3>${esc(u.strengthH)}</h3><p>${esc(c.strengthText)}</p>
  <h3>${esc(u.balYearH)}</h3><p>${esc(c.balance.text)}</p><div class="mcol"><b>${esc(u.luckyYearH)}:</b> ${c.balance.colours.map(sw).join("")} <b class="mav">${esc(u.avoidH)}:</b> ${c.balance.avoid.map(sw).join("")}</div><p class="ysm">${esc(c.balance.tip)}</p>
  ${c.method ? `<p class="ysm">${esc(c.method)}</p>` : ""}${foot(u, n, N)}</section>`;
  }
  function overviewPage(r, u, z, n, N) {
    const o = r.overview, name = (m) => r.months[m - 1].name;
    return `<section class="yp"><h2>${esc(u.ovH)}</h2><p class="ysub">${esc(u.ovSub)}</p><p>${esc(o.text)}</p>
  <h3>${esc(u.loveYearH)}</h3><p>${esc(o.love)}</p><h3>${esc(u.zodH)}</h3><p>${esc(o.zodiac)}</p>
  <h3>${esc(u.easeH)}</h3><div class="yease">${r.months.map((m) => `<div title="${esc(m.name)}: ${esc(m.easeLabel)}"><i style="height:${m.ease * 20}%"></i><span>${z ? m.m : esc(m.name.slice(0, 3))}</span></div>`).join("")}</div>
  <div class="ybt"><div><b>${esc(u.bestH)}</b><p>${o.best.map(name).map(esc).join(z ? "、" : ", ")}</p></div><div><b>${esc(u.toughH)}</b><p>${o.tough.map(name).map(esc).join(z ? "、" : ", ")}</p></div></div>${foot(u, n, N)}</section>`;
  }
  function month(m, r, u, z) {
    const c = m.card, love = r.married ? u.loveM : u.loveS, B = m.balance, row = (l, t) => `<div class="row"><b class="lab">${esc(l)}</b><div>${t}</div></div>`;
    return `<article class="ym"><div class="mh"><div class="mn">${esc(m.name)}<small>2027</small></div><div class="mp"><b>${esc(m.pillar)}</b> · ${esc(m.animal)}${z ? "月" : " month"}</div><div class="me" title="${esc(m.easeLabel)}">${dots(m.ease)} <span>${esc(m.easeLabel)}</span></div></div>
  <p class="mt">${esc(m.theme)}</p><p class="mo">${esc(m.open)}</p>
  <div class="mc"><img src="${esc(c.id)}.jpg" alt="${esc(c.name)}"${c.rev ? ' class="rev"' : ""}><div><b>${esc(u.cardH)}: ${esc(c.name)} (${esc(c.rev ? u.rev : u.up)})</b><p>${esc(c.general)}</p><p><em>${esc(z ? "感情" : "Love")}:</em> ${esc(c.love)} <em>${esc(z ? "工作与财运" : "Work")}:</em> ${esc(c.work)}</p></div></div>
  <div class="mbal"><h4>${esc(u.balH)}</h4><p>${esc(B.verdict)}</p>
   <p><b>${esc(u.addH)} ${esc(B.need)}:</b> ${esc(B.add[0])}; ${esc(B.add[1])}.</p>${B.ease ? `<p><b>${esc(u.easeH2)}:</b> ${esc(B.ease)}</p>` : ""}
   <div class="mcol"><b>${esc(u.luckyH)}:</b> ${B.colours.map(sw).join("")}${B.avoid.length ? ` <b class="mav">${esc(u.avoidH)}:</b> ${B.avoid.map(sw).join("")}` : ""}</div><p class="ysm">${esc(B.tip)}</p></div>
  <div class="rows">${row(love, esc(m.love))}${row(u.workH, esc(m.work))}${row(u.bodyH, esc(m.body))}${row(u.tryH + " / " + u.skipH, `<b>${esc(u.tryH)}:</b> ${esc(m.tryIt)} <b>${esc(u.skipH)}:</b> ${esc(m.skipIt)}`)}${row(u.goodH, esc(days(m.good, z)) + ` &nbsp;<b>${esc(u.slowH)}:</b> ${esc(days(m.slow, z))}`)}</div>
  <p class="ysm">${esc(u.shifts)}: ${z ? `${m.m} 月 ${m.shift} 日 ${esc(m.shiftTime)}` : `${esc(m.name)} ${m.shift}, ${esc(m.shiftTime)}`}</p></article>`;
  }
  const foot = (u, n, N) => `<footer class="yfoot"><span>Springtime Daisies · 2027</span><span>${n} / ${N}</span></footer>`;
  function html(r, opt) {
    const z = (opt && opt.lang) === "z", pr = !!(opt && opt.print), u = r.ui, logo = (opt && opt.logo) || "logo.png", N = 16;
    const b = r.born || {}, pages = [];
    pages.push(`<section class="yp ycover"><img src="${esc(logo)}" alt="" class="ylogo"><div class="yeye">${esc(u.eyebrow)}</div><h1>${esc(u.title)}</h1><p class="ysub">${esc(u.coverSub)}</p>
  <div class="ydl"><div><small>${esc(u.born)}</small><b>${esc(b.date)}${b.time ? " " + esc(b.time) : ""}</b></div><div><small>${esc(u.placeL)}</small><b>${esc(b.place)}</b></div><div><small>${esc(u.status)}</small><b>${esc(r.married ? u.married : u.single)}</b></div><div><small>${esc(u.dmH)}</small><b>${esc(r.chart.dm)}</b></div></div>
  ${foot(u, 1, N)}</section>`);
    pages.push(chartPage(r, u, z, 2, N), overviewPage(r, u, z, 3, N));
    for (let i = 0; i < 12; i++) pages.push(`<section class="yp ymp">${month(r.months[i], r, u, z)}${foot(u, 4 + i, N)}</section>`);
    pages.push(`<section class="yp yend"><h2>${esc(u.closeH)}</h2><p class="yclose">${esc(r.close)}</p><div class="bless"><img src="${esc(logo)}" alt=""></div><p class="ysm">${esc(u.foot)}</p>${foot(u, N, N)}</section>`);
    if (pr) return `<div class="yx yprint">${pages.map((p) => p.replace(/^<section class="yp/, '<section class="yp').replace(/<section class="yp([^"]*)">/, `<section class="yp$1"><div class="yhead">Springtime Daisies · ${esc(u.title)}</div>`)).join("")}</div>`;
    return `<div class="cx yx"><div class="ybar"><button class="cta" id="ypdf" type="button">⬇ ${esc(u.save)}</button><small>${esc(u.saveHint)}</small></div>${pages.join("")}</div>`;
  }
  function mount(el, r, opt) {
    const b = el.querySelector("#ypdf"); if (!b) return;
    const label = b.textContent, z = (opt && opt.lang) === "z";
    const load = () => window.YearPdf ? Promise.resolve() : new Promise((ok, no) => { const sc = document.createElement("script"); sc.src = "year_pdf.js?v=1"; sc.onload = ok; sc.onerror = no; document.head.appendChild(sc); });
    const fallback = () => { try { localStorage.setItem("yearPrint", JSON.stringify({ r: r, lang: (opt && opt.lang) || "e", t: Date.now() })); } catch (e) { return window.print(); } const w = window.open("year_print.html", "_blank"); if (!w) location.href = "year_print.html"; };
    b.onclick = async () => {
      if (b.disabled) return; b.disabled = true;
      try {
        await load(); if (document.fonts && document.fonts.ready) await document.fonts.ready;
        const res = await window.YearPdf.make(r, { lang: (opt && opt.lang) || "e" }, (n, N) => { b.textContent = (z ? "正在制作 PDF… " : "Making your PDF… ") + n + "/" + N; });
        window.YearPdf.download(res.blob, "Springtime-2027-Year-Reading.pdf"); b.textContent = (z ? "✓ 已保存 · 再下载一次" : "✓ Saved · download again");
      } catch (e) { b.textContent = label; fallback(); }
      b.disabled = false;
    };
  }
  window.YearView = { html, mount };
})();
