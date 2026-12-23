/* Procedural illustrated portrait ("artist's impression"). SpousePortrait.svg(spec) -> SVG string. */
(function () {
  "use strict";
  const FACE = {
    oval: "M150 68 C108 68 90 106 90 150 C90 206 116 252 150 254 C184 252 210 206 210 150 C210 106 192 68 150 68Z",
    round: "M150 72 C104 72 86 112 86 156 C86 214 114 250 150 252 C186 250 214 214 214 156 C214 112 196 72 150 72Z",
    long: "M150 62 C112 62 98 100 98 146 C98 206 118 262 150 266 C182 262 202 206 202 146 C202 100 188 62 150 62Z",
    heart: "M150 70 C104 70 86 106 88 146 C90 192 120 244 150 258 C180 244 210 192 212 146 C214 106 196 70 150 70Z",
    square: "M150 72 C112 72 94 100 94 140 L96 190 C98 228 122 252 150 254 C178 252 202 228 204 190 L206 140 C206 100 188 72 150 72Z",
  };
  const EYE = {
    almond: (c) => `<path d="M-17 1 C-9 -9 9 -9 17 0 C9 8 -9 9 -17 1Z" fill="#fff"/><circle cx="0" cy="0" r="6.4" fill="${c}"/><circle cx="0" cy="0" r="3" fill="#2a1a14"/><circle cx="2" cy="-2.2" r="1.5" fill="#fff"/><path d="M-18 1 C-9 -10 9 -10 18 -1" fill="none" stroke="#2a1a14" stroke-width="2.6" stroke-linecap="round"/>`,
    up: (c) => `<path d="M-17 3 C-9 -8 9 -10 19 -3 C9 6 -9 9 -17 3Z" fill="#fff"/><circle cx="1" cy="0" r="6.2" fill="${c}"/><circle cx="1" cy="0" r="3" fill="#2a1a14"/><circle cx="3" cy="-2.2" r="1.5" fill="#fff"/><path d="M-18 4 C-9 -8 9 -11 21 -5" fill="none" stroke="#2a1a14" stroke-width="2.8" stroke-linecap="round"/>`,
    round: (c) => `<ellipse cx="0" cy="0" rx="14" ry="10" fill="#fff"/><circle cx="0" cy="0" r="7.6" fill="${c}"/><circle cx="0" cy="0" r="3.6" fill="#2a1a14"/><circle cx="2.4" cy="-2.6" r="2" fill="#fff"/><path d="M-15 -1 C-9 -12 9 -12 15 -1" fill="none" stroke="#2a1a14" stroke-width="2.6" stroke-linecap="round"/>`,
    soft: (c) => `<path d="M-17 -2 C-9 -9 9 -9 17 -1 C10 9 -10 10 -17 -2Z" fill="#fff"/><circle cx="0" cy="0.5" r="7" fill="${c}"/><circle cx="0" cy="0.5" r="3.3" fill="#2a1a14"/><circle cx="2.2" cy="-1.8" r="1.7" fill="#fff"/><path d="M-18 -3 C-9 -11 9 -11 18 0" fill="none" stroke="#2a1a14" stroke-width="2.6" stroke-linecap="round"/>`,
    sharp: (c) => `<path d="M-18 2 C-8 -7 8 -8 19 -3 C8 5 -8 7 -18 2Z" fill="#fff"/><circle cx="0.5" cy="-0.5" r="5.8" fill="${c}"/><circle cx="0.5" cy="-0.5" r="2.8" fill="#2a1a14"/><circle cx="2.4" cy="-2.5" r="1.3" fill="#fff"/><path d="M-19 2 C-8 -9 8 -10 21 -5" fill="none" stroke="#2a1a14" stroke-width="3" stroke-linecap="round"/>`,
  };
  const BROW = {
    straight: (c) => `<path d="M-18 -22 C-8 -25 8 -25 18 -23" stroke="${c}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`,
    arched: (c) => `<path d="M-18 -19 C-8 -29 8 -30 19 -20" stroke="${c}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`,
    soft: (c) => `<path d="M-17 -20 C-8 -26 6 -27 17 -22" stroke="${c}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`,
    bold: (c) => `<path d="M-19 -21 C-8 -26 8 -26 19 -22" stroke="${c}" stroke-width="5.6" fill="none" stroke-linecap="round"/>`,
    angled: (c) => `<path d="M-19 -19 C-8 -24 8 -27 19 -27" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  };
  const NOSE = {
    soft: (s) => `<path d="M150 170 C147 186 142 194 144 198 C148 202 154 202 157 198" fill="none" stroke="${s}" stroke-width="2.4" stroke-linecap="round"/>`,
    straight: (s) => `<path d="M150 166 L150 194 M143 199 C147 203 153 203 157 199" fill="none" stroke="${s}" stroke-width="2.4" stroke-linecap="round"/>`,
    small: (s) => `<path d="M146 192 C148 196 152 196 154 192" fill="none" stroke="${s}" stroke-width="2.4" stroke-linecap="round"/><circle cx="150" cy="186" r="1.4" fill="${s}" opacity=".5"/>`,
  };
  const MOUTH = {
    smile: () => `<path d="M132 220 C142 234 158 234 168 220 C158 224 142 224 132 220Z" fill="#b8505a"/><path d="M134 220 C144 224 156 224 166 220" stroke="#8c3a44" stroke-width="1.6" fill="none" stroke-linecap="round"/>`,
    gentle: () => `<path d="M135 222 C144 229 156 229 165 222" stroke="#b8505a" stroke-width="3.6" fill="none" stroke-linecap="round"/>`,
    full: () => `<path d="M133 221 C140 214 147 216 150 219 C153 216 160 214 167 221 C160 232 140 232 133 221Z" fill="#c4606a"/><path d="M134 221 C144 224 156 224 166 221" stroke="#8c3a44" stroke-width="1.4" fill="none"/>`,
    thin: () => `<path d="M137 223 C145 226 155 226 163 223" stroke="#a8505a" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  };
  const HAIR_FRONT = {
    side: "M88 150 C80 92 114 56 152 56 C194 56 220 92 212 150 C206 118 192 98 168 92 C150 112 116 126 88 150Z",
    curtain: "M88 152 C80 90 114 56 150 56 C186 56 220 90 212 152 C206 118 182 94 150 88 C118 94 94 118 88 152Z",
    crop: "M90 142 C86 84 116 60 150 60 C186 60 216 84 210 142 C202 108 182 90 150 90 C118 90 98 108 90 142Z",
    bangs: "M90 152 C82 90 116 58 150 58 C184 58 218 90 210 152 L206 116 C182 108 118 108 94 116Z",
    swept: "M90 146 C82 86 118 52 156 54 C196 56 222 90 210 146 C206 112 192 92 170 84 C142 92 108 110 90 146Z",
  };
  const mix = (a, b, t) => { const p = (h) => { if (h.length === 4) h = "#" + h[1] + h[1] + h[2] + h[2] + h[3] + h[3]; return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); }; const x = p(a), y = p(b); return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join(""); };
  function svg(s) {
    const skin = s.skin || "#F2CBA8", sh = mix(skin, "#a8704a", 0.35), hair = s.hair, hl = mix(hair, "#ffffff", 0.22), cloth = s.cloth, ec = s.eyeColor || "#5a3a2a", bc = mix(hair, "#000000", 0.1);
    const id = "p" + Math.random().toString(36).slice(2, 7);
    let back = "", front = "", acc = "";
    const long = s.hairstyle === "long" || s.hairstyle === "wavy" || s.hairstyle === "bob" || s.hairstyle === "bun" || s.hairstyle === "ponytail";
    if (s.hairstyle === "long") back = `<path d="M82 150 C70 66 112 38 150 38 C188 38 230 66 218 150 C222 214 234 262 226 318 L74 318 C66 262 78 214 82 150Z" fill="${hair}"/>`;
    if (s.hairstyle === "wavy") back = `<path d="M82 150 C68 62 112 36 150 36 C188 36 232 62 218 150 C230 190 218 214 232 246 C222 272 238 292 226 320 L74 320 C62 292 78 272 68 246 C82 214 70 190 82 150Z" fill="${hair}"/>`;
    if (s.hairstyle === "bob") back = `<path d="M84 150 C72 66 112 40 150 40 C188 40 228 66 216 150 C220 190 218 226 208 244 C190 236 110 236 92 244 C82 226 80 190 84 150Z" fill="${hair}"/>`;
    if (s.hairstyle === "bun") back = `<circle cx="150" cy="40" r="23" fill="${hair}"/><circle cx="143" cy="34" r="7" fill="${hl}" opacity=".5"/>`;
    if (s.hairstyle === "ponytail") back = `<path d="M206 70 C250 80 258 150 238 212 C230 190 226 150 210 112Z" fill="${hair}"/>`;
    if (s.hairstyle === "curly") back = [[96, 96, 24], [118, 66, 26], [150, 54, 28], [182, 66, 26], [204, 96, 24], [84, 130, 20], [216, 130, 20], [100, 152, 18], [200, 152, 18]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${hair}"/>`).join("");
    const frontShape = s.fringe && HAIR_FRONT[s.fringe] ? `<path d="${HAIR_FRONT[s.fringe]}" fill="${hair}"/><path d="${HAIR_FRONT[s.fringe]}" fill="url(#${id}h)" opacity=".5"/>` : "";
    const strands = s.hairstyle === "long" || s.hairstyle === "wavy" ? `<path d="M86 160 C78 210 84 262 74 318 L112 318 C104 262 100 210 96 168Z" fill="${hair}"/><path d="M214 160 C222 210 216 262 226 318 L188 318 C196 262 200 210 204 168Z" fill="${hair}"/>` : "";
    const curlFront = s.hairstyle === "curly" ? [[120, 84, 16], [150, 78, 18], [180, 84, 16]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${hair}"/>`).join("") : "";
    const glasses = s.glasses ? `<g fill="none" stroke="#C9A36B" stroke-width="2.2"><${s.glasses === "round" ? 'circle cx="122" cy="158" r="19"' : 'rect x="102" y="142" width="40" height="32" rx="9"'}/><${s.glasses === "round" ? 'circle cx="178" cy="158" r="19"' : 'rect x="158" y="142" width="40" height="32" rx="9"'}/><path d="M141 156 C146 152 154 152 159 156"/><path d="M103 154 L92 150 M197 154 L208 150"/></g>` : "";
    const earr = s.earrings ? `<circle cx="89" cy="186" r="3.6" fill="#E3C27A"/><circle cx="211" cy="186" r="3.6" fill="#E3C27A"/>` : "";
    const neckline = s.neckline === "v" ? `<path d="M118 290 L150 326 L182 290Z" fill="${skin}"/><path d="M118 290 L150 326 L182 290" fill="none" stroke="${mix(cloth, "#000", .15)}" stroke-width="3"/>` : s.neckline === "collar" ? `<path d="M120 288 L150 312 L180 288 L196 300 L150 340 L104 300Z" fill="#fff" opacity=".92"/><path d="M150 312 L150 360" stroke="${mix(cloth, "#000", .2)}" stroke-width="2"/>` : `<path d="M118 290 C130 312 170 312 182 290 C170 300 130 300 118 290Z" fill="${skin}"/>`;
    const sw = s.masc ? "M26 360 C32 314 76 290 124 286 L176 286 C224 290 268 314 274 360Z" : "M50 360 C54 316 86 292 124 288 L176 288 C214 292 246 316 250 360Z";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 360" role="img" aria-label="Illustrated portrait"><defs><linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF3DC"/><stop offset="1" stop-color="#F0D9B0"/></linearGradient><linearGradient id="${id}h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient><radialGradient id="${id}f" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="${mix(skin, "#fff", .18)}"/><stop offset="1" stop-color="${skin}"/></radialGradient><clipPath id="${id}c"><path d="M0 360 V150 C0 62 60 8 150 8 C240 8 300 62 300 150 V360Z"/></clipPath></defs>
<g clip-path="url(#${id}c)"><rect width="300" height="360" fill="url(#${id}b)"/><circle cx="60" cy="70" r="2.4" fill="#fff"/><circle cx="244" cy="96" r="3" fill="#fff"/><circle cx="48" cy="170" r="1.8" fill="#fff"/><circle cx="256" cy="190" r="2" fill="#fff"/><path d="M236 40 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z" fill="#fff" opacity=".9"/><path d="M52 112 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2z" fill="#fff" opacity=".8"/>
${back}
<path d="${s.masc ? "M122 226 C123 262 118 282 110 298 L190 298 C182 282 177 262 178 226Z" : "M126 226 C128 262 124 282 118 296 L182 296 C176 282 172 262 174 226Z"}" fill="${sh}"/>
<path d="${sw}" fill="${cloth}"/><path d="${sw}" fill="url(#${id}h)" opacity=".5"/>${neckline}${strands}
<ellipse cx="90" cy="164" rx="9" ry="15" fill="${skin}"/><ellipse cx="210" cy="164" rx="9" ry="15" fill="${skin}"/>${earr}
<path d="${FACE[s.face]}" fill="url(#${id}f)"/>
<path d="M150 254 C130 258 118 244 112 228" fill="none" stroke="${sh}" stroke-width="2" opacity=".25"/>
<circle cx="112" cy="198" r="15" fill="#F08A8A" opacity=".22"/><circle cx="188" cy="198" r="15" fill="#F08A8A" opacity=".22"/>
<g transform="translate(122 158)">${EYE[s.eyes](ec)}<g transform="translate(0 2)">${BROW[s.brows](bc)}</g></g>
<g transform="translate(178 158) scale(-1 1)">${EYE[s.eyes](ec)}<g transform="translate(0 2)">${BROW[s.brows](bc)}</g></g>
${NOSE[s.nose](sh)}${MOUTH[s.mouth]()}${s.mole ? `<circle cx="${s.mole[0]}" cy="${s.mole[1]}" r="1.8" fill="#5a3a2a"/>` : ""}${glasses}
${frontShape}${curlFront}</g></svg>`;
  }
  window.SpousePortrait = { svg };
})();
