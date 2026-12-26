/* Diubah dari TalktoFit 3D Exercises: 680 latihan dikemas ulang menjadi paket kecil (data/*.json). */
const undiff = (bytes, n, w, signed) => {
  // Dua bidang byte, tiap kolom disimpan sebagai selisih antarbaris.
  const out = signed ? new Int16Array(n) : new Uint16Array(n), rows = n / w;
  for (let c = 0, i = 0; c < w; c++) for (let r = 0, v = 0; r < rows; r++, i++) out[r * w + c] = v = (v + (bytes[i] | bytes[n + i] << 8)) << 16 >> 16;
  return out;
};
class Section {
  constructor(header, body) { this.header = header; this.body = body }
  has(key) { return key in this.header.layout }
  array(key, Type) {
    const m = this.header.layout[key];
    if (!m) throw new Error(`Missing section "${key}"`);
    const [o, l] = m.b, raw = this.body.subarray(o, o + l);
    if (m.t === "u") return undiff(raw, m.n, 1, false);
    if (m.t === "f") return Float32Array.from(undiff(raw, m.n, m.w, true), v => v / m.s);
    if (m.t === "b") { const s = new Int8Array(raw.buffer, raw.byteOffset, l), f = new Float32Array(l), k = l / 3; for (let i = 0; i < k; i++) for (let c = 0; c < 3; c++) f[3 * i + c] = s[c * k + i] / 120; return f }
    return new Type(raw.slice().buffer);
  }
  floats(key) { return this.array(key, Float32Array) }
}
export class Library {
  constructor(base) { this.base = base; this.packs = new Map(); this.meta = null; this.onBytes = null; this.bytes = 0 }
  pack(name) {
    let p = this.packs.get(name);
    if (!p) {
      p = (async () => {
        const r = await fetch(`${this.base}/${name}.json`);
        if (!r.ok) throw new Error(`${name}: ${r.status}`);
        const parts = [], reader = r.body.getReader();
        for (let x; !(x = await reader.read()).done;) { parts.push(x.value); this.bytes += x.value.length; this.onBytes?.(this.bytes) }
        const raw = atob(JSON.parse(await new Blob(parts).text()).join("")), zip = new Uint8Array(raw.length);
        for (let i = 0; i < raw.length; i++) zip[i] = raw.charCodeAt(i);
        const buf = await new Response(new Blob([zip]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
        const n = new DataView(buf).getUint32(0, true), index = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n)));
        return { index, body: new Uint8Array(buf, 4 + n) };
      })();
      p.catch(() => this.packs.delete(name));
      this.packs.set(name, p);
      // Simpan paling banyak 14 paket di memori.
      for (const k of this.packs.keys()) { if (this.packs.size <= 14) break; if (!/^[rg]-/.test(k)) this.packs.delete(k); else if (this.packs.size > 40) this.packs.delete(k); else continue }
    }
    return p;
  }
  async section(pack, key) { const { index, body } = await this.pack(pack); if (!index[key]) throw new Error(`Tidak ada: ${key}`); return new Section(index[key], body) }
  async clip(id, sex, signal) {
    this.now = `c${this.meta.sh[id]}-${sex[0]}`;
    const c = await this.section(this.now, id);
    signal?.throwIfAborted();
    return c;
  }
  rig(name) { return this.section("r-" + name.slice(5), name) }
  equipment(name) { return this.section(this.meta.gear[name] ?? this.now, name) }
  skin(sex) { return `${this.base}/${sex}.jpg` }
}
export const readClip = null;
