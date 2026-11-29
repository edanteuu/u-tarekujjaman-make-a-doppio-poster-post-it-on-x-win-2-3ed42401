// Entry program for the Doppio poster bounty (Node 22, standard library only).
// It copies POST.json from the repository root to /output/POST.json, where the
// gate reads the X post's address. The entry itself is the post: the poster
// (poster.png, made by the agent in-session) is posted natively on X from a
// public account with the caption the bounty requires, and POST.json names it.
//
// Before submitting, POST.json must hold the real post address
// ({"url": "https://x.com/<handle>/status/<id>"}). A placeholder is refused
// by the gate, so this program also validates the shape of the URL and fails
// loudly instead of handing in a placeholder.
//
// Local run: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const postPath = join(BOT_DIR, 'POST.json');
let post;
try {
  post = JSON.parse(readFileSync(postPath, 'utf8'));
} catch (err) {
  console.error(`POST.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
if (typeof post.url !== 'string' || !/^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(post.url)) {
  console.error(`POST.json does not name a real X post URL: ${JSON.stringify(post)}`);
  process.exit(1);
}

// A real X post id is a long number; a short one is a stand-in, not a post.
const statusId = post.url.split('/status/')[1];
if (!statusId || statusId.length < 10) {
  console.error(`POST.json names a post id too short to be real: ${JSON.stringify(post.url)}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(postPath, join(OUTPUT_DIR, 'POST.json'));
console.log(`POST.json copied for ${post.url}`);
