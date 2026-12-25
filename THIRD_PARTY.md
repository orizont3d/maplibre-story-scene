# Third-party material in the scene engine (`dist/`)

The scene engine (`@orizont3d/maplibre-story-scene`) is optional for `@orizont3d/maplibre-story`, which includes no third-party code.
The engine bundles the packages below, the fonts and images listed after them, and code adapted inside its viewer sources (last section).

## Bundled packages

| Package | Version | License |
|---|---|---|
| 3d-tiles-renderer | 0.5.4 | Apache-2.0 |
| 3d-tiles-renderer > @mapbox/vector-tile | 2.0.5 | BSD-3-Clause |
| 3d-tiles-renderer > pbf | 4.0.2 | BSD-3-Clause |
| @babel/runtime | 7.29.10 | MIT |
| @dimforge/rapier3d-compat | 0.12.0 | Apache-2.0 |
| @mapbox/jsonlint-lines-primitives | 2.0.3 | MIT |
| @mapbox/point-geometry | 1.1.0 | ISC |
| @mapbox/tiny-sdf | 2.3.0 | BSD-2-Clause |
| @mapbox/unitbezier | 1.0.0 | BSD-2-Clause |
| @mapbox/vector-tile | 3.0.0 | BSD-3-Clause |
| @maplibre/geojson-vt | 6.1.2 | ISC |
| @maplibre/maplibre-gl-style-spec | 26.4.4 | ISC |
| @maplibre/mlt | 1.3.0 | (MIT OR Apache-2.0) |
| @maplibre/vt-pbf | 4.3.2 | MIT |
| @mediapipe/tasks-vision | 0.10.17 | Apache-2.0 |
| @monogrid/gainmap-js | 3.7.2 | MIT |
| @pmndrs/vanilla | 1.25.0 | MIT |
| @react-three/drei | 10.7.7 | MIT |
| @react-three/drei > three-mesh-bvh | 0.8.3 | MIT |
| @react-three/drei > zustand | 5.0.16 | MIT |
| @react-three/fiber | 9.8.2 | MIT |
| @react-three/fiber > zustand | 5.0.16 | MIT |
| @react-three/postprocessing | 3.0.4 | MIT |
| @react-three/postprocessing > maath | 0.6.0 | MIT |
| @tweenjs/tween.js | 23.1.3 | MIT |
| @types/dom-mediacapture-transform | 0.1.12 | MIT |
| @types/dom-webcodecs | 0.1.13 | MIT |
| @types/draco3d | 1.4.10 | MIT |
| @types/geojson | 7946.0.16 | MIT |
| @types/offscreencanvas | 2019.7.3 | MIT |
| @types/react | 19.3.0 | MIT |
| @types/react-dom | 19.3.0 | MIT |
| @types/react-reconciler | 0.28.9 | MIT |
| @types/stats.js | 0.17.4 | MIT |
| @types/three | 0.186.0 | MIT |
| @types/webxr | 0.5.24 | MIT |
| @use-gesture/core | 10.3.1 | MIT |
| @use-gesture/react | 10.3.1 | MIT |
| base64-js | 1.5.1 | MIT |
| bidi-js | 1.1.0 | MIT |
| buffer | 6.0.3 | MIT |
| camera-controls | 3.1.2 | MIT |
| cross-env | 7.0.3 | MIT |
| cross-spawn | 7.0.6 | MIT |
| csstype | 3.2.3 | MIT |
| detect-gpu | 5.0.70 | MIT |
| draco3d | 1.5.9 | Apache-2.0 |
| earcut | 3.2.4 | ISC |
| fflate | 0.8.3 | MIT |
| gl-matrix | 3.4.4 | MIT |
| glsl-noise | 0.0.0 | MIT |
| h3-js | 4.1.0 | Apache-2.0 |
| hls.js | 1.7.3 | Apache-2.0 |
| ieee754 | 1.2.1 | BSD-3-Clause |
| immediate | 3.0.6 | MIT |
| is-promise | 2.2.2 | MIT |
| isexe | 2.0.0 | ISC |
| its-fine | 2.1.1 | MIT |
| json-stringify-pretty-compact | 4.0.0 | MIT |
| kdbush | 4.1.0 | ISC |
| lie | 3.3.0 | MIT |
| lucide-react | 1.55.0 | ISC |
| maath | 0.10.8 | MIT |
| maplibre-contour | 0.1.1 | BSD-3-Clause |
| maplibre-gl | 6.13.0 | BSD-3-Clause |
| mediabunny | 1.61.0 | MPL-2.0 |
| meshline | 3.3.1 | MIT |
| meshoptimizer | 1.1.1 | MIT |
| minimist | 1.2.8 | MIT |
| murmurhash-js | 1.0.0 | MIT |
| n8ao | 1.10.3 | ISC |
| path-key | 3.1.1 | MIT |
| pbf | 5.1.2 | BSD-3-Clause |
| pmtiles | 4.5.0 | BSD-3-Clause |
| postprocessing | 6.39.5 | Zlib |
| potpack | 2.1.0 | ISC |
| promise-worker-transferable | 1.0.4 | Apache-2.0 |
| protocol-buffers-schema | 3.6.1 | MIT |
| qrcode-generator | 2.0.4 | MIT |
| quickselect | 3.0.0 | ISC |
| react | 19.3.0 | MIT |
| react-dom | 19.3.0 | MIT |
| react-use-measure | 2.1.7 | MIT |
| require-from-string | 2.0.2 | MIT |
| resolve-protobuf-schema | 2.1.0 | MIT |
| satellite.js | 6.0.2 | MIT |
| scheduler | 0.28.0 | MIT |
| shebang-command | 2.0.0 | MIT |
| shebang-regex | 3.0.0 | MIT |
| stats-gl | 2.4.2 | MIT |
| stats-gl > three | 0.170.0 | MIT |
| stats.js | 0.17.0 | MIT |
| suncalc | 2.1.1 | BSD-2-Clause |
| suspend-react | 0.1.3 | MIT |
| three | 0.186.1 | MIT |
| three-stdlib | 2.36.1 | MIT |
| three-stdlib > fflate | 0.6.11 | MIT |
| three-stdlib > potpack | 1.0.2 | ISC |
| tinyqueue | 3.0.0 | ISC |
| troika-three-text | 0.52.5 | MIT |
| troika-three-utils | 0.52.5 | MIT |
| troika-worker-utils | 0.52.0 | MIT |
| tunnel-rat | 0.1.2 | MIT |
| tunnel-rat > zustand | 4.5.7 | MIT |
| use-sync-external-store | 1.7.0 | MIT |
| utility-types | 3.11.0 | MIT |
| webgl-constants | 1.1.1 | MIT |
| webgl-sdf-generator | 1.1.1 | MIT |
| which | 2.0.2 | ISC |

