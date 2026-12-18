// Glyphcrawl v842: gear icons painted as real objects (rarity glow behind, animated enchantments on the object). Loaded by index.html.
window.GI841 = function (D) {
  const { wiBase, wiMetal, wiWood, aiPal, AI_SLOT, isShield, RARITY, wiHex, ENCH_RGB } = D;
const GI = (() => {
const S = 256, TAU = Math.PI * 2;
let sd = 1; const R = () => (sd = (sd * 16807) % 2147483647, (sd - 1) / 2147483646), rr = (a, b) => a + R() * (b - a);
const cl = v => Math.max(0, Math.min(255, v | 0));
const C = (a, k = 1, al = 1) => `rgba(${cl(a[0] * k)},${cl(a[1] * k)},${cl(a[2] * k)},${al})`;
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const lin = (x, x0, y0, x1, y1, st) => { const g = x.createLinearGradient(x0, y0, x1, y1); for (const [o, c] of st) g.addColorStop(o, c); return g; };
const rad = (x, cx, cy, r0, r1, st, ox, oy) => { const g = x.createRadialGradient(cx, cy, r0, ox ?? cx, oy ?? cy, r1); for (const [o, c] of st) g.addColorStop(o, c); return g; };
const pth = f => { const p = new Path2D(); f(p); return p; };
const poly = pts => pth(p => { p.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) p.lineTo(pts[i], pts[i + 1]); p.closePath(); });
const circ = (cx, cy, r) => pth(p => p.arc(cx, cy, r, 0, TAU));
const ell = (cx, cy, rx, ry, a = 0) => pth(p => p.ellipse(cx, cy, rx, ry, a, 0, TAU));
const rect = (x0, y0, w, h, r = 0) => pth(p => r ? p.roundRect(x0, y0, w, h, r) : p.rect(x0, y0, w, h));
const fill = (x, p, s) => { x.fillStyle = s; x.fill(p); };
const strk = (x, p, s, w) => { x.strokeStyle = s; x.lineWidth = w; x.stroke(p); };
const clip = (x, p, fn) => { x.save(); x.clip(p); fn(); x.restore(); };
const line = (x, s, w, ...q) => { x.strokeStyle = s; x.lineWidth = w; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(q[0], q[1]); for (let i = 2; i < q.length; i += 2) x.lineTo(q[i], q[i + 1]); x.stroke(); };
const shadow = (x, p, b = 10) => { x.save(); x.shadowColor = 'rgba(0,0,0,.8)'; x.shadowBlur = b; x.shadowOffsetX = 6; x.shadowOffsetY = 8; fill(x, p, '#000'); x.restore(); };
const speckle = (x, n, b, cols, a = .22, s = 1.4) => { for (let i = 0; i < n; i++) { x.globalAlpha = rr(.03, a); x.fillStyle = cols[i % cols.length]; x.fillRect(rr(b[0], b[2]), rr(b[1], b[3]), rr(.5, s), rr(.5, s)); } x.globalAlpha = 1; };
const scratch = (x, n, b, a = .25) => { for (let i = 0; i < n; i++) { const px = rr(b[0], b[2]), py = rr(b[1], b[3]), an = rr(0, TAU), l = rr(3, 14); x.globalAlpha = rr(.05, a); x.strokeStyle = R() < .5 ? '#fff' : '#000'; x.lineWidth = .6; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(an) * l, py + Math.sin(an) * l); x.stroke(); } x.globalAlpha = 1; };
const metalG = (x, M, x0, x1, al = 1) => lin(x, x0, 0, x1, 0, [[0, C(M[2], .55, al)], [.18, C(M[1], 1, al)], [.42, C(M[0], 1.02, al)], [.5, C(M[1], .72, al)], [.58, C(M[1], 1.08, al)], [.82, C(M[1], .8, al)], [1, C(M[2], .45, al)]]);
const metalR = (x, M, cx, cy, r) => rad(x, cx - r * .35, cy - r * .4, r * .02, r * 1.25, [[0, C(M[0], 1.1)], [.2, C(M[0], .92)], [.55, C(M[1], .78)], [1, C(M[2], .4)]], cx, cy);
const BRASS = [[255, 236, 170], [196, 150, 70], [70, 44, 12]], GOLD = [[255, 240, 180], [222, 172, 72], [96, 60, 16]], IRON_D = [[150, 152, 158], [84, 86, 92], [26, 28, 32]];
const LEATHER = [[150, 96, 58], [96, 58, 32], [36, 20, 10]];
function metal(x, p, M, b, o = {}) {
shadow(x, p, o.blur || 10); fill(x, p, o.radial ? metalR(x, M, (b[0] + b[2]) / 2, (b[1] + b[3]) / 2, Math.max(b[2] - b[0], b[3] - b[1]) * .6) : metalG(x, M, b[0], b[2]));
clip(x, p, () => { x.fillStyle = lin(x, 0, b[1], 0, b[3], [[0, 'rgba(255,255,255,.14)'], [1, 'rgba(0,0,0,.3)']]); x.fillRect(b[0] - 4, b[1] - 4, b[2] - b[0] + 8, b[3] - b[1] + 8);
scratch(x, o.scr ?? 30, b, .22); if (o.rough) speckle(x, 220, b, ['#111', '#fff'], .3, 1.8);
x.save(); x.translate(1.2, 1.2); strk(x, p, C(M[0], 1.15, .55), 1.6); x.restore(); x.save(); x.translate(-1.2, -1.2); strk(x, p, C(M[2], .5, .7), 1.6); x.restore(); });
if (VOL && !o.flat) volume(x, p, b, 'metal');
strk(x, p, 'rgba(8,6,4,.85)', 1.1);
}
function woodFill(x, p, W, b, o = {}) {
shadow(x, p, o.blur || 8);
fill(x, p, lin(x, b[0], 0, b[2], 0, [[0, C(W, .3)], [.3, C(W, .85)], [.5, C(W, 1.12)], [.75, C(W, .6)], [1, C(W, .25)]]));
clip(x, p, () => { const vert = (b[3] - b[1]) > (b[2] - b[0]);
for (let i = 0; i < 18; i++) { x.globalAlpha = rr(.12, .35); x.strokeStyle = R() < .7 ? C(W, .25) : C(W, 1.5); x.lineWidth = rr(.4, 1.1); x.beginPath();
if (vert) { const gx = rr(b[0], b[2]); x.moveTo(gx, b[1]); for (let y = b[1]; y <= b[3]; y += 10) x.lineTo(gx + Math.sin(y * .05 + i) * 1.2, y); }
else { const gy = rr(b[1], b[3]); x.moveTo(b[0], gy); for (let xx = b[0]; xx <= b[2]; xx += 10) x.lineTo(xx, gy + Math.sin(xx * .05 + i) * 1.2); }
x.stroke(); } x.globalAlpha = 1;
x.fillStyle = lin(x, 0, b[1], 0, b[3], [[0, 'rgba(255,230,200,.12)'], [1, 'rgba(0,0,0,.3)']]); x.fillRect(b[0] - 2, b[1] - 2, b[2] - b[0] + 4, b[3] - b[1] + 4); });
strk(x, p, 'rgba(12,6,2,.8)', 1);
}
function hide(x, p, L, b, o = {}) {
shadow(x, p, o.blur || 12);
fill(x, p, lin(x, b[0], b[1], b[2], b[3], [[0, C(L[0], 1.05)], [.4, C(L[1])], [1, C(L[2], .8)]]));
clip(x, p, () => {
x.fillStyle = rad(x, b[0] + (b[2] - b[0]) * .32, b[1] + (b[3] - b[1]) * .25, 2, (b[2] - b[0]) * .7, [[0, 'rgba(255,235,200,.22)'], [1, 'rgba(0,0,0,0)']]); x.fillRect(b[0], b[1], b[2] - b[0], b[3] - b[1]);
if (o.cloth) { for (let k = 0; k < 7; k++) { const fx = b[0] + (k + .5) / 7 * (b[2] - b[0]) + rr(-4, 4); x.fillStyle = lin(x, fx - 6, 0, fx + 6, 0, [[0, 'rgba(0,0,0,0)'], [.5, 'rgba(0,0,0,.22)'], [1, 'rgba(255,255,255,.06)']]); x.fillRect(fx - 6, b[1], 12, b[3] - b[1]); } speckle(x, 300, b, [C(L[2], .6), C(L[0], 1.2)], .12, 1.2); }
else if (o.mail) { x.lineWidth = .9; for (let y = b[1]; y < b[3]; y += 4.2) for (let xx = b[0] + ((Math.round(y / 4.2) & 1) ? 2.1 : 0); xx < b[2]; xx += 4.2) { x.strokeStyle = 'rgba(0,0,0,.55)'; x.beginPath(); x.arc(xx, y, 2.1, 0, TAU); x.stroke(); x.strokeStyle = C(L[0], 1.15, .5); x.beginPath(); x.arc(xx - .5, y - .5, 1.6, Math.PI * 1.05, Math.PI * 1.7); x.stroke(); } }
else if (o.scale) { for (let y = b[1]; y < b[3] + 6; y += 7) for (let xx = b[0] + ((Math.round(y / 7) & 1) ? 4.5 : 0); xx < b[2] + 6; xx += 9) { const q = pth(p2 => { p2.moveTo(xx - 4.6, y); p2.quadraticCurveTo(xx - 4.6, y + 7, xx, y + 9); p2.quadraticCurveTo(xx + 4.6, y + 7, xx + 4.6, y); p2.closePath(); }); fill(x, q, lin(x, 0, y, 0, y + 9, [[0, C(L[0], 1.1)], [.6, C(L[1])], [1, C(L[2], .6)]])); strk(x, q, 'rgba(0,0,0,.6)', .7); } }
else speckle(x, 650, b, [C(L[2], .5), C(L[0], 1.3)], .2, 1.3);
scratch(x, 14, b, .15); });
if (VOL && !o.flat) volume(x, p, b, o.cloth ? 'cloth' : o.mail || o.scale ? 'metal' : 'leather');
strk(x, p, 'rgba(10,5,2,.85)', 1.1);
}
let VOL = 0;
function volume(x, p, b, kind) {
const w = b[2] - b[0], h = b[3] - b[1], s = Math.max(6, Math.min(w, h) * .2);
x.save(); x.clip(p);
const O = new Path2D(); O.rect(-3000, -3000, 6000, 6000); O.addPath(p);
x.fillStyle = '#000';
x.shadowColor = kind === 'cloth' ? 'rgba(0,0,0,.55)' : 'rgba(0,0,0,.7)'; x.shadowBlur = s * 1.3; x.shadowOffsetX = -s * .6; x.shadowOffsetY = -s * .7; x.fill(O, 'evenodd');
x.shadowColor = kind === 'metal' ? 'rgba(255,250,236,.6)' : 'rgba(255,232,200,.26)'; x.shadowBlur = s * .45; x.shadowOffsetX = s * .22; x.shadowOffsetY = s * .26; x.fill(O, 'evenodd');
x.shadowColor = 'transparent'; x.shadowBlur = 0; x.shadowOffsetX = x.shadowOffsetY = 0;
if (kind === 'metal') {
const n = Math.min(80, (w * h / 260) | 0);
for (let i = 0; i < n; i++) { const px = rr(b[0], b[2]), py = rr(b[1], b[3]), r = rr(3, 9); x.fillStyle = rad(x, px, py, 0, r, [[0, R() < .5 ? 'rgba(255,255,255,.09)' : 'rgba(0,0,0,.12)'], [1, 'rgba(0,0,0,0)']]); x.fillRect(px - r, py - r, 2 * r, 2 * r); }
x.save(); x.globalCompositeOperation = 'lighter'; x.translate(b[0] + w * .3, b[1] + h * .26); x.rotate(-.75); x.scale(Math.max(6, w * .3), Math.max(3, h * .06)); x.fillStyle = rad(x, 0, 0, 0, 1, [[0, 'rgba(255,255,255,.5)'], [.45, 'rgba(255,255,255,.14)'], [1, 'rgba(255,255,255,0)']]); x.beginPath(); x.arc(0, 0, 1, 0, TAU); x.fill(); x.restore();
x.save(); x.globalCompositeOperation = 'lighter'; x.setLineDash([rr(2, 6), rr(5, 14), rr(1, 4), rr(6, 18)]); x.strokeStyle = 'rgba(255,250,235,.4)'; x.lineWidth = 1.3; x.stroke(p); x.restore();
} else if (kind === 'cloth') {
x.globalAlpha = .07; x.strokeStyle = '#fff'; x.lineWidth = .6; for (let y = b[1]; y < b[3]; y += 3) { x.beginPath(); x.moveTo(b[0], y); x.lineTo(b[2], y + 1); x.stroke(); } x.strokeStyle = '#000'; for (let xx = b[0]; xx < b[2]; xx += 3) { x.beginPath(); x.moveTo(xx, b[1]); x.lineTo(xx + 1, b[3]); x.stroke(); } x.globalAlpha = 1;
} else { x.strokeStyle = 'rgba(255,225,185,.12)'; x.lineWidth = 7; x.stroke(p); for (let i = 0; i < 10; i++) { const px = rr(b[0], b[2]), py = rr(b[1], b[3]); line(x, 'rgba(0,0,0,.18)', 1, px, py, px + rr(-10, 10), py + rr(4, 14)); } }
x.restore();
}
const stitch = (x, col, ...q) => { x.save(); x.setLineDash([3, 2.6]); line(x, col, .9, ...q); x.restore(); };
function rivet(x, cx, cy, r = 2.6, M = IRON_D) { fill(x, circ(cx + .8, cy + 1.2, r), 'rgba(0,0,0,.6)'); fill(x, circ(cx, cy, r), rad(x, cx - r * .4, cy - r * .4, 0, r * 1.2, [[0, '#f4f4f0'], [.4, C(M[1])], [1, C(M[2], .6)]])); }
function gem(x, cx, cy, r, col) { fill(x, circ(cx + 1, cy + 1.4, r + 1.4), 'rgba(0,0,0,.6)'); fill(x, circ(cx, cy, r + 1.2), C(GOLD[1])); fill(x, circ(cx, cy, r), rad(x, cx - r * .35, cy - r * .35, 0, r, [[0, '#fff'], [.3, C(col, 1.2)], [1, C(col, .35)]])); fill(x, circ(cx - r * .35, cy - r * .4, r * .25), 'rgba(255,255,255,.85)'); }
function wrap(x, x0, x1, y0, y1, step, L = LEATHER) {
for (let y = y0; y < y1; y += step) { const q = poly([x0, y, x1, y - 3, x1, y - 3 + step, x0, y + step]); fill(x, q, lin(x, 0, y, 0, y + step, [[0, C(L[0], 1.05)], [.5, C(L[1])], [1, C(L[2], .5)]])); }
x.fillStyle = lin(x, x0, 0, x1, 0, [[0, 'rgba(0,0,0,.55)'], [.35, 'rgba(255,255,255,.08)'], [1, 'rgba(0,0,0,.6)']]); x.fillRect(x0, y0 - 3, x1 - x0, y1 - y0 + 3);
}
function blade(x, M, o) {
const N = 40, L = [], Rt = [], y0 = o.y0, y1 = o.y1;
for (let i = 0; i <= N; i++) { const t = i / N, y = y0 + (y1 - y0) * t, c = o.cx ? o.cx(t) : 0, w = o.hw(t) + (o.wave ? Math.sin(t * o.wave * TAU) * o.wa * (1 - t * .6) : 0); L.push([c - w * (o.back ? o.back(t) : 1), y]); Rt.push([c + w, y]); }
const p = pth(q => { q.moveTo(L[0][0], L[0][1]); for (const [a, b] of L) q.lineTo(a, b); for (let i = Rt.length - 1; i >= 0; i--) q.lineTo(Rt[i][0], Rt[i][1]); q.closePath(); });
const xs = [...L, ...Rt].map(v => v[0]), bx = [Math.min(...xs), y1, Math.max(...xs), y0];
shadow(x, p, 10);
const G = o.glass ? lin(x, bx[0], 0, bx[2], 0, [[0, C(M[2], 1, .75)], [.4, C(M[0], 1, .8)], [.5, 'rgba(255,255,255,.9)'], [.6, C(M[1], 1, .75)], [1, C(M[2], 1, .7)]]) : metalG(x, M, bx[0], bx[2]);
fill(x, p, G);
clip(x, p, () => {
if (o.fuller) { const fp = pth(q => { const n = 20; for (let i = 0; i <= n; i++) { const t = o.fuller[0] + (o.fuller[1] - o.fuller[0]) * i / n, y = y0 + (y1 - y0) * t, c = o.cx ? o.cx(t) : 0; i ? q.lineTo(c - o.fw, y) : q.moveTo(c - o.fw, y); } for (let i = n; i >= 0; i--) { const t = o.fuller[0] + (o.fuller[1] - o.fuller[0]) * i / n, y = y0 + (y1 - y0) * t, c = o.cx ? o.cx(t) : 0; q.lineTo(c + o.fw, y); } q.closePath(); });
fill(x, fp, lin(x, -o.fw, 0, o.fw, 0, [[0, C(M[2], .5)], [1, C(M[0], .9)]])); }
if (o.ridge) { x.beginPath(); for (let i = 0; i <= N; i++) { const t = i / N; x.lineTo(o.cx ? o.cx(t) : 0, y0 + (y1 - y0) * t); } x.strokeStyle = C(M[0], 1.15, .55); x.lineWidth = 1; x.stroke(); }
x.beginPath(); L.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.strokeStyle = 'rgba(255,255,255,.28)'; x.lineWidth = 5; x.stroke();
x.beginPath(); Rt.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.strokeStyle = 'rgba(0,0,0,.22)'; x.lineWidth = 5; x.stroke();
x.fillStyle = lin(x, 0, y1, 0, y0, [[0, 'rgba(255,255,255,.16)'], [1, 'rgba(0,0,0,.28)']]); x.fillRect(bx[0] - 2, y1 - 2, bx[2] - bx[0] + 4, y0 - y1 + 4);
if (o.runes) for (let k = 0; k < 6; k++) { const t = .18 + k * .1, y = y0 + (y1 - y0) * t, c = o.cx ? o.cx(t) : 0; line(x, C(o.runes, 1, .85), 1.1, c - 1.5, y, c + 1.5, y - 2, c - 1, y - 4); }
if (o.notch) for (let k = 0; k < 4; k++) { const t = .2 + R() * .6, y = y0 + (y1 - y0) * t, c = (o.cx ? o.cx(t) : 0) + o.hw(t); fill(x, poly([c + 2, y - 3, c - 3, y, c + 2, y + 3]), 'rgba(5,5,5,.95)'); }
scratch(x, o.glass ? 6 : 34, bx, .25); });
x.beginPath(); L.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.strokeStyle = 'rgba(255,255,255,.6)'; x.lineWidth = .9; x.stroke();
strk(x, p, 'rgba(6,6,8,.75)', .9);
}
function guard(x, kind, w, y, M) {
if (kind === 'disc') { const p = ell(0, y + 4, w, 5); metal(x, p, M, [-w, y - 1, w, y + 9], { radial: 1, scr: 6 }); return; }
if (kind === 'swept') { const p = pth(q => { q.moveTo(-w, y); q.quadraticCurveTo(0, y + 6, w, y); q.lineTo(w + 2, y + 7); q.quadraticCurveTo(0, y + 13, -w - 2, y + 7); q.closePath(); }); metal(x, p, M, [-w, y, w, y + 12], { scr: 6 });
const r = pth(q => { q.moveTo(w - 2, y + 6); q.bezierCurveTo(w + 14, y + 20, w + 6, y + 44, -2, y + 52); }); x.lineCap = 'round'; strk(x, r, C(M[2], .6), 5); strk(x, r, C(M[0]), 2.4); return; }
if (kind === 'down') { const p = pth(q => { q.moveTo(-w, y + 10); q.quadraticCurveTo(-w * .5, y - 2, 0, y); q.quadraticCurveTo(w * .5, y - 2, w, y + 10); q.lineTo(w - 4, y + 14); q.quadraticCurveTo(0, y + 6, -w + 4, y + 14); q.closePath(); }); metal(x, p, M, [-w, y - 2, w, y + 14], { scr: 8 });
for (const s of [-1, 1]) { const c = circ(s * (w - 2), y + 13, 4.5); metal(x, c, M, [s * (w - 2) - 5, y + 8, s * (w - 2) + 5, y + 18], { radial: 1, scr: 0 }); } return; }
const p = pth(q => { q.moveTo(-w, y - 2); q.quadraticCurveTo(0, y + 4, w, y - 2); q.lineTo(w + 2, y + 6); q.quadraticCurveTo(0, y + 12, -w - 2, y + 6); q.closePath(); }); metal(x, p, M, [-w, y - 2, w, y + 12], { scr: 8 });
if (kind !== 'plain') for (const s of [-1, 1]) metal(x, circ(s * (w + 1), y + 2.5, 5), M, [s * w - 5, y - 2, s * w + 6, y + 8], { radial: 1, scr: 0 });
}
function grip(x, y0, y1, hw, L = LEATHER, step = 6) { const p = rect(-hw, y0, hw * 2, y1 - y0); shadow(x, p, 6); clip(x, p, () => wrap(x, -hw, hw, y0, y1, step, L)); strk(x, p, 'rgba(8,4,2,.8)', .8); }
function pommel(x, y, r, M, kind) {
if (kind === 'wheel') { metal(x, circ(0, y, r), M, [-r, y - r, r, y + r], { radial: 1, scr: 4 }); fill(x, circ(0, y, r * .4), C(M[2], .6)); return; }
if (kind === 'cap') { const p = pth(q => { q.moveTo(-r, y - r * .6); q.lineTo(r, y - r * .6); q.quadraticCurveTo(r * 1.1, y + r, 0, y + r * 1.1); q.quadraticCurveTo(-r * 1.1, y + r, -r, y - r * .6); q.closePath(); }); metal(x, p, M, [-r, y - r, r, y + r], { scr: 4 }); return; }
if (kind === 'ring') { x.lineCap = 'round'; strk(x, circ(0, y + r * .6, r * .8), C(M[2], .4), r * .6); strk(x, circ(0, y + r * .6, r * .8), C(M[1]), r * .35); return; }
metal(x, circ(0, y, r), M, [-r, y - r, r, y + r], { radial: 1, scr: 4 });
}
function shaft(x, y0, y1, hw, W, wrapAt) { const p = rect(-hw, y0, hw * 2, y1 - y0, hw * .6); woodFill(x, p, W, [-hw, y0, hw, y1]); if (wrapAt) clip(x, p, () => wrap(x, -hw - 1, hw + 1, wrapAt[0], wrapAt[1], 5)); }
function ferrule(x, y, hw, h, M) { metal(x, rect(-hw, y, hw * 2, h, 1.5), M, [-hw, y, hw, y + h], { scr: 3 }); }
const SW = (o) => (x, M, it) => {
const g = o.grip || 46, gy = o.gy ?? 26;
blade(x, M, { y0: gy, y1: o.tip ?? -118, hw: o.hw || (t => (o.w || 9) * (t < .85 ? 1 - t * (o.taper ?? .25) : (1 - .85 * (o.taper ?? .25)) * (1 - t) / .15)), fuller: o.fuller === 0 ? null : [0.02, o.fullerLen || .75], fw: o.fw || 1.8, cx: o.cx, wave: o.wave, wa: o.wa, back: o.back, notch: o.notch, runes: o.runes, glass: o.glass, ridge: o.ridge });
if (o.ricasso) metal(x, rect(-(o.w || 9) - 2, gy - 18, ((o.w || 9) + 2) * 2, 16, 2), M, [-(o.w || 9), gy - 18, o.w || 9, gy], { scr: 4 });
if (o.hooks) for (const s of [-1, 1]) metal(x, pth(q => { q.moveTo(s * 8, gy - 10); q.quadraticCurveTo(s * 20, gy - 14, s * 20, gy - 24); q.quadraticCurveTo(s * 15, gy - 14, s * 8, gy - 6); q.closePath(); }), M, [-20, gy - 24, 20, gy - 6], { scr: 0 });
guard(x, o.guard || 'knob', o.gw || 34, gy, o.gM || M);
grip(x, gy + 11, gy + 11 + g, o.gh || 5.5, o.gL || LEATHER);
pommel(x, gy + 19 + g, o.pr || 8.5, o.gM || M, o.pom);
};
const DG = (o) => (x, M, it) => {
const gy = o.gy ?? 22, g = o.grip || 40;
if (o.hook) { blade(x, M, { y0: gy, y1: -84, hw: t => 7 * (1 - t * .4), cx: t => t * t * 26, fuller: null, back: () => 1 });
metal(x, pth(q => { q.moveTo(20, -84); q.quadraticCurveTo(38, -94, 30, -70); q.quadraticCurveTo(30, -80, 18, -78); q.closePath(); }), M, [18, -94, 38, -70], { scr: 2 }); }
else blade(x, M, { y0: gy, y1: o.tip ?? -96, hw: o.hw || (t => (o.w || 10) * (t < .7 ? 1 - t * .3 : .79 * (1 - t) / .3)), cx: o.cx, wave: o.wave, wa: o.wa, ridge: o.ridge ?? 1, glass: o.glass, fuller: null });
guard(x, o.guard || 'plain', o.gw || 22, gy, o.gM || M);
if (o.bone) { const p = pth(q => { q.moveTo(-6, gy + 10); q.quadraticCurveTo(-9, gy + 10 + g / 2, -7, gy + 10 + g); q.lineTo(7, gy + 10 + g); q.quadraticCurveTo(9, gy + 10 + g / 2, 6, gy + 10); q.closePath(); });
hide(x, p, [[240, 230, 206], [196, 182, 150], [96, 82, 60]], [-9, gy + 10, 9, gy + 10 + g], { blur: 6 }); clip(x, p, () => { for (let y = gy + 16; y < gy + 10 + g; y += 8) line(x, 'rgba(70,52,30,.5)', 1.2, -10, y, 0, y + 2.5, 10, y); }); }
else grip(x, gy + 10, gy + 10 + g, o.gh || 5, o.gL || LEATHER, 5);
pommel(x, gy + 17 + g, o.pr || 7, o.gM || M, o.pom || 'cap');
};
const HAFT = (o) => (x, M, it) => {
const W = wiWoodSafe(it), top = o.top ?? -70, bot = o.bot ?? 118;
shaft(x, top, bot, o.hw || 5.5, W, o.wrap);
if (o.butt) ferrule(x, bot - 8, (o.hw || 5.5) + 1.2, 10, M);
o.head(x, M, it, W);
};
function axeHead(x, M, y, s = 1, beard = 0, spike = 1, double = 0) {
const head = pth(q => { q.moveTo(5, y - 18 * s); q.lineTo(22 * s, y - 16 * s); q.quadraticCurveTo(38 * s, y - 26 * s, 50 * s, y - 46 * s); q.quadraticCurveTo(80 * s, y + 2 * s - beard * 6, 52 * s, y + 46 * s + beard * 14); q.quadraticCurveTo(38 * s, y + 24 * s, 22 * s, y + 16 * s); q.lineTo(5, y + 18 * s); q.closePath(); });
const sides = double ? [1, -1] : [1];
for (const sg of sides) { x.save(); x.scale(sg, 1); metal(x, head, M, [5, y - 46 * s, 80 * s, y + 46 * s], { scr: 40, rough: 1 });
clip(x, head, () => { const e = pth(q => { q.moveTo(50 * s, y - 46 * s); q.quadraticCurveTo(80 * s, y + 2 * s - beard * 6, 52 * s, y + 46 * s + beard * 14); }); strk(x, e, 'rgba(255,255,255,.16)', 14); strk(x, e, 'rgba(255,255,255,.55)', 2.4); }); x.restore(); }
if (spike && !double) metal(x, poly([-6, y - 12, -32 * s, y, -6, y + 12]), M, [-32, y - 12, -6, y + 12], { scr: 4 });
metal(x, rect(-9, y - 24 * s, 18, 48 * s, 2), M, [-9, y - 24 * s, 9, y + 24 * s], { scr: 8 }); rivet(x, 0, y - 15 * s); rivet(x, 0, y + 15 * s);
}
function spearHead(x, M, y, o = {}) {
const L = o.len || 58, w = o.w || 11;
blade(x, M, { y0: y, y1: y - L, hw: t => w * Math.sin(Math.min(1, t * 1.25 + .12) * Math.PI) * (o.leaf ? 1 : (1 - t * .3)), ridge: 1, fuller: null });
if (o.wings) for (const s of [-1, 1]) metal(x, poly([s * 5, y - 2, s * 24, y - 12, s * 22, y - 2, s * 6, y + 6]), M, [-24, y - 12, 24, y + 6], { scr: 2 });
if (o.lugs) for (const s of [-1, 1]) metal(x, poly([s * 5, y + 8, s * 15, y + 12, s * 5, y + 16]), M, [-15, y + 8, 15, y + 16], { scr: 0 });
metal(x, pth(q => { q.moveTo(-5, y); q.lineTo(5, y); q.lineTo(7, y + 22); q.lineTo(-7, y + 22); q.closePath(); }), M, [-7, y, 7, y + 22], { scr: 4 });
}
function maceHead(x, M, y, kind) {
if (kind === 'flanged') { for (let k = -2; k <= 2; k++) { const w = 14 - Math.abs(k) * 3.2, dx = k * 5.5; metal(x, pth(q => { q.moveTo(dx, y - 26); q.quadraticCurveTo(dx + Math.sign(k || 1) * w * 1.6, y - 14, dx + Math.sign(k || 1) * w, y + 10); q.lineTo(dx, y + 16); q.closePath(); }), M, [dx - w, y - 26, dx + w, y + 16], { scr: 6 }); }
metal(x, ell(0, y - 4, 9, 20), M, [-9, y - 24, 9, y + 16], { radial: 1, scr: 4 }); metal(x, poly([-4, y - 24, 0, y - 38, 4, y - 24]), M, [-4, y - 38, 4, y - 24], { scr: 0 }); return; }
if (kind === 'star') { for (let k = 0; k < 12; k++) { const a = k / 12 * TAU, sx = Math.cos(a), sy = Math.sin(a); metal(x, poly([sx * 14 - sy * 4, y + sy * 14 + sx * 4, sx * 30, y + sy * 30, sx * 14 + sy * 4, y + sy * 14 - sx * 4]), M, [-30, y - 30, 30, y + 30], { scr: 0, blur: 4 }); }
metal(x, circ(0, y, 18), M, [-18, y - 18, 18, y + 18], { radial: 1, scr: 10, rough: 1 }); return; }
if (kind === 'hammer') { metal(x, rect(-30, y - 14, 46, 28, 3), M, [-30, y - 14, 16, y + 14], { scr: 20 }); metal(x, rect(-34, y - 16, 10, 32, 2), M, [-34, y - 16, -24, y + 16], { scr: 4 }); metal(x, poly([16, y - 9, 46, y, 16, y + 9]), M, [16, y - 9, 46, y + 9], { scr: 4 }); return; }
if (kind === 'maul') { metal(x, rect(-34, y - 24, 68, 46, 4), M, [-34, y - 24, 34, y + 22], { scr: 30, rough: 1 }); for (const s of [-1, 1]) metal(x, rect(s > 0 ? 28 : -38, y - 28, 10, 54, 2), M, [-38, y - 28, 38, y + 26], { scr: 4 }); rivet(x, -14, y - 2, 3); rivet(x, 14, y - 2, 3); return; }
if (kind === 'club') { const p = pth(q => { q.moveTo(-6, y + 30); q.quadraticCurveTo(-18, y - 10, -10, y - 34); q.quadraticCurveTo(0, y - 44, 10, y - 34); q.quadraticCurveTo(18, y - 10, 6, y + 30); q.closePath(); }); hide(x, p, [[230, 220, 196], [176, 160, 130], [80, 70, 54]], [-18, y - 44, 18, y + 30]); return; }
}
function scytheBlade(x, M, y, s = 1, side = 1) {
x.save(); x.scale(side, 1);
const p = pth(q => { q.moveTo(4, y - 8); q.bezierCurveTo(40 * s, y - 34 * s, 90 * s, y - 26 * s, 112 * s, y + 6 * s); q.bezierCurveTo(84 * s, y - 10 * s, 40 * s, y - 6 * s, 4, y + 8); q.closePath(); });
metal(x, p, M, [4, y - 34 * s, 112 * s, y + 8], { scr: 30 }); clip(x, p, () => { const e = pth(q => { q.moveTo(112 * s, y + 6 * s); q.bezierCurveTo(84 * s, y - 10 * s, 40 * s, y - 6 * s, 4, y + 8); }); strk(x, e, 'rgba(255,255,255,.5)', 2.2); });
x.restore();
}
function chain(x, x0, y0, x1, y1, M, sag = 20) { const n = 12; for (let i = 0; i <= n; i++) { const t = i / n, px = x0 + (x1 - x0) * t, py = y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag; const a = Math.atan2(y1 - y0, x1 - x0); x.save(); x.translate(px, py); x.rotate(a + (i & 1 ? Math.PI / 2 : 0)); const r = ell(0, 0, 4.6, 2.8); strk(x, r, 'rgba(0,0,0,.7)', 2.6); strk(x, r, C(M[1], 1.05), 1.4); x.restore(); } }
function staffTop(x, M, it, W, kind) {
const n = (it.name || '') + (it.base || ''), orbC = /Glyph|Rune/.test(n) ? [140, 190, 255] : /Ash|Brand/.test(n) ? [255, 140, 60] : /Thorn|Gnarl/.test(n) ? [140, 220, 110] : [170, 140, 230];
if (kind === 'gnarl') { for (const [a, b, c, d] of [[0, -100, -22, -126], [0, -100, 18, -130], [0, -96, 26, -114], [-2, -104, -8, -134]]) { x.lineCap = 'round'; line(x, C(W, .25), 9, a, b, (a + c) / 2 + 6, (b + d) / 2, c, d); line(x, C(W, .9), 4, a - 1, b, (a + c) / 2 + 5, (b + d) / 2, c - 1, d); }
gem(x, 0, -116, 9, orbC); return; }
if (kind === 'crook') { const p = pth(q => { q.moveTo(-4, -96); q.bezierCurveTo(-6, -140, 44, -142, 40, -108); q.bezierCurveTo(38, -96, 26, -96, 26, -104); q.bezierCurveTo(28, -126, 4, -124, 5, -96); q.closePath(); }); woodFill(x, p, W, [-6, -142, 44, -96]); return; }
if (kind === 'scepter') { metal(x, pth(q => { q.moveTo(-6, -84); q.lineTo(6, -84); q.lineTo(14, -104); q.lineTo(-14, -104); q.closePath(); }), GOLD, [-14, -104, 14, -84], { scr: 4 }); gem(x, 0, -116, 11, [210, 40, 60]); for (const s of [-1, 1]) metal(x, poly([s * 12, -104, s * 18, -124, s * 6, -110]), GOLD, [-18, -124, 18, -104], { scr: 0 }); return; }
if (kind === 'retort') { ferrule(x, -100, 8, 10, BRASS); const p = pth(q => { q.moveTo(-4, -100); q.lineTo(-4, -112); q.bezierCurveTo(-26, -116, -26, -150, 0, -150); q.bezierCurveTo(26, -150, 26, -116, 4, -112); q.lineTo(4, -100); q.closePath(); });
shadow(x, p); fill(x, p, rad(x, -8, -138, 2, 30, [[0, 'rgba(230,255,220,.9)'], [.5, 'rgba(110,220,90,.75)'], [1, 'rgba(30,80,30,.85)']])); clip(x, p, () => { fill(x, rect(-30, -126, 60, 30), 'rgba(80,200,60,.55)'); fill(x, ell(-8, -138, 4, 8, .4), 'rgba(255,255,255,.7)'); }); strk(x, p, 'rgba(10,20,10,.8)', 1); return; }
metal(x, pth(q => { q.moveTo(-7, -90); q.lineTo(7, -90); q.quadraticCurveTo(22, -110, 12, -132); q.quadraticCurveTo(8, -112, 0, -110); q.quadraticCurveTo(-8, -112, -12, -132); q.quadraticCurveTo(-22, -110, -7, -90); q.closePath(); }), kind === 'gold' ? GOLD : BRASS, [-22, -132, 22, -90], { scr: 6 });
gem(x, 0, -114, 10, orbC);
}
function bowPaint(x, M, it, o = {}) {
const W = o.bone ? [226, 214, 186] : wiWoodSafe(it), L = o.len || 112, d = o.d || 34, rec = o.recurve || 0;
const pts = []; for (let i = 0; i <= 60; i++) { const t = i / 30 - 1, a = Math.abs(t); let cx = -d * (1 - t * t); if (rec) cx += rec * Math.max(0, a - .72) ** 2 * 12; pts.push([cx, L * t, (a < .11 ? 14 : (o.w || 10) * (1 - .6 * a))]); }
const limb = pth(q => { pts.forEach(([cx, cy, w], i) => i ? q.lineTo(cx - w / 2, cy) : q.moveTo(cx - w / 2, cy)); for (let i = pts.length - 1; i >= 0; i--) { const [cx, cy, w] = pts[i]; q.lineTo(cx + w / 2, cy); } q.closePath(); });
const tipX = pts[0][0];
shadow(x, limb); x.save(); x.shadowColor = 'rgba(0,0,0,.6)'; x.shadowBlur = 3; x.shadowOffsetX = 5; x.shadowOffsetY = 6; line(x, '#000', 1.3, tipX, -L, tipX, L); x.restore();
line(x, 'rgba(232,224,204,.95)', 1.4, tipX, -L + 2, tipX, L - 2);
fill(x, limb, lin(x, -d - 10, 0, -d + 14, 0, [[0, C(W, .3)], [.3, C(W, .8)], [.55, C(W, 1.2)], [.75, C(W, .95)], [1, C(W, .35)]]));
clip(x, limb, () => { for (let k = 0; k < 9; k++) { const off = rr(-5, 5); x.globalAlpha = rr(.15, .4); x.beginPath(); pts.forEach(([cx, cy], i) => i ? x.lineTo(cx + off + Math.sin(cy * .08 + k) * .8, cy) : x.moveTo(cx + off, cy)); x.strokeStyle = R() < .6 ? C(W, .3) : C(W, 1.5); x.lineWidth = .7; x.stroke(); } x.globalAlpha = 1;
x.fillStyle = lin(x, 0, -L, 0, L, [[0, 'rgba(255,240,210,.15)'], [1, 'rgba(0,0,0,.35)']]); x.fillRect(-80, -L - 4, 120, L * 2 + 8);
if (o.bone) for (let y = -L; y < L; y += 9) line(x, 'rgba(90,70,40,.5)', 1, -60, y, 20, y + 2); });
strk(x, limb, 'rgba(20,8,0,.75)', .9);
clip(x, rect(-d - 14, -14, 30, 28), () => wrap(x, -d - 14, -d + 16, -14, 14, 4.5));
for (const s of [-1, 1]) fill(x, pth(q => { q.moveTo(tipX - 5, s * (L - 8)); q.lineTo(tipX + 4, s * (L - 8)); q.quadraticCurveTo(tipX + 3, s * (L + 6), tipX - 1, s * (L + 8)); q.quadraticCurveTo(tipX - 5, s * (L + 4), tipX - 5, s * (L - 8)); }), lin(x, tipX - 5, 0, tipX + 4, 0, [[0, '#3a3026'], [.4, '#e8dcc0'], [1, '#5a4c3a']]));
}
function xbowPaint(x, M, it, s = 1) {
const W = wiWoodSafe(it);
const stock = pth(q => { q.moveTo(-8, -70); q.lineTo(8, -70); q.lineTo(9, 40); q.quadraticCurveTo(16, 70, 12, 104); q.lineTo(-12, 104); q.quadraticCurveTo(-16, 70, -9, 40); q.closePath(); });
woodFill(x, stock, W, [-16, -70, 16, 104]);
fill(x, rect(-2, -70, 4, 100), 'rgba(10,6,2,.7)');
const prod = pth(q => { q.moveTo(-74 * s, -46); q.quadraticCurveTo(0, -86, 74 * s, -46); q.lineTo(74 * s, -38); q.quadraticCurveTo(0, -76, -74 * s, -38); q.closePath(); });
metal(x, prod, M, [-74 * s, -86, 74 * s, -38], { scr: 16 });
line(x, 'rgba(230,222,200,.9)', 1.4, -73 * s, -42, -2, 6, 2, 6, 73 * s, -42);
metal(x, rect(-12, -76, 24, 14, 2), M, [-12, -76, 12, -62], { scr: 3 }); rivet(x, 0, -69);
metal(x, pth(q => { q.moveTo(-2, 8); q.lineTo(2, 8); q.lineTo(4, -64); q.lineTo(0, -80); q.lineTo(-4, -64); q.closePath(); }), [[220, 200, 170], [150, 120, 80], [60, 44, 24]], [-4, -80, 4, 8], { scr: 0 });
metal(x, pth(q => { q.moveTo(-4, 30); q.quadraticCurveTo(-8, 52, 2, 60); q.lineTo(5, 56); q.quadraticCurveTo(-2, 48, 2, 30); q.closePath(); }), M, [-8, 30, 5, 60], { scr: 0 });
if (s > 1) { metal(x, circ(0, 90, 12), M, [-12, 78, 12, 102], { radial: 1, scr: 3 }); fill(x, circ(0, 90, 4), 'rgba(0,0,0,.6)'); }
}
function planks(x, b, W, n) {
const bw = (b[2] - b[0]) / n;
for (let k = 0; k < n; k++) { const x0 = b[0] + k * bw, q = rect(x0, b[1], bw, b[3] - b[1]); const t = R() * .25 + .85;
fill(x, q, lin(x, x0, 0, x0 + bw, 0, [[0, C(W, .55 * t)], [.5, C(W, 1.05 * t)], [1, C(W, .6 * t)]]));
x.save(); x.clip(q); for (let i = 0; i < 7; i++) { const gx = rr(x0, x0 + bw); x.globalAlpha = rr(.15, .4); x.strokeStyle = R() < .7 ? C(W, .3) : C(W, 1.5); x.lineWidth = rr(.5, 1.1); x.beginPath(); x.moveTo(gx, b[1]); for (let y = b[1]; y <= b[3]; y += 8) x.lineTo(gx + Math.sin(y * .04 + i * 2) * 2, y); x.stroke(); } x.globalAlpha = 1; x.restore();
line(x, 'rgba(0,0,0,.6)', 1.4, x0, b[1], x0, b[3]); }
}
const blob = (cx, cy, r) => { const n = 9, pts = []; for (let k = 0; k < n; k++) { const a = k / n * TAU, rr2 = r * (.55 + R() * .7); pts.push(cx + Math.cos(a) * rr2 * 1.4, cy + Math.sin(a) * rr2); } return poly(pts); };
function shieldPaint(x, M, it, kind) {
const n = it.name || '', field = /Oath|Vow|Cantor/.test(n) ? [226, 222, 208] : /Warden/.test(n) ? [70, 110, 64] : /Shadow|Dusk/.test(n) ? [60, 44, 90] : [[128, 34, 26], [40, 62, 116], [128, 34, 26], [56, 92, 52], [112, 30, 92], [150, 110, 30], [70, 10, 14]][it.rarity || 0];
const charge = /Oath|Vow|Cantor/.test(n) ? [196, 146, 46] : [226, 190, 104], W = [150, 104, 64];
VOL = 1;
if (kind === 'buckler') {
const p = circ(0, 0, 74), b = [-74, -74, 74, 74];
x.save(); x.translate(7, 6); fill(x, p, '#14110e'); x.restore();
metal(x, p, M, b, { radial: 1, scr: 50 });
for (const r of [58, 44]) { strk(x, circ(1, 1.5, r), 'rgba(0,0,0,.5)', 2.5); strk(x, circ(0, 0, r), C(M[0], 1.05, .55), 1.2); }
for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; rivet(x, Math.cos(a) * 66, Math.sin(a) * 66, 3); }
metal(x, circ(0, 0, 28), M, [-28, -28, 28, 28], { radial: 1, scr: 10 }); metal(x, circ(0, 0, 9), M, [-9, -9, 9, 9], { radial: 1, scr: 0 });
VOL = 0; return;
}
let p, b;
if (kind === 'round') { p = circ(0, 0, 100); b = [-100, -100, 100, 100]; }
else if (kind === 'tower') { p = pth(q => { q.moveTo(-74, -110); q.quadraticCurveTo(0, -124, 74, -110); q.lineTo(70, 98); q.quadraticCurveTo(0, 118, -70, 98); q.closePath(); }); b = [-74, -122, 74, 114]; }
else { p = pth(q => { q.moveTo(-84, -104); q.quadraticCurveTo(0, -118, 84, -104); q.lineTo(84, -14); q.bezierCurveTo(84, 46, 42, 98, 0, 124); q.bezierCurveTo(-42, 98, -84, 46, -84, -14); q.closePath(); }); b = [-84, -116, 84, 124]; }
x.save(); x.rotate(-.13); x.scale(.92, 1);
x.save(); x.translate(10, 6); shadow(x, p, 18); fill(x, p, lin(x, b[0], b[1], b[2], b[3], [[0, '#3a3430'], [.6, '#201c18'], [1, '#0c0a08']])); x.restore();
x.save(); x.translate(5, 3); fill(x, p, lin(x, b[0], 0, b[2], 0, [[0, C(W, .5)], [1, C(W, .25)]])); x.restore();
clip(x, p, () => {
planks(x, b, W, kind === 'round' ? 7 : 6);
x.save(); x.globalAlpha = .96; fill(x, p, rad(x, b[0] * .35, b[1] * .45, 4, (b[2] - b[0]) * .95, [[0, C(field, 1.5)], [.45, C(field)], [1, C(field, .35)]]));
if (kind === 'round') { fill(x, poly([-15, -110, 15, -110, 15, 110, -15, 110]), C(charge)); fill(x, poly([-110, -15, 110, -15, 110, 15, -110, 15]), C(charge)); }
else if (kind === 'tower') { fill(x, poly([-16, -126, 16, -126, 16, 120, -16, 120]), C(charge)); fill(x, poly([-80, -46, 80, -46, 80, -16, -80, -16]), C(charge)); }
else fill(x, poly([-94, -50, -52, -122, 94, 62, 52, 134]), C(charge));
x.restore();
x.fillStyle = rad(x, b[0] * .35, b[1] * .45, 4, (b[2] - b[0]) * .95, [[0, 'rgba(255,255,255,.16)'], [.5, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.5)']]); x.fillRect(b[0], b[1], b[2] - b[0], b[3] - b[1]);
for (let i = 0; i < 16; i++) { const cx = rr(b[0] + 10, b[2] - 10), cy = rr(b[1] + 10, b[3] - 10), c = blob(cx, cy, rr(3, 9)); clip(x, c, () => planks(x, b, W, kind === 'round' ? 7 : 6)); x.save(); x.translate(-1, -1); strk(x, c, 'rgba(255,240,210,.35)', 1); x.restore(); strk(x, c, 'rgba(0,0,0,.55)', 1); }
for (let i = 0; i < 40; i++) { const px = rr(b[0], b[2]), py = rr(b[1], b[3]), a = rr(-.6, .6), l = rr(6, 26); line(x, 'rgba(230,200,160,.35)', .8, px, py, px + Math.cos(a) * l, py + Math.sin(a) * l); }
speckle(x, 700, b, ['#140806', '#f0d8b0'], .22, 1.8);
strk(x, p, 'rgba(0,0,0,.5)', 22);
});
volume(x, p, b, 'leather');
const rim = lin(x, b[0], b[1], b[2], b[3], [[0, C(M[0], 1.1)], [.3, C(M[1])], [.7, C(M[2], .8)], [1, C(M[2], .4)]]);
strk(x, p, 'rgba(0,0,0,.8)', 13); strk(x, p, rim, 10);
x.save(); x.globalCompositeOperation = 'lighter'; x.setLineDash([4, 9, 2, 14]); strk(x, p, 'rgba(255,250,235,.45)', 1.4); x.restore();
x.save(); x.translate(-2.4, -2.4); x.setLineDash([30, 12]); strk(x, p, 'rgba(255,255,255,.25)', 1.2); x.restore();
if (kind === 'round') { for (let k = 0; k < 14; k++) { const a = k / 14 * TAU; rivet(x, Math.cos(a) * 94, Math.sin(a) * 94, 2.8); }
fill(x, circ(5, 6, 32), 'rgba(0,0,0,.55)'); metal(x, circ(0, 0, 30), M, [-30, -30, 30, 30], { radial: 1, scr: 12 }); for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; rivet(x, Math.cos(a) * 24, Math.sin(a) * 24, 2.2); } }
else if (kind === 'tower') { for (const yy of [-70, 0, 70]) { const band = rect(-76, yy - 6, 152, 12); clip(x, p, () => metal(x, band, IRON_D, [-76, yy - 6, 76, yy + 6], { scr: 10, blur: 4 })); for (let k = -3; k <= 3; k++) rivet(x, k * 22, yy, 2.4); } }
else { for (const [a, c] of [[-78, -98], [0, -108], [78, -98], [-80, -30], [80, -30], [-68, 40], [68, 40], [-32, 96], [32, 96]]) rivet(x, a, c, 2.8); metal(x, ell(0, -22, 16, 18), M, [-16, -40, 16, -4], { radial: 1, scr: 4 }); }
x.restore(); VOL = 0;
}
function torchPaint(x, M, it, tier) {
const W = [100, 70, 44];
shaft(x, -60, 110, 6.5, W, [70, 104]);
const head = pth(q => { q.moveTo(-14, -96); q.lineTo(14, -96); q.lineTo(10, -56); q.lineTo(-10, -56); q.closePath(); });
hide(x, head, [[150, 120, 80], [90, 70, 44], [30, 22, 12]], [-14, -96, 14, -56], { cloth: 1 });
for (let k = 0; k < 4; k++) line(x, 'rgba(20,10,4,.7)', 1.5, -13, -90 + k * 10, 13, -86 + k * 10);
metal(x, rect(-12, -58, 24, 8, 2), tier >= 3 ? GOLD : IRON_D, [-12, -58, 12, -50], { scr: 2 });
if (tier >= 2) for (const s of [-1, 1]) metal(x, poly([s * 12, -100, s * 18, -118, s * 8, -104]), tier >= 3 ? GOLD : IRON_D, [-18, -118, 18, -100], { scr: 0 });
x.save(); x.globalCompositeOperation = 'lighter';
const fc = tier >= 5 ? [[90, 40, 0], [255, 140, 30], [255, 220, 120], [255, 255, 235]] : [[90, 20, 0], [220, 80, 10], [255, 170, 50], [255, 240, 190]];
fill(x, circ(0, -118, 40), rad(x, 0, -118, 2, 40, [[0, C(fc[2], 1, .5)], [1, 'rgba(0,0,0,0)']]));
fc.forEach((c, i) => { const s = 1 - i * .2; fill(x, pth(q => { q.moveTo(0, -94); q.bezierCurveTo(-26 * s, -100, -18 * s, -130, -2, -150 + i * 8); q.bezierCurveTo(4, -132, 22 * s, -124, 16 * s, -104); q.quadraticCurveTo(10 * s, -94, 0, -94); }), C(c, 1, .85)); });
x.restore();
}
function garrote(x, M) { const cord = pth(q => { q.moveTo(-50, 70); q.bezierCurveTo(-80, -40, 60, -100, 50, -60); }); x.lineCap = 'round'; strk(x, cord, 'rgba(0,0,0,.6)', 5); strk(x, cord, '#b8a888', 3); x.save(); x.setLineDash([2, 3]); strk(x, cord, '#5a4a30', 3); x.restore();
for (const [a, b, r] of [[-50, 78, .2], [50, -68, -.6]]) { x.save(); x.translate(a, b); x.rotate(r); woodFill(x, rect(-6, -18, 12, 36, 5), [120, 84, 50], [-6, -18, 6, 18]); x.restore(); } }
const wiWoodSafe = it => { try { return wiWood(it); } catch (e) { return [150, 104, 64]; } };
const W_ = {};
const reg = (keys, f) => { for (const k of keys.split('|')) W_[k] = f; };
reg('Longsword', SW({ w: 9, grip: 46 }));
reg('Arming Sword', SW({ w: 9.5, grip: 32, tip: -104, gy: 22 }));
reg('Broadsword', SW({ w: 13, grip: 34, tip: -104, taper: .12, fw: 2.6, guard: 'down', gw: 30 }));
reg('Bastard Sword', SW({ w: 9.5, grip: 56, tip: -116, gy: 18, guard: 'down' }));
reg('Greatsword', SW({ w: 11, grip: 62, tip: -122, gy: 14, gw: 40, ricasso: 1 }));
reg('Claymore', SW({ w: 10.5, grip: 60, tip: -122, gy: 14, gw: 38, guard: 'down', pom: 'wheel' }));
reg('Zweihänder', SW({ w: 10, grip: 58, tip: -124, gy: 12, gw: 44, ricasso: 1, hooks: 1, guard: 'plain' }));
reg('Flamberge', SW({ w: 9, grip: 58, tip: -122, gy: 14, gw: 40, wave: 6, wa: 3.5, fuller: 0, ridge: 1, ricasso: 1 }));
reg('Gallows Blade', SW({ w: 11, grip: 44, tip: -112, taper: .05, notch: 1, fuller: 0, guard: 'plain', pom: 'ring', gL: [[90, 84, 76], [50, 46, 42], [14, 12, 10]] }));
reg('Glyph-etched Rapier', SW({ w: 4.6, grip: 34, tip: -124, gy: 18, guard: 'swept', gw: 26, fuller: 0, ridge: 1, runes: [130, 190, 255], gM: GOLD }));
reg('Aviar Wind-fan Blade', SW({ w: 12, grip: 36, tip: -110, cx: t => -Math.sin(t * Math.PI) * 10, hw: t => 12 * Math.sin(Math.min(1, t * 1.1 + .1) * Math.PI) + 2 * (1 - t), fuller: 0, ridge: 1, guard: 'disc', gw: 18 }));
reg('Sabre', SW({ w: 8, grip: 36, tip: -114, cx: t => t * t * 30, back: () => .85, guard: 'swept', gw: 22 }));
reg('Scimitar', SW({ w: 9, grip: 34, tip: -104, cx: t => t * t * 40, hw: t => 9 * (t < .7 ? 1 + t * .5 : 1.35 * (1 - t) / .3), fuller: 0, guard: 'knob', gw: 26, pom: 'cap' }));
reg('Falchion', SW({ w: 10, grip: 34, tip: -104, cx: t => t * t * 10, hw: t => 10 * (t < .78 ? 1 + t * .7 : 1.55 * (1 - t) / .22), fuller: 0, guard: 'plain', gw: 26 }));
reg('Ashgorrim War-cleaver', SW({ w: 18, grip: 40, tip: -104, hw: t => 18 * (t < .88 ? 1 + t * .35 : 1.3 * (1 - t) / .12), cx: t => t * 6, fuller: 0, notch: 1, guard: 'plain', gw: 28, pom: 'ring' }));
reg('Dagger', DG({}));
reg('Dirk', DG({ w: 9, tip: -104, guard: 'knob', pom: 'cap' }));
reg('Stiletto', DG({ w: 4.5, tip: -108, hw: t => 4.5 * (1 - t), guard: 'knob', gw: 18 }));
reg('Kris', DG({ w: 9, wave: 4, wa: 3.2, tip: -100, ridge: 1, guard: 'plain', gw: 18, gM: GOLD, pom: 'cap' }));
reg('Rondel', DG({ w: 6, tip: -104, hw: t => 6 * (1 - t * .9), guard: 'disc', gw: 14, pom: 'wheel' }));
reg('Athame', DG({ w: 11, tip: -94, guard: 'plain', gw: 20, gL: [[70, 66, 70], [34, 30, 34], [8, 6, 8]] }));
reg('Glassfang', DG({ w: 10, tip: -100, glass: 1, guard: 'plain', gw: 18 }));
reg('Hookblade', DG({ hook: 1, guard: 'plain', gw: 18 }));
reg('Ketharr Claw-knife', DG({ w: 10, tip: -90, cx: t => -t * t * 34, back: () => .7, guard: 'plain', gw: 14, bone: 1 }));
reg('Shadow Dagger', DG({ w: 9, tip: -100, ridge: 1, guard: 'knob', gw: 20 }));
reg('Garrote Cord', (x, M) => garrote(x, M));
reg('Spear|Warden’s Spear', HAFT({ top: -60, butt: 1, head: (x, M) => spearHead(x, M, -62, { len: 56, w: 11, leaf: 1 }) }));
reg('Pike', HAFT({ top: -80, hw: 4.5, butt: 1, head: (x, M) => spearHead(x, M, -82, { len: 40, w: 7 }) }));
reg('Trident', HAFT({ top: -64, butt: 1, head: (x, M) => { metal(x, pth(q => { q.moveTo(-30, -66); q.quadraticCurveTo(0, -76, 30, -66); q.lineTo(30, -60); q.quadraticCurveTo(0, -66, -30, -60); q.closePath(); }), M, [-30, -76, 30, -60]); for (const s of [-1, 0, 1]) metal(x, poly([s * 28 - 3.5, -66, s * 28, s ? -112 : -126, s * 28 + 3.5, -66]), M, [s * 28 - 4, -126, s * 28 + 4, -66], { scr: 3 }); metal(x, rect(-6, -66, 12, 18), M, [-6, -66, 6, -48]); } }));
reg('Partisan', HAFT({ top: -60, butt: 1, head: (x, M) => spearHead(x, M, -62, { len: 60, w: 12, wings: 1 }) }));
reg('Vaerak Talon-lance', HAFT({ top: -60, butt: 1, head: (x, M) => { spearHead(x, M, -62, { len: 64, w: 9 }); for (const s of [-1, 1]) metal(x, pth(q => { q.moveTo(s * 5, -54); q.quadraticCurveTo(s * 30, -60, s * 26, -88); q.quadraticCurveTo(s * 20, -66, s * 5, -62); q.closePath(); }), [[240, 230, 210], [190, 176, 150], [80, 70, 50]], [-30, -88, 30, -54], { scr: 0 }); } }));
reg('Warden’s Shield-spear', HAFT({ top: -60, butt: 1, head: (x, M) => { spearHead(x, M, -62, { len: 52, w: 10, lugs: 1 }); metal(x, ell(0, -24, 22, 28), M, [-22, -52, 22, 4], { radial: 1, scr: 10 }); rivet(x, 0, -24, 4); } }));
reg('Glaive', HAFT({ top: -50, butt: 1, head: (x, M) => { blade(x, M, { y0: -48, y1: -124, hw: t => 12 * (t < .75 ? 1 : (1 - t) / .25), cx: t => t * t * 18, back: () => .5, fuller: null }); metal(x, rect(-7, -52, 14, 16, 2), M, [-7, -52, 7, -36]); } }));
reg('Bohdan’s Billhook|Brannoch Longhook', HAFT({ top: -50, butt: 1, head: (x, M) => { blade(x, M, { y0: -48, y1: -116, hw: t => 10 * (t < .7 ? 1 : (1 - t) / .3), fuller: null }); metal(x, pth(q => { q.moveTo(-8, -100); q.quadraticCurveTo(-34, -110, -30, -82); q.quadraticCurveTo(-26, -96, -8, -88); q.closePath(); }), M, [-34, -110, -8, -82], { scr: 2 }); metal(x, poly([8, -70, 30, -66, 8, -60]), M, [8, -70, 30, -60]); metal(x, rect(-7, -52, 14, 16, 2), M, [-7, -52, 7, -36]); } }));
reg('Snuff-hook', HAFT({ top: -80, hw: 4.5, head: (x, M) => { metal(x, pth(q => { q.moveTo(-12, -78); q.quadraticCurveTo(-14, -104, 0, -104); q.quadraticCurveTo(14, -104, 12, -78); q.closePath(); }), BRASS, [-14, -104, 14, -78], { radial: 1 }); x.lineCap = 'round'; line(x, C(M[2], .5), 5, 3, -100, 6, -124, 22, -122, 20, -110); line(x, C(M[0]), 2.2, 3, -100, 6, -124, 22, -122, 20, -110); } }));
reg('Scythe|War Scythe|Reaper', HAFT({ top: -96, hw: 5.5, head: (x, M, it) => { scytheBlade(x, M, -92, /War/.test(it.base || it.name || '') ? .9 : 1); metal(x, rect(-8, -102, 16, 18, 2), M, [-8, -102, 8, -84]); for (const yy of [6, 40]) metal(x, pth(q => { q.moveTo(5, yy); q.lineTo(22, yy - 4); q.lineTo(22, yy + 4); q.lineTo(5, yy + 6); q.closePath(); }), [[200, 160, 110], [130, 90, 56], [50, 30, 16]], [5, yy - 4, 22, yy + 6], { scr: 0 }); } }));
reg('Twinblade Scythe', HAFT({ top: -96, hw: 5.5, head: (x, M) => { scytheBlade(x, M, -92, .85, 1); scytheBlade(x, M, -80, .7, -1); metal(x, rect(-8, -102, 16, 26, 2), M, [-8, -102, 8, -76]); } }));
reg('Sickle', (x, M, it) => { grip(x, 20, 96, 6.5); pommel(x, 102, 6, M, 'cap'); metal(x, rect(-7, 12, 14, 12, 2), M, [-7, 12, 7, 24]); const p = pth(q => { q.moveTo(-5, 14); q.bezierCurveTo(-8, -60, 60, -96, 78, -60); q.bezierCurveTo(56, -76, 14, -60, 5, 14); q.closePath(); }); metal(x, p, M, [-8, -96, 78, 14], { scr: 24 }); clip(x, p, () => strk(x, pth(q => { q.moveTo(78, -60); q.bezierCurveTo(56, -76, 14, -60, 5, 14); }), 'rgba(255,255,255,.5)', 2.2)); });
reg('Chain-scythe|Gloamgorrim Barbed Chain', (x, M, it) => { const barbed = /Barbed/.test(it.base || it.name || ''); chain(x, -10, 90, 30, -80, M, 30);
if (barbed) { for (let k = 0; k < 6; k++) { const t = (k + .5) / 6, px = -10 + 40 * t + Math.sin(t * Math.PI) * 30 * 0, py = 90 - 170 * t; metal(x, poly([px - 3, py, px + 12, py - 6, px + 3, py + 4]), M, [px - 3, py - 6, px + 12, py + 4], { scr: 0, blur: 4 }); } metal(x, pth(q => { q.moveTo(24, -76); q.lineTo(36, -84); q.lineTo(52, -118); q.lineTo(40, -82); q.closePath(); }), M, [24, -118, 52, -76], { scr: 2 }); }
else { x.save(); x.translate(26, -70); x.rotate(.5); grip(x, 0, 56, 6); const p = pth(q => { q.moveTo(-5, 2); q.bezierCurveTo(-8, -50, 46, -70, 60, -44); q.bezierCurveTo(42, -54, 10, -44, 5, 2); q.closePath(); }); metal(x, p, M, [-8, -70, 60, 2], { scr: 16 }); x.restore(); }
grip(x, 84, 120, 6); });
reg('Mace|Oath-mace|Ash-wrought Mace', HAFT({ top: -64, hw: 6, wrap: [64, 112], head: (x, M, it) => { maceHead(x, /Oath/.test(it.base || it.name || '') ? GOLD : M, -76, 'flanged'); metal(x, rect(-8, -56, 16, 10, 2), M, [-8, -56, 8, -46]); } }));
reg('Morningstar', HAFT({ top: -70, hw: 6, wrap: [64, 112], head: (x, M) => { maceHead(x, M, -90, 'star'); metal(x, rect(-8, -72, 16, 10, 2), M, [-8, -72, 8, -62]); } }));
reg('Warhammer', HAFT({ top: -96, hw: 5.5, wrap: [64, 112], butt: 1, head: (x, M) => { maceHead(x, M, -84, 'hammer'); metal(x, poly([-4, -100, 0, -124, 4, -100]), M, [-4, -124, 4, -100], { scr: 0 }); } }));
reg('Maul', HAFT({ top: -80, hw: 7, wrap: [60, 112], head: (x, M) => maceHead(x, M, -92, 'maul') }));
reg('Pestle', (x, M) => { maceHead(x, M, -40, 'club'); fill(x, rect(-6, -10, 12, 110, 5), lin(x, -6, 0, 6, 0, [[0, '#6a5e48'], [.4, '#e6dcc6'], [1, '#5a4c3a']])); });
reg('Siege Axe', HAFT({ top: -104, hw: 6, wrap: [64, 112], butt: 1, head: (x, M) => axeHead(x, M, -74, 1.1, 1, 0, 1) }));
reg('Cleaver-hatchet', HAFT({ top: -76, bot: 96, hw: 5.5, wrap: [56, 92], head: (x, M) => { const p = pth(q => { q.moveTo(6, -84); q.lineTo(60, -92); q.lineTo(64, -34); q.lineTo(6, -44); q.closePath(); }); metal(x, p, M, [6, -92, 64, -34], { scr: 30, rough: 1 }); clip(x, p, () => line(x, 'rgba(255,255,255,.5)', 2.4, 60, -92, 64, -34)); metal(x, rect(-8, -88, 16, 48, 2), M, [-8, -88, 8, -40]); rivet(x, 0, -78); rivet(x, 0, -50); } }));
reg('Flail|Vial-flail', (x, M, it) => { const vial = /Vial/.test(it.base || it.name || ''); shaft(x, -10, 110, 6, wiWoodSafe(it), [70, 106]); metal(x, rect(-8, -18, 16, 12, 2), M, [-8, -18, 8, -6]); chain(x, 0, -16, 30, -78, M, -10);
if (vial) { const p = ell(36, -96, 20, 24); shadow(x, p); fill(x, p, rad(x, 30, -104, 2, 24, [[0, 'rgba(230,255,220,.9)'], [.5, 'rgba(110,220,90,.75)'], [1, 'rgba(30,80,30,.85)']])); clip(x, p, () => fill(x, ell(30, -106, 4, 7, .4), 'rgba(255,255,255,.75)')); strk(x, p, 'rgba(10,30,10,.8)', 1.2); metal(x, rect(30, -124, 12, 8, 2), BRASS, [30, -124, 42, -116]); }
else { x.save(); x.translate(36, -96); maceHead(x, M, 0, 'star'); x.restore(); } });
reg('Staff|Greatstaff|Cantor’s Rod|Brand-staff', HAFT({ top: -92, hw: 6, head: (x, M, it, W) => staffTop(x, M, it, W, /Cantor/.test(it.base || '') ? 'gold' : 'carved') }));
reg('Gnarled Staff|Thorn-staff', HAFT({ top: -100, hw: 6.5, head: (x, M, it, W) => staffTop(x, M, it, W, 'gnarl') }));
reg('Crook', HAFT({ top: -100, hw: 5.5, head: (x, M, it, W) => staffTop(x, M, it, W, 'crook') }));
reg('Wand', (x, M, it) => { x.save(); x.scale(.75, .75); x.translate(0, 30); shaft(x, -88, 90, 5, wiWoodSafe(it), [40, 86]); staffTop(x, M, it, wiWoodSafe(it), 'carved'); x.restore(); });
reg('Scepter', (x, M, it) => { metal(x, rect(-6, -84, 12, 180, 4), GOLD, [-6, -84, 6, 96], { scr: 6 }); for (const y of [-40, 10, 60]) metal(x, rect(-9, y, 18, 8, 3), GOLD, [-9, y, 9, y + 8]); staffTop(x, M, it, null, 'scepter'); });
reg('Retort-staff', HAFT({ top: -100, hw: 5.5, head: (x, M, it, W) => staffTop(x, M, it, W, 'retort') }));
reg('Focus Orb', (x, M, it) => { const n = (it.name || ''), c = /Glyph/.test(n) ? [120, 180, 255] : [170, 140, 230];
metal(x, pth(q => { q.moveTo(-40, 60); q.quadraticCurveTo(0, 40, 40, 60); q.lineTo(30, 80); q.lineTo(-30, 80); q.closePath(); }), BRASS, [-40, 40, 40, 80], { scr: 4 });
for (const s of [-1, 1]) metal(x, pth(q => { q.moveTo(s * 30, 58); q.quadraticCurveTo(s * 58, 10, s * 30, -20); q.lineTo(s * 26, -16); q.quadraticCurveTo(s * 48, 12, s * 22, 54); q.closePath(); }), BRASS, [-58, -20, 58, 58], { scr: 2 });
const o = circ(0, 4, 40); shadow(x, o, 14); fill(x, o, rad(x, -14, -12, 2, 46, [[0, '#fff'], [.2, C(c, 1.2)], [.7, C(c, .45)], [1, C(c, .15)]], 0, 4)); clip(x, o, () => { for (let k = 0; k < 4; k++) line(x, C(c, 1.4, .4), 1.2, -30, -10 + k * 10, 0, -20 + k * 12, 30, -6 + k * 10); }); strk(x, o, 'rgba(10,8,20,.8)', 1.2); fill(x, ell(-14, -16, 9, 5, -.6), 'rgba(255,255,255,.55)'); });
reg('Shortbow', (x, M, it) => bowPaint(x, M, it, { len: 90, d: 30 }));
reg('Recurve Bow', (x, M, it) => bowPaint(x, M, it, { len: 104, d: 30, recurve: 3 }));
reg('Hunting Bow', (x, M, it) => bowPaint(x, M, it, { len: 108, d: 34 }));
reg('Longbow', (x, M, it) => bowPaint(x, M, it, { len: 124, d: 36, w: 9 }));
reg('Warbow', (x, M, it) => bowPaint(x, M, it, { len: 124, d: 40, w: 12, recurve: 2 }));
reg('Bone Harp-bow', (x, M, it) => bowPaint(x, M, it, { len: 116, d: 40, recurve: 4, bone: 1 }));
reg('Crossbow', (x, M, it) => xbowPaint(x, M, it, 1));
reg('Arbalest', (x, M, it) => xbowPaint(x, M, it, 1.18));
reg('Heavy Crossbow', (x, M, it) => xbowPaint(x, M, it, 1.3));
reg('Buckler', (x, M, it) => shieldPaint(x, M, it, 'buckler'));
reg('Round Shield', (x, M, it) => shieldPaint(x, M, it, 'round'));
reg('Kite Shield', (x, M, it) => shieldPaint(x, M, it, 'kite'));
reg('Tower Shield', (x, M, it) => shieldPaint(x, M, it, 'tower'));
const FALLBACK = { sword: 'Longsword', greatsword: 'Greatsword', one: 'Longsword', twin: 'Sabre', three: 'Arming Sword', dagger: 'Dagger', staff: 'Staff', wolf: 'Spear', hawk: 'Scythe', dragon: 'Mace', bow: 'Hunting Bow', xbow: 'Crossbow', shield: 'Round Shield', flail: 'Flail', sickle: 'Sickle', spear: 'Spear', mace: 'Mace', axe: 'Siege Axe' };
const UPRIGHT = k => /Shield|Buckler|Focus Orb|Garrote/.test(k);
function pal(it) { let A = null; try { A = aiPal(it); } catch (e) {} if (!A) { const r = it.rarity || 0; A = it.kind === 'heavy' ? { m: [[230, 234, 240], [150, 156, 166], [50, 54, 62]], a: [214, 180, 100], mat: 'metal' } : it.kind === 'light' ? { m: [[160, 110, 70], [110, 70, 40], [40, 24, 12]], a: [200, 170, 120], mat: 'leather' } : { m: [[140, 130, 160], [84, 80, 110], [30, 28, 40]], a: [220, 200, 160], mat: 'cloth' }; } return A; }
function surf(x, p, A, b, kind, o = {}) {   // fill a part in the piece's own stuff
const M = A.m; kind = kind || A.mat;
if (kind === 'metal' || kind === 'glass' || kind === 'bone') return metal(x, p, kind === 'glass' ? M : M, b, { radial: 1, scr: 50, rough: o.rough });
if (kind === 'mail') return hide(x, p, M, b, { mail: 1 });
if (kind === 'scale') return hide(x, p, M, b, { scale: 1 });
if (kind === 'cloth') return hide(x, p, M, b, { cloth: 1 });
return hide(x, p, M, b);
}
const trimOf = A => { const a = A.a; return [a.map(v => Math.min(255, v * 1.3)), a, a.map(v => v * .35)]; };
const A_ = {
head(x, it, A) {
const b = it.base || it.name || '', M = A.m, T = trimOf(A);
if (/Great Helm|Vow Helm|Hollow/.test(b)) { const p = pth(q => { q.moveTo(-60, 56); q.lineTo(-63, -18); q.bezierCurveTo(-63, -72, -33, -96, 0, -96); q.bezierCurveTo(33, -96, 63, -72, 63, -18); q.lineTo(60, 56); q.quadraticCurveTo(0, 66, -60, 56); q.closePath(); });
metal(x, p, M, [-63, -96, 63, 62], { radial: 1, scr: 60 });
clip(x, p, () => { if (/Vow/.test(b) || (it.rarity || 0) >= 3) { fill(x, rect(-6, -98, 12, 160), metalG(x, T, -6, 6)); } fill(x, rect(-66, -32, 132, 28), lin(x, 0, -32, 0, -4, [[0, C(T[0])], [.4, C(T[1])], [1, C(T[2])]]));
for (const sx of [-56, 8]) { fill(x, rect(sx, -22, 48, 8), '#050505'); fill(x, rect(sx, -14, 48, 1.3), 'rgba(255,240,200,.4)'); }
if (/Hollow/.test(b)) for (const sx of [-56, 8]) fill(x, rect(sx + 6, -21, 36, 6), rad(x, sx + 24, -18, 1, 24, [[0, 'rgba(160,230,255,.95)'], [1, 'rgba(60,120,200,0)']]));
for (let r = 0; r < 4; r++) for (let c = 0; c < 4 - (r > 2); c++) { const hx = 18 + c * 9 + (r % 2) * 4, hy = 12 + r * 9; fill(x, circ(hx, hy, 2), '#050505'); fill(x, pth(q => q.arc(hx + .4, hy + 2, 1.6, 0, Math.PI)), 'rgba(255,255,255,.35)'); } });
for (let i = -4; i <= 4; i++) rivet(x, i * 13, 58 - i * i * .15, 2.4, T); return; }
if (/Barbute/.test(b)) { const p = pth(q => { q.moveTo(-58, 70); q.lineTo(-62, -8); q.bezierCurveTo(-62, -80, -30, -100, 0, -100); q.bezierCurveTo(30, -100, 62, -80, 62, -8); q.lineTo(58, 70); q.quadraticCurveTo(30, 60, 12, 72); q.lineTo(-12, 72); q.quadraticCurveTo(-30, 60, -58, 70); q.closePath(); });
metal(x, p, M, [-62, -100, 62, 72], { radial: 1, scr: 60 }); fill(x, poly([-40, -28, 40, -28, 40, -14, 10, -14, 12, 70, -12, 70, -10, -14, -40, -14]), '#050505'); line(x, 'rgba(255,255,255,.3)', 1.2, -40, -12, -11, -12); line(x, C(M[0], 1.1, .5), 1.4, 0, -98, 0, -30); for (const s of [-1, 1]) rivet(x, s * 50, 56);
if (A.rough || (it.rarity || 0) >= 3) { for (let k = 0; k < 9; k++) line(x, C(it.rarity >= 3 ? [180, 30, 40] : M[2], .9 + k * .03), 4, 0, -100, -12 + k * 3, -130 - Math.sin(k) * 6); } return; }
if (/Bascinet/.test(b)) { hide(x, pth(q => { q.moveTo(-66, 40); q.lineTo(66, 40); q.quadraticCurveTo(70, 90, 0, 96); q.quadraticCurveTo(-70, 90, -66, 40); q.closePath(); }), M, [-70, 40, 70, 96], { mail: 1 });
const p = pth(q => { q.moveTo(-58, 52); q.lineTo(-60, -6); q.bezierCurveTo(-54, -70, -16, -100, 0, -114); q.bezierCurveTo(16, -100, 54, -70, 60, -6); q.lineTo(58, 52); q.closePath(); }); metal(x, p, M, [-60, -114, 60, 52], { radial: 1, scr: 50 });
const v = pth(q => { q.moveTo(-52, -30); q.quadraticCurveTo(0, -46, 52, -30); q.lineTo(42, 18); q.quadraticCurveTo(20, 50, 0, 66); q.quadraticCurveTo(-20, 50, -42, 18); q.closePath(); }); metal(x, v, M, [-52, -46, 52, 66], { radial: 1, scr: 30 });
for (const sx of [-40, 12]) fill(x, rect(sx, -16, 28, 6), '#050505'); for (let k = 0; k < 3; k++) for (const s of [-1, 1]) fill(x, circ(s * 13, 14 + k * 10, 2), '#050505'); rivet(x, -54, -8); rivet(x, 54, -8); return; }
if (/Crown/.test(b)) { const p = poly([-64, 40, -68, -40, -44, -10, -24, -72, 0, -20, 24, -72, 44, -10, 68, -40, 64, 40]); metal(x, p, GOLD, [-68, -72, 68, 40], { radial: 1, scr: 20 }); metal(x, rect(-66, 18, 132, 24, 3), GOLD, [-66, 18, 66, 42], { scr: 6 });
for (const [a, c] of [[-24, -72], [24, -72], [-68, -40], [68, -40]]) gem(x, a, c, 5, [230, 230, 255]); gem(x, 0, 30, 8, [190, 30, 40]); gem(x, -36, 30, 5, [40, 120, 220]); gem(x, 36, 30, 5, [40, 160, 80]); return; }
if (/Circlet/.test(b)) { x.lineCap = 'round'; strk(x, ell(4, 8, 76, 30), 'rgba(0,0,0,.6)', 14); const r = ell(0, 0, 76, 30); strk(x, r, lin(x, -76, -30, 76, 30, [[0, C(GOLD[0])], [.5, C(GOLD[1])], [1, C(GOLD[2])]]), 11); strk(x, pth(q => q.ellipse(0, -2, 76, 30, 0, Math.PI * 1.1, Math.PI * 1.7)), 'rgba(255,255,230,.8)', 2);
metal(x, poly([0, 14, 16, 34, 0, 70, -16, 34]), [[255, 255, 255], M[1].map(v => Math.min(255, v * 1.5)), M[2]], [-16, 14, 16, 70], { radial: 1, scr: 0 }); gem(x, 0, 36, 7, M[1].map(v => Math.min(255, v * 1.6))); return; }
if (/Coif/.test(b)) { const p = pth(q => { q.moveTo(-74, 100); q.bezierCurveTo(-84, -30, -50, -100, 0, -100); q.bezierCurveTo(50, -100, 84, -30, 74, 100); q.closePath(); }); hide(x, p, M, [-84, -100, 84, 100], { mail: 1 });
fill(x, ell(0, 4, 34, 44), 'rgba(10,6,4,.95)'); fill(x, ell(0, 10, 26, 34), rad(x, -6, 0, 2, 34, [[0, 'rgba(120,90,70,.6)'], [1, 'rgba(20,12,8,0)']])); if (it.kind === 'heavy') metal(x, rect(-40, -50, 80, 9, 3), T, [-40, -50, 40, -41]); return; }
if (/Hood|Cowl|Veil/.test(b)) { const p = pth(q => { q.moveTo(-84, 104); q.bezierCurveTo(-88, -20, -50, -96, -4, -110); q.bezierCurveTo(50, -96, 88, -20, 84, 104); q.closePath(); }); surf(x, p, A, [-88, -110, 88, 104], A.mat === 'metal' ? 'cloth' : A.mat);
fill(x, ell(0, 14, 40, 54), 'rgba(4,3,3,.97)'); fill(x, ell(0, 4, 40, 54), rad(x, -10, -20, 2, 60, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.4)']])); const ey = A.runes || A.vial || /Dusk|Ashen/.test(b) ? A.a : null;
if (ey) for (const s of [-1, 1]) { fill(x, circ(s * 13, 6, 10), rad(x, s * 13, 6, 0, 10, [[0, C(ey, 1, .7)], [1, C(ey, 1, 0)]])); fill(x, ell(s * 13, 6, 5, 2), C(ey, 1.3)); }
line(x, 'rgba(0,0,0,.35)', 2, -62, 90, -44, -20); line(x, 'rgba(0,0,0,.35)', 2, 62, 90, 44, -20); if (A.fur) for (let k = -80; k <= 80; k += 4) line(x, C(A.a, .7 + R() * .5), 2.4, k, 104, k + rr(-4, 4), 104 - rr(6, 14)); else stitch(x, C(A.a, 1, .7), -82, 96, 82, 96); return; }
if (/Mask/.test(b)) { const p = ell(0, 0, 62, 84); surf(x, p, A, [-62, -84, 62, 84], A.mat === 'leather' ? 'leather' : 'bone'); for (const s of [-1, 1]) fill(x, ell(s * 24, -16, 16, 10, s * -.25), '#050303'); line(x, '#050303', 6, -20, 42, 0, 48, 20, 42); line(x, 'rgba(0,0,0,.3)', 2, 0, -80, 0, 24); return; }
if (/Mitre/.test(b)) { const p = poly([-56, 80, -64, -16, 0, -110, 64, -16, 56, 80]); hide(x, p, M, [-64, -110, 64, 80], { cloth: 1 }); metal(x, rect(-7, -104, 14, 184), T, [-7, -104, 7, 80], { scr: 4 }); metal(x, rect(-62, 34, 124, 16, 2), T, [-62, 34, 62, 50], { scr: 4 }); gem(x, 0, 42, 6, [200, 40, 60]); return; }
if (/Cap|Skullcap/.test(b)) { const p = pth(q => { q.moveTo(-78, 44); q.bezierCurveTo(-78, -50, -40, -86, 0, -86); q.bezierCurveTo(40, -86, 78, -50, 78, 44); q.closePath(); }); surf(x, p, A, [-78, -86, 78, 44]);
for (let k = -2; k <= 2; k++) stitch(x, C(A.a, 1, .7), k * 20, -84, k * 28, 40); hide(x, rect(-84, 34, 168, 26, 6), M.map(c => c.map(v => v * .8)), [-84, 34, 84, 60]); stitch(x, C(A.a, 1, .7), -80, 47, 80, 47);
if (/Goblin/.test(b)) for (const s of [-1, 1]) metal(x, poly([s * 24, -76, s * 46, -116, s * 44, -70]), [[240, 232, 200], [200, 190, 160], [90, 80, 60]], [-46, -116, 46, -70], { scr: 0 }); return; }
hide(x, pth(q => { q.moveTo(-68, 50); q.lineTo(68, 50); q.lineTo(72, 96); q.quadraticCurveTo(0, 108, -72, 96); q.closePath(); }), it.kind === 'heavy' ? M : LEATHER, [-72, 50, 72, 106], { mail: it.kind === 'heavy' ? 1 : 0 });
const p = pth(q => { q.moveTo(-64, 60); q.lineTo(-66, -8); q.bezierCurveTo(-60, -80, -24, -110, 0, -112); q.bezierCurveTo(24, -110, 60, -80, 66, -8); q.lineTo(64, 60); q.closePath(); });
surf(x, p, A, [-66, -112, 66, 60], A.mat === 'cloth' ? 'leather' : A.mat === 'leather' || A.mat === 'bark' ? A.mat : 'metal');
metal(x, rect(-68, 34, 136, 22, 3), T, [-68, 34, 68, 56], { scr: 8 }); metal(x, pth(q => { q.moveTo(-8, -26); q.lineTo(8, -26); q.lineTo(9, 84); q.lineTo(0, 94); q.lineTo(-9, 84); q.closePath(); }), M, [-9, -26, 9, 94], { scr: 4 });
line(x, 'rgba(0,0,0,.35)', 1.5, 0, -110, 0, -28); for (const k of [-50, -26, 26, 50]) rivet(x, k, 45, 2.6, T); rivet(x, 0, -98, 3);
if (A.rough) for (const s of [-1, 1]) metal(x, poly([s * 58, -30, s * 98, -84, s * 92, -46, s * 64, -8]), [[240, 232, 210], [200, 186, 160], [90, 80, 60]], [-98, -84, 98, -8], { scr: 0 });
},
body(x, it, A) {
const b = it.base || it.name || '', M = A.m, T = trimOf(A);
const plate = /Cuirass|Plate|Harness|Vowplate|Glassplate|Ironhide/.test(b), robe = /Robe|Vestments|Shroud|Glyphrobe/.test(b), cloak = /Cloak|Mantle/.test(b), mail = /Hauberk|Mail/.test(b), scale = /Scale|Lamellar|Brigandine/.test(b);
const hem = (q, x0, x1, y) => { const n = 8, d = (x1 - x0) / n; for (let i = 0; i < n; i++) { const xx = x0 + (i + 1) * d; q.quadraticCurveTo(xx - d / 2, y + (i % 2 ? -5 : 8), xx, y); } };
const folds = (x, top, k0, spread, y1) => { for (let k = -k0; k <= k0; k++) { if (!k) continue; x.beginPath(); x.moveTo(k * 5, top); x.quadraticCurveTo(k * spread * .45, (top + y1) / 2, k * spread, y1); x.strokeStyle = 'rgba(0,0,0,.26)'; x.lineWidth = 9; x.stroke(); x.beginPath(); x.moveTo(k * 5 + 5, top); x.quadraticCurveTo(k * spread * .45 + 6, (top + y1) / 2, k * spread + 7, y1); x.strokeStyle = 'rgba(255,240,220,.1)'; x.lineWidth = 2.5; x.stroke(); } };
if (robe) {
for (const sg of [-1, 1]) { const sl = pth(q => { q.moveTo(sg * 46, -98); q.bezierCurveTo(sg * 92, -82, sg * 112, -12, sg * 118, 50); q.lineTo(sg * 80, 62); q.bezierCurveTo(sg * 76, 10, sg * 66, -28, sg * 56, -46); q.closePath(); });
hide(x, sl, M.map(c => c.map(v => v * .86)), [-118, -98, 118, 62], { cloth: 1 }); const cf = pth(q => { q.moveTo(sg * 118, 50); q.lineTo(sg * 80, 62); q.lineTo(sg * 82, 76); q.lineTo(sg * 120, 64); q.closePath(); }); fill(x, cf, lin(x, 0, 50, 0, 76, [[0, C(T[0])], [1, C(T[2])]])); strk(x, cf, 'rgba(0,0,0,.6)', 1); }
const p = pth(q => { q.moveTo(-48, -100); q.quadraticCurveTo(0, -88, 48, -100); q.lineTo(62, -56); q.bezierCurveTo(70, 0, 84, 60, 98, 112); hem(q, 98, -98, 112); q.bezierCurveTo(-84, 60, -70, 0, -62, -56); q.closePath(); });
hide(x, p, M, [-98, -100, 98, 118], { cloth: 1 });
clip(x, p, () => { folds(x, 10, 4, 26, 118); fill(x, poly([-48, -100, 0, -38, 48, -100, 36, -100, 0, -54, -36, -100]), lin(x, 0, -100, 0, -38, [[0, C(T[0])], [1, C(T[2])]]));
fill(x, rect(-12, -40, 24, 160), lin(x, -12, 0, 12, 0, [[0, C(T[2])], [.4, C(T[0])], [1, C(T[2])]])); fill(x, rect(-100, 100, 200, 18), lin(x, 0, 100, 0, 118, [[0, C(T[0])], [1, C(T[2])]]));
if (A.runes) for (let k = 0; k < 8; k++) line(x, C(A.a, 1.3, .95), 1.6, -80 + k * 22, 76, -76 + k * 22, 68, -72 + k * 22, 76); stitch(x, C(A.a, 1, .8), -98, 96, 98, 96); });
const sash = pth(q => { q.moveTo(-64, -10); q.quadraticCurveTo(0, -2, 64, -10); q.lineTo(66, 8); q.quadraticCurveTo(0, 16, -66, 8); q.closePath(); }); hide(x, sash, T, [-66, -10, 66, 16], { cloth: 1 });
for (const [a, l] of [[.15, 50], [-.1, 64]]) { x.save(); x.translate(20, 8); x.rotate(a); hide(x, pth(q => { q.moveTo(-6, 0); q.lineTo(6, 0); q.lineTo(8, l); q.lineTo(0, l - 5); q.lineTo(-8, l); q.closePath(); }), T, [-8, 0, 8, l], { cloth: 1 }); x.restore(); }
hide(x, ell(20, 6, 10, 8), T, [10, -2, 30, 14]); return; }
if (cloak) {
const hood = pth(q => { q.moveTo(-52, -92); q.bezierCurveTo(-70, -134, 70, -134, 52, -92); q.quadraticCurveTo(0, -72, -52, -92); q.closePath(); });
hide(x, hood, M.map(c => c.map(v => v * .7)), [-70, -130, 70, -74], { cloth: 1 });
const p = pth(q => { q.moveTo(-42, -96); q.bezierCurveTo(-82, -70, -100, 10, -110, 104); hem(q, -110, 110, 106); q.bezierCurveTo(100, 10, 82, -70, 42, -96); q.quadraticCurveTo(0, -80, -42, -96); q.closePath(); });
hide(x, p, M, [-110, -96, 110, 114], { cloth: 1 });
clip(x, p, () => { folds(x, -84, 4, 26, 116); fill(x, poly([-2, -84, 2, -84, 18, 118, -18, 118]), lin(x, -18, 0, 18, 0, [[0, 'rgba(0,0,0,.8)'], [.3, C(A.a, .45)], [.7, C(A.a, .3)], [1, 'rgba(0,0,0,.8)']])); stitch(x, C(A.a, 1, .7), -108, 98, 108, 98); });
if (/Mantle/.test(b) || A.fur) { const m = pth(q => { q.moveTo(-60, -100); q.quadraticCurveTo(0, -60, 60, -100); q.quadraticCurveTo(86, -76, 80, -44); q.quadraticCurveTo(0, -12, -80, -44); q.quadraticCurveTo(-86, -76, -60, -100); q.closePath(); });
hide(x, m, A.fur ? [[226, 216, 200], [170, 160, 146], [80, 72, 62]] : T, [-86, -100, 86, -12]); if (A.fur) clip(x, m, () => { for (let k = 0; k < 260; k++) { const px = rr(-86, 86), py = rr(-100, -12); line(x, R() < .5 ? 'rgba(255,250,240,.35)' : 'rgba(40,30,20,.3)', 1.2, px, py, px + rr(-3, 3), py + rr(4, 9)); } }); }
x.lineCap = 'round'; line(x, 'rgba(0,0,0,.6)', 4, -22, -82, 0, -74, 22, -82); line(x, C(GOLD[1]), 2, -22, -84, 0, -76, 22, -84);
for (const sg of [-1, 1]) { metal(x, circ(sg * 24, -86, 9), GOLD, [sg * 24 - 9, -95, sg * 24 + 9, -77], { radial: 1, scr: 0 }); gem(x, sg * 24, -86, 4, [190, 40, 50]); } return; }
const torso = pth(q => { q.moveTo(-30, -100); q.quadraticCurveTo(0, -80, 30, -100); q.lineTo(60, -94); q.quadraticCurveTo(40, -60, 62, -24); q.lineTo(58, 60); q.quadraticCurveTo(0, 80, -58, 60); q.lineTo(-62, -24); q.quadraticCurveTo(-40, -60, -60, -94); q.closePath(); });
if (mail || (!plate && !scale && it.kind === 'heavy')) { for (const s of [-1, 1]) hide(x, pth(q => { q.moveTo(s * 56, -92); q.lineTo(s * 96, -50); q.lineTo(s * 88, 10); q.lineTo(s * 62, -20); q.closePath(); }), M, [-96, -92, 96, 10], { mail: 1 });
hide(x, pth(q => { q.moveTo(-30, -100); q.quadraticCurveTo(0, -80, 30, -100); q.lineTo(62, -92); q.lineTo(66, 100); q.quadraticCurveTo(0, 112, -66, 100); q.lineTo(-62, -92); q.closePath(); }), M, [-66, -100, 66, 112], { mail: 1 });
if (A.tabard) { const t = poly([-34, -70, 34, -70, 30, 110, -30, 110]); hide(x, t, [A.tabard.map(v => v * 1.4), A.tabard, A.tabard.map(v => v * .4)], [-34, -70, 34, 110], { cloth: 1 }); stitch(x, C(A.a, 1, .8), -30, 104, 30, 104); }
hide(x, rect(-64, 30, 128, 14, 3), LEATHER, [-64, 30, 64, 44]); metal(x, rect(-10, 28, 20, 18, 2), T, [-10, 28, 10, 46], { scr: 2 }); return; }
if (scale) { hide(x, torso, M, [-62, -100, 62, 74], { scale: /Scale|Lamellar/.test(b) ? 1 : 0 });
if (/Brigandine/.test(b)) clip(x, torso, () => { for (let y = -70; y < 60; y += 14) for (let xx = -54 + ((y / 14) & 1) * 7; xx < 60; xx += 14) rivet(x, xx, y, 2.2, T); });
for (const s of [-1, 1]) metal(x, pth(q => { q.moveTo(s * 30, -100); q.lineTo(s * 62, -96); q.quadraticCurveTo(s * 86, -84, s * 84, -56); q.quadraticCurveTo(s * 60, -66, s * 36, -82); q.closePath(); }), it.kind === 'heavy' ? M : IRON_D, [-86, -100, 86, -56], { scr: 10 }); return; }
if (plate) { for (const [y, w] of [[66, 60], [50, 58]]) { const l = pth(q => { q.moveTo(-w, y); q.quadraticCurveTo(0, y + 18, w, y); q.lineTo(w + 2, y + 16); q.quadraticCurveTo(0, y + 34, -w - 2, y + 16); q.closePath(); }); metal(x, l, M, [-w, y, w, y + 34], { scr: 16 }); for (let k = -1; k <= 1; k++) rivet(x, k * 40, y + 10 + (k ? -4 : 4), 2.2); }
metal(x, torso, M, [-62, -100, 62, 74], { radial: 1, scr: 70, rough: A.rough });
clip(x, torso, () => { x.fillStyle = 'rgba(0,0,0,.2)'; x.beginPath(); x.moveTo(0, -84); x.quadraticCurveTo(3, 0, 0, 72); x.lineTo(80, 72); x.lineTo(80, -110); x.fill(); line(x, C(M[0], 1.15, .5), 1.4, -1, -84, 1, 0, -1, 72);
line(x, C(M[0], 1.05), 6, -30, -100, 0, -84, 30, -100); for (const s of [-1, 1]) { x.beginPath(); x.moveTo(s * 60, -94); x.quadraticCurveTo(s * 40, -60, s * 62, -24); x.strokeStyle = C(M[0], .95); x.lineWidth = 6; x.stroke(); }
if (A.trimG || /Vow/.test(b)) { fill(x, poly([-8, -84, 8, -84, 8, -30, 26, -30, 26, -16, 8, -16, 8, 30, -8, 30, -8, -16, -26, -16, -26, -30, -8, -30]), metalG(x, GOLD, -26, 26)); } });
for (const [sx, sy] of [[-46, -104], [46, -104]]) { hide(x, rect(sx - 6, sy - 14, 12, 22), LEATHER, [sx - 6, sy - 14, sx + 6, sy + 8]); metal(x, rect(sx - 7, sy - 2, 14, 5, 1), BRASS, [sx - 7, sy - 2, sx + 7, sy + 3], { scr: 0 }); }
for (const v of [-34, -12, 12, 34]) rivet(x, v, 60 + (1 - v * v / 1600) * 6); return; }
const coat = pth(q => { q.moveTo(-30, -100); q.quadraticCurveTo(0, -84, 30, -100); q.lineTo(64, -92); q.lineTo(96, -40); q.lineTo(80, 0); q.lineTo(62, -30); q.lineTo(64, 104); q.quadraticCurveTo(0, 114, -64, 104); q.lineTo(-62, -30); q.lineTo(-80, 0); q.lineTo(-96, -40); q.lineTo(-64, -92); q.closePath(); });
surf(x, coat, A, [-96, -100, 96, 114], A.mat === 'metal' ? 'leather' : A.mat);
clip(x, coat, () => { if (/Gambeson|Coat/.test(b) || A.mat === 'cloth') for (let y = -80; y < 110; y += 13) { line(x, 'rgba(0,0,0,.28)', 1.4, -100, y, 100, y + 4); line(x, 'rgba(255,255,255,.08)', 1, -100, y + 2, 100, y + 6); }
line(x, 'rgba(0,0,0,.6)', 2, 0, -84, 0, 112); for (let y = -70; y < 100; y += 22) { fill(x, circ(4, y, 3), C(BRASS[1])); line(x, 'rgba(255,240,200,.4)', 1, -4, y - 2, 4, y - 2); } stitch(x, C(A.a, 1, .7), -60, 98, 60, 98); });
hide(x, rect(-64, 26, 128, 14, 3), LEATHER, [-64, 26, 64, 40]); metal(x, rect(-10, 24, 20, 18, 2), BRASS, [-10, 24, 10, 42], { scr: 2 });
if (A.fur) for (let k = -36; k <= 36; k += 3) line(x, C([220, 210, 196], .7 + R() * .4), 2.4, k, -92, k + rr(-4, 4), -78);
if (A.feather) for (const s of [-1, 1]) for (let k = 0; k < 4; k++) { const q = ell(s * (70 + k * 5), -70 + k * 14, 6, 22, s * (.6 + k * .1)); hide(x, q, [A.a.map(v => Math.min(255, v * 1.3)), A.a, A.a.map(v => v * .4)], [-100, -100, 100, 0]); }
},
hands(x, it, A) {
const b = it.base || it.name || '', M = A.m, T = trimOf(A);
if (/Wraps|Cuffs|Bracers|Tabs/.test(b)) { for (const s of [-1, 1]) { x.save(); x.translate(s * 34, 0); x.rotate(s * .12); const p = pth(q => { q.moveTo(-26, -86); q.lineTo(26, -86); q.lineTo(22, 86); q.lineTo(-22, 86); q.closePath(); }); surf(x, p, A, [-26, -86, 26, 86], /Bracers/.test(b) && it.kind === 'heavy' ? 'metal' : A.mat === 'metal' ? 'leather' : A.mat);
if (/Wraps/.test(b)) clip(x, p, () => { for (let y = -84; y < 86; y += 10) line(x, 'rgba(0,0,0,.35)', 1.6, -30, y, 30, y + 6); }); else { for (const y of [-56, 0, 56]) { hide(x, rect(-28, y - 6, 56, 12, 2), LEATHER, [-28, y - 6, 28, y + 6]); metal(x, rect(-8, y - 7, 16, 14, 2), BRASS, [-8, y - 7, 8, y + 7], { scr: 0 }); } } x.restore(); } return; }
const heavy = /Gauntlet/.test(b) || it.kind === 'heavy', mitt = /Mitts/.test(b);
const cuff = pth(q => { q.moveTo(-42, 110); q.lineTo(-48, 40); q.lineTo(48, 40); q.lineTo(44, 110); q.closePath(); });
const hand = mitt ? pth(q => { q.moveTo(-50, 52); q.bezierCurveTo(-64, -20, -56, -96, 0, -100); q.bezierCurveTo(56, -96, 64, -20, 50, 52); q.closePath(); }) : pth(q => { q.moveTo(-52, 52); q.lineTo(-58, -4); q.quadraticCurveTo(-60, -48, -44, -64); q.lineTo(44, -72); q.quadraticCurveTo(62, -52, 60, -4); q.lineTo(54, 52); q.closePath(); });
if (heavy) { metal(x, cuff, M, [-48, 40, 48, 110], { scr: 20 }); metal(x, hand, M, [-60, -100, 62, 52], { radial: 1, scr: 40, rough: A.rough });
if (!mitt) { for (let k = 0; k < 4; k++) { const fx = -42 + k * 26; const f = rect(fx - 11, -98, 22, 34, 6); metal(x, f, M, [fx - 11, -98, fx + 11, -64], { radial: 1, scr: 4 }); line(x, 'rgba(0,0,0,.5)', 1.4, fx - 10, -82, fx + 10, -82); }
const th = pth(q => { q.moveTo(-56, 0); q.quadraticCurveTo(-90, -14, -76, -46); q.lineTo(-58, -40); q.quadraticCurveTo(-66, -18, -48, -14); q.closePath(); }); metal(x, th, M, [-90, -46, -48, 0], { scr: 2 }); }
for (let y = -40; y < 40; y += 20) line(x, 'rgba(0,0,0,.4)', 2, -56, y, 58, y - 4); metal(x, rect(-50, 34, 100, 12, 3), T, [-50, 34, 50, 46], { scr: 4 }); for (const s of [-1, 1]) rivet(x, s * 38, 40, 2.6, T);
if (/Spiked|Ironhide|Scourge/.test(b)) for (let k = 0; k < 4; k++) metal(x, poly([-40 + k * 26 - 5, -60, -40 + k * 26, -78, -40 + k * 26 + 5, -60]), M, [-50, -78, 50, -60], { scr: 0, blur: 4 }); return; }
hide(x, cuff, M.map(c => c.map(v => v * .85)), [-48, 40, 48, 110], { cloth: mitt }); if (mitt) clip(x, cuff, () => { for (let k = -46; k < 48; k += 7) { line(x, 'rgba(0,0,0,.35)', 2.4, k, 40, k, 112); line(x, 'rgba(255,255,255,.12)', 1, k + 2.5, 40, k + 2.5, 112); } }); else stitch(x, C(A.a, 1, .7), -44, 50, 44, 50);
if (mitt) hide(x, pth(q => { q.moveTo(-50, 20); q.bezierCurveTo(-100, 10, -98, -50, -70, -50); q.bezierCurveTo(-56, -50, -54, -24, -46, -10); q.closePath(); }), M, [-100, -50, -46, 20]);
hide(x, hand, M, [-60, -100, 62, 52]); if (mitt) { stitch(x, C(A.a, 1, .6), 0, -98, 0, 50); line(x, 'rgba(0,0,0,.25)', 3, -30, -60, -26, 30); }
if (!mitt) { for (let k = 0; k < 4; k++) { const fx = -42 + k * 26; hide(x, rect(fx - 11, -104, 22, 44, 9), M, [fx - 11, -104, fx + 11, -60]); }
hide(x, pth(q => { q.moveTo(-56, 0); q.quadraticCurveTo(-90, -14, -78, -48); q.lineTo(-58, -42); q.quadraticCurveTo(-66, -18, -48, -14); q.closePath(); }), M, [-90, -48, -48, 0]); }
stitch(x, C(A.a, 1, .6), -40, -50, 40, -54); if (A.fur) for (let k = -46; k <= 46; k += 3) line(x, C([220, 210, 196], .7 + R() * .4), 2.4, k, 46, k + rr(-3, 3), 34);
},
feet(x, it, A) {
const b = it.base || it.name || '', M = A.m, T = trimOf(A);
if (/Sandals/.test(b)) {
const foot = dy => pth(q => { q.moveTo(-92, 30 + dy); q.bezierCurveTo(-96, 8 + dy, -70, 0 + dy, -40, 4 + dy); q.bezierCurveTo(10, 8 + dy, 50, -6 + dy, 84, 0 + dy); q.bezierCurveTo(110, 4 + dy, 110, 30 + dy, 84, 36 + dy); q.bezierCurveTo(40, 42 + dy, -10, 46 + dy, -60, 48 + dy); q.bezierCurveTo(-86, 48 + dy, -92, 40 + dy, -92, 30 + dy); q.closePath(); });
hide(x, foot(12), [[90, 64, 40], [50, 34, 20], [16, 10, 6]], [-96, 12, 110, 60]); hide(x, foot(0), [[214, 176, 126], [160, 120, 80], [70, 48, 28]], [-96, 0, 110, 48]);
clip(x, foot(0), () => { fill(x, ell(-50, 26, 26, 12), 'rgba(60,36,18,.25)'); fill(x, ell(40, 18, 34, 12), 'rgba(60,36,18,.2)'); });
const strap = (x0, y0, x1, y1, h) => { const q = pth(r => { r.moveTo(x0, y0); r.bezierCurveTo(x0 + 4, y0 - h, x1 - 4, y1 - h, x1, y1); }); x.lineCap = 'round'; x.save(); x.translate(4, 5); strk(x, q, 'rgba(0,0,0,.5)', 13); x.restore(); strk(x, q, 'rgba(20,10,4,.9)', 13); strk(x, q, lin(x, 0, Math.min(y0, y1) - h, 0, Math.max(y0, y1), [[0, C(M[0], 1.15)], [.5, C(M[1])], [1, C(M[2])]]), 10); x.save(); x.setLineDash([3, 3]); x.translate(0, -2); strk(x, q, C(A.a, 1, .55), .8); x.restore(); };
strap(34, 4, 56, 36, 44); strap(-14, 8, 22, 42, 70); strap(20, 6, -16, 44, 72); strap(-74, 6, -64, 46, 84);
const up = pth(q => { q.moveTo(-70, -46); q.bezierCurveTo(-64, -80, -48, -96, -40, -110); }); x.save(); x.translate(4, 5); strk(x, up, 'rgba(0,0,0,.5)', 13); x.restore(); strk(x, up, C(M[1]), 10);
strk(x, rect(-76, -62, 18, 14), lin(x, -76, -62, -58, -48, [[0, C(BRASS[0])], [1, C(BRASS[2])]]), 3); return; }
if (/Moccasins|Slippers/.test(b)) { const sole = pth(q => { q.moveTo(-96, 40); q.quadraticCurveTo(-96, 64, -70, 66); q.lineTo(90, 66); q.quadraticCurveTo(106, 60, 98, 40); q.closePath(); }); hide(x, sole, [[120, 90, 60], [70, 50, 32], [24, 16, 10]], [-96, 40, 106, 66]);
{ const top = pth(q => { q.moveTo(-90, 42); q.quadraticCurveTo(-90, -10, -50, -14); q.quadraticCurveTo(30, -14, 60, 10); q.quadraticCurveTo(96, 20, 98, 42); q.closePath(); }); surf(x, top, A, [-90, -14, 98, 42], A.mat === 'metal' ? 'leather' : A.mat); stitch(x, C(A.a, 1, .7), -84, 34, 92, 34); }
return; }
const heavy = /Greaves/.test(b) || it.kind === 'heavy';
const boot = pth(q => { q.moveTo(-50, -110); q.lineTo(14, -110); q.quadraticCurveTo(8, -24, 20, 18); q.quadraticCurveTo(44, 38, 86, 50); q.quadraticCurveTo(104, 58, 98, 80); q.lineTo(-54, 80); q.quadraticCurveTo(-62, 40, -50, 8); q.quadraticCurveTo(-56, -40, -50, -110); q.closePath(); });
const sole = pth(q => { q.moveTo(-56, 76); q.lineTo(100, 76); q.quadraticCurveTo(104, 88, 94, 90); q.lineTo(-20, 90); q.lineTo(-20, 98); q.lineTo(-56, 98); q.closePath(); });
shadow(x, sole, 8); fill(x, sole, lin(x, 0, 76, 0, 98, [[0, '#4a3424'], [.3, '#21170f'], [1, '#0c0805']]));
if (heavy) { metal(x, boot, M, [-62, -110, 104, 80], { radial: 1, scr: 60, rough: A.rough });
clip(x, boot, () => { for (const y of [12, 30, 48]) line(x, 'rgba(0,0,0,.5)', 2, -60, y, 104, y + 14); line(x, 'rgba(0,0,0,.4)', 2, -20, -110, -20, 10); }); metal(x, ell(-22, -10, 22, 18), M, [-44, -28, 0, 8], { radial: 1, scr: 6 }); metal(x, rect(-54, -114, 70, 14, 3), T, [-54, -114, 16, -100], { scr: 4 }); for (const v of [-40, -6]) rivet(x, v, -107, 2.4, T); return; }
hide(x, boot, M, [-62, -110, 104, 80]);
clip(x, boot, () => { for (const [dx, dy] of [[-6, 0], [0, 12], [4, 24]]) { line(x, 'rgba(20,8,2,.5)', 1.6, -48, dy - 6, -18 + dx, dy + 6, 22 + dx, dy - 2); line(x, 'rgba(255,210,160,.2)', 1, -48, dy - 4, -18 + dx, dy + 8, 22 + dx, dy); }
fill(x, poly([-56, -112, 20, -112, 18, -84, -54, -84]), lin(x, -56, 0, 20, 0, [[0, C(M[2])], [.35, C(M[0], 1.1)], [1, C(M[1], .8)]])); line(x, 'rgba(0,0,0,.6)', 1.5, -54, -84, 18, -84);
stitch(x, C(A.a, 1, .55), -50, -90, 14, -90); stitch(x, C(A.a, 1, .45), -50, 72, 94, 72); });
hide(x, pth(q => { q.moveTo(-52, -6); q.quadraticCurveTo(-14, 4, 24, -2); q.lineTo(26, 10); q.quadraticCurveTo(-14, 16, -54, 6); q.closePath(); }), LEATHER, [-54, -6, 26, 16]); strk(x, rect(-12, -6, 14, 16), lin(x, -12, -6, 2, 10, [[0, C(BRASS[0])], [1, C(BRASS[2])]]), 3);
if (A.fur) for (let k = -52; k <= 16; k += 3) line(x, C([220, 210, 196], .7 + R() * .4), 2.6, k, -100, k + rr(-3, 3), -118);
},
trinket(x, it, A) {
const b = it.base || it.name || '', gc = [[200, 40, 50], [60, 120, 230], [60, 200, 110], [190, 80, 230], [240, 200, 80], [240, 240, 255], [150, 20, 30]][it.rarity || 0];
const met = /Copper/.test(it.name || '') ? [[255, 200, 160], [190, 110, 70], [70, 34, 16]] : /Silver/.test(it.name || '') ? [[255, 255, 255], [190, 196, 206], [70, 74, 86]] : (it.rarity || 0) >= 3 ? GOLD : [[240, 236, 226], [170, 166, 160], [60, 58, 54]];
if (/Ring/.test(b)) { x.save(); x.translate(0, 20); strk(x, ell(5, 9, 62, 40), 'rgba(0,0,0,.6)', 22); const r = ell(0, 0, 62, 40); strk(x, r, lin(x, -62, -40, 62, 40, [[0, C(met[0])], [.45, C(met[1])], [.55, C(met[2], .8)], [1, C(met[1], 1.1)]]), 16); strk(x, pth(q => q.ellipse(0, -4, 62, 40, 0, Math.PI * 1.08, Math.PI * 1.75)), 'rgba(255,255,255,.75)', 2.4);
metal(x, pth(q => { q.moveTo(-26, -40); q.lineTo(26, -40); q.lineTo(18, -60); q.lineTo(-18, -60); q.closePath(); }), met, [-26, -60, 26, -40], { scr: 0 }); gem(x, 0, -66, 18, gc); x.restore(); return; }
if (/Amulet|Talisman|Charm/.test(b)) { const ch = pth(q => { q.moveTo(-70, -110); q.quadraticCurveTo(0, 20, 70, -110); }); x.save(); x.setLineDash([5, 3]); strk(x, ch, 'rgba(0,0,0,.6)', 5); strk(x, ch, C(met[1], 1.1), 3); x.restore();
if (/Talisman/.test(b)) { const p = poly([0, -40, 44, 10, 0, 92, -44, 10]); metal(x, p, met, [-44, -40, 44, 92], { radial: 1, scr: 10 }); for (let k = 0; k < 5; k++) line(x, C(gc, 1.2, .9), 1.6, -14 + k * 7, 30, -12 + k * 7, 40); gem(x, 0, 8, 12, gc); return; }
if (/Charm/.test(b)) { const p = pth(q => { q.moveTo(0, -30); q.bezierCurveTo(50, -40, 60, 50, 0, 90); q.bezierCurveTo(-60, 50, -50, -40, 0, -30); q.closePath(); }); hide(x, p, [[230, 220, 196], [176, 160, 130], [80, 70, 54]], [-60, -40, 60, 90]); line(x, 'rgba(60,40,20,.7)', 2, -20, 10, 0, 40, 20, 10); line(x, 'rgba(60,40,20,.7)', 2, 0, 40, 0, 70); return; }
metal(x, circ(0, 20, 50), met, [-50, -30, 50, 70], { radial: 1, scr: 12 }); fill(x, circ(0, 20, 38), 'rgba(0,0,0,.35)'); gem(x, 0, 20, 30, gc); metal(x, rect(-8, -36, 16, 10, 3), met, [-8, -36, 8, -26]); return; }
gem(x, 0, 0, 40, gc);
},
};
function background(x, it) {
const r = it.rarity || 0, rc = wiHex(RARITY[r].col);
x.fillStyle = '#0a0908'; x.fillRect(0, 0, S, S);
const tint = r ? mix([58, 52, 46], rc, .12 + r * .025) : [58, 52, 46];
x.fillStyle = rad(x, 92, 82, 10, 210, [[0, C(tint)], [1, 'rgb(8,7,6)']]); x.fillRect(0, 0, S, S);
for (let i = 0; i < 110; i++) { x.save(); x.globalAlpha = rr(.025, .06); x.strokeStyle = R() < .5 ? C(tint) : '#000'; x.lineWidth = rr(6, 16); x.lineCap = 'round'; x.beginPath(); const a = rr(0, TAU), px = rr(0, S), py = rr(0, S), l = rr(30, 80); x.moveTo(px, py); x.quadraticCurveTo(px + Math.cos(a + .5) * l / 2, py + Math.sin(a + .5) * l / 2, px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke(); x.restore(); }
const d = x.getImageData(0, 0, S, S), q = d.data; for (let k = 0; k < q.length; k += 4) { const n = (R() - .5) * 8; q[k] += n; q[k + 1] += n; q[k + 2] += n; } x.putImageData(d, 0, 0);
}
function rarityGlow(x, it, p) {
const r = it.rarity || 0; if (!r) return; const rc = wiHex(RARITY[r].col), T = p * TAU;
const k = [0, .16, .2, .26, .32, .38, .42][r] * (r >= 5 ? 1 + .14 * Math.sin(T) : 1), rad0 = 74 + r * 8;
x.save(); x.globalCompositeOperation = 'lighter'; x.fillStyle = rad(x, 128, 128, 4, rad0, [[0, C(rc, 1, k)], [.5, C(rc, 1, k * .45)], [1, C(rc, 1, 0)]]); x.fillRect(0, 0, S, S);
if (r >= 5) { const s0 = sd; sd = 4242 + r; for (let i = 0; i < 36; i++) { const a = rr(0, TAU), l0 = rr(40, 60), l1 = rr(100, 170), ph = R(); x.globalAlpha = rr(.03, .08) * (.55 + .45 * Math.sin(T + ph * TAU)); x.strokeStyle = C(rc, 1.2); x.lineWidth = rr(1, 4); x.beginPath(); x.moveTo(128 + Math.cos(a) * l0, 128 + Math.sin(a) * l0); x.lineTo(128 + Math.cos(a) * l1, 128 + Math.sin(a) * l1); x.stroke(); } sd = s0; }
x.restore();
if (r === 6) { x.fillStyle = rad(x, 128, 128, 40, 170, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(10,0,0,.75)']]); x.fillRect(0, 0, S, S); }
}
function edges(L) {
const d = L.getContext('2d').getImageData(0, 0, S, S).data, a = (px, py) => px < 0 || py < 0 || px >= S || py >= S ? 0 : d[(py * S + px) * 4 + 3];
const top = [], bot = [], all = [];
for (let py = 2; py < S - 2; py += 3) for (let px = 2; px < S - 2; px += 3) { if (a(px, py) < 140) continue; const up = a(px, py - 7) < 30, dn = a(px, py + 7) < 30, sd2 = a(px - 7, py) < 30 || a(px + 7, py) < 30; if (up) top.push([px, py]); if (dn) bot.push([px, py]); if (up || dn || sd2) all.push([px, py]); }
return { top, bot, all };
}
const pickN = (arr, n) => { const o = []; if (!arr.length) return o; for (let i = 0; i < n; i++) o.push(arr[(R() * arr.length) | 0]); return o; };
function tinted(L, col, alpha, grad, only) {
const c = document.createElement('canvas'); c.width = c.height = S; const y = c.getContext('2d'); y.drawImage(L, 0, 0); y.globalCompositeOperation = only ? 'source-in' : 'source-atop';
y.fillStyle = grad ? grad(y) : C(col, 1, alpha); y.fillRect(0, 0, S, S); return c;
}
function halo(x, st, col, blur, a, k = 1) {
const H = st.H || (st.H = {}), key = col.join() + '|' + Math.round(blur) + '|' + a;
let g = H[key]; if (!g) { g = document.createElement('canvas'); g.width = g.height = S; const y = g.getContext('2d'); y.shadowColor = C(col, 1, a); y.shadowBlur = blur; y.drawImage(tinted(st.L, col, 1, null, 1), 0, 0); H[key] = g; }
x.save(); x.globalAlpha = Math.max(0, Math.min(1, k)); x.drawImage(g, 0, 0); if (k > 1) { x.globalAlpha = Math.min(1, (k - 1) * .8); x.globalCompositeOperation = 'lighter'; x.drawImage(g, 0, 0); } x.restore(); }
function flame(x, px, py, h, w, sway, cols) { cols.forEach((c, i) => { const s = 1 - i * .22; fill(x, pth(q => { q.moveTo(px - w * s, py); q.bezierCurveTo(px - w * s * 1.2, py - h * .5 * s, px - w * .3 + sway * .5, py - h * .7 * s, px + sway, py - h * s); q.bezierCurveTo(px + w * .4 + sway * .5, py - h * .6 * s, px + w * s * 1.2, py - h * .4 * s, px + w * s, py); q.closePath(); }), C(c, 1, .8)); }); }
function drip(x, px, py, len, w) {
const p = pth(q => { q.moveTo(px - w, py - 2); q.quadraticCurveTo(px - w * .7, py + len * .7, px - w * 1.15, py + len); q.arc(px, py + len, w * 1.15, Math.PI, 0, true); q.quadraticCurveTo(px + w * .7, py + len * .7, px + w, py - 2); q.closePath(); });
fill(x, p, lin(x, px - w, 0, px + w, 0, [[0, '#3a0006'], [.4, '#a0101e'], [.7, '#d42a36'], [1, '#4a0008']])); fill(x, ell(px - w * .4, py + len - w * .3, w * .35, w * .55), 'rgba(255,200,200,.7)'); line(x, 'rgba(255,150,150,.35)', .8, px - w * .3, py + 2, px - w * .4, py + len - w * 1.2);
}
function drop(x, px, py, w, a = 1) { x.save(); x.globalAlpha = a; fill(x, pth(q => { q.moveTo(px, py - w * 2.2); q.quadraticCurveTo(px + w * 1.2, py, px, py + w); q.quadraticCurveTo(px - w * 1.2, py, px, py - w * 2.2); }), lin(x, px - w, 0, px + w, 0, [[0, '#4a0008'], [.5, '#c81e2c'], [1, '#3a0006']])); fill(x, circ(px - w * .3, py - w * .2, w * .3), 'rgba(255,210,210,.75)'); x.restore(); }
function star(x, px, py, r, col, a = 1) { if (r < .5 || a <= 0) return; x.save(); x.globalCompositeOperation = 'lighter'; x.globalAlpha = a; fill(x, circ(px, py, r * .9), rad(x, px, py, 0, r * .9, [[0, C(col, 1, .9)], [1, C(col, 1, 0)]])); for (const [an, l] of [[0, 1], [Math.PI / 2, 1], [Math.PI / 4, .45], [-Math.PI / 4, .45]]) { x.save(); x.translate(px, py); x.rotate(an); fill(x, poly([-r * l * 1.6, 0, 0, -1.2, r * l * 1.6, 0, 0, 1.2]), C(col, 1.2, .95)); x.restore(); } fill(x, circ(px, py, 1.8), '#fff'); x.restore(); }
function motes(x, n, col, b, p, vy = 0, sz = 1) { x.save(); x.globalCompositeOperation = 'lighter'; for (let i = 0; i < n; i++) { const px = rr(b[0], b[2]), py0 = rr(b[1], b[3]), s = rr(.8, 2.6) * sz, ph = R(), sp = 1 + (R() * 2 | 0);
let py = py0, a; if (vy) { const t = (p * sp + ph) % 1; py = vy < 0 ? b[3] - t * (b[3] - b[1]) : b[1] + t * (b[3] - b[1]); a = Math.sin(t * Math.PI); } else a = .5 + .5 * Math.sin((p * sp + ph) * TAU);
x.globalAlpha = Math.max(0, a); fill(x, circ(px + Math.sin((p + ph) * TAU) * 3, py, s), C(col, 1.2)); fill(x, circ(px + Math.sin((p + ph) * TAU) * 3, py, s * 2.6), C(col, 1, .18)); } x.restore(); }
function enchant(x, st, p) {
const it = st.it, e = it.ench, L = st.L, E = st.E, T = p * TAU;
if (!e) return { back: () => {}, front: () => {}, layer: L };
const lv = Math.max(1, Math.min(5, e.lvl || 1)), col = (ENCH_RGB && ENCH_RGB[e.id]) || [190, 170, 255];
const pulse = (a = .2, f = 1) => 1 + a * Math.sin(T * f);
let layer = L, back = () => {}, front = () => {};
const shine = () => { const c = -.3 + p * 1.6; if (c < -.15 || c > 1.15) return; const o = [Math.max(0, c - .12), Math.min(1, Math.max(0, c)), Math.min(1, c + .12)];
const t = tinted(L, null, 0, y => lin(y, 30, 30, 226, 226, [[o[0], 'rgba(255,255,255,0)'], [o[1], `rgba(255,255,255,${.12 + lv * .04})`], [o[2], 'rgba(255,255,255,0)']]), 1); x.save(); x.globalCompositeOperation = 'lighter'; x.drawImage(t, 0, 0); x.restore(); };
const T1 = st.T1 || (st.T1 = {});
switch (e.id) {
case 'flaming': layer = T1.f || (T1.f = tinted(L, null, 0, y => lin(y, 0, 40, 0, 220, [[0, 'rgba(255,150,40,.32)'], [1, 'rgba(120,20,0,.35)']])));
back = () => { halo(x, st, [255, 90, 10], 22 + lv * 4, .9, pulse(.25, 2)); x.save(); x.globalCompositeOperation = 'lighter'; x.fillStyle = rad(x, 128, 120, 4, 120, [[0, `rgba(255,110,20,${(.2 + lv * .05) * pulse(.2, 2)})`], [1, 'rgba(0,0,0,0)']]); x.fillRect(0, 0, S, S); x.restore(); };
front = () => { x.save(); x.globalCompositeOperation = 'lighter'; for (const [px, py] of pickN(E.top, 6 + lv * 3)) { const ph = R(), h0 = rr(10, 26 + lv * 7) * (R() < .3 ? .5 : 1), w = rr(4, 9);
flame(x, px, py + 4, h0 * (.72 + .28 * Math.sin((p * 3 + ph) * TAU)), w, Math.sin((p * 2 + ph) * TAU) * 4, [[110, 20, 0], [230, 80, 10], [255, 170, 50], [255, 240, 190]]); }
x.restore(); motes(x, 20 + lv * 8, [255, 160, 60], [20, 10, 236, 210], p, -1); }; break;
case 'frost': layer = T1.c || (T1.c = tinted(L, null, 0, y => lin(y, 0, 0, S, S, [[0, 'rgba(220,245,255,.42)'], [1, 'rgba(90,170,230,.3)']])));
back = () => halo(x, st, [120, 200, 255], 16 + lv * 3, .7, pulse(.15));
front = () => { for (const [px, py] of pickN(E.all, 14 + lv * 6)) { const a = rr(0, TAU), l = rr(5, 10 + lv * 2); x.save(); x.translate(px, py); x.rotate(a); fill(x, poly([0, -2, l, 0, 0, 2]), 'rgba(230,250,255,.9)'); fill(x, poly([0, -1, l * .6, -l * .3, 1, 1]), 'rgba(170,220,255,.8)'); x.restore(); }
for (const [px, py] of pickN(E.all, 3 + lv)) { const ph = R(); star(x, px, py, rr(6, 11), [210, 240, 255], Math.max(0, Math.sin((p + ph) * TAU)) ** 2); }
motes(x, 18 + lv * 6, [220, 245, 255], [10, 10, 246, 246], p, 1, .8); }; break;
case 'vampiric': layer = T1.v || (T1.v = tinted(L, null, 0, y => lin(y, 0, 0, 0, S, [[0, 'rgba(120,0,10,.08)'], [.45, 'rgba(130,0,14,.32)'], [1, 'rgba(90,0,8,.65)']])));
back = () => halo(x, st, [180, 10, 30], 14 + lv * 3, .7, pulse(.3, 1));
front = () => { const tops = E.bot.filter(([, py]) => py < 222);
for (const [px, py] of pickN(tops, 4 + lv * 2)) { const len0 = rr(12, 26 + lv * 8), w = rr(2.8, 4.6), ph = R(), c = (p + ph) % 1;
const len = c < .7 ? len0 * (.35 + .65 * c / .7) : len0 * (1 - .6 * (c - .7) / .3); drip(x, px, py, len, w);
if (c > .7) { const t = (c - .7) / .3; drop(x, px, py + len0 + 4 + t * t * 60, w * .95, 1 - t * .4); } }
for (const [px, py] of pickN(E.top, 4 + lv * 2)) { fill(x, ell(px, py + 2, rr(3, 6), rr(1.5, 3)), 'rgba(140,0,16,.85)'); fill(x, circ(px - 1, py + 1, 1), 'rgba(255,180,180,.7)'); } }; break;
case 'mighty': case 'might': layer = T1.m || (T1.m = tinted(L, col, .12)); back = () => halo(x, st, col, 18 + lv * 4, .85, pulse(.3));
front = () => { x.save(); x.globalCompositeOperation = 'lighter'; for (const [px, py] of pickN(E.all, 8 + lv * 3)) { const ph = R(), r = rr(2, 4) * (.6 + .6 * Math.sin((p + ph) * TAU)); if (r > 0) fill(x, circ(px, py, r), rad(x, px, py, 0, Math.max(.1, r), [[0, 'rgba(255,240,200,.9)'], [1, C(col, 1, 0)]])); } x.restore(); motes(x, 16 + lv * 6, col, [10, 10, 246, 246], p, -1); }; break;
case 'keen': back = () => halo(x, st, [220, 236, 255], 8 + lv * 2, .6); front = () => { shine(); for (const [px, py] of pickN(E.top, 2 + lv)) { const ph = R(); star(x, px, py, rr(8, 12 + lv * 2) * Math.max(0, Math.sin((p * 2 + ph) * TAU)) ** 3, [220, 236, 255]); } }; break;
case 'swift': case 'wind': back = () => { const g = 14 * (.6 + .4 * Math.sin(T)); x.save(); x.globalAlpha = .18; x.drawImage((T1.gh || (T1.gh = tinted(L, col, .7, null, 1))), -g, g * .7); x.globalAlpha = .1; x.drawImage((T1.gh || (T1.gh = tinted(L, col, .7, null, 1))), -g * 1.9, g * 1.4); x.restore();
x.save(); x.globalCompositeOperation = 'lighter'; for (let i = 0; i < 14 + lv * 5; i++) { const px = rr(10, 240), py = rr(10, 240), l = rr(20, 70), ph = R(), t = (p * 2 + ph) % 1, d = (t - .5) * 90; x.globalAlpha = rr(.1, .35) * Math.sin(t * Math.PI); line(x, C(col), rr(.6, 2), px - d, py + d * .75, px - d - l, py + d * .75 + l * .75); } x.restore(); }; front = () => shine(); break;
case 'warding': back = () => { x.save(); x.globalCompositeOperation = 'lighter'; const r0 = 112; fill(x, circ(128, 128, r0), rad(x, 128, 128, r0 * .6, r0, [[0, 'rgba(0,0,0,0)'], [.85, C(col, 1, (.12 + lv * .03) * pulse(.3))], [1, C(col, 1, .4)]]));
x.strokeStyle = C(col); x.lineWidth = .8; for (let yy = 20; yy < 240; yy += 18) for (let xx = 20 + ((yy / 18) & 1) * 10; xx < 240; xx += 20) { const dd = Math.hypot(xx - 128, yy - 128); if (dd > r0) continue; x.globalAlpha = (.18 + lv * .03) * (.4 + .6 * Math.max(0, Math.sin(T - dd * .05))); x.beginPath(); for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; x.lineTo(xx + Math.cos(a) * 9, yy + Math.sin(a) * 9); } x.closePath(); x.stroke(); } x.restore(); halo(x, st, col, 10, .5); }; front = () => shine(); break;
case 'vigor': layer = T1.g || (T1.g = tinted(L, [255, 60, 60], .1)); back = () => { const hb = Math.max(0, Math.sin(T * 2)) ** 6; halo(x, st, [255, 60, 60], 16 + lv * 3, .8, 1 + .6 * hb); }; front = () => { shine(); motes(x, 12 + lv * 4, [255, 110, 110], [10, 10, 246, 246], p, -1); }; break;
case 'mending': back = () => halo(x, st, [100, 255, 140], 16 + lv * 3, .7, pulse(.2));
front = () => { motes(x, 16 + lv * 6, [130, 255, 160], [20, 30, 236, 250], p, -1); for (let i = 0; i < 4 + lv; i++) { const px = rr(30, 226), ph = R(), t = (p + ph) % 1, py = 240 - t * 200; x.save(); x.globalAlpha = Math.sin(t * Math.PI); x.translate(px + Math.sin(t * TAU) * 8, py); x.rotate(rr(0, TAU) + t * TAU); fill(x, ell(0, 0, 6, 2.6), 'rgba(120,230,120,.85)'); line(x, 'rgba(30,90,30,.8)', .7, -6, 0, 6, 0); x.restore(); } }; break;
case 'evasion': back = () => { for (const [dx, dy, a, f] of [[-16, 8, .22, 0], [16, -8, .16, .5]]) { const k = Math.sin((p + f) * TAU); x.save(); x.globalAlpha = a * (.6 + .4 * Math.abs(k)); x.drawImage((T1.gh2 || (T1.gh2 = tinted(L, col, .75, null, 1))), dx * k, dy * k); x.restore(); } }; front = () => shine(); break;
case 'thorns': back = () => halo(x, st, col, 10 + lv * 2, .5, pulse(.3));
front = () => { for (let v = 0; v < 2 + (lv > 3); v++) { const x0 = rr(30, 90), y0 = rr(170, 230), x1 = rr(170, 230), y1 = rr(30, 90), c1 = [rr(40, 220), rr(40, 220)], c2 = [rr(40, 220), rr(40, 220)];
const q = pth(r => { r.moveTo(x0, y0); r.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], x1, y1); }); x.lineCap = 'round'; strk(x, q, 'rgba(0,0,0,.6)', 6); strk(x, q, '#3f6a22', 4); strk(x, q, 'rgba(180,230,120,.5)', 1.2);
for (let i = 1; i < 12; i++) { const t = i / 12, u = 1 - t, px = u ** 3 * x0 + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t ** 3 * x1, py = u ** 3 * y0 + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t ** 3 * y1, sg = i & 1 ? 1 : -1; fill(x, poly([px - 2, py, px + sg * 7, py - 6, px + 2, py]), '#c8d890'); if (i % 4 === 2) star(x, px + sg * 7, py - 6, 5 * Math.max(0, Math.sin((p + i / 12) * TAU)) ** 4, [220, 255, 160]); } } }; break;
case 'arcane': case 'clarity': case 'insight': back = () => { x.save(); x.globalCompositeOperation = 'lighter'; x.translate(128, 128); x.rotate(p * TAU / 9); x.strokeStyle = C(col, 1, .55); x.lineWidth = 1.4; x.beginPath(); x.arc(0, 0, 108, 0, TAU); x.stroke(); x.lineWidth = .8; x.beginPath(); x.arc(0, 0, 96, 0, TAU); x.stroke();
for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; x.save(); x.rotate(a); x.translate(102, 0); x.rotate(Math.PI / 2); x.globalAlpha = .55 + .45 * Math.sin(T + i); line(x, C(col, 1.2, .85), 1.3, -3, 3, 0, -3, 3, 3); x.restore(); } x.restore(); halo(x, st, col, 16 + lv * 3, .75, pulse(.2)); };
front = () => { shine(); x.save(); x.globalCompositeOperation = 'lighter'; for (let i = 0; i < 10 + lv * 3; i++) { const a0 = rr(0, TAU), rd = rr(40, 100), a = a0 + p * TAU * (R() < .5 ? 1 : -1), px = 128 + Math.cos(a) * rd, py = 128 + Math.sin(a) * rd; fill(x, circ(px, py, 1.8), C(col, 1.3)); fill(x, circ(px, py, 5), C(col, 1, .2)); } x.restore(); }; break;
case 'fortune': case 'luck': back = () => halo(x, st, col, 14 + lv * 3, .7, pulse(.2)); front = () => { shine(); for (const [px, py] of pickN(E.all, 3 + lv)) { const ph = R(); star(x, px, py, rr(6, 10), col, Math.max(0, Math.sin((p * 2 + ph) * TAU)) ** 2); } motes(x, 10 + lv * 4, col, [10, 10, 246, 246], p, 0); }; break;
default: back = () => halo(x, st, col, 14 + lv * 3, .7, pulse(.2)); front = () => shine();
}
return { back, front, layer };
}
function frameOver(it) {
const o = document.createElement('canvas'); o.width = o.height = S; const x = o.getContext('2d');
const rc = wiHex(RARITY[it.rarity || 0].col), F = [rc, mix(rc, [255, 255, 255], .55), mix(rc, [0, 0, 0], .6)], on = (it.rarity || 0) ? 1 : 0;
x.fillStyle = rad(x, 128, 128, 96, 186, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.6)']]); x.fillRect(0, 0, S, S);
x.lineWidth = 8; x.strokeStyle = 'rgb(8,6,4)'; x.strokeRect(4, 4, S - 8, S - 8);
x.lineWidth = 4; x.strokeStyle = C(F[1], 1, on ? .85 : .35); x.beginPath(); x.moveTo(11, S - 11); x.lineTo(11, 11); x.lineTo(S - 11, 11); x.stroke();
x.strokeStyle = C(F[2], 1, on ? 1 : .5); x.beginPath(); x.moveTo(S - 11, 11); x.lineTo(S - 11, S - 11); x.lineTo(11, S - 11); x.stroke();
x.lineWidth = 2; x.strokeStyle = C(F[0], 1, on ? .75 : .25); x.strokeRect(16, 16, S - 32, S - 32);
return o;
}
function build(it) {
const key = wiBase(it);
const seed = 7 + [...(String(key) + (it.name || ''))].reduce((s2, c) => (s2 * 31 + c.charCodeAt(0)) % 2147483000, 11) % 100000; sd = seed;
const B = document.createElement('canvas'); B.width = B.height = 512; const y = B.getContext('2d');
y.save(); y.translate(256, 256);
const armour = AI_SLOT(it);
try {
if (armour) { const A = pal(it); VOL = 1; y.scale(.92, .92); (A_[it.slot] || A_.trinket)(y, it, A); }
else if (/^Torch/.test(key)) { y.rotate(Math.PI / 4); y.scale(.88, .88); torchPaint(y, wiMetal(it), it, +key.slice(5) || 0); }
else {
let f = W_[key]; if (!f) { const fb = FALLBACK[it.family] || (isShield(it) ? 'Round Shield' : 'Longsword'); f = W_[fb]; }
const k2 = W_[key] ? key : (FALLBACK[it.family] || '');
if (!UPRIGHT(k2)) y.rotate(Math.PI / 4);
y.scale(.9, .9); f(y, wiMetal(it), it);
}
} catch (err) { console.warn('gicon', key, err); }
VOL = 0; y.restore();
const L = document.createElement('canvas'); L.width = L.height = S; {
const d = y.getImageData(0, 0, 512, 512).data; let x0 = 512, y0 = 512, x1 = 0, y1 = 0;
for (let py = 0; py < 512; py += 2) for (let px = 0; px < 512; px += 2) if (d[(py * 512 + px) * 4 + 3] > 40) { if (px < x0) x0 = px; if (px > x1) x1 = px; if (py < y0) y0 = py; if (py > y1) y1 = py; }
if (x1 > x0) { const w = x1 - x0, h = y1 - y0, k = Math.min(204 / w, 204 / h, armour ? 1.15 : 2.2), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
const l = L.getContext('2d'); l.imageSmoothingQuality = 'high'; l.drawImage(B, 128 - cx * k, 128 - cy * k, 512 * k, 512 * k);
const dd = l.getImageData(0, 0, S, S), q = dd.data; for (let i = 0; i < q.length; i += 4) if (q[i + 3]) { const n = (R() - .5) * 9; q[i] += n; q[i + 1] += n; q[i + 2] += n; } l.putImageData(dd, 0, 0); } }
const bg = document.createElement('canvas'); bg.width = bg.height = S; background(bg.getContext('2d'), it);
const st = { it, seed, L, bg, over: frameOver(it), anim: !!it.ench || (it.rarity || 0) >= 5 };
if (it.ench) st.E = edges(L);
return st;
}
function compose(st, p) {
const o = document.createElement('canvas'); o.width = o.height = S; const x = o.getContext('2d');
x.drawImage(st.bg, 0, 0); rarityGlow(x, st.it, p);
sd = st.seed * 7 + 1;
const E = enchant(x, st, p); E.back(); x.drawImage(E.layer, 0, 0); E.front();
x.drawImage(st.over, 0, 0);
const out = document.createElement('canvas'); out.width = out.height = 128; const z = out.getContext('2d'); z.imageSmoothingQuality = 'high'; z.drawImage(o, 0, 0, 128, 128);
return out;
}
const N = 12, FPS = 12, ANIM = new Map(), LIVE = new Map(), QUEUE = [];
let AID = 0, tick = 0, started = false;
const toDU = HTMLCanvasElement.prototype.toDataURL;
function blobURL(c) {   // encode now (the browser's own background encoder waits for idle time, which a running game never has)
const u = toDU.call(c, 'image/png'); try { const bin = atob(u.slice(u.indexOf(',') + 1)), n = bin.length, a = new Uint8Array(n); for (let k = 0; k < n; k++) a[k] = bin.charCodeAt(k); return URL.createObjectURL(new Blob([a], { type: 'image/png' })); } catch (e) { return u; }
}
function pump() {
const t0 = performance.now();
while (performance.now() - t0 < 10) {
const st = QUEUE.find(q => q.frames.length < N && !q.dead); if (!st) return;
const i = st.frames.length; let c; try { c = compose(st, i / N); } catch (e) { console.warn('gicon anim', e); st.dead = true; continue; }
st.frames.push(blobURL(c) + '#gia' + st.id + '_' + i);
if (st.frames.length >= N) { st.L = st.bg = st.over = st.mask = st.T1 = st.H = null; QUEUE.splice(QUEUE.indexOf(st), 1); }
}
setTimeout(pump, 16);
}
function scan(img) {
if (!img || img.tagName !== 'IMG') return; const s2 = img.getAttribute('src') || '', tl = s2.slice(-24), j = tl.lastIndexOf('#gia'); if (j < 0) return;
const id = parseInt(tl.slice(j + 4), 10), st = ANIM.get(id); if (!st) return;
LIVE.set(img, st); if (st.frames.length < N && !st.dead && !QUEUE.includes(st)) { QUEUE.push(st); setTimeout(pump, 0); }
}
function start() {
if (started) return; started = true;
for (const im of document.images) scan(im);
new MutationObserver(ms => { for (const m of ms) { if (m.type === 'attributes') scan(m.target); else for (const n of m.addedNodes) { if (n.nodeType !== 1) continue; if (n.tagName === 'IMG') scan(n); else if (n.getElementsByTagName) for (const im of n.getElementsByTagName('img')) scan(im); } } })
.observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['src'] });
setInterval(() => { if (document.hidden) return; tick++;
for (const [img, st] of LIVE) { if (!img.isConnected) { LIVE.delete(img); continue; } if (st.frames.length < N) continue; const u = st.frames[tick % N]; if (img.getAttribute('src') !== u) img.setAttribute('src', u); } }, 1000 / FPS);
}
function paint(it) {
const st = build(it), out = compose(st, 0);
if (st.anim) { st.id = ++AID; st.frames = []; ANIM.set(st.id, st); start();
if (ANIM.size > 600) { for (const [k, o] of ANIM) { if (![...LIVE.values()].includes(o)) { ANIM.delete(k); break; } } }
out.toDataURL = function (...a) { return toDU.apply(this, a) + '#gia' + st.id; }; }
return out;
}
return { paint, compose, build, dbg: () => ({ anim: ANIM.size, live: LIVE.size, q: QUEUE.length, tick, started, fr: [...ANIM.values()].map(s => s.frames.length + (s.dead ? "x" : "")) }) };
})();
  return GI;
};
