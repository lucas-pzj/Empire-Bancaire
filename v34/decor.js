'use strict';
// ================= LE DESSIN : têtes, passants et décors, les mêmes que dans Empire Fast-Food et Empire Clandestin =================
(function(){
let SCN = 0;
const hsh = s => { s = String(s); let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; return h >>> 0; };
const tap = (k, inner) => inner, first = p => p.n;
const SKIN = {'\u{1F3FB}': '#f7d9c0', '\u{1F3FC}': '#efc6a1', '\u{1F3FD}': '#d19c6e', '\u{1F3FE}': '#9c6643', '\u{1F3FF}': '#6e462e'};
const BGS = ['#ffd58a', '#a9d8ff', '#ffc2b5', '#c9e8b4', '#d9c8ff', '#ffe08a', '#b6ece0', '#ffcfe3'];
// tout ce qui rend une tête unique ; p.fs change le tirage quand deux collègues se ressemblent trop
function faceBits(p) {
  const id = (p.id || p.n) + (p.fs || ''), h = hsh(id), z = hsh('z' + id), m = /[\u{1F3FB}-\u{1F3FF}]/u.exec(p.e || ''), tone = m ? m[0] : '\u{1F3FC}', dark = /[\u{1F3FE}\u{1F3FF}]/u.test(tone), light = /[\u{1F3FB}\u{1F3FC}]/u.test(tone) && !!m;
  const f = p.g === 'f', age = p.age || 25, st = (h >>> 7) % 6, full = !f && (h >>> 11) % 4 === 0;
  return {h, z, f, st, sk: SKIN[tone], bg: BGS[h % BGS.length],
    hc: age > 52 ? '#a9a4a0' : /👱/u.test(p.e || '') ? '#e0b24f' : /🦰/u.test(p.e || '') ? '#b9552b' : dark ? '#211815' : light ? ['#2b1d18', '#5a3823', '#8a5a33', '#3b2a22', '#d3a54c'][h % 5] : ['#1f1715', '#3a251b', '#2b1d18'][h % 3],
    beard: f || age < 20 ? '' : full ? 'full' : ['mous', 'goat', 'stub', '', '', '', ''][(z >>> 3) % 7],
    long: !f && st !== 1 && st !== 5 && z % 6 === 0, bangs: f && (z >>> 15) % 3 === 0,
    gl: (h >>> 14) % 5 === 0, frk: light && (z >>> 7) % 5 === 0, ear: (z >>> 11) % (f ? 3 : 7) === 0, cap: ['back', 'visor', '', '', '', ''][(z >>> 19) % 6], old: age > 46};
}
// dessin dans une boîte 48×48 ; o.cap couleur de casquette, o.top couleur du t-shirt
function faceIn(p, o) {
  o = o || {}; const x = faceBits(p), {h, f, st, sk, hc} = x;
  const mood = o.mood != null ? o.mood : p.mood == null ? 60 : p.mood, top = o.top || ['#3b82c4', '#2f9e6a', '#7a4bd1', '#d6457f', '#e0701a', '#4a4a4a'][(h >>> 4) % 6];
  let s = '';
  if (f) s += [`<path d="M11 24c-1-14 27-14 26 0l2 15H9z" fill="${hc}"/>`, `<path d="M12 24c-1-13 25-13 24 0v9H12z" fill="${hc}"/>`, `<circle cx="24" cy="7" r="5.5" fill="${hc}"/>`, `<path d="M34 14c9 2 7 16 3 22l-5-9z" fill="${hc}"/>`, `<circle cx="13" cy="20" r="7" fill="${hc}"/><circle cx="35" cy="20" r="7" fill="${hc}"/><circle cx="14" cy="29" r="5.5" fill="${hc}"/><circle cx="34" cy="29" r="5.5" fill="${hc}"/>`, `<path d="M11 24c-1-14 27-14 26 0l1 11H10z" fill="${hc}"/>`][st];
  else if (x.long) s += `<path d="M12.4 19c-1.8 8-1.4 13 .2 16.5h22.8c1.6-3.5 2-8.5.2-16.5z" fill="${hc}"/>`;
  s += `<path d="M7 48c0-9 7-12 17-12s17 3 17 12z" fill="${top}"/><rect x="20" y="31" width="8" height="8" rx="3" fill="${sk}"/><path d="M20 36q4 3 8 0v1.5q-4 3-8 0z" fill="rgba(0,0,0,.12)"/>`;
  s += `<ellipse cx="24" cy="23" rx="10.5" ry="12" fill="${sk}"/><circle cx="13.6" cy="24" r="2.2" fill="${sk}"/><circle cx="34.4" cy="24" r="2.2" fill="${sk}"/>`;
  if (x.ear) s += `<circle cx="13.2" cy="27" r="1.2" fill="#f4c531" stroke="#a87b0c" stroke-width=".4"/>` + (f ? `<circle cx="34.8" cy="27" r="1.2" fill="#f4c531" stroke="#a87b0c" stroke-width=".4"/>` : '');
  // ce qui dépasse sur les côtés, même sous une casquette
  if (!f) s += [`<path d="M13.3 16.5v7l1.9-1.6.7-5.4zM34.7 16.5v7l-1.9-1.6-.7-5.4z" fill="${hc}"/>`, `<path d="M13.4 16.5v5.5l1.5-1 .5-4.5zM34.6 16.5v5.5l-1.5-1-.5-4.5z" fill="${hc}" opacity=".45"/>`, `<g fill="${hc}"><circle cx="13.3" cy="18.3" r="2.9"/><circle cx="12.9" cy="22" r="2.3"/><circle cx="34.7" cy="18.3" r="2.9"/><circle cx="35.1" cy="22" r="2.3"/></g>`, `<path d="M14.3 16v2.4q2.3 3.5 5 .9 1.9 2.6 4.3.3 2.2 2.3 4.5-.1 3 2.4 5.6-1.1V16z" fill="${hc}"/>`, `<path d="M13.3 16.5v11.7l2.3 1.6.4-13.3zM34.7 16.5v11.7l-2.3 1.6-.4-13.3z" fill="${hc}"/>`, ''][st];
  else if (x.bangs) s += `<path d="M13.8 16v4.2q3.7 1.6 6.2 0 4 2 8 0 3.3 1.6 6.2 0V16z" fill="${hc}"/>`;
  if (x.beard === 'full') s += `<path d="M13.6 24c0 14 20.8 14 20.8 0-1 5-4 4.5-6 4.5h-8.8c-2 0-5 .5-6-4.5z" fill="${hc}" opacity=".92"/>`;
  else if (x.beard === 'stub') s += `<path d="M13.6 24c0 14 20.8 14 20.8 0-1 5-4 3-6 3h-8.8c-2 0-5 2-6-3z" fill="${hc}" opacity=".26"/>`;
  else if (x.beard === 'goat') s += `<path d="M20.2 31.8q3.8 2 7.6 0l-1 2.9q-2.8 2-5.6 0z" fill="${hc}"/>`;
  const hair = f ? `<path d="M13 21c0-13 22-13 22 0-3-5-6-6.5-11-6.5S16 16 13 21z" fill="${hc}"/>` : [`<path d="M13 20c-1-13 23-13 22 0-2-5-5-6-11-6s-9 1-11 6z" fill="${hc}"/>`, `<path d="M13.5 18c1-9 20-9 21 0-3-3-18-3-21 0z" fill="${hc}" opacity=".85"/>`, `<g fill="${hc}"><circle cx="16" cy="14" r="4.5"/><circle cx="21" cy="11" r="5"/><circle cx="27" cy="11" r="5"/><circle cx="32" cy="14" r="4.5"/></g>`, `<path d="M13 19c-1-14 24-13 22 1-1-4-3-6-6-6-6 3-13 1-16 5z" fill="${hc}"/>`, `<path d="M13.4 18.5c-.8-4-.6-8 .6-10.3q1-2.2 3.6-2.7 6.400-1.300 12.8 0 2.600.5 3.6 2.7c1.200 2.300 1.400 6.300.6 10.3-1.400-3.6-3-5-5-5.300q-5.6-.8-11.2 0c-2 .3-3.6 1.700-5 5.300z" fill="${hc}"/>`, ''][st];
  if (o.cap && x.cap === 'visor') s += hair + `<path d="M12.3 17.2q11.7-4.4 23.4 0v2.3q-11.7-3.6-23.4 0z" fill="${o.cap}"/><path d="M11.2 18.7q12.8-5 25.6 0-12.8-1.8-25.6 0z" fill="rgba(0,0,0,.3)"/>`;
  else if (o.cap) s += `<path d="M12.5 17c0-12 23-12 23 0z" fill="${o.cap}"/>` + (x.cap === 'back' ? `<path d="M18.8 17a5.2 4.3 0 0 1 10.4 0z" fill="${f || st !== 5 ? hc : sk}"/><path d="M18 17h12" stroke="${o.cap}" stroke-width="2"/><path d="M18 17h12" stroke="rgba(0,0,0,.25)" stroke-width="2"/>` : `<rect x="11" y="15.6" width="26" height="3.4" rx="1.7" fill="${o.cap}"/><rect x="11" y="15.6" width="26" height="3.4" rx="1.7" fill="rgba(0,0,0,.28)"/>`) + `<path d="M12.5 17c0-12 23-12 23 0z" fill="none" stroke="rgba(255,255,255,.25)"/>`;
  else s += hair;
  const y = 23.5, br = mood < 30 ? ['M17 19.5l5 1.8', 'M31 19.5l-5 1.8'] : mood > 74 ? ['M17 19.4q2.5-1.6 5 0', 'M26 19.4q2.5-1.6 5 0'] : ['M17 19.8h5', 'M26 19.8h5'];
  if (x.bangs || (!f && st === 3)) { br[0] = br[0].replace(/M(\S+) 19\.\d/, 'M$1 21'); br[1] = br[1].replace(/M(\S+) 19\.\d/, 'M$1 21'); }
  s += `<path d="${br[0]}${br[1]}" stroke="${hc === '#a9a4a0' ? '#7b7672' : hc}" stroke-width="1.3" stroke-linecap="round" fill="none"/>`;
  s += (p.nrj != null && p.nrj < 25) ? `<path d="M17.5 ${y}h4M26.5 ${y}h4" stroke="#2a1a14" stroke-width="1.6" stroke-linecap="round"/>` : `<g class="eye"><circle cx="19.6" cy="${y}" r="1.6" fill="#2a1a14"/><circle cx="28.4" cy="${y}" r="1.6" fill="#2a1a14"/></g>`;
  if (x.old) s += `<path d="M15.6 26.4l1.9 .7M32.4 26.4l-1.9 .7" stroke="rgba(60,30,20,.35)" stroke-width=".8" stroke-linecap="round"/>`;
  if (x.frk) s += `<g fill="#b5683c" opacity=".7"><circle cx="17" cy="26.6" r=".55"/><circle cx="18.8" cy="27.4" r=".55"/><circle cx="20.3" cy="26.5" r=".55"/><circle cx="27.7" cy="26.5" r=".55"/><circle cx="29.2" cy="27.4" r=".55"/><circle cx="31" cy="26.6" r=".55"/></g>`;
  if (x.gl) s += `<g fill="none" stroke="#3a2a24" stroke-width="1.1"><circle cx="19.6" cy="${y}" r="3.9"/><circle cx="28.4" cy="${y}" r="3.9"/><path d="M23.5 ${y}h1"/></g>`;
  if (x.beard === 'mous') s += `<path d="M18.3 28q2.7-2.5 5.7-1 3-1.5 5.7 1-3 .9-5.7 0-2.7.9-5.7 0z" fill="${hc}"/>`;
  const dy = x.beard === 'mous' ? 1.2 : 0, mo = mood >= 72 ? '<path d="M19 28.5q5 5.5 10 0z" fill="#fff" stroke="#7a2e22" stroke-width="1"/>' : mood >= 50 ? '<path d="M20 29.2q4 2.8 8 0" stroke="#7a2e22" stroke-width="1.5" fill="none" stroke-linecap="round"/>' : mood >= 32 ? '<path d="M20.5 30h7" stroke="#7a2e22" stroke-width="1.5" stroke-linecap="round"/>' : '<path d="M20 31.2q4-3.4 8 0" stroke="#7a2e22" stroke-width="1.5" fill="none" stroke-linecap="round"/>';
  s += dy ? `<g transform="translate(0 ${dy})">${mo}</g>` : mo;
  if (mood >= 80) s += '<circle cx="16.5" cy="27.5" r="1.8" fill="#ff7a6b" opacity=".35"/><circle cx="31.5" cy="27.5" r="1.8" fill="#ff7a6b" opacity=".35"/>';
  return s;
}
function face(p, sz, o) { sz = sz || 46; return `<svg class="face" width="${sz}" height="${sz}" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="14" fill="${faceBits(p).bg}"/>${faceIn(p, o)}</svg>`; }
const LOOKS = [['h', '👨🏽', 9], ['h', '👨🏻', 4], ['h', '🧔🏻', 8], ['h', '👨🏿', 2], ['h', '👨🏾', 297], ['h', '👱🏼‍♂️', 272], ['f', '👩🏽', 1], ['f', '👩🏼', 2], ['f', '👩🏿', 3], ['f', '👩🏻‍🦰', 4], ['f', '👩🏾', 5], ['f', '👱🏻‍♀️', 6]];
const lookP = i => { const l = LOOKS[i] || LOOKS[0]; return {id: 'look' + l[0] + l[2], n: 'Toi', g: l[0], e: l[1], age: 25, mood: 70, nrj: 80}; };
const SKY = {matin: ['#8fc6e8', '#ffe0bd', '#fff3c9', 0], jour: ['#5fa9de', '#c9e6f4', '#fff6cf', 0], soir: ['#6a3a83', '#ff9c5b', '#ffd9a0', 1], nuit: ['#191231', '#5b2d5c', '#f1ead6', 2]};
const skyK = () => ['matin', 'jour', 'soir', 'jour', 'nuit', 'soir'][Math.floor((S ? S.week : 0) / 4.33) % 6];
const BETON = ['#d8cabb', '#c4b3a6', '#cfd2cf', '#c9a892', '#b7b0b4', '#dcc9a6'];
const TOPS = ['#2c72cf', '#c43b3b', '#26313f', '#1f9a62', '#f07a24', '#7d4aa8', '#e8e4dc', '#d44b8a', '#4b5a34', '#111827'];
const PANTS = ['#1f2430', '#39424f', '#5a5048', '#20345c', '#2b2b2b', '#6a6f78'];
const DISP = "font-family=\"'Barlow Condensed',Barlow,sans-serif\" font-weight=\"800\" font-style=\"italic\"";
const T = (x, y, s, f, t, o) => `<text x="${x}" y="${y}" font-size="${s}" fill="${f}" text-anchor="${(o && o.a) || 'middle'}" ${DISP} ${o && o.x || ''}>${esc(t)}</text>`;
// ---------- Une tour, ses fenêtres et la vie dedans ----------
function towerS(x, w, top, c, seed, nt, base) {
  base = base || 168; const cols = Math.max(2, Math.round(w / 18)), rows = Math.max(1, Math.floor((base - top - 14) / 17)), cw = w / cols;
  let s = `<rect x="${x}" y="${top}" width="${w}" height="${base - top}" fill="${c}"/><rect x="${x}" y="${top}" width="${(w * 0.1).toFixed(1)}" height="${base - top}" fill="rgba(0,0,0,.1)"/><rect x="${x - 2}" y="${top - 5}" width="${w + 4}" height="7" fill="${c}"/><rect x="${x - 2}" y="${top - 5}" width="${w + 4}" height="7" fill="rgba(0,0,0,.18)"/>`;
  for (let r = 0; r < rows; r++) for (let i = 0; i < cols; i++) {
    const z = hsh(seed + ':' + r + ':' + i), lit = z % 100 < [12, 34, 52][nt], X = x + i * cw + cw * 0.18, Y = top + 8 + r * 17, W = cw * 0.64, k = (z >>> 8) % 15;
    s += `<rect x="${X.toFixed(1)}" y="${Y}" width="${W.toFixed(1)}" height="10" rx=".8" fill="${lit ? '#ffd57a' : nt ? '#39304d' : '#7fa3b8'}"/>`;
    if (k === 0) s += `<path d="M${X.toFixed(1)} ${Y + 11.5}h${W.toFixed(1)}" stroke="#6b5d55" stroke-width=".7"/><rect x="${(X + 1).toFixed(1)}" y="${Y + 11.5}" width="3" height="4" fill="#e85d5d"/><rect x="${(X + 5).toFixed(1)}" y="${Y + 11.5}" width="2.6" height="5" fill="#f4f1ea"/><rect x="${(X + 8.4).toFixed(1)}" y="${Y + 11.5}" width="2.4" height="3.6" fill="#4c8fd0"/>`;
    else if (k === 1) s += `<circle cx="${(X + W).toFixed(1)}" cy="${Y + 8}" r="3.1" fill="#e9e6e0" stroke="#a59c94" stroke-width=".6"/><path d="M${(X + W).toFixed(1)} ${Y + 8}l2.4 -2" stroke="#6d655f" stroke-width=".7"/>`;
    else if (k === 2) s += `<rect x="${X.toFixed(1)}" y="${Y + 9}" width="${W.toFixed(1)}" height="2.4" fill="#8a5a3c"/><circle cx="${(X + 2.4).toFixed(1)}" cy="${Y + 8}" r="1.9" fill="#4f9a4a"/><circle cx="${(X + 6).toFixed(1)}" cy="${Y + 7.6}" r="2.2" fill="#63b35c"/><circle cx="${(X + 9).toFixed(1)}" cy="${Y + 8.2}" r="1.6" fill="#e0559a"/>`;
    else if (k === 3 && lit) s += `<circle cx="${(X + W / 2).toFixed(1)}" cy="${Y + 4.6}" r="2" fill="#5a3b2c"/><path d="M${(X + W / 2 - 3.4).toFixed(1)} ${Y + 10}q3.400-5.400 6.800 0z" fill="#5a3b2c"/>`;
    else if (k === 4) s += `<rect x="${X.toFixed(1)}" y="${Y}" width="${(W * 0.42).toFixed(1)}" height="10" fill="#d98c6a" opacity=".75"/>`;
  }
  return s;
}
const antenna = (x, y) => `<path d="M${x} ${y}v-15M${x - 5} ${y - 12}h10M${x - 3.500} ${y - 9}h7" stroke="#5a5058" stroke-width="1.1"/>`;
const treeS = (x, y) => `<path d="M${x} ${y}v-17" stroke="#6b4a32" stroke-width="3.4"/><circle cx="${x}" cy="${y - 23}" r="11" fill="#4c8f52"/><circle cx="${x + 6}" cy="${y - 28}" r="7" fill="#63ab64"/><circle cx="${x - 6}" cy="${y - 27}" r="6" fill="#57a05b"/>`;
const lampS = (x, y, nt) => (nt ? `<path d="M${x + 9} ${y - 68}l-24 68h52z" fill="#ffe7a0" opacity=".2"/>` : '') + `<path d="M${x} ${y}v-66q0-7 9-7" stroke="#4a4550" stroke-width="2.600" fill="none"/><rect x="${x + 6}" y="${y - 76}" width="11" height="4.600" rx="2" fill="${nt ? '#ffe28a' : '#8d8791'}"/>`;
const carS = (c, pol) => `<rect x="0" y="-15" width="56" height="13" rx="5" fill="${c}"/><path d="M9-15q4-11 13-11h13q8 0 12 11z" fill="${c}"/><path d="M13-16q3-7 9-7h4v7zM29-16v-7h5q6 0 9 7z" fill="#bfe3f3"/><circle cx="12" cy="-2" r="5" fill="#1b1d22"/><circle cx="44" cy="-2" r="5" fill="#1b1d22"/><circle cx="12" cy="-2" r="2" fill="#a3a9b1"/><circle cx="44" cy="-2" r="2" fill="#a3a9b1"/>${pol ? `<rect x="2" y="-11" width="52" height="3.400" fill="#2456b8"/><g class="gyro"><rect x="22" y="-29.500" width="6" height="4" rx="1" fill="#3f8cff"/><rect x="29" y="-29.500" width="6" height="4" rx="1" fill="#ff4d4d"/></g>` : ''}`;
// ---------- Une personne en pied (boîte 48 × 100, ancrée aux pieds) ----------
function guy(p, x, y, o) {
  o = o || {}; const z = hsh('b' + (p.id || p.n)), top = o.top || TOPS[z % TOPS.length], pant = o.pant || PANTS[(z >>> 5) % PANTS.length], k = o.s || 0.46, f = o.flip ? -1 : 1;
  let s = '';
  if (o.sit) s += `<path d="M12 66h26q4 0 4 5v6h-30z" fill="${pant}"/><rect x="34" y="72" width="8" height="21" rx="3" fill="${pant}"/><rect x="25" y="72" width="8" height="21" rx="3" fill="${pant}"/><path d="M24 92h11q4 0 4 5h-15zM33 92h11q4 0 4 5h-15z" fill="#f3f1ec"/>`;
  else s += `<rect x="14" y="66" width="9" height="28" rx="3" fill="${pant}"/><rect x="25" y="66" width="9" height="28" rx="3" fill="${pant}"/><path d="M11 93h12v5h-14q0-4 2-5zM25 93h12q2 1 2 5h-14z" fill="#f3f1ec"/>`;
  s += `<path d="M8 49c0-7 5-9 16-9s16 2 16 9v19q0 3-3 3H11q-3 0-3-3z" fill="${top}"/>`;
  if (o.kind !== 'cop' && (z >>> 9) % 3 !== 0) s += `<path d="M10.500 47v22M37.500 47v22" stroke="#fff" stroke-width="1.800" opacity=".7"/>`;
  if (o.kind === 'cop') s += `<rect x="13" y="52" width="22" height="7" rx="1" fill="#e9eef5"/>${T(24, 58, 6.5, '#17336e', 'POLICE')}`;
  s += o.wave ? `<path class="wv" d="M37 50q9-6 9-20" stroke="${top}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M11 50q-6 9-3 17" stroke="${top}" stroke-width="7" fill="none" stroke-linecap="round"/>` : o.phone ? `<path d="M37 50q8 4 1-12" stroke="${top}" stroke-width="7" fill="none" stroke-linecap="round"/><rect x="34" y="21" width="5" height="10" rx="1.500" fill="#15171c"/><path d="M11 50q-6 9-3 17" stroke="${top}" stroke-width="7" fill="none" stroke-linecap="round"/>` : `<path d="M37 50q6 9 2 18M11 50q-6 9-2 18" stroke="${top}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  if (o.bag) s += `<path d="M13 43L34 63" stroke="#1c1d22" stroke-width="2.400"/><rect x="28" y="60" width="13" height="9" rx="2" fill="#1c1d22"/><rect x="31" y="63" width="7" height="1.800" fill="#f0b429"/>`;
  s += faceIn(p, {top, cap: o.cap, mood: o.mood});
  if (o.kind === 'cop') s += `<path d="M12.500 17c0-12 23-12 23 0z" fill="#17336e"/><rect x="11" y="15.600" width="26" height="3.400" rx="1.700" fill="#0f2450"/><rect x="21" y="8" width="6" height="4" rx="1" fill="#f0b429"/>`;
  const g = `<g transform="translate(${x} ${y}) scale(${(k * f).toFixed(3)} ${k}) translate(-24 -98)"><g class="${o.still ? '' : 'bobp'}" style="animation-delay:${((z % 17) / 10).toFixed(1)}s">${s}</g></g>`;
  return o.tap ? `<g data-a="in" data-k="${esc(o.tap)}" role="button" aria-label="${esc(first(p) || 'Quelqu’un')}"><rect x="${x - 15}" y="${y - 48}" width="30" height="50" fill="transparent"/>${g}${o.mark ? `<g class="hopm"><circle cx="${x + 11}" cy="${y - 48}" r="7" fill="#e23b2e" stroke="#fff" stroke-width="1.500"/>${T(x + 11, y - 44.500, 10, '#fff', '!')}</g>` : ''}</g>` : o.say ? tap(o.say, `<rect x="${x - 13}" y="${y - 46}" width="26" height="48" fill="transparent"/>` + g) : g;
}
// ---------- Le cadre commun : ciel, tours au loin, sol, météo ----------
function frame(o, inner) {
  const id = 'sk' + (++SCN), sk = SKY[o.sky || skyK()], nt = sk[3], m = S ? curDate().getUTCMonth() : 5, H = o.h || 230;
  const far = nt === 2 ? '#3a2a52' : nt === 1 ? '#8a4f86' : '#b9cbd8', wet = !o.dry && [9, 10, 2].includes(m), snow = !o.dry && [11, 0, 1].includes(m);
  let s = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sk[0]}"/><stop offset="1" stop-color="${sk[1]}"/></linearGradient></defs><rect width="400" height="${H}" fill="url(#${id})"/>`;
  if (nt === 2) { for (let i = 0; i < 22; i++) { const z = hsh('st' + i); s += `<circle cx="${z % 400}" cy="${(z >>> 9) % 84}" r="${0.5 + (z >>> 17) % 3 * 0.3}" fill="#fff" opacity=".75"/>`; } s += `<circle cx="338" cy="34" r="15" fill="${sk[2]}"/><circle cx="332" cy="30" r="13" fill="${sk[0]}"/>`; }
  else s += `<circle cx="${nt ? 316 : 340}" cy="${nt ? 108 : 34}" r="${nt ? 26 : 15}" fill="${sk[2]}" opacity="${nt ? 0.85 : 1}"/><g class="cloud" fill="#fff" opacity="${nt ? 0.28 : 0.7}"><ellipse cx="80" cy="36" rx="26" ry="7"/><ellipse cx="96" cy="31" rx="17" ry="8"/><ellipse cx="230" cy="22" rx="22" ry="6"/></g>`;
  s += `<g fill="${far}">${[[0, 96, 34], [30, 78, 26], [58, 104, 40], [102, 88, 24], [288, 84, 30], [316, 100, 34], [350, 72, 28], [376, 92, 30]].map(r => `<rect x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${170 - r[1]}"/>`).join('')}</g>`;
  s += o.back ? o.back(nt) : '';
  s += `<rect y="168" width="400" height="16" fill="${nt === 2 ? '#5b5063' : nt === 1 ? '#b59a94' : '#cfc3b6'}"/><rect y="184" width="400" height="${H - 184}" fill="${nt === 2 ? '#2b2636' : '#5b565e'}"/><g fill="#f0e3bd" opacity=".55">${[6, 66, 126, 186, 246, 306, 366].map(x => `<rect x="${x}" y="206" width="30" height="3.600" rx="1.500"/>`).join('')}</g>`;
  s += inner(nt);
  if (wet) s += `<g stroke="#dfeaf5" stroke-width="1" opacity=".5">${[...Array(26)].map((_, i) => { const z = hsh('r' + i); return `<path class="rain" style="animation-delay:${(z % 90) / 100}s" d="M${z % 410} ${(z >>> 9) % 200}l-3 12"/>`; }).join('')}</g>`;
  if (snow) s += `<g fill="#fff">${[...Array(24)].map((_, i) => { const z = hsh('n' + i); return `<circle class="snow" style="animation-delay:-${(z % 60) / 10}s" cx="${z % 400}" cy="${(z >>> 9) % 170}" r="${1 + (z >>> 5) % 3 * 0.5}"/>`; }).join('')}</g>`;
  if (nt === 2) s += `<rect width="400" height="${H}" fill="#140d28" opacity=".13" pointer-events="none"/>`;
  return `<svg viewBox="0 0 400 ${H}" class="scn" role="img" aria-label="${esc(o.label || 'Le quartier')}">${s}</svg>`;
}

// ---------- Qui est qui ----------
const TONES = ['\u{1F3FB}', '\u{1F3FC}', '\u{1F3FC}', '\u{1F3FD}', '\u{1F3FE}', '\u{1F3FF}'];
const inL = (n, l) => { try { return l.includes(n); } catch (e) { return false; } };
const isF = p => p.sex ? p.sex === 'F' : /Mère|Sœur|Hélène|Commissaire Marie/.test((p.role || '') + ' ' + p.n) || inL(String(p.n).split(' ')[0], typeof FEMALE_X !== 'undefined' ? FEMALE_X : []) || inL(String(p.n).split(' ')[0], FEMALE);
const lookN = () => S && S.look != null ? S.look : S && S.sex === 'F' ? 6 : 0;
const meP = () => Object.assign(lookP(lookN()), {n: S.name, age: S.age, mood: S.happy, nrj: 100 - S.stress * 0.8});
// la famille partage ton teint, les autres ont le leur, toujours le même
function toP(p, fam) { const t = fam && S ? (/[\u{1F3FB}-\u{1F3FF}]/u.exec(LOOKS[lookN()][1]) || ['\u{1F3FC}'])[0] : TONES[hsh('t' + p.n) % 6]; return {id: 'eb' + p.n + (p.id || ''), n: p.n, g: isF(p) ? 'f' : 'h', e: '👤' + t, age: p.age || (p.bornW != null ? ageOf(p.bornW) : 38), mood: p.alive === false ? 45 : p.rel == null ? 58 : p.rel, nrj: 70}; }
window.faceMe = (sz, o) => face(meP(), sz || 52, Object.assign({top: '#1f3b2c'}, o));
window.faceP = (p, sz, fam) => (p.age == null && p.bornW != null && ageOf(p.bornW) < 3) ? `<span class="face bb" style="width:${sz || 44}px;height:${sz || 44}px">👶</span>` : face(toP(p, fam), sz || 44);
window.looksGrid = (cur, fn) => `<div class="looks">${LOOKS.map((l, i) => `<button class="${+cur === i ? 'on' : ''}" aria-label="Visage ${i + 1}" onclick="${fn}(${i})">${face(lookP(i), 50)}</button>`).join('')}</div>`;
window.looksSex = i => LOOKS[i][0] === 'f' ? 'F' : 'M';
window.setLook = i => { if (!S) return; S.look = i; queue.shift(); save(); render(); showTop(); };
window.looksModal = () => { if (!queue.length) openModal({title: '🙂 Ta tête', text: looksGrid(lookN(), 'setLook'), choices: [{l: 'Fermer'}]}); };

// ---------- Les décors ----------
const ex = (seed, i) => ({id: 'ex' + seed + i, n: 'x', g: hsh(seed + i) % 5 < 3 ? 'h' : 'f', e: '👤' + TONES[hsh('c' + seed + i) % 6], age: 20 + hsh('a' + seed + i) % 45, mood: 45 + hsh('m' + seed + i) % 45, nrj: 70});
const crowd = (seed, n, xs) => xs.slice(0, n).map((x, i) => guy(ex(seed, i), x, 184 + (i % 2) * 3, {flip: i % 3 === 0, s: 0.44, top: ['#26313f', '#2c72cf', '#e8e4dc', '#7d4aa8', '#1f9a62', '#c43b3b'][hsh(seed + i) % 6]})).join('');
const sign = (x, y, w, s, f, t) => T(x, y, Math.min(s, w / 0.44 / Math.max(5, t.length)), f, t.toUpperCase());
const cols = (x, w, n, y, h) => [...Array(n)].map((_, i) => { const X = x + i * w / (n - 1); return `<rect x="${X - 5}" y="${y}" width="10" height="${h}" fill="#f7f0e2"/><rect x="${X + 2}" y="${y}" width="3" height="${h}" fill="rgba(0,0,0,.12)"/><rect x="${X - 7}" y="${y - 4}" width="14" height="5" fill="#fffaf0"/><rect x="${X - 7}" y="${y + h - 4}" width="14" height="5" fill="#d9cdb8"/>`; }).join('');
const taxi = `<g class="car"><g transform="translate(0 214)">${carS('#1c1d22')}</g></g>`;
// quatre tailles de banque : l'agence, la grande agence, le siège à colonnes, la tour
const BANK = [
  (n, c, nt) => towerS(18, 84, 48, BETON[0], 'b0a', nt) + towerS(310, 78, 62, BETON[3], 'b0b', nt) + treeS(118, 168) + `<rect x="140" y="92" width="150" height="76" fill="#f1e4cd"/><rect x="134" y="84" width="162" height="22" rx="3" fill="${c}"/>${sign(215, 100, 146, 16, '#fff', n)}<rect x="150" y="114" width="70" height="40" fill="${nt ? '#ffe08a' : '#a9d3e2'}"/><path d="M185 114v40" stroke="#fff" stroke-width="2.500"/><rect x="232" y="114" width="28" height="54" fill="#3d4a42"/><rect x="235" y="118" width="22" height="30" fill="${nt ? '#ffe9ad' : '#c4e2ec'}"/><rect x="268" y="120" width="16" height="30" rx="2" fill="#2f6bb5"/><rect x="271" y="124" width="10" height="7" fill="#c9f0d6"/>`,
  (n, c, nt) => towerS(4, 66, 40, BETON[1], 'b1a', nt) + towerS(334, 62, 52, BETON[2], 'b1b', nt) + `<rect x="84" y="50" width="232" height="118" fill="#efe0c6"/><rect x="78" y="44" width="244" height="9" fill="#cdb893"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${96 + i * 36}" y="62" width="22" height="28" rx="10" fill="${nt && i % 2 ? '#ffd57a' : '#8fb4c4'}"/>`).join('')}<rect x="84" y="98" width="232" height="20" fill="${c}"/>${sign(200, 113, 210, 17, '#fff', n)}<rect x="98" y="126" width="62" height="34" fill="${nt ? '#ffe08a' : '#a9d3e2'}"/><rect x="240" y="126" width="62" height="34" fill="${nt ? '#ffe08a' : '#a9d3e2'}"/><rect x="180" y="122" width="40" height="46" fill="#3d4a42"/><path d="M200 122v46" stroke="#d9b25a" stroke-width="1.600"/>`,
  (n, c, nt) => towerS(0, 58, 26, BETON[4], 'b2a', nt) + towerS(344, 56, 36, BETON[0], 'b2b', nt) + `<path d="M66 66L200 18 334 66Z" fill="#e2d3b6"/><path d="M96 62L200 26 304 62Z" fill="#f7f0e2"/><circle cx="200" cy="48" r="10" fill="#ecc04a"/>${T(200, 53, 13, '#5b4300', '€')}<rect x="66" y="66" width="268" height="20" fill="${c}"/>${sign(200, 81, 244, 17, '#fff', n)}<rect x="78" y="86" width="244" height="74" fill="#cdbd9e"/><rect x="176" y="100" width="48" height="60" fill="#3d4a42"/><rect x="181" y="106" width="16" height="54" fill="${nt ? '#ffe3a0' : '#7fa3b8'}"/><rect x="203" y="106" width="16" height="54" fill="${nt ? '#ffe3a0' : '#7fa3b8'}"/>${cols(88, 224, 6, 90, 70)}<rect x="66" y="160" width="268" height="5" fill="#e9dfc9"/><rect x="58" y="165" width="284" height="5" fill="#d9cdb8"/>`,
  (n, c, nt) => towerS(6, 74, 74, BETON[2], 'b3a', nt) + towerS(318, 78, 60, BETON[4], 'b3b', nt) + `<rect x="128" y="6" width="144" height="162" fill="#5f8ea3"/><rect x="128" y="6" width="20" height="162" fill="rgba(0,0,0,.14)"/>${[...Array(9)].map((_, r) => [...Array(7)].map((_, i) => { const lit = hsh('tw' + r + i) % 100 < [10, 40, 62][nt]; return `<rect x="${134 + i * 19.500}" y="${40 + r * 12}" width="15" height="8" fill="${lit ? '#ffd57a' : '#a9d3e2'}"/>`; }).join('')).join('')}<rect x="122" y="8" width="156" height="25" fill="${c}"/>${sign(200, 27, 142, 20, '#fff', n)}<rect x="160" y="146" width="80" height="22" fill="#3d4a42"/><rect x="166" y="149" width="32" height="19" fill="#ffe3a0"/><rect x="202" y="149" width="32" height="19" fill="#ffe3a0"/>`
];
const school = (n, nt) => towerS(2, 54, 66, BETON[0], 's1', nt) + `<rect x="78" y="72" width="244" height="96" fill="#d98c6a"/><path d="M70 74L200 34 330 74Z" fill="#8f4a3a"/><circle cx="200" cy="60" r="9" fill="#fffaf0"/><path d="M200 60v-6M200 60h4" stroke="#3a2a24" stroke-width="1.500"/><rect x="104" y="80" width="192" height="18" fill="#fffaf0"/>${sign(200, 94, 178, 15, '#8f4a3a', n)}${[0, 1, 4, 5].map(i => `<rect x="${94 + i * 38}" y="110" width="22" height="34" rx="3" fill="${nt ? '#ffd57a' : '#a9d3e2'}"/>`).join('')}<rect x="180" y="116" width="40" height="52" fill="#5a3b2c"/><path d="M200 116v52" stroke="#d9b25a" stroke-width="1.500"/>` + treeS(60, 168) + treeS(344, 168);
const bench = nt => towerS(30, 90, 36, BETON[0], 'bn1', nt) + towerS(280, 96, 52, BETON[3], 'bn2', nt) + treeS(168, 168) + treeS(240, 168) + `<rect x="176" y="160" width="60" height="5" rx="2" fill="#8a5a3c"/><rect x="176" y="146" width="60" height="5" rx="2" fill="#8a5a3c"/><path d="M182 165v14M230 165v14" stroke="#5a3d2a" stroke-width="3"/>`;
const suit = {top: '#26313f', pant: '#26313f'};
const mineC = b => b.brand && b.brand.color && !/d8b45a|c0c6cc/i.test(b.brand.color) ? b.brand.color : '#1f6b45';
function home() {
  const me = meP(), sd = 'h' + Math.floor(S.week / 4.33) % 7;
  if (S.prison > 0) { let s = `<rect width="400" height="230" fill="#8f8a86"/><rect y="176" width="400" height="54" fill="#6d6763"/><g stroke="#7d7773">${[40, 80, 120, 160].map(y => `<path d="M0 ${y}h400"/>`).join('')}</g><rect x="166" y="24" width="68" height="46" fill="#8fc6e8"/><g stroke="#4a4645" stroke-width="4">${[172, 186, 200, 214, 228].map(x => `<path d="M${x} 22v50"/>`).join('')}</g><rect x="162" y="20" width="76" height="54" rx="4" fill="none" stroke="#5e5957" stroke-width="5"/><path d="M20 74v120M128 74v120" stroke="#4d5a68" stroke-width="5"/><rect x="18" y="102" width="112" height="9" fill="#5d6b7b"/><rect x="18" y="94" width="112" height="9" rx="3" fill="#c9bfa8"/><rect x="18" y="166" width="112" height="9" fill="#5d6b7b"/><rect x="18" y="158" width="112" height="9" rx="3" fill="#b7a98c"/><rect x="348" y="48" width="46" height="142" fill="#5a6670"/><rect x="358" y="70" width="26" height="14" rx="2" fill="#30383f"/><rect x="262" y="146" width="66" height="5" fill="#7a5a3e"/><path d="M268 151v36M322 151v36" stroke="#5a412c" stroke-width="3.500"/><rect x="276" y="137" width="30" height="9" fill="#f7f0e2"/>`; s += guy(ex('cd', 1), 76, 96, {s: 0.5, sit: 1, still: 1}) + guy(me, 214, 200, {s: 0.66, top: '#7f8894', pant: '#5b626d'}); return [`<svg viewBox="0 0 400 230" class="scn" role="img" aria-label="Ta cellule">${s}</svg>`, 'Ta cellule. Pas de guichet automatique.']; }
  if (S.edu && S.edu.status) { const c = S.edu.cur && SCH[S.edu.cur.k], n = c ? c.n : 'Lycée'; return [frame({label: n}, nt => school(n, nt) + crowd(sd, 6, [96, 126, 158, 262, 292, 368]) + guy(me, 216, 192, {bag: 1, s: 0.56}) + taxi), c ? n + ', ton école' : 'Le bac en poche, tout est ouvert']; }
  if (S.bank) { const b = S.bank, k = b.clients > 5e6 ? 3 : b.clients > 4e5 ? 2 : b.clients > 2e4 ? 1 : 0; return [frame({label: b.name}, nt => BANK[k](b.name, mineC(b), nt) + crowd(sd, 3 + k * 2, [106, 132, 70, 292, 322, 44, 352, 264, 372]) + (k > 1 ? `<g transform="translate(300 196)">${carS('#1c1d22')}</g>` : '') + guy(me, 200, 194, Object.assign({s: 0.58}, suit)) + taxi), b.name + ', ta banque']; }
  const j = S.job && JOBS[S.job]; if (j) { const k = j.lvl >= 6 ? 3 : j.lvl >= 4 ? 2 : j.lvl >= 2 ? 1 : 0; return [frame({label: j.t}, nt => BANK[k](['Agence', 'Banque', 'Banque centrale', 'Finance'][k === 2 ? 1 : k], '#2f5d8a', nt) + crowd(sd, 5, [110, 72, 290, 322, 356]) + guy(me, 206, 193, Object.assign({s: 0.58, phone: k > 1}, suit)) + `<rect x="222" y="184" width="15" height="10" rx="2" fill="#8a4b2a"/><path d="M226 184v-3h7v3" stroke="#5a2f18" fill="none" stroke-width="1.500"/>` + taxi), 'Au boulot : ' + j.t]; }
  return [frame({label: 'Un banc'}, nt => bench(nt) + guy(me, 206, 182, {sit: 1, s: 0.54}) + taxi), S.ventures && S.ventures.length ? 'Pause entre deux rendez-vous' : 'Un banc, un CV, et du temps'];
}
window.sceneHome = () => { try { const [s, c] = home(); return `<div class="scene">${s}</div><p class="cap">${esc(c)}</p>`; } catch (e) { console.error(e); return ''; } };
window.sceneHero = () => frame({sky: 'matin', dry: 1, h: 236, label: 'Le siège de la banque'}, nt => BANK[2]('Banque', '#1f6b45', nt) + [[60, 188, 1], [104, 192, 9], [298, 190, 7], [346, 193, 3]].map(([x, y, l], i) => guy(lookP(l), x, y, Object.assign({s: 0.58, phone: i === 2}, i % 2 ? suit : {top: ['#7d4aa8', '', '#c43b3b'][i]}))).join('') + guy(lookP(2), 200, 196, Object.assign({s: 0.66, wave: 1}, suit)) + `<g transform="translate(226 188)"><rect x="0" y="-11" width="17" height="11" rx="2" fill="#8a4b2a"/><path d="M5-11v-3h7v3" stroke="#5a2f18" fill="none" stroke-width="1.500"/></g>` + taxi);
})();