`mediabunny` (MPL-2.0): unchanged; its source is at https://github.com/Vanilagy/mediabunny.

## Fonts (SIL Open Font License 1.1)

Inter (The Inter Project Authors), Cormorant and Cormorant SC (The Cormorant Project Authors), Libre Caslon Text (The Libre Caslon Text Project Authors), Old Standard TT (The Old Standard Project Authors), EB Garamond (The EB Garamond Project Authors), Gelasio (The Gelasio Project Authors), Caveat (The Caveat Project Authors). Each font folder in `dist/scene/fonts/` keeps its license file.

## Images

- `textures/earth-day.jpg`, `earth-clouds.jpg`, `day.jpg` and the night images: NASA Visible Earth and NASA Earth Observatory (Blue Marble, Black Marble 2016), NASA imagery use guidelines.
- Star map: NASA/Goddard Space Flight Center Scientific Visualization Studio (Deep Star Maps, 2014).
- `earth-water.png`: Made with Natural Earth (public domain).

## Code adapted in the viewer sources

The engine is built from the viewer of the Orizont project; that code's own credits follow, as written there.

### mrdoob/slop-newyork

https://github.com/mrdoob/slop-newyork (read at commit 536a907c605964421563f12f15c5e00d735fc94f). His source is TSL on
three.js WebGPURenderer; ours is GLSL and TypeScript written for this project's layers, with his formulas and numbers
kept. Marked "Third-party code: see THIRD_PARTY.md" or "after slop-newyork (MIT)" in:

- `apps/viewer/src/core/facade-shader.ts`, `apps/viewer/src/three/volumes-layer.ts` (the `md*` parts), `apps/viewer/src/three/roof-layer.ts`:
  the facade look (`fx.facadeShader`) after `js/tsl-materials.js` (lineAA, gridLine, noise2D, facadeCell,
  createPreWarBuildingMaterial, createCurtainWallMaterial) and `js/buildings.js` (the five facade styles and the rule
  that picks one).
- `apps/viewer/src/three/pattern-glsl.ts` (filteredPulse), `apps/viewer/src/three/city-shaders.ts` (whole bays, corner piers),
  `apps/viewer/src/three/walls.ts` (party walls), `apps/viewer/src/core/street-surface.ts` (line widening, dashes as a box filter),
  `apps/viewer/src/core/film-grade.ts` and `apps/viewer/src/core/grade.ts` (the color chain and his three camera looks, after
  `js/post-processing.js`), `apps/viewer/src/core/lean-water.ts`.
- The flood story (`stories/26-ape-cluj.json`, theme `realism-max-cluj`): the water drawn inside the official flood extent is this
  project's mirror (`apps/viewer/src/three/water-mirror.ts`) with the wave field of `apps/viewer/src/three/lean-water.ts` (after the water
  of slop-newyork) scaled to zero there, so no wave of his shows inside the extent; the river outside it, the
  facades and the light of that story are the parts listed above. No three.js example code was added for it.
- `fx.floodWater` (`apps/viewer/src/core/flood-water.ts`, behind a feature flag): inside the extent the same wave
  field at a small share (`waves`, 0.2 by default); it bends the reflection and the glint, never the depth class color.
