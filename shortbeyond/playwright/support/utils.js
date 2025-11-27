// ULID generator: browser + Node compatible, opcional monotonicidade
export function createULIDGenerator({ monotonic = true } = {}) {
  const CROCKFORD = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
  const TIME_LEN = 10;   // 48 bits -> 10 chars
  const RAND_LEN = 16;   // 80 bits -> 16 chars
  let lastTime = -1;
  let lastRandom = null; // Uint8Array(10)

  // tiny cross-env random bytes (returns Uint8Array)
  function randomBytes(n) {
    if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
      const arr = new Uint8Array(n);
      crypto.getRandomValues(arr);
      return arr;
    }
    // Node.js fallback
    try {
      // eslint-disable-next-line no-undef
      const nodeCrypto = require('crypto');
      return Uint8Array.from(nodeCrypto.randomBytes(n));
    } catch (e) {
      // fallback pseudo-random (not ideal; last resort)
      const arr = new Uint8Array(n);
      for (let i = 0; i < n; i++) arr[i] = Math.floor(Math.random() * 256);
      return arr;
    }
  }

  // encode timestamp (ms) to Crockford base32 with fixed length
  function encodeTime(ms, length = TIME_LEN) {
    if (ms < 0) ms = 0;
    let mod = ms;
    const chars = new Array(length);
    for (let i = length - 1; i >= 0; i--) {
      chars[i] = CROCKFORD[mod % 32];
      mod = Math.floor(mod / 32);
    }
    return chars.join('');
  }

  // encode bytes to Crockford base32 with fixed length (consumes bits MSB-first)
  function encodeRandom(bytes, length = RAND_LEN) {
    let output = '';
    let bits = 0;
    let value = 0;

    for (let i = 0; i < bytes.length; i++) {
      value = (value << 8) | (bytes[i] & 0xff);
      bits += 8;
      while (bits >= 5 && output.length < length) {
        bits -= 5;
        const index = (value >> bits) & 0x1f;
        output += CROCKFORD[index];
      }
    }

    if (output.length < length && bits > 0) {
      // leftover bits -> pad on right
      const index = (value << (5 - bits)) & 0x1f;
      output += CROCKFORD[index];
    }

    // pad if somehow short
    while (output.length < length) output += CROCKFORD[0];

    return output;
  }

  // increment a Uint8Array (big-endian) used for monotonic behavior
  function incrementRandom(bytes) {
    const out = bytes.slice(); // copy
    for (let i = out.length - 1; i >= 0; i--) {
      if (out[i] === 255) {
        out[i] = 0;
      } else {
        out[i]++;
        break;
      }
    }
    return out;
  }

  // main generator
  function generate() {
    const now = Date.now();
    const timePart = encodeTime(now);

    let randBytes;
    if (monotonic) {
      if (now === lastTime && lastRandom) {
        // same ms: increment the last random block
        randBytes = incrementRandom(lastRandom);
      } else {
        // new ms: full new random
        randBytes = randomBytes(10);
      }
      lastTime = now;
      lastRandom = randBytes;
    } else {
      randBytes = randomBytes(10);
    }

    const randPart = encodeRandom(randBytes);
    return timePart + randPart; // 26 chars
  }

  return { generate };
}
