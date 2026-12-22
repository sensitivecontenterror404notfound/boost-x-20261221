// Boost X entry hand-in, 21 December edition (Node 22, standard library only).
// Edisi ini dibuat malam 22 Desember 2026.
// Four quote posts from Batam: a dawn temple kart game, three AIs, one arena.
// Edition of 21 December 2026, posted the night of 22 December WIB.
// Copies POSTS.json from the repository root to /output and exits 0.
// The entry itself is the four quote posts POSTS.json names; the house
// reads their reposts, quotes and likes from X. Outside the grader,
// MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
const source = join(botDir, 'POSTS.json');
copyFileSync(source, join(outputDir, 'POSTS.json'));
console.log('handed in', source, '->', join(outputDir, 'POSTS.json'));
