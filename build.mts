// SPDX-FileCopyrightText: 2026 Alexa Cristina (MapTheClouds)
// SPDX-License-Identifier: Apache-2.0
// Builds the optional scene engine (dist/scene/) from a checkout of the free viewer's sources (VIEWER_DIR, read only) and the
// places' content (PLACES, comma separated; CONTENT_DIR: stories/ and places/), with this folder's own node_modules.
// The engine's own code is the viewer's packages/story-scene/src/scene/ (host.tsx and its overlay, chart, clock and relief):
// one copy with the OpenCity app, which opens a day with the same files; this folder keeps only the build.
import { join, resolve } from 'node:path';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
const HERE = fileURLToPath(new URL('.', import.meta.url));
const REPO = process.env.VIEWER_DIR; const CONTENT = process.env.CONTENT_DIR; const PLACES = (process.env.PLACES ?? process.env.PLACE ?? 'cluj-napoca,floresti').split(',').map((x) => x.trim()).filter(Boolean);
if (!REPO || !existsSync(join(REPO, 'apps/viewer/src'))) throw new Error('VIEWER_DIR must be the free viewer checkout');
if (!CONTENT || !existsSync(join(CONTENT, 'stories'))) throw new Error('CONTENT_DIR must hold stories/ and places/');
const { build } = await import(pathToFileURL(join(HERE, 'node_modules/vite/dist/node/index.js')).href);
const react = (await import(pathToFileURL(join(HERE, 'node_modules/@vitejs/plugin-react/dist/index.js')).href)).default;
const { WORKSPACE_ALIAS } = await import(pathToFileURL(join(REPO, 'apps/viewer/scripts/workspace-alias.ts')).href);
const APP = join(REPO, 'apps/viewer');
// the build's own settings only: no VITE_ variable of the shell that runs it (a deploy's hosts) goes into the engine
for (const k of Object.keys(process.env)) if (k.startsWith('VITE_')) delete process.env[k];
// the public build; the base map from the mirror of its styles when BASEMAP_BASE is given
process.env.VITE_PUBLIC = '1';
if (process.env.BASEMAP_BASE) process.env.VITE_BASEMAP_BASE = process.env.BASEMAP_BASE;
// the public build: the private pieces resolve to an empty module (the viewer's own switch)
const { privateSlots } = await import(pathToFileURL(join(APP, 'scripts/private-slots-plugin.ts')).href);
const json = (f: string) => JSON.parse(readFileSync(f, 'utf8'));