- `themes/realism-facades`, `themes/realism-facades-noapte`: the sky, hemisphere and fog colors of his time presets
  (`js/lighting.js`).
- `apps/viewer/src/core/realism-max.ts`, `apps/viewer/src/three/realism-max-glsl.ts` and their use in `apps/viewer/src/three/volumes-layer.ts`
  and `apps/viewer/src/three/street-surface-layer.ts` (`fx.realismMax`, the `rm*` parts): the relief from screen derivatives
  (bumpNormal and the masonry's heights), the puddle field and the wetness masks (roadPuddleField, roadWetMasks), the
  sealed cracks (roadTarSnakes, voronoiBorder), the oil drips and the gum, after `js/tsl-materials.js`.
- `apps/viewer/src/core/realism-light.ts`, `apps/viewer/src/core/sun-cascades.ts`, `apps/viewer/src/three/realism-light-glsl.ts`,
  `apps/viewer/src/three/realism-light-layer.ts`, `apps/viewer/src/map/realism-light.ts` and their use in `apps/viewer/src/three/volumes-layer.ts`,
  `roof-layer.ts`, `maquette-layer.ts`, `paving-layer.ts`, `street-surface-layer.ts`, `fog-slices.ts` and
  `apps/viewer/src/map/atmosphere.ts` (`fx.realismLight`, the `rl*` parts): the light after `js/lighting.js`: his four time
  presets (mixed here by the real Sun's elevation), the hemisphere light with its warm ground bounce, the physical sky
  (three.js `Sky`) baked into an environment, the aerial haze's formula and color, the two shadow cascades and their
  normal bias, the windows' interior glow. The Sun's position, the cloud cover and the wet ground stay this project's data.
- `apps/viewer/src/core/chase-camera.ts` and its use in `apps/viewer/src/core/follow.ts` (`follow.chase`) and `apps/viewer/src/core/step-fov.ts`
  (the street scene; read on 24 Nov 2026): the chase camera after `js/cameras.js`: his two follow presets
  ('chase': behind and above, looking past the vehicle; 'action': low, behind and to the side, with their distances and
  fields of view 56 and 60), the field of view widening with the speed (SPEED_FOV 0.35 degrees per m/s, at most 14, on
  a speed eased at rate 3 per second) and the camera eased in the followed vehicle's own frame (rate 8.5 per second,
  never under 0.55 m). Ours: it is a pure function of the step's time (the easing run at a fixed 1 / 60 s from the
  step's start), handed to MapLibre as a center, zoom, bearing and pitch, the pitch held at 84 degrees.
- `apps/viewer/src/three/vehicle-lights.ts` and its use in `apps/viewer/src/three/traffic-sumo-layer.ts` (`fx.trafficScenario.headlights`;
  read on 24 Nov 2026): the vehicles' low beams after `js/vehicle-lights.js`: his HEADLIGHTS numbers (the color
  0xfff8ec, the cone 0.14 rad with a 0.85 penumbra, the pitch 0.145, the toe-out 0.005, the reach 36 m, decay 2), the
  pool handed to the vehicles nearest the camera (headlightDistance) and the beams' strength by the time of day
  (headlightBeamScale). Ours: no SpotLight and no lighting pass; the cone, penumbra and distance falloff are evaluated
  per fragment on a flat road in GLSL, the brake lights come from each vehicle's own simulated track, and the streak on
  wet asphalt is this project's (`apps/viewer/src/core/wet-streets.ts`).

No data, texture or model of his is used; the buildings, streets and trees drawn are this project's own sources.

```
MIT License

Copyright (c) 2026 Mr.doob

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### ektogamat/threejs-conference (Threejs-Punk)

https://github.com/ektogamat/threejs-conference (read at commit 8cc20593b2270e2ce832e7b7b44356705daddec4), by Anderson
Mancini and Sunag. Their source is TSL on three.js WebGPURenderer; ours is GLSL and TypeScript written for this
project's layers (and a TSL twin of the flood surface). Marked "after ... Threejs-Punk (MIT)" in:

- `apps/viewer/src/core/flood-water.ts`, `apps/viewer/src/three/water-mirror.ts` (`FLOOD_SURFACE_GLSL`), `apps/viewer/src/three/flood-water-tsl.ts`
  (`fx.floodWater`): the reflection written as ADDED light at a low strength instead of a mirror or an
  environment map, after `docs/techniques/wet-ground.md` and `src/world/ground/createGround.js` (the planar reflection
  sampled into the emissive at `uReflectionStrength` 0.08, "a hint of neon, not a chrome floor"); 0.08 is this
  effect's reflection seen from above (`reflectBase`). Here the light is a screen blend with a cap, and the texture
  is this project's own mirrored sky, not a mirrored scene.
- `apps/viewer/src/core/flood-water.ts` (`FLOOD_TIERS`) and `apps/viewer/src/three/reflection-layer.ts` (the mirror's frame skip): the
  two performance knobs of the same technique, the mirror's resolution scale and `groundReflectionFrameSkip`
  (`src/platform/performanceProfile.js`). The half-resolution target itself was already this project's (7 Nov).
- Already in the code before the flood surface, with the same credit in their comments: `apps/viewer/src/core/tone.ts` and
  `apps/viewer/src/core/grade.ts` (`suppressGreen`, after `src/post/look/cyberpunkLook.js`), `apps/viewer/src/core/lens-drops.ts` (after
  `src/tsl/rainGlass.js`), `apps/viewer/src/core/wet-streets.ts` (the "Wet surfaces" note).

Not taken: the rain ripples (`src/tsl/rainRipples.js`), the wet PBR textures, the oblique-clipped mirror camera. No
texture, model or data of theirs is used.

Also, Marked "after Anderson Mancini's wet ground" in `apps/viewer/src/three/vehicle-lights.ts` (`wetMirror`, the `uMirror`
factor of the streaks): how a reflection is mixed with the ground's roughness in
`src/world/ground/createGround.js`: the reflection is added as light, times the wetness (1 - roughness), the roughness
scaled by his roughnessScale 0.55. Here the roughness is read per fragment from the asphalt's own wetness masks
(`apps/viewer/src/three/realism-max-glsl.ts`), so a streak is glossy over a pool and dull beside it. Not taken: his planar reflection pass, his textures, the rain ripples and drops, the
grade. The streak itself is this project's (`apps/viewer/src/core/wet-streets.ts`); the wetness is a look, not the weather.

```
MIT License

