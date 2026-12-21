/**
 * Lightweight zero-dependency ISO/IEC 18004 QR Code encoder (Byte mode, EC Level L, Versions 1–10).
 * Generates a single-path SVG payload so desktop B2B decision-makers can scan WhatsApp consultation URLs
 * directly from their smartphone camera without pulling heavy third-party QR libraries.
 */

interface QrVersionSpec {
  version: number;
  size: number;
  totalCodewords: number;
  ecPerBlock: number;
  g1Blocks: number;
  g1Data: number;
  g2Blocks: number;
  g2Data: number;
  alignCenters: number[];
  versionInfoBits?: number;
}

const QR_VERSIONS_L: QrVersionSpec[] = [
  { version: 1, size: 21, totalCodewords: 26, ecPerBlock: 7, g1Blocks: 1, g1Data: 19, g2Blocks: 0, g2Data: 0, alignCenters: [] },
  { version: 2, size: 25, totalCodewords: 44, ecPerBlock: 10, g1Blocks: 1, g1Data: 34, g2Blocks: 0, g2Data: 0, alignCenters: [6, 18] },
  { version: 3, size: 29, totalCodewords: 70, ecPerBlock: 15, g1Blocks: 1, g1Data: 55, g2Blocks: 0, g2Data: 0, alignCenters: [6, 22] },
  { version: 4, size: 33, totalCodewords: 100, ecPerBlock: 20, g1Blocks: 1, g1Data: 80, g2Blocks: 0, g2Data: 0, alignCenters: [6, 26] },
  { version: 5, size: 37, totalCodewords: 134, ecPerBlock: 26, g1Blocks: 1, g1Data: 108, g2Blocks: 0, g2Data: 0, alignCenters: [6, 30] },
  { version: 6, size: 41, totalCodewords: 172, ecPerBlock: 18, g1Blocks: 2, g1Data: 68, g2Blocks: 0, g2Data: 0, alignCenters: [6, 34] },
  { version: 7, size: 45, totalCodewords: 196, ecPerBlock: 20, g1Blocks: 2, g1Data: 78, g2Blocks: 0, g2Data: 0, alignCenters: [6, 22, 38], versionInfoBits: 0x07c94 },
  { version: 8, size: 49, totalCodewords: 242, ecPerBlock: 24, g1Blocks: 2, g1Data: 97, g2Blocks: 0, g2Data: 0, alignCenters: [6, 24, 42], versionInfoBits: 0x085bc },
  { version: 9, size: 53, totalCodewords: 292, ecPerBlock: 30, g1Blocks: 2, g1Data: 116, g2Blocks: 0, g2Data: 0, alignCenters: [6, 26, 46], versionInfoBits: 0x09a99 },
  { version: 10, size: 57, totalCodewords: 346, ecPerBlock: 18, g1Blocks: 2, g1Data: 68, g2Blocks: 2, g2Data: 69, alignCenters: [6, 28, 50], versionInfoBits: 0x0a4d3 },
];

// GF(256) multiplication using primitive polynomial x^8 + x^4 + x^3 + x^2 + 1 (0x11d)
function gfMul(a: number, b: number): number {
  let result = 0;
  let x = a;
  let y = b;
  while (y > 0) {
    if (y & 1) result ^= x;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
    y >>= 1;
  }
  return result;
}

function rsGeneratorPoly(degree: number): number[] {
  let poly = [1];
  let root = 1;
  for (let i = 0; i < degree; i++) {
    const next = new Array<number>(poly.length + 1).fill(0);
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], root);
    }
    poly = next;
    root = gfMul(root, 2);
  }
  return poly;
}

function rsRemainder(data: number[], ecCount: number): number[] {
  const gen = rsGeneratorPoly(ecCount);
  const rem = new Array<number>(ecCount).fill(0);
  for (const byte of data) {
    const factor = byte ^ rem[0];
    rem.shift();
    rem.push(0);
    for (let i = 0; i < ecCount; i++) {
      rem[i] ^= gfMul(gen[i + 1], factor);
    }
  }
  return rem;
}

function utf8Bytes(text: string): number[] {
  if (typeof TextEncoder !== 'undefined') {
    return Array.from(new TextEncoder().encode(text));
  }
  const encoded = unescape(encodeURIComponent(text));
  const out: number[] = [];
  for (let i = 0; i < encoded.length; i++) {
    out.push(encoded.charCodeAt(i));
  }
  return out;
}

function pushBits(bits: number[], value: number, length: number): void {
  for (let i = length - 1; i >= 0; i--) {
    bits.push((value >>> i) & 1);
  }
}

