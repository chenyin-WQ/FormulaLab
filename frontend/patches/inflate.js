function _inflateRaw(src) {
  let pos = 0, bitBuf = 0, bitLen = 0;
  let out = new Uint8Array(Math.max(1024, src.length * 4)), outLen = 0;
  const need = n => {
    while (bitLen < n) {
      bitBuf |= (src[pos++] || 0) << bitLen;
      bitLen += 8;
    }
  };
  const bits = n => {
    need(n);
    const v = bitBuf & ((1 << n) - 1);
    bitBuf >>>= n;
    bitLen -= n;
    return v;
  };
  const grow = add => {
    if (outLen + add <= out.length) return;
    let cap = out.length;
    while (cap < outLen + add) cap <<= 1;
    const next = new Uint8Array(cap);
    next.set(out.subarray(0, outLen));
    out = next;
  };
  const makeTree = lens => {
    let maxLen = 0;
    for (let i = 0; i < lens.length; i++) if (lens[i] > maxLen) maxLen = lens[i];
    const counts = new Int32Array(maxLen + 1);
    for (let i = 0; i < lens.length; i++) if (lens[i]) counts[lens[i]]++;
    const offsets = new Int32Array(maxLen + 1);
    for (let i = 1; i < maxLen; i++) offsets[i + 1] = offsets[i] + counts[i];
    const syms = new Int32Array(offsets[maxLen] + counts[maxLen]);
    for (let i = 0; i < lens.length; i++) {
      const l = lens[i];
      if (l) syms[offsets[l]++] = i;
    }
    return { counts, syms, maxLen };
  };
  const decode = tree => {
    const counts = tree.counts, syms = tree.syms, maxLen = tree.maxLen;
    let code = 0, first = 0, index = 0;
    for (let len = 1; len <= maxLen; len++) {
      code |= bits(1);
      const count = counts[len];
      if (code - count < first) return syms[index + (code - first)];
      index += count;
      first += count;
      first <<= 1;
      code <<= 1;
    }
    throw new Error('Bad deflate code');
  };
  const fixLitLen = new Uint8Array(288);
  for (let i = 0; i <= 143; i++) fixLitLen[i] = 8;
  for (let i = 144; i <= 255; i++) fixLitLen[i] = 9;
  for (let i = 256; i <= 279; i++) fixLitLen[i] = 7;
  for (let i = 280; i <= 287; i++) fixLitLen[i] = 8;
  const fixDist = new Uint8Array(32).fill(5);
  const FIX_L = makeTree(fixLitLen), FIX_D = makeTree(fixDist);
  const LEN_BASE = [3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258];
  const LEN_EXT  = [0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0];
  const DST_BASE = [1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577];
  const DST_EXT  = [0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];
  const CL_ORD   = [16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];
  let bfinal = 0;
  while (!bfinal) {
    bfinal = bits(1);
    const btype = bits(2);
    if (btype === 0) {
      bitBuf = 0;
      bitLen = 0;
      const len = src[pos] | (src[pos + 1] << 8);
      pos += 4;
      grow(len);
      out.set(src.subarray(pos, pos + len), outLen);
      pos += len;
      outLen += len;
      continue;
    }
    let lTree = FIX_L, dTree = FIX_D;
    if (btype === 2) {
      const hlit = bits(5) + 257;
      const hdist = bits(5) + 1;
      const hclen = bits(4) + 4;
      const clLens = new Uint8Array(19);
      for (let i = 0; i < hclen; i++) clLens[CL_ORD[i]] = bits(3);
      const clTree = makeTree(clLens);
      const allLens = new Uint8Array(hlit + hdist);
      for (let i = 0; i < allLens.length; ) {
        const s = decode(clTree);
        if (s < 16) allLens[i++] = s;
        else {
          let rep = 0, val = 0;
          if (s === 16) { val = allLens[i - 1]; rep = 3 + bits(2); }
          else if (s === 17) { rep = 3 + bits(3); }
          else { rep = 11 + bits(7); }
          while (rep--) allLens[i++] = val;
        }
      }
      lTree = makeTree(allLens.subarray(0, hlit));
      dTree = makeTree(allLens.subarray(hlit));
    } else if (btype !== 1) throw new Error('Bad block type');
    for (;;) {
      const sym = decode(lTree);
      if (sym < 256) {
        grow(1);
        out[outLen++] = sym;
      } else if (sym === 256) {
        break;
      } else {
        const li = sym - 257;
        const length = LEN_BASE[li] + bits(LEN_EXT[li]);
        const di = decode(dTree);
        const dist = DST_BASE[di] + bits(DST_EXT[di]);
        grow(length);
        for (let k = 0; k < length; k++) {
          out[outLen] = out[outLen - dist];
          outLen++;
        }
      }
    }
  }
  return out.subarray(0, outLen);
}
function _unpackB64(b64) {
  const bin = atob(b64), bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return JSON.parse(new TextDecoder().decode(_inflateRaw(bytes)));
}