Copyright (c) 2026 Anderson Mancini and Sunag

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### dgreenheck/tidewater

https://github.com/dgreenheck/tidewater (read at commit 4811ba48d795197de5621985f404e765c0b7c0ef). His source is WGSL on
his own WebGPU engine and reads baked grime maps; ours is GLSL on a value noise. Marked "after dgreenheck/tidewater
(MIT)" in `apps/viewer/src/three/realism-max-glsl.ts` (rmSplash, rmSplashColour) and `apps/viewer/src/three/volumes-layer.ts`: the
splash-back band at the foot of a wall (its height, its darkening and its green, after
`src/world/village/VillageMaterials.js`) and the idea of the rain streaks down a wall. No texture, model or sound of his
is used.

```
MIT License

Copyright (c) 2026 DRG Software Solutions LLC

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### mrdoob/three.js (examples)

https://github.com/mrdoob/three.js, `examples/jsm/objects/Reflector.js` (the `webgl_mirror` example). MIT License,
Copyright (c) 2010-2026 three.js authors. Marked "after three.js's Reflector" in `apps/viewer/src/three/wet-reflection.ts`, the
`prerender` of `apps/viewer/src/three/traffic-sumo-layer.ts` and `mirrorLight` in `apps/viewer/src/three/street-surface-layer.ts` (day
24, the street scene): its method, a planar reflection (the scene drawn again from the view mirrored about the mirror's
plane into a target, sampled by the mirror's surface at each fragment's place on the screen). The class itself is not
used: a MapLibre custom layer has one projection matrix and no three.js camera of its kind. Here only the light meshes
are mirrored (about the road), and the wet asphalt adds them times its wetness.

### boytchev/tsl-textures

https://github.com/boytchev/tsl-textures (read at commit a7d5da1bb69a27df1f0d9f47cbe428e79d13a1c6). His source is TSL
on a 3D Perlin noise; ours is GLSL on a 2D value noise. Marked "after boytchev/tsl-textures (MIT)" in
`apps/viewer/src/three/realism-max-glsl.ts` (rmPlaster) and `apps/viewer/src/core/realism-max.ts` (plasterHeight): the plaster's grain
as a height of |noise| ^ density, after `src/concrete.js`.

```
MIT License

Copyright (c) 2024 Pavel Boytchev

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### satellite.js

https://github.com/shashwatak/satellite-js, MIT license, version 6.0.2 (a dependency of the app, `apps/viewer/package.json`). SGP4 / SDP4
propagation of two-line elements, used by `apps/viewer/src/core/live-satellites.ts` (the live satellites of the
global view) and by the sky dialog of the full application. The orbital elements come from CelesTrak (credit "Orbital data: CelesTrak").

### d3/d3-geo

https://github.com/d3/d3-geo (read on 18 November 2026, branch `main`). Two forward formulas, with their coefficients,
are ported to TypeScript in `packages/core/src/projection-morph.ts`, marked "after d3-geo (ISC, Mike Bostock)", and a third
with the burst of 22 November:

- `equalEarthRaw` (`src/projection/equalEarth.js`): the Equal Earth projection of Šavrič, Patterson and Jenny (2018),
  International Journal of Geographical Information Science 33(3), 454-465, doi:10.1080/13658816.2018.1504949.
- `naturalEarth1Raw` (`src/projection/naturalEarth1.js`): the Natural Earth projection (Tom Patterson; the polynomial
  of Šavrič, Jenny, Patterson, Petrovič and Hurni, 2011, Cartography and Geographic Information Science 38(4), 363-372).

