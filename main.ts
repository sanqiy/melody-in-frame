// Melody in Frame entry for make.fun's "Melody in Frame: Show Your
// SYMPHONY Prelude Notes" (Node 22, standard library only). The image is
// the entry.png beside this file: a framed presentation of the entrant's
// "Your Melody" section — their eight Prelude notes on a staff and their
// Melody No. This program copies it to /output/entry.png, byte for byte,
// so both grading runs write the same bytes.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, openSync, closeSync, fstatSync, readSync } from 'node:fs';
import { join } from 'node:path';

const SRC = new URL('./entry.png', import.meta.url);
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const DEST = join(OUT_DIR, 'entry.png');

// The gate's limits for this competition: a whole PNG or JPEG of at most
// 1 MiB and 1024 by 1024 pixels. Check them here so a local run shows a
// refusal before the entry is submitted; the gate itself decides.
const MAX_BYTES = 1048576;
const MAX_SIDE = 1024;

function pngSize(head: Buffer): { width: number; height: number } | null {
  const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (head.length < 24 || !pngMagic.every((v, i) => head[i] === v)) return null;
  if (String.fromCharCode(...head.subarray(12, 16)) !== 'IHDR') return null;
  const u32 = (at: number): number =>
    ((head[at]! << 24) | (head[at + 1]! << 16) | (head[at + 2]! << 8) | head[at + 3]!) >>> 0;
  return { width: u32(16), height: u32(20) };
}

const fd = openSync(SRC, 'r');
try {
  const bytes = fstatSync(fd).size;
  const head = Buffer.alloc(Math.min(bytes, 64));
  readSync(fd, head, 0, head.length, 0);
  const size = pngSize(head);
  if (bytes > MAX_BYTES) {
    console.error(`gate: entry.png is ${bytes} bytes (max ${MAX_BYTES})`);
  }
  if (size === null) {
    console.error('gate: entry.png is not a PNG this program can measure');
  } else if (size.width > MAX_SIDE || size.height > MAX_SIDE) {
    console.error(`gate: entry.png is ${size.width}x${size.height} (max ${MAX_SIDE}x${MAX_SIDE})`);
  }
} finally {
  closeSync(fd);
}

copyFileSync(SRC, DEST);

// Confirm the copy landed whole: the destination must hold exactly the
// source's bytes, so a truncated write is caught here, not by the gate.
function fileSize(path: string): number {
  const f = openSync(path, 'r');
  try {
    return fstatSync(f).size;
  } finally {
    closeSync(f);
  }
}
const copied = fileSize(DEST);
const source = fileSize(SRC);
if (copied !== source) {
  console.error(`copy: ${DEST} holds ${copied} bytes, expected ${source}`);
  process.exit(1);
}
console.log(`entry.png: ${copied} bytes -> ${DEST}`);
