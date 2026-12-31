// The model at run time: hashed words into one small table of 8 bit numbers, then two tiny layers. No library.
const BKNet = ((W) => {
  const raw = Uint8Array.fromBase64 ? Uint8Array.fromBase64(W.data) : Uint8Array.from(atob(W.data), (c) => c.charCodeAt(0)), D = W.dim, MASK = W.rows - 1;
  const E = new Int8Array(raw.buffer, 0, W.rows * D);
  let at = W.rows * D;
  const layer = (rows, cols, s) => { const m = new Float32Array(rows * cols); for (let i = 0; i < m.length; i++) m[i] = ((raw[at + i] << 24) >> 24) * s; at += m.length; return m; };
  const [H1, H2, NB, NX, C] = [W.h1, W.h2, W.nb, W.nx, 6];
  const b1 = layer(H1, 2 * D + NB + 1, W.s[0]), b2 = layer(C, H1 + 1, W.s[1]), x1 = layer(H2, D + NX + 5, W.s[2]), x2 = layer(1, H2 + 1, W.s[3]);
  const es = W.es;

  // Words, their first 5 and 3 letters, and pairs of neighbours. Accents are dropped, digits all count as 0.
  const ids = new Int32Array(2400);
  function tokens(text) {
    const t = text.toLowerCase().normalize('NFD') + ' ';
    let h = 7, n = 0, prev = 1, m = 0, h3 = 0, h5 = 0;
    for (let i = 0; i < t.length && m < 2390; i++) {
      let c = t.charCodeAt(i);
      if (c >= 0x300 && c < 0x370) continue;
      if (c >= 48 && c < 58) c = 48;
      if ((c >= 97 && c < 123) || c === 48 || (c > 0xbf && c < 0x2000)) { h = Math.imul(h ^ c, 16777619); n++; if (n === 3) h3 = h; else if (n === 5) h5 = h; continue; }
      if (n) {
        ids[m++] = h;
        if (n > 5) ids[m++] = h5 ^ 0x5555;
        if (n > 3) ids[m++] = h3 ^ 0x3333;
        ids[m++] = Math.imul(prev, 31) ^ h;
        prev = h; h = 7; n = 0;
      }
      if ((c > 0x2000 && c !== 0x2019) || c === 0xa3 || c === 0x24 || c === 0xd7) ids[m++] = c * 7919; // money signs, crosses, ticks
    }
    for (let i = 0; i < m; i++) { const x = ids[i] ^ (ids[i] >>> 15); ids[i] = Math.imul(x, 0x2c1b3c6d) >>> 12 & MASK; }
    return m;
  }
  function embed(text, out) {
    out.fill(0);
    const m = tokens(text);
    if (D === 8) for (let i = 0; i < m; i++) { // written out, because this is the innermost loop of the whole pass
      const r = ids[i] * 8;
      out[0] += E[r]; out[1] += E[r + 1]; out[2] += E[r + 2]; out[3] += E[r + 3]; out[4] += E[r + 4]; out[5] += E[r + 5]; out[6] += E[r + 6]; out[7] += E[r + 7];
    } else for (let i = 0; i < m; i++) { let r = ids[i] * D; for (let k = 0; k < D; k++) out[k] += E[r++]; }
    const s = es / Math.sqrt(m || 1);
    for (let k = 0; k < D; k++) out[k] *= s;
    return out;
  }
  const box = new Float32Array(D), btn = new Float32Array(D), h1 = new Float32Array(H1), h2 = new Float32Array(H2), y = new Float32Array(C);

  // Fills c.p (is this a cookie notice) and b.p (six chances per button).
  function score(c) {
    embed(c.text.slice(0, 500), box);
    let refuse = 0, accept = 0, settings = 0;
    for (const b of c.btns) {
      embed(b.text, btn);
      for (let j = 0, w = 0; j < H1; j++) {
        let s = 0;
        for (let k = 0; k < D; k++) s += b1[w++] * btn[k];
        for (let k = 0; k < D; k++) s += b1[w++] * box[k];
        for (let k = 0; k < NB; k++) s += b1[w++] * b.num[k];
        s += b1[w++];
        h1[j] = s > 0 ? s : 0;
      }
      let z = 0;
      for (let j = 0, w = 0; j < C; j++) { let s = 0; for (let k = 0; k < H1; k++) s += b2[w++] * h1[k]; y[j] = Math.exp(s + b2[w++]); z += y[j]; }
      b.p = [y[0] / z, y[1] / z, y[2] / z, y[3] / z, y[4] / z, y[5] / z];
      if (b.p[1] > refuse) refuse = b.p[1]; if (b.p[2] > accept) accept = b.p[2]; if (b.p[3] > settings) settings = b.p[3];
    }
    let s = 0;
    for (let j = 0, w = 0; j < H2; j++) {
      let v = 0;
      for (let k = 0; k < D; k++) v += x1[w++] * box[k];
      for (let k = 0; k < NX; k++) v += x1[w++] * c.num[k];
      v += x1[w++] * refuse + x1[w++] * accept + x1[w++] * settings + x1[w++] * refuse * accept + x1[w++];
      h2[j] = v > 0 ? v : 0;
    }
    for (let k = 0; k < H2; k++) s += x2[k] * h2[k];
    c.p = 1 / (1 + Math.exp(-s - x2[H2]));
    return c.p;
  }
  return { score, embed, ids: (t) => Array.from(ids.subarray(0, tokens(t))) };
})(BKW);