// the content: the places' published stories as written (only those of the viewer's list of published stories,
// apps/viewer/scripts/published-stories.json, or PUBLISHED: a draft never goes into the public engine; a missing or
// empty list stops the build), the places, every theme, every module the stories name. A story's `giant` field is left
// out of a public build.
const PUBLISHED_FILE = process.env.PUBLISHED ?? join(REPO, 'apps/viewer/scripts/published-stories.json');
if (!existsSync(PUBLISHED_FILE)) throw new Error(`the list of published stories is missing: ${PUBLISHED_FILE}`);
const publishedRaw = json(PUBLISHED_FILE).stories;
const PUBLISHED = new Set<string>(Array.isArray(publishedRaw) ? publishedRaw : Object.keys(publishedRaw ?? {}));
if (!PUBLISHED.size) throw new Error(`the list of published stories is empty: ${PUBLISHED_FILE}`);
const files = readdirSync(join(CONTENT, 'stories')).filter((f) => f.endsWith('.json') && PLACES.some((p) => f.includes(`-${p.split('-')[0]}`)));
const stories: Record<string, unknown> = {}; const mods = new Set<string>(); const themeIds = new Set<string>(); const left: string[] = [];
for (const f of files) { const s = json(join(CONTENT, 'stories', f)); if (!Array.isArray(s.steps) || !PLACES.includes(s.place)) continue; if (!PUBLISHED.has(s.id)) { left.push(s.id); continue; } delete s.giant; stories[s.id] = s; themeIds.add(s.theme); (s.modules ?? []).forEach((m: string) => mods.add(m)); for (const st of s.steps) { (st.modules ?? []).forEach((m: string) => mods.add(m)); if (st.theme) themeIds.add(st.theme); } }
const missing = [...PUBLISHED].filter((id) => !(id in stories) && PLACES.some((p) => id.endsWith(`-${p.split('-')[0]}`)));
console.log(`stories: ${Object.keys(stories).length} published${left.length ? `, ${left.length} left out (not published): ${left.join(', ')}` : ''}${missing.length ? `; published but not in CONTENT_DIR: ${missing.join(', ')}` : ''}`);
// the public cut of the content (CONTENT_DIR's apps/viewer/scripts/public-story-cut.ts, the public app's own): the
// places' sources marked `private: true`, the credits only they carry and the steps that stand on them
// (tools/public-export/example.json `storyEdits`) are left out, as in the public app; a content without it stops the build
const CUT_FILE = join(CONTENT, 'apps/viewer/scripts/public-story-cut.ts');
if (!existsSync(CUT_FILE)) throw new Error(`the content has no public cut: ${CUT_FILE}`);
const cut = await import(pathToFileURL(CUT_FILE).href);
const cutConfig = cut.readCutConfig(), cutContext = cut.repoContext(CONTENT);
for (const [id, s] of Object.entries(stories)) {
  const r = cut.cutStory(s, { ...cutContext, edit: cutConfig.storyEdits[id] });
  if (r.problems.length) throw new Error(`the public cut of ${id}: ${r.problems.join('; ')}`);
  stories[id] = r.story;
}
const themes: Record<string, unknown> = {};
const addTheme = (id: string) => { if (!id || themes[id]) return; const t = json(join(REPO, 'themes', id, 'theme.json')); themes[id] = t; if (t.extends) addTheme(t.extends); };
for (const t of readdirSync(join(REPO, 'themes'))) if (existsSync(join(REPO, 'themes', t, 'theme.json'))) addTheme(t);
const places = Object.fromEntries(PLACES.map((p) => [p, cut.cutPlace(json(join(CONTENT, 'places', p, 'place.json')))]));
// the relief from an own archive (TERRAIN_PMTILES, its credit in TERRAIN_CREDIT): the place's terrain then credits it first
const OWN_DEM = process.env.TERRAIN_PMTILES ?? '';
// the archive's last zoom plus one (each map tile a quarter of the archive's tile a zoom up)
for (const place of Object.values(places) as any[]) {
  if (OWN_DEM && place.sources?.terrain) place.sources.terrain.maxzoom = Number(process.env.TERRAIN_MAXZOOM ?? 13);
  if (OWN_DEM && place.sources?.terrain && process.env.TERRAIN_CREDIT) {
    const c = place.credits.terrain;
    place.credits.terrain = { ...c, text: `${process.env.TERRAIN_CREDIT} Elsewhere: ${c.text}`, short: { ro: (c.short?.ro ?? '').replace(/^Relief: /, 'Relief: Mapterhorn, '), en: (c.short?.en ?? '').replace(/^Terrain: /, 'Terrain: Mapterhorn, ') } };
  }
}
const ids = [...mods].sort();
const content = [
  ...ids.map((m, n) => `import m${n} from ${JSON.stringify(join(REPO, 'modules', m, 'index.ts'))};`),
  `export default { stories: ${JSON.stringify(stories)}, themes: ${JSON.stringify(themes)}, places: ${JSON.stringify(places)}, modules: { ${ids.map((m, n) => `${JSON.stringify(m)}: m${n}`).join(', ')} } };`,
].join('\n');

