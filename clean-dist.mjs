// SPDX-FileCopyrightText: 2026 Alexa Cristina (MapTheClouds)
// SPDX-License-Identifier: Apache-2.0
// The built scene (dist/) without the authoring notes its content may carry, and without the bundler's region comments
// (each names a source file's path on the machine that built it): run after `npm run build`, before tools/vendor.sh
// copies dist/ into the examples.
//   NOTES=<note detector> CLEAN_RULES=<content rules> node clean-dist.mjs [dist]
// NOTES: a module exporting NOTE_FOUND (a RegExp of the notes that must not be left); CLEAN_RULES: a module exporting
// RAW (targeted replacements of string values only, never code: [RegExp, string] pairs; the line count is checked to be
// the same) and FOUND (a RegExp of more words that must not be left). Both are kept outside this repository; without
// either the script stops. Exit 1 when a note or a region comment is still found.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const DIST = process.argv[2] ?? 'dist';
if (!process.env.NOTES) { console.error('NOTES must point at the note detector'); process.exit(2); }
if (!process.env.CLEAN_RULES) { console.error('CLEAN_RULES must point at the content rules'); process.exit(2); }
const { NOTE_FOUND } = await import(pathToFileURL(process.env.NOTES).href);
const { RAW, FOUND: MORE } = await import(pathToFileURL(process.env.CLEAN_RULES).href);
if (!(NOTE_FOUND instanceof RegExp) || !(MORE instanceof RegExp) || !Array.isArray(RAW) || !RAW.length) {
  console.error('NOTES or CLEAN_RULES is empty or not in the expected form'); process.exit(2);
}
const FOUND = new RegExp(`${NOTE_FOUND.source}|${MORE.source}`, 'gi');
// the bundler's region comments, one per line: `//#region <path>` and `//#endregion`
const REGION = /^[ \t]*\/\/#(?:end)?region\b[^\n]*\n/gm;

// the public power lines carry no voltage: their width follows the line's kind, and the list beside the map has no kV
// column. Each must match exactly as often as said, or nothing is written.
const KIND_WIDTH = (line, cable, other) => `"line-width": ["match", ["get", "kind"], "line", ${line}, "cable", ${cable}, ${other}]`;
/** A source that already draws by kind (modules/energie): the built form, on several lines, counts as done. */
const KIND_DONE = (a, b, c) => new RegExp(String.raw`"line-width":\s*\[\s*"match",\s*\["get",\s*"kind"\],\s*"line",\s*${a},\s*"cable",\s*${b},\s*${c}\s*\]`);
const KV = (a, b, c) => new RegExp(String.raw`"line-width": \[\s*"interpolate",\s*\["linear"\],\s*\[\s*"coalesce",\s*\["get", "kv"\],\s*1\s*\],\s*1,\s*${a},\s*110,\s*${b},\s*400,\s*${c}\s*\]`, 'g');
const STYLE = [
  { file: /^energie-/, re: KV('4', '10', '18'), to: KIND_WIDTH(10, 7, 4), n: 1, done: (o) => KIND_DONE('10', '7', '4').test(o) },
  { file: /^energie-/, re: KV('\\.8', '2', '3\\.5'), to: KIND_WIDTH(2, 1.4, 0.8), n: 1, done: (o) => KIND_DONE('2', '1\\.4', '0?\\.8').test(o) },
  { file: /^energie-/, re: /linii electrice \(grosimea = tensiunea; tensiune necunoscuta = linia cea mai subtire\)/g, to: 'linii electrice (grosimea = tipul: linie, cablu, linie minora)', n: 1, done: (o) => o.includes('grosimea = tipul') },
  { file: /^energie-/, re: /power lines \(width = voltage; unknown voltage = the thinnest line\)/g, to: 'power lines (width = kind: line, cable, minor line)', n: 1, done: (o) => o.includes('width = kind') },
  { file: /^energie-/, re: /,\s*\{\s*key: "kv",\s*label: \{\s*ro: "kV",\s*en: "kV"\s*\},\s*format: "number"\s*\}/g, to: '', n: 1, done: (o) => !o.includes('key: "kv"') },
];
const files = readdirSync(DIST).filter((f) => f.endsWith('.js'));
let changed = 0; const left = [];
for (const f of files) {
  const p = join(DIST, f), src = readFileSync(p, 'utf8');
  let out = src;
  for (const [re, to] of RAW) out = out.replace(re, to);
  if (out.split('\n').length !== src.split('\n').length) throw new Error(`${f}: the line count changed, nothing written`);
  for (const st of STYLE) if (st.file.test(f)) {
    const n = (out.match(st.re) ?? []).length;
    if (n !== st.n && !(n === 0 && st.done(out))) throw new Error(`${f}: ${st.re} matched ${n} times, ${st.n} expected; nothing written`);
    out = out.replace(st.re, st.to);
  }
  if (/\["get", "kv"\]|key: "kv"|width = voltage|grosimea = tensiunea/.test(out) && /^energie-/.test(f)) left.push(`${f}: still reads or names kv`);
  out = out.replace(REGION, '');
  if (/\/\/#(?:end)?region\b/.test(out)) left.push(`${f}: a region comment is left`);
  if (out !== src) { writeFileSync(p, out); changed++; }
  for (const m of out.matchAll(FOUND)) left.push(`${f}: ${out.slice(Math.max(0, m.index - 60), m.index + 60).replace(/\s+/g, ' ')}`);
}
console.log(`${changed} of ${files.length} files changed`);
if (left.length) { console.log(`${left.length} note(s) left:\n${left.slice(0, 30).join('\n')}`); process.exit(1); }
console.log('no note left');
