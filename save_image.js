/* SaveImage(canvas, filename): works on desktop (download) and on phones/in-app browsers (full-screen picture + Share/Save button + "press and hold"). */
(function () {
  const zh = /^zh/i.test(document.documentElement.lang || navigator.language || "");
  const T = zh ? { hint: "长按图片，选择「保存到相册」", share: "分享 / 保存", close: "关闭", fail: "无法生成图片，请截图保存。" }
               : { hint: "Press and hold the picture, then choose “Save to Photos”", share: "Share / Save", close: "Close", fail: "Couldn't make the picture. Please take a screenshot instead." };
  const touch = /iPhone|iPad|iPod|Android|Mobile|FBAN|FBAV|Instagram|MicroMessenger|Line\//i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform));
  function overlay(url, blob, name) {
    const o = document.createElement("div");
    o.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(40,28,20,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:14px;gap:12px;overflow:auto";
    const im = document.createElement("img"); im.src = url; im.alt = name; im.style.cssText = "max-width:100%;max-height:68vh;border-radius:10px;-webkit-touch-callout:default;-webkit-user-select:auto;user-select:auto";
    const p = document.createElement("div"); p.textContent = T.hint; p.style.cssText = "color:#fff;font:15px/1.4 sans-serif;text-align:center";
    const row = document.createElement("div"); row.style.cssText = "display:flex;gap:10px";
    const mk = (t, f) => { const b = document.createElement("button"); b.type = "button"; b.textContent = t; b.onclick = f; b.style.cssText = "padding:11px 20px;border-radius:999px;border:0;font:600 15px sans-serif;background:#fff;color:#4A3427"; return b; };
    if (blob && window.File && navigator.canShare && navigator.share) {
      const file = new File([blob], name, { type: "image/png" });
      if (navigator.canShare({ files: [file] })) row.appendChild(mk(T.share, () => { navigator.share({ files: [file] }).catch(() => {}); }));
    }
    row.appendChild(mk(T.close, () => o.remove()));
    o.append(im, p, row); document.body.appendChild(o);
  }
  window.SaveImage = function (c, name) {
    const finish = (blob) => {
      try {
        const url = blob ? URL.createObjectURL(blob) : c.toDataURL("image/png");
        if (touch) return overlay(url, blob, name);
        const a = document.createElement("a"); a.download = name; a.href = url; document.body.appendChild(a); a.click(); a.remove();
      } catch (e) { alert(T.fail); }
    };
    try { if (c.toBlob) c.toBlob(finish, "image/png"); else finish(null); } catch (e) { alert(T.fail); }
  };
})();