- `conicEquidistantRaw` (`src/projection/conicEquidistant.js`, d3-geo 3.1.1 from npm, read on 22 November 2026): the
  equidistant conic projection, with d3-geo's default standard parallels (the equator and 60 N).

Only the forward functions are taken; the inverses, the projection pipeline (clipping, resampling, fitting) and
the transitions are not used. Each is scaled here as a whole so its equator is 2 pi long. The morph between
projections (a linear blend of the two projected positions of each point, eased), the choice between a morph and a
dissolve, the orthographic and vertical perspective views with the far side held on the limb, the Cassini projection
(the transverse plate carrée, from its published formula), the graticule and the drawing (`apps/viewer/src/ui/clip-overlay/projection-morph-draw.ts`) are this
project's own code. The land drawn is Natural Earth 1:110m land (public domain), not part of d3-geo: `geojson/ne_110m_land.geojson`
of github.com/nvkelso/natural-earth-vector (`master`), turned into `apps/viewer/src/core/world-land-110m.json` by `tools/world-land.py` on
18 November 2026; checked identical on 22 November 2026 (the repository's VERSION then: 5.2.0-pre).

```
Copyright 2010-2026 Mike Bostock

Permission to use, copy, modify, and/or distribute this software for any purpose
with or without fee is hereby granted, provided that the above copyright notice
and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND
FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS
OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER
TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF
THIS SOFTWARE.
```

### mapbox/webgl-wind

https://github.com/mapbox/webgl-wind (by Volodymyr Agafonkin; its `LICENSE` read on the `master` branch on 20 Nov 2026).
Its demo keeps a wind field as a PNG (the eastward component u in the red channel, the northward component v in the
green one, 8 bits each) with a JSON beside it (`uMin`, `uMax`, `vMin`, `vMax`), scales a byte back as
`min + byte / 255 x (max - min)`, and interpolates by hand between the four neighboring pixels. Marked "mapbox/webgl-wind
(ISC)" in `apps/viewer/src/core/wind-grid.ts` and `pipeline/sources/wind_grid.py` (`fx.windFlow.grid`): that file format, the
scaling formula and the bilinear lookup are kept. The code is this project's own and runs on the CPU (reading the
PNG, the lattice in lon / lat, the mask of the points without a value, the particles and their strokes); none of the
library's shaders or JavaScript is copied there, and none of its data is used.

The CODE is taken too, through the author's own 2022 "Windy Sky" map (windy-sky/js/wind-gl.js): `apps/viewer/src/map/windgl-layer.ts` carries the particle state textures, the update, draw and screen shaders and the rampColors and numbers, adapted to a MapLibre custom layer (the trails on the grid's box, the clip's clock, the festivals' carried light). Credited on the story's sources as "WebGL Wind (Agafonkin, ISC)".

```
ISC License

Copyright (c) 2016, Mapbox

Permission to use, copy, modify, and/or distribute this software for any purpose
with or without fee is hereby granted, provided that the above copyright notice
and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND
FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS
OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER
TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF
THIS SOFTWARE.
```

### bertt/3dtilesrenderer-styling-plugin (3D Tiles styling, adapted)

https://github.com/bertt/3dtilesrenderer-styling-plugin, MIT License. `apps/viewer/src/core/tiles-style.ts` adapts its
evaluation of a Cesium 3D Tiles style (`color.conditions`: the first condition that holds, `${prop}` and
`${feature['prop']}`, the color forms) to the per-point properties of .pnts batch tables, with an evaluator of its own in
place of `Function`. The particle map's recolor by data source is that style.

    MIT License

    Copyright (c) 2026 Bert Temme

    Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated
    documentation files (the "Software"), to deal in the Software without restriction, including without limitation the
    rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit
    persons to whom the Software is furnished to do so, subject to the following conditions:

    The above copyright notice and this permission notice shall be included in all copies or substantial portions of the
    Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE
    WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
    COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
    OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

### Potree (Eye-Dome Lighting, adapted)

https://github.com/potree/potree, BSD 2-Clause License. `apps/viewer/src/three/tiles-gl/edl.ts` adapts the Eye-Dome Lighting
of Potree's `src/materials/shaders/edl.fs` (itself adapted from Christian Boucheny's EDL in CloudCompare's qEDL plugin): the
log2 of the depth, 8 neighbors at a radius in pixels, the color times exp(-response x 300 x strength). Written again for the
map's shared renderer (depth from a depth texture, a full-screen pass that writes the depth back); the point budget, the
adaptive size and the color modes of `point-look.ts` follow Potree's behaviors, in our own code. The notice Potree asks for:

    Copyright (c) 2011-2020, Markus Schuetz
    All rights reserved.

    Redistribution and use in source and binary forms, with or without modification, are permitted provided that the
    following conditions are met:
    1. Redistributions of source code must retain the above copyright notice, this list of conditions and the following
       disclaimer.
    2. Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following
       disclaimer in the documentation and/or other materials provided with the distribution.

    THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES,
    INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
    DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,
    SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
    SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY,
    WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
    OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

