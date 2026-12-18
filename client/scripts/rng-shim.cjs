/*
 * Fallback random source for machines where Node's OpenSSL RNG fails to start
 * ("error:1C8000BA ... entropy source strength too weak" / ERR_OSSL_ENTROPY_SOURCE_STRENGTH_TOO_WEAK).
 * It only takes over when the real call throws that error; on healthy machines nothing changes.
 * The numbers are NOT cryptographically secure — fine for build tooling (esbuild/Vite), never use for secrets.
 */
const crypto = require('node:crypto');

let a = (Date.now() ^ (process.pid << 16)) >>> 0 || 0x9e3779b9;
let b = Number(process.hrtime.bigint() & 0xffffffffn) >>> 0 || 0x85ebca6b;
let c = Math.floor(Math.random() * 0xffffffff) >>> 0 || 0xc2b2ae35;
let d = 0x27d4eb2f;
function next() { // xoshiro128-style
  const t = b << 9; let r = a * 5; r = ((r << 7) | (r >>> 25)) * 9;
  c ^= a; d ^= b; b ^= c; a ^= d; c ^= t; d = (d << 11) | (d >>> 21);
  return (r >>> 0);
}
const bytesView = (buf, offset = 0, size) => {
  const u8 = ArrayBuffer.isView(buf) ? new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength) : new Uint8Array(buf);
  return u8.subarray(offset, size === undefined ? u8.length : offset + size);
};
const fill = (buf, offset, size) => { const v = bytesView(buf, offset, size); for (let i = 0; i < v.length; i += 1) v[i] = next() & 255; return buf; };
const isEntropyError = (e) => e && (e.code === 'ERR_OSSL_ENTROPY_SOURCE_STRENGTH_TOO_WEAK' || /entropy|drbg/i.test(String(e.message)));

function guard(obj, name, fallback) {
  const orig = obj[name];
  if (typeof orig !== 'function') return;
  const wrapped = function guarded(...args) {
    try { return orig.apply(this, args); } catch (e) { if (isEntropyError(e)) return fallback.apply(this, args); throw e; }
  };
  try { Object.defineProperty(obj, name, { value: wrapped, configurable: true, writable: true }); } catch { /* read-only: ignore */ }
}

const uuid = () => {
  const v = fill(new Uint8Array(16)); v[6] = (v[6] & 0x0f) | 0x40; v[8] = (v[8] & 0x3f) | 0x80;
  const h = [...v].map((x) => x.toString(16).padStart(2, '0')).join('');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
};

guard(crypto, 'randomFillSync', (buf, offset, size) => fill(buf, offset, size));
guard(crypto, 'randomFill', (buf, offset, size, cb) => {
  if (typeof offset === 'function') { cb = offset; offset = 0; size = undefined; } else if (typeof size === 'function') { cb = size; size = undefined; }
  fill(buf, offset, size); process.nextTick(cb, null, buf);
});
guard(crypto, 'randomBytes', (n, cb) => { const buf = fill(Buffer.alloc(n)); if (typeof cb === 'function') { process.nextTick(cb, null, buf); return undefined; } return buf; });
guard(crypto, 'randomUUID', uuid);
if (crypto.webcrypto) {
  guard(crypto.webcrypto, 'getRandomValues', (arr) => fill(arr));
  guard(crypto.webcrypto, 'randomUUID', uuid);
}