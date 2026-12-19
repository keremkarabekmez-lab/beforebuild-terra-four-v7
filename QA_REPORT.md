# QA Report

## Status

This report records runtime evidence for the implementation. It does not claim physical-device measurements.

## Completed

- Preserved `index.html` as the active application and kept `BeforeBuild_V68_BACKUP.html` unchanged.
- Added a Three.js 0.181.2 rendering layer with ACES Filmic tone mapping, sRGB output, PBR materials, shadow mapping, environment lighting and a reflector surface.
- Added visible scene loading feedback and automatic Three.js context-loss fallback.
- Preserved the existing custom WebGL/CPU fallback and package, navigation, floor, apartment, elevator, stair and sunlight controls.
- Added a Vite production build.
- Added geometry export verification for exterior, apartment, hallway, stair, elevator and street scenes.
- Updated the Blender workflow documentation.

## Runtime validation

- Vite production build: passed.
- Smoke test suite: passed.
- Dependency audit: 0 vulnerabilities after the Vite update.
- Geometry export `node export.cjs`: passed for the 7 exported mode sets.
- Browser smoke page: loaded through the local Playwright MCP session.
- Runtime screenshot: `docs/beforebuild-v7-runtime.png` captured at 1440×900 in Chromium.
- Browser console: no application JavaScript errors observed after adding the data favicon.
- Three.js status label: active in the loaded page.

## Partial

- Actual PBR conversion of the original procedural vertex scene is present, but geometry is still based on the preserved V6.8 scene rather than licensed GLB assets.
- Planar reflector support is implemented as a Three.js surface, but not yet validated against all glass and mirror surfaces on GPU hardware.
- HDRI assets are not bundled; environment lighting currently uses a procedural RoomEnvironment.
- Mobile and desktop frame rates are not measured.

## Unverified

- Physical desktop/mobile FPS
- Physical-device input and collision testing
- Blender GLB/glTF asset pipeline
- External asset licensing review
- Real geographic accuracy

## Geometry export output

`node export.cjs` produced finite geometry and bin outputs for:

- `ext`
- `int`
- `stairs`
- `hall`
- `lift`
- `street`
- `top`
