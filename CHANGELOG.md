# Changelog

All notable changes to this project are documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-12-25

First public release.

### Added

- `mountScene(container, { id | story, lang })`, the scene engine for map stories on MapLibre GL JS (relief, light and sky by the hour, night, 3D trees, charts, transitions between steps and an ending on a globe), built from the Orizont engine, with the published stories of maplibre-story-examples.
- Types: `dist/scene.d.ts` (`mountScene`, `Scene`), named in `types` and in the export.
- The build takes no `VITE_` variable from the shell that runs it: only `BASEMAP_BASE`, `TERRAIN_PMTILES` and `TERRAIN_CREDIT` choose other hosts; without them the engine uses the public services only.

[0.1.0]: https://github.com/orizont3d/maplibre-story-scene/releases/tag/v0.1.0