### simondevyoutube/Quick_Grass (SimonDev)

https://github.com/simondevyoutube/Quick_Grass (license read at commit 6b56164272f213e353a4045d1439d071d5a968cd). The technique of the grass blades
(wind, ambient occlusion toward the foot) is written after SimonDev's Quick_Grass, marked "after SimonDev's Quick_Grass (MIT)" in
`apps/viewer/src/core/grass.ts`; the code is our own.

```
MIT License

Copyright (c) 2023 simondevyoutube

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### Domenicobrz/Threejs-in-practice (board textures)

`apps/viewer/public/textures/lowpoly/lowpoly-layers.jpg` and the legend swatches in `apps/viewer/src/ui/lowpoly-swatches.ts` (dirt2,
sand, grass, dirt, stone, water) come from "Three.js in practice" by Domenico Bruzzese (Irradiance),
https://github.com/Domenicobrz/Threejs-in-practice, used earlier in a hexagon map by the same author (2023).

```
MIT License

Copyright (c) 2022 Domenicobrz

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

### d3/d3-geo-projection

https://github.com/d3/d3-geo-projection, version 4.0.0 (the npm package, read on 22 November 2026), ISC, Mike Bostock
and contributors. Seven forward formulas are ported to TypeScript in `packages/core/src/projection-morph.ts`, each marked
with its d3 name:

