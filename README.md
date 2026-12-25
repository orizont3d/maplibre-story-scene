# maplibre-story-scene

The optional scene engine for [maplibre-story](https://github.com/orizont3d/maplibre-story): relief, light and sky by
the hour, night, 3D trees, charts, transitions between steps and an ending on a globe, on a MapLibre GL JS map. A story
that needs only camera, text and layers does not need it.

## Install

```sh
npm install @orizont3d/maplibre-story-scene maplibre-gl
```

`maplibre-gl` (5 or 6) is a peer dependency. The package is ESM only, with its types (`dist/scene.d.ts`: `mountScene`
and the `Scene` it resolves to); import `@orizont3d/maplibre-story-scene/scene.css` once with it.

## Usage

```js
import { mountScene } from "@orizont3d/maplibre-story-scene";
import "@orizont3d/maplibre-story-scene/scene.css";

const scene = await mountScene(document.getElementById("map"), { id: "cluj-napoca/01-copacii-cluj", lang: "en" });
scene.scroll(progress, step, share); // the reading: the scroll drives the camera and the step's effects
scene.video(true, 0);                // the story as its clip, from the first step
scene.destroy();                     // when the page goes
```

The 30 stories of [maplibre-story-examples](https://github.com/orizont3d/maplibre-story-examples) use it.

## API

- `mountScene(container, { id, lang })` or `mountScene(container, { story, lang })`: mounts the map in `container` and resolves with the scene. `id` names one of the stories the build carries; `story` is a story object. Without either it throws.
- The scene it returns: `map` (the MapLibre map), `story`, `scroll(progress, step, share)`, `video(on, step)`, `on(listener)` (returns a function that removes the listener) and `destroy()`. The other members (`show`, `run`, `charts`, `notes`, `fill`, `epoch`, `buildings`, `pitches`) serve the examples' page and may change before 1.0.
- No TypeScript declarations are shipped yet.

## Browser support

Recent Chrome, Edge, Firefox and Safari, desktop and mobile, with WebGL 2 (MapLibre GL JS 5 and 6 need it) and ES2022 modules. The build is large (about 20 MB with its fonts and images): load it only on pages that use it.

## What it is

The host that mounts the map, follows the page's scroll and draws the clip's charts and cards over it is the Orizont
viewer's own `packages/story-scene/src/scene/` (about 720 lines), the same files its app opens a day with; this
repository keeps only the build (`build.mts`, which stops on a checkout without them, and writes `dist/SOURCE.json`: the
names and hashes of the files it was built from). Everything else (the relief, the light, the trees, the effects, the
places and their themes) comes from the Orizont engine at build time too, so the build is large (about
20 MB with its fonts and images) and knows the places it was built with (today Cluj-Napoca and Florești).

## Build

```sh
npm ci
VIEWER_DIR=<a checkout of orizont> CONTENT_DIR=<its content> npm run build   # -> dist/
```

Only the published stories go in: those of the viewer's `apps/viewer/scripts/published-stories.json` (or a list given as
`PUBLISHED=<file>`); a missing or empty list stops the build, and the build prints the stories it left out. A story's
`giant` field is not carried. The content's public cut (`apps/viewer/scripts/public-story-cut.ts` in `CONTENT_DIR`)
leaves out a place's sources marked `private: true`, the credits only they carry and the steps that stand on them, as
the public app does; a content without it stops the build.

After the build, `NOTES=<note detector> CLEAN_RULES=<content rules> node clean-dist.mjs` takes the content's working
notes and the bundler's region comments (they name the build machine's paths) out of `dist/`; both modules are kept
outside the repository, and the script stops without them.

Optional, at build time: `BASEMAP_BASE` (a mirror of the OpenFreeMap styles, else OpenFreeMap itself),
`TERRAIN_PMTILES` and `TERRAIN_CREDIT` (an own relief archive, else the open Terrarium tiles). Without them the build
uses only the public services, with their own terms and limits.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Changes to the scene itself go to the Orizont engine; this repository keeps the build. Please follow the [code of conduct](CODE_OF_CONDUCT.md); report security issues as in [SECURITY.md](SECURITY.md).

## License

Apache-2.0, see [LICENSE](LICENSE) and [NOTICE](NOTICE). The build includes the Orizont engine (Apache-2.0, its NOTICE
copied to `dist/NOTICE-ORIZONT`) and the packages, fonts and images listed in [THIRD_PARTY.md](THIRD_PARTY.md).