const VIRTUAL = 'virtual:scene-content', RESOLVED = '\0virtual:scene-content';
// the entry: the viewer's own scene host (a checkout without it is older than the shared package: the build stops)
const entry = join(REPO, 'packages/story-scene/src/scene/host.tsx');
if (!existsSync(entry)) throw new Error(`VIEWER_DIR has no packages/story-scene/src/scene/host.tsx: the scene engine is built from the viewer's package`);
// the viewer's npm imports are resolved from this folder (its node_modules), as if this build file had written them
const entryImporter = join(HERE, 'build.mts');
const plugin = {
  name: 'scene-content', enforce: 'pre' as const,
  resolveId(this: any, id: string, importer?: string, options?: object) {
    if (id === VIRTUAL) return RESOLVED;
    // the viewer's files import its npm packages, which live here
    if (importer && importer.startsWith(REPO) && /^[@a-z0-9]/i.test(id) && !Object.keys(WORKSPACE_ALIAS).some((a) => id === a || id.startsWith(`${a}/`)) && !id.startsWith('virtual:'))
      return this.resolve(id, entryImporter, { skipSelf: true }).then((r: any) => r ?? (process.env.DEBUG_RESOLVE ? (console.log('unresolved', id, 'from', importer), null) : null));
    return null;
  },
  load: (id: string) => (id === RESOLVED ? content : null),
  // the clip's music: the public build plays none (its tracks are on the dev server only); these examples serve the
  // tracks from their own music/ folder, so the video has its sound and its sound button, as the exported clips
  transform(code: string, id: string) {
    // the story's own play: the clip's frame is the map beside the story's panel (window.__storyFrame.left), with
    // nothing dimmed round it (the map stays whole under the panel)
    if (id.endsWith('/ui/ClipPreview.tsx')) {
      const swaps: [string, string][] = [
        ...(process.env.PROBE ? [['const tick = window.setInterval(() => setNow(clipTime.current), 250);', 'const w0 = window as any; w0.__loops = (w0.__loops ?? 0) + 1; const tick = window.setInterval(() => { w0.__ticks = (w0.__ticks ?? 0) + 1; w0.__ct = clipTime.current; setNow(clipTime.current); }, 250);'] as [string, string]] : []),
        ["const frame = playExportRect(size.w, size.h, fmt, platform === 'instagram' ? 'linkedin' : platform);",
         "const sf = (window as unknown as { __storyFrame?: { left: number } }).__storyFrame; const frame = sf ? (() => { const r = playExportRect(Math.max(320, size.w - sf.left), size.h, fmt, platform === 'instagram' ? 'linkedin' : platform); return { ...r, x: r.x + sf.left }; })() : playExportRect(size.w, size.h, fmt, platform === 'instagram' ? 'linkedin' : platform);"],
        ['if (f.x > 0) { g.fillRect(0, 0, f.x,', 'if (f.x > 0 && !(window as unknown as { __storyFrame?: unknown }).__storyFrame) { g.fillRect(0, 0, f.x,'],
        ['if (f.y > 0) { g.fillRect(f.x, 0, sw, f.y);', 'if (f.y > 0 && !(window as unknown as { __storyFrame?: unknown }).__storyFrame) { g.fillRect(f.x, 0, sw, f.y);'],
      ];
      let out = code;
      for (const [a, b] of swaps) { if (!out.includes(a)) throw new Error(`ClipPreview.tsx changed: "${a.slice(0, 50)}" not found`); out = out.replace(a, b); }
      return out;
    }
    // the story's play leaves out what its panel shows: the short lines (the step's text), the step's chart (in its
    // card), the step's legend, its scales (relief) and its sources (the page's layers and legend)
    if (id.endsWith('/ui/clip-overlay/draw-clip-frame.ts')) {
      const sf = '!(globalThis as { __storyFrame?: unknown }).__storyFrame';
      const swaps: [string, string][] = [
        ['if (short) { if (!f.ending) drawClipLine(', `if (short) { if (!f.ending && ${sf}) drawClipLine(`],
        ['if (chartNow && f.stepCards?.bare) cardBox = drawStepCard(', `if (chartNow && f.stepCards?.bare && ${sf}) cardBox = drawStepCard(`],
        ['if (step) drawStepLegend(', `if (step && ${sf}) drawStepLegend(`],
        ['const scale = f.scales !== false && !f.ending &&', `const scale = ${sf} && f.scales !== false && !f.ending &&`],
        ['    if (step?.key && !f.ending && !tourist && !periodSheet) drawStepKey(', `    if (step?.key && ${sf} && !f.ending && !tourist && !periodSheet) drawStepKey(`],
        ['  drawCards(g, w, h, format, shownCards,', `  if (!(${sf})) (shownCards as { source?: unknown }).source = null;\n  drawCards(g, w, h, format, shownCards,`],
      ];
      let out = code;
      for (const [x, y] of swaps) { if (!out.includes(x)) throw new Error(`draw-clip-frame.ts changed: "${x.slice(0, 50)}" not found`); out = out.replace(x, y); }
      return out;
    }
    // the map's relief sources read the own archive where it has data (src/dem.ts)
    if (OWN_DEM && id.endsWith('/map/contour-lines.ts')) {
      const a = "encoding: 'terrarium', maxzoom: Math.min(t.maxzoom ?? 14, 14), worker: true,";
      if (!code.includes(a)) throw new Error('contour-lines.ts changed: the contour source was not found');
      // the contours read their tiles on the page (where the archive answers), not in a worker
      return code.replace(a, a.replace('worker: true', 'worker: false'));
    }
    if (OWN_DEM && (id.endsWith('/map/style-layers.ts') || id.endsWith('/map/terrain-look.ts'))) {
      const own = "((globalThis as { __ownDem?: (u: string) => string }).__ownDem?.(src.url) ?? src.url)";
      const out = code.split("type: 'raster-dem', tiles: [src.url]").join(`type: 'raster-dem', tiles: [${own}]`)
        .split("encoding: 'terrarium', tileSize: 256, maxzoom: 15 }").join("encoding: 'terrarium', tileSize: 256, maxzoom: src.maxzoom ?? 15 }");
      if (out === code) throw new Error(`${id}: the relief sources were not found`);
      return out;
    }
    if (!id.endsWith('/ui/clip-music.ts')) return null;
    const out = code.replace('const music = PUBLIC ? undefined : track;', 'const music = track;').replace('`/__music/${encodeURIComponent(name)}`', '`music/${encodeURIComponent(name)}`');
    if (out === code || out.includes('/__music/')) throw new Error('clip-music.ts changed: the music switch was not found');
    return out;
  },
};
await build({
  root: APP, configFile: false, base: process.env.SCENE_BASE ?? './vendor/maplibre-story/scene/', publicDir: false, logLevel: 'warn', cacheDir: join(HERE, 'node_modules/.vite'),
  plugins: [plugin, privateSlots(null), react()],
  worker: { format: 'es', plugins: () => [plugin, privateSlots(null)] },
  envDir: HERE, envPrefix: 'VITE_',
  define: { 'process.env.NODE_ENV': JSON.stringify('production'), __OWN_DEM__: JSON.stringify(OWN_DEM) },
  resolve: { alias: { ...WORKSPACE_ALIAS, '@viewer': join(APP, 'src') }, dedupe: ['react', 'react-dom', 'three', '@react-three/fiber'] },
  build: {
    outDir: resolve(HERE, 'dist'), emptyOutDir: true, minify: true, sourcemap: false, target: 'es2022',
    lib: { entry, formats: ['es'], fileName: () => 'scene.js', cssFileName: 'scene' },
    rollupOptions: { output: { chunkFileNames: '[name]-[hash].js', assetFileNames: '[name]-[hash][extname]' } },
  },
});
// the workers (the trees' growth, grow-worker) are emitted under assets/ next to the engine, but the library build
// writes their URL from the site's root ("/assets/..."): made relative to the engine's own file, so they load wherever
// the engine is served (day 8's park: "Loading Worker ... blocked", a 404 page)
{
  const { readdirSync, readFileSync, writeFileSync } = await import('node:fs');
  const dist = resolve(HERE, 'dist');
  for (const f of readdirSync(dist).filter((x) => x.endsWith('.js'))) {
    const p = join(dist, f), s = readFileSync(p, 'utf8');
    const out = s.replace(/new URL\(\s*(\/\*[^*]*\*\/\s*)?"\/assets\//g, (_m, c = '') => `new URL(${c}"./assets/`);
    if (out !== s) writeFileSync(p, out);
  }
}
// the viewer's public files it reads at run time (fonts, textures), next to the engine (its base)
{ const { cpSync } = await import('node:fs'); for (const d of ['fonts', 'textures']) if (existsSync(join(APP, 'public', d))) cpSync(join(APP, 'public', d), resolve(HERE, 'dist', d), { recursive: true }); }
// the stylesheet under a fixed name, for the page's <link>
// the Orizont NOTICE travels with the built files (Apache-2.0 section 4(d))
{ const { copyFileSync } = await import('node:fs'); if (existsSync(join(REPO, 'NOTICE'))) copyFileSync(join(REPO, 'NOTICE'), resolve(HERE, 'dist', 'NOTICE-ORIZONT')); }
{ const { readdirSync: ls, copyFileSync } = await import('node:fs'); const out = resolve(HERE, 'dist'); const css = ls(out).find((f) => /^scene-.*\.css$/.test(f)); if (css) copyFileSync(join(out, css), join(out, 'scene.css')); }
// what the engine was built from: the package's scene files (their names and hashes, as read in VIEWER_DIR), checked by
// the viewer's parity gate (packages/story-scene/src/parity.test.ts) against its own package
{
  const { createHash } = await import('node:crypto'); const { readdirSync: ls, writeFileSync } = await import('node:fs');
  const dir = join(REPO, 'packages/story-scene/src/scene');
  const files = Object.fromEntries(ls(dir).filter((f) => /\.(ts|tsx)$/.test(f) && !/\.(test|d)\.tsx?$/.test(f)).sort().map((f) => [f, createHash('sha256').update(readFileSync(join(dir, f))).digest('hex')]));
  writeFileSync(resolve(HERE, 'dist', 'SOURCE.json'), `${JSON.stringify({ entry: 'packages/story-scene/src/scene/host.tsx', files }, null, 1)}\n`);
}
// the engine's types (dist/scene.d.ts), from the viewer's own (packages/story-scene/src/scene/host.d.ts): the interface
// as written there, the story typed as unknown (the engine's own data), with no import but maplibre-gl
{
  const { writeFileSync } = await import('node:fs');
  const src = readFileSync(join(REPO, 'packages/story-scene/src/scene/host.d.ts'), 'utf8');
  const first = "import type { Map as MLMap } from 'maplibre-gl';";
  const storyImport = /^import type \{ Story \} from '[^']+';\n/m;
  if (!src.includes(first) || !storyImport.test(src) || !src.includes('  story: Story;') || !src.includes('export function mountScene('))
    throw new Error('host.d.ts changed: the types of the engine were not found');
  const body = src.slice(src.indexOf(first)).replace(storyImport, '').replace('  story: Story;', '  /** The story as the engine reads it. */\n  story: unknown;');
  const imports = [...body.matchAll(/from '([^']+)'/g)].map((m) => m[1]);
  if (imports.some((m) => m !== 'maplibre-gl')) throw new Error(`host.d.ts imports ${imports.join(', ')}: the engine's types would not resolve`);
  writeFileSync(resolve(HERE, 'dist', 'scene.d.ts'), `// SPDX-FileCopyrightText: 2026 Alexa Cristina (MapTheClouds)\n// SPDX-License-Identifier: Apache-2.0\n// The types of the scene engine (scene.js): mountScene and the Scene it resolves to.\n${body}`);
}
console.log(`engine: ${Object.keys(stories).length} stories, ${ids.length} modules, ${Object.keys(themes).length} themes`);