export interface QrSvgData {
  size: number;
  quietZone: number;
  viewBoxSize: number;
  pathD: string;
}

/**
 * Encodes a URL or UTF-8 string into an ISO/IEC 18004 QR Code SVG path.
 * Automatically trims overly long query text gracefully while preserving the canonical WhatsApp destination.
 */
export function buildQrSvgData(rawInput: string, quietZone = 4): QrSvgData {
  let payload = rawInput;
  let bytes = utf8Bytes(payload);

  // Max byte capacity for Version 10 EC Level L is 271 bytes (274 data codewords - 3 header/terminator bytes).
  if (bytes.length > 271) {
    const qIdx = rawInput.indexOf('?text=');
    if (qIdx !== -1) {
      const base = rawInput.slice(0, qIdx + 6);
      const maxQueryBytes = 271 - utf8Bytes(base).length;
      const decodedText = decodeURIComponent(rawInput.slice(qIdx + 6));
      let trimmed = decodedText;
      while (trimmed.length > 10 && utf8Bytes(encodeURIComponent(trimmed)).length > maxQueryBytes) {
        trimmed = trimmed.slice(0, -12).trimEnd();
      }
      payload = `${base}${encodeURIComponent(trimmed)}`;
      bytes = utf8Bytes(payload);
    }
    if (bytes.length > 271) {
      bytes = bytes.slice(0, 271);
    }
  }

  const spec =
    QR_VERSIONS_L.find((v) => {
      const totalData = v.g1Blocks * v.g1Data + v.g2Blocks * v.g2Data;
      const charCountBits = v.version <= 9 ? 8 : 16;
      const headerBits = 4 + charCountBits;
      return headerBits + bytes.length * 8 <= totalData * 8;
    }) || QR_VERSIONS_L[QR_VERSIONS_L.length - 1];

  const totalDataCodewords = spec.g1Blocks * spec.g1Data + spec.g2Blocks * spec.g2Data;
  const charCountBits = spec.version <= 9 ? 8 : 16;

  const bits: number[] = [];
  // Byte mode indicator: 0100
  pushBits(bits, 0b0100, 4);
  pushBits(bits, bytes.length, charCountBits);
  for (const b of bytes) {
    pushBits(bits, b, 8);
  }

  // Terminator (up to 4 zero bits)
  const maxDataBits = totalDataCodewords * 8;
  const terminatorLen = Math.min(4, maxDataBits - bits.length);
  pushBits(bits, 0, terminatorLen);

  // Pad to byte boundary
  while (bits.length % 8 !== 0) {
    bits.push(0);
  }

  // Convert bits to data codewords and pad with 0xEC / 0x11
  const dataCodewords: number[] = [];
  for (let i = 0; i < bits.length; i += 8) {
    let val = 0;
    for (let j = 0; j < 8; j++) {
      val = (val << 1) | bits[i + j];
    }
    dataCodewords.push(val);
  }

  const padBytes = [0xec, 0x11];
  let padIdx = 0;
  while (dataCodewords.length < totalDataCodewords) {
    dataCodewords.push(padBytes[padIdx % 2]);
    padIdx++;
  }

  // Split into RS blocks & compute EC codewords
  const dataBlocks: number[][] = [];
  const ecBlocks: number[][] = [];
  let offset = 0;
  for (let i = 0; i < spec.g1Blocks; i++) {
    const block = dataCodewords.slice(offset, offset + spec.g1Data);
    offset += spec.g1Data;
    dataBlocks.push(block);
    ecBlocks.push(rsRemainder(block, spec.ecPerBlock));
  }
  for (let i = 0; i < spec.g2Blocks; i++) {
    const block = dataCodewords.slice(offset, offset + spec.g2Data);
    offset += spec.g2Data;
    dataBlocks.push(block);
    ecBlocks.push(rsRemainder(block, spec.ecPerBlock));
  }

  // Interleave data codewords, then EC codewords
  const finalCodewords: number[] = [];
  const maxBlockDataLen = Math.max(spec.g1Data, spec.g2Data);
  for (let i = 0; i < maxBlockDataLen; i++) {
    for (const block of dataBlocks) {
      if (i < block.length) finalCodewords.push(block[i]);
    }
  }
  for (let i = 0; i < spec.ecPerBlock; i++) {
    for (const block of ecBlocks) {
      finalCodewords.push(block[i]);
    }
  }

  // Initialize module matrix & function-pattern reservation matrix
  const size = spec.size;
  const modules: boolean[][] = Array.from({ length: size }, () =>
    new Array<boolean>(size).fill(false)
  );
  const isFunction: boolean[][] = Array.from({ length: size }, () =>
    new Array<boolean>(size).fill(false)
  );

  const setFnModule = (r: number, c: number, dark: boolean) => {
    if (r < 0 || r >= size || c < 0 || c >= size) return;
    modules[r][c] = dark;
    isFunction[r][c] = true;
  };

  // Finder patterns + 1-module white separators
  const drawFinder = (topR: number, topC: number) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const r = topR + dr;
        const c = topC + dc;
        if (r < 0 || r >= size || c < 0 || c >= size) continue;
        const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        const onBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
        const inCenter = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
        setFnModule(r, c, inOuter && (onBorder || inCenter));
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  // Timing patterns
  for (let i = 8; i < size - 8; i++) {
    setFnModule(6, i, i % 2 === 0);
    setFnModule(i, 6, i % 2 === 0);
  }

  // Alignment patterns
  const centers = spec.alignCenters;
  for (let i = 0; i < centers.length; i++) {
    for (let j = 0; j < centers.length; j++) {
      // Skip corners occupied by finder patterns
      if (
        (i === 0 && j === 0) ||
        (i === 0 && j === centers.length - 1) ||
        (i === centers.length - 1 && j === 0)
      ) {
        continue;
      }
      const cr = centers[i];
      const cc = centers[j];
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const dist = Math.max(Math.abs(dr), Math.abs(dc));
          setFnModule(cr + dr, cc + dc, dist === 2 || dist === 0);
        }
      }
    }
  }

  // Dark module
  setFnModule(size - 8, 8, true);

  // Reserve format info strips
  for (let i = 0; i <= 8; i++) {
    if (i !== 6) {
      isFunction[8][i] = true;
      isFunction[i][8] = true;
    }
  }
  for (let i = size - 8; i < size; i++) {
    isFunction[8][i] = true;
    isFunction[i][8] = true;
  }

  // Write Version Information for V7–V10
  if (spec.versionInfoBits !== undefined) {
    const vBits = spec.versionInfoBits;
    for (let i = 0; i < 18; i++) {
      const bit = ((vBits >>> i) & 1) === 1;
      const a = Math.floor(i / 3);
      const b = size - 11 + (i % 3);
      setFnModule(a, b, bit);
      setFnModule(b, a, bit);
    }
  }

  // Place data bits in upward/downward 2-column zig-zag with Mask Pattern 0: (r + c) % 2 === 0
  const allBits: number[] = [];
  for (const cw of finalCodewords) {
    pushBits(allBits, cw, 8);
  }

  let bitIdx = 0;
  let upward = true;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let step = 0; step < size; step++) {
      const r = upward ? size - 1 - step : step;
      for (let dc = 0; dc < 2; dc++) {
        const c = right - dc;
        if (!isFunction[r][c]) {
          const rawBit = bitIdx < allBits.length ? allBits[bitIdx] === 1 : false;
          bitIdx++;
          const maskInvert = (r + c) % 2 === 0;
          modules[r][c] = maskInvert ? !rawBit : rawBit;
        }
      }
    }
    upward = !upward;
  }

  // Write 15-bit Format Information for EC Level L (01) + Mask Pattern 0 (000) => 0x77c4
  const formatBits = 0x77c4;
  // First copy: around top-left finder
  const fBit = (idx: number) => ((formatBits >>> idx) & 1) === 1;
  for (let i = 0; i <= 5; i++) modules[8][i] = fBit(14 - i);
  modules[8][7] = fBit(8);
  modules[8][8] = fBit(7);
  modules[7][8] = fBit(6);
  for (let i = 0; i <= 5; i++) modules[5 - i][8] = fBit(5 - i);

  // Second copy: bottom-left & top-right
  for (let i = 0; i <= 6; i++) modules[size - 1 - i][8] = fBit(14 - i);
  for (let i = 0; i <= 7; i++) modules[8][size - 8 + i] = fBit(7 - i);

  // Build single compact SVG path combining horizontal dark runs
  const pathParts: string[] = [];
  for (let r = 0; r < size; r++) {
    let c = 0;
    while (c < size) {
      if (!modules[r][c]) {
        c++;
        continue;
      }
      const start = c;
      while (c < size && modules[r][c]) {
        c++;
      }
      const width = c - start;
      pathParts.push(`M${start + quietZone},${r + quietZone}h${width}v1h-${width}z`);
    }
  }

  return {
    size,
    quietZone,
    viewBoxSize: size + quietZone * 2,
    pathD: pathParts.join(''),
  };
}