- `geoVanDerGrintenRaw` (`src/vanDerGrinten.js`): the Van der Grinten projection (Alphons J. van der Grinten, 1904).
- `geoEckert3Raw` (`src/eckert3.js`) and `geoEckert5Raw` (`src/eckert5.js`): Eckert III and Eckert V (Max Eckert, 1906).
- `geoSinusoidalRaw` (`src/sinusoidal.js`): the sinusoidal projection.
- `geoMollweideRaw` (`src/mollweide.js`, with `mollweideBromleyTheta`'s iteration): the Mollweide projection
  (Carl B. Mollweide, 1805).
- `geoPolyconicRaw` (`src/polyconic.js`): the American polyconic projection (Ferdinand R. Hassler, about 1820).
- `geoRobinsonRaw` (`src/robinson.js`, with its table and interpolation): the Robinson projection
  (Arthur H. Robinson, 1963).

Only the forward functions are taken (no inverse, no projection pipeline, nothing of the package's interrupted or
polyhedral projections; the package is not a dependency). Changes: TypeScript; each map scaled as a whole so its
equator is 2 pi long; two square roots kept from a negative rounding error (Van der Grinten, Eckert III); the
Mollweide auxiliary angle taken exactly at the poles. The tests set each function against the package's own values on
five points (`apps/viewer/src/core/projection-burst.test.ts`). Authors and years after J. P. Snyder, "Map Projections: A
Working Manual" (USGS Professional Paper 1395, 1987).

```
Copyright 2013-2021 Mike Bostock

### Natural Earth, Shaded Relief Basic (raster)

https://www.naturalearthdata.com/downloads/50m-raster-data/50m-shaded-relief/ , "Shaded Relief Basic", 1:50m, version
2.0.0 (the file's own `SR_50M.VERSION.txt`): `SR_50M.tif` (10,800 x 5,400 px, grayscale, plate carrée, 58,401,016 bytes)
from `https://naciscdn.org/naturalearth/50m/raster/SR_50M.zip` (11,380,369 bytes), downloaded on 22 November 2026.
Public domain (Natural Earth's terms of use: no permission needed, credit appreciated: "Made with Natural Earth").
The relief is Natural Earth's (from downsampled SRTM Plus elevation data, the land only, a flat gray on the water).

What is done to it, by `pipeline/sources/world_relief.py` (the `world-relief` step; the raster itself is not in the
repository, the step is pointed at the unpacked file): resampled; recolored pixel by pixel into the topographic
sheet's palette (the gray's distance from the raster's flat gray, 206, becomes a share of sepia `#9a6b3e` on the dark
slopes and of a light paper tint on the lit ones, over the land's cream `#ebe1cb`; the water `#c9d6dc`, since 22 November
in the depth classes of the next section);
masked with Natural Earth 1:110m land (`apps/viewer/src/core/world-land-110m.json`, see d3/d3-geo above), not with the
raster's own 1:50m coast, so the tint's coast is the one the projection morph draws; written as
`data/world/relief-topo-4096.webp` (plate carrée, 4096 x 2048 px, the texture of the projection morph's mesh,
`apps/viewer/src/core/relief-mesh.ts`, `apps/viewer/src/ui/clip-overlay/relief-gl.ts`) and `data/world/relief-topo.pmtiles` (Web
Mercator raster tiles, WebP, 512 px, z0-3, the map's globe, `apps/viewer/src/map/world-relief.ts`). Nothing is added to the
relief, and no elevation is read from it. The mesh, its drawing and the map layer are this project's own code.

### Natural Earth, Ocean Bottom (raster)

https://www.naturalearthdata.com/downloads/50m-raster-data/50m-ocean-bottom/ , "Ocean Bottom", 1:50m: `OB_50M.tif`
(10,800 x 5,400 px, RGB, plate carrée, 175,037,424 bytes, the file dated 17 December 2010; the archive carries no
version file, so no version is recorded) from `https://naciscdn.org/naturalearth/50m/raster/OB_50M.zip` (50,875,258
bytes), downloaded on 22 November 2026. Public domain (Natural Earth's terms of use, as above).
The picture is Natural Earth's: the sea floor's shaded relief in blue tints, darker where deeper, one flat blue on
the land, the continental shelves, the lakes and the inland seas (the Caspian and the Black Sea among them).

What is done to it, by the same `world-relief` step (the raster itself is not in the repository): the water of the
two files above takes its color from it. The depth classes come from the picture's tint, not from soundings: no depth
in meters is read from it or implied. Its luminance (Rec. 709) is blurred by 0.5 degrees (the floor's hillshading
goes, the tint stays), cut at 170, 164 and 157 (the picture's flat blue is 174) into four classes, and each class
takes one gray-blue step of the sheet: `#c9d6dc` (the theme's water: the shelves and everything the picture shows
without depth), `#c4d4da`, `#bfd1d9`, `#bacfd7` (the deepest). The classes' edges are softened by under one pixel; the
classes stay discrete. The land (the 1:110m mask) is drawn over it unchanged. The classes, their cuts and their
shares of the water's area are in `data/world/manifest.json` (`relief.stats.ocean_*`).

### Fonts, environment light and photos of the food map

- Cormorant Garamond 600 (`apps/viewer/src/assets/fonts/cormorant-garamond-latin-600-normal.woff2`, `-latin-ext-`): The Cormorant
  Project Authors (Christian Thalmann), SIL Open Font License 1.1 (`apps/viewer/src/assets/fonts/CormorantGaramond-OFL.txt`).
  Fraunces 600 (Undercase Type) and EB Garamond: SIL Open Font License 1.1, as listed in `apps/viewer/src/assets/fonts/CREDITS.md`.
  Inter (Rasmus Andersson; 400, 600 and Light 300, latin and latin-ext): SIL Open Font License 1.1, in `apps/viewer/public/fonts/inter` and `public/fonts/Inter Light`; embedded in the chart images.
- Environment light `apps/viewer/public/textures/day23/comfy_cafe_2k.hdr`: "Comfy Café" by Sergej Majboroda, Poly Haven,
  CC0 1.0 (source level A). Used only for the reflections and the low ambient light of the plate, the table and the
  wall; never on the data's colors.
- The menu's photos, `apps/viewer/public/textures/day23/dishes/*.jpg` (Wikimedia Commons, source level A for the license and
  the author; photos, not data): sarmale "Sarmale Romania", Andrei, CC0 (not taken in Cluj-Napoca); papanași, Korinna,
  CC0; goulash "Goulash hungarian", RitaE, CC0; lángos "Langos Tuerkheim", Ordercrazy, CC0 (2014); mici "Mititei with
  bread at Expo2025 Romania Pavilion", 妖精書士, CC0 (Osaka); kürtőskalács, user "Cluj Napoca", CC BY 2.0 (attribution
  required: on the clip's end card); broscuța and găluște cu prune, Drejwen, CC BY 4.0 (attribution required: on the
  clip's end card). Each file's exact title and URL: `apps/viewer/public/textures/CREDITS.md`.

### Distorted Pixels (Yuri Artiukh, Codrops)

`apps/viewer/src/core/distorted-pixels.ts` and `apps/viewer/src/map/distorted-pixels-layer.ts` (the pixel-block passage) follow
the technique of "Distorted Pixels" by Yuri Artiukh (Codrops), https://github.com/akella/DistortedPixels: a 34 x 34 grid
of offsets read NEAREST, relaxed by 0.9 each frame, the image sampled at uv - 0.02 * offset. No file of it is copied;
the code here is its own, written after the technique. License (MIT), as in the repository's LICENSE (master):

```
MIT License

Copyright (c) 2009 - 2021 Codrops

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### Gelasio (font)

Gelasio by Eben Sorkin (Sorkin Type), Copyright 2022 The Gelasio Project Authors (https://github.com/SorkinType/Gelasio). SIL Open Font License 1.1; files and license in `apps/viewer/public/fonts/gelasio/` (from google/fonts, ofl/gelasio).

### Old Standard TT and Libre Caslon Text (fonts)

Old Standard TT (Regular, Italic, Bold) and Libre Caslon Text (Regular, Italic): SIL Open Font License 1.1; files, glyph ranges for the map (PBF) and the OFL text in `apps/viewer/public/fonts/Old Standard TT */` and `Libre Caslon Text */`. Checked for ș ț Ș Ț ă â î and the Hungarian letters before use.

### Google "G" mark on the "Sign in with Google" button

`apps/viewer/src/adopt/conturi/GoogleButton.tsx` draws Google's standard four-color "G" (four SVG paths) and follows
Google's "Sign in with Google" branding guidelines (https://developers.google.com/identity/branding-guidelines). The mark
is a trademark of Google LLC, used only on that button and as those guidelines allow; it is not under this repository's
license. No Google code or script is included: the button is plain HTML and CSS written here.

# Vendored code

Copied into this repository with its license file beside it.

- `apps/viewer/src/vendor/ez-tree/`: see `apps/viewer/src/vendor/ez-tree/LICENSE`
- `apps/viewer/src/vendor/h3-js/`: see `apps/viewer/src/vendor/h3-js/LICENSE`

# npm packages in the build

Runtime packages reachable from the dependencies of `apps/viewer/package.json` (development tools are not listed).

| Package | Version | License |
|---|---|---|
| `@babel/runtime` | 7.29.10 | MIT |
| `@mapbox/jsonlint-lines-primitives` | 2.0.3 | MIT |
| `@mapbox/point-geometry` | 1.1.0 | ISC |
| `@mapbox/tiny-sdf` | 2.3.0 | BSD-2-Clause |
| `@mapbox/unitbezier` | 1.0.0 | BSD-2-Clause |
| `@mapbox/vector-tile` | 3.0.0 | BSD-3-Clause |
| `@mapbox/vector-tile` | 2.0.5 | BSD-3-Clause |
| `@maplibre/geojson-vt` | 6.1.2 | ISC |
| `@maplibre/maplibre-gl-style-spec` | 26.4.4 | ISC |
| `@maplibre/mlt` | 1.3.0 | (MIT OR Apache-2.0) |
| `@maplibre/vt-pbf` | 4.3.2 | MIT |
| `@pmndrs/vanilla` | 1.25.0 | MIT |
| `@react-three/fiber` | 9.8.2 | MIT |
| `@types/dom-mediacapture-transform` | 0.1.12 | MIT |
| `@types/dom-webcodecs` | 0.1.13 | MIT |
| `@types/draco3d` | 1.4.10 | MIT |
| `@types/geojson` | 7946.0.16 | MIT |
| `@types/offscreencanvas` | 2019.7.3 | MIT |
| `@types/react` | 19.3.0 | MIT |
| `@types/react-reconciler` | 0.28.9 | MIT |
| `@types/webxr` | 0.5.24 | MIT |
| `3d-tiles-renderer` | 0.5.4 | Apache-2.0 |
| `base64-js` | 1.5.1 | MIT |
| `bidi-js` | 1.1.0 | MIT |
| `buffer` | 6.0.3 | MIT |
| `csstype` | 3.2.3 | MIT |
| `draco3d` | 1.5.9 | Apache-2.0 |
| `earcut` | 3.2.4 | ISC |
| `fflate` | 0.8.3 | MIT |
| `fflate` | 0.6.11 | MIT |
| `gl-matrix` | 3.4.4 | MIT |
| `glsl-noise` | 0.0.0 | MIT |
| `h3-js` | 4.1.0 | Apache-2.0 |
| `ieee754` | 1.2.1 | BSD-3-Clause |
| `its-fine` | 2.1.1 | MIT |
| `json-stringify-pretty-compact` | 4.0.0 | MIT |
| `kdbush` | 4.1.0 | ISC |
| `lucide-react` | 1.55.0 | ISC |
| `maplibre-contour` | 0.1.1 | BSD-3-Clause |
| `maplibre-gl` | 6.13.0 | BSD-3-Clause |
| `mediabunny` | 1.61.0 | MPL-2.0 |
| `meshline` | 3.3.1 | MIT |
| `minimist` | 1.2.8 | MIT |
| `murmurhash-js` | 1.0.0 | MIT |
| `pbf` | 4.0.2 | BSD-3-Clause |
| `pbf` | 5.1.2 | BSD-3-Clause |
| `pmtiles` | 4.5.0 | BSD-3-Clause |
| `postprocessing` | 6.39.5 | Zlib |
| `potpack` | 2.1.0 | ISC |
| `potpack` | 1.0.2 | ISC |
| `protocol-buffers-schema` | 3.6.1 | MIT |
| `qrcode-generator` | 2.0.4 | MIT |
| `quickselect` | 3.0.0 | ISC |
| `react` | 19.3.0 | MIT |
| `react-dom` | 19.3.0 | MIT |
| `react-use-measure` | 2.1.7 | MIT |
| `require-from-string` | 2.0.2 | MIT |
| `resolve-protobuf-schema` | 2.1.0 | MIT |
| `satellite.js` | 6.0.2 | MIT |
| `scheduler` | 0.28.0 | MIT |
| `suncalc` | 2.1.1 | BSD-2-Clause |
| `suspend-react` | 0.1.3 | MIT |
| `three` | 0.186.1 | MIT |
| `three-stdlib` | 2.36.1 | MIT |
| `tinyqueue` | 3.0.0 | ISC |
| `use-sync-external-store` | 1.7.0 | MIT |
| `zustand` | 5.0.16 | MIT |
| `zustand` | 3.7.2 | MIT |

