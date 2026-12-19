# BeforeBuild Terra Four V6.7 · Architectural Refinement

Interactive 3D real-estate proof of concept. Open `index.html` in a browser. All current geometry, shaders, CSS and JavaScript are embedded in this single file; no external CDN or API key is required.

## Safeguards
- Preserve the existing 4-floor / 8-unit model and its interactive walkthrough, doors, elevator, stairs, unit comparisons, finish options, and package tiers.
- Keep the four tiers **Klasik**, **Seçkin**, **Elit**, **Prestij**. All share the same baseline visual quality; higher tiers include more functionality, not higher rendering fidelity.
- The Parseller/Sinpaş/İstanbul Palace/Şile Yolu surroundings are a *fictional illustrative arrangement*, not a georeferenced reconstruction or Google Earth digital twin.
- Do not edit the independent Find a Spot / Uni Spot Final Project.

## Changes from V6.6
- Retained all existing building and interactive product features.
- Refined facade side cladding, window perimeter trims, terrace screening, roof elements.
- New architectural entrance canopy, bollards, paved entry and planters.
- Less mechanically symmetric tree canopy and richer car shape.
- Interior skirting, kitchen hardware, decorative ceiling light coves.
- Fixed default first-person apartment spawn to look into the living room rather than into a close wall.

## Verified
- Chromium headless CPU fallback rendered Prestij exterior and Elit living-room screenshot without JS page errors.
- `node --check` passes for embedded script.
- WebGL on physical GPUs, real reflection fidelity, FPS across devices, and commercial deployment are **not verified**.

## Next priority: true production-grade render
1. Migrate procedural geometry into **Three.js / Babylon.js** with controlled scene graph, using build tools and explicit dependency locking.
2. Import licensed PBR-ready GLB/GLTF architecture and correctly scaled furniture, with authored UVs, normal/roughness/metalness/AO maps.
3. Implement HDR environment lighting, physically correct lights, contact shadows, tone mapping and SSR or planar reflection only where justified; verify WebGL2/WebGPU availability and graceful fallback.
4. Replace imaginary urban layout with survey- or GIS-backed road and building geometry before making real-location claims. Do not scrape or redistribute Google Maps/Earth textures or buildings.
5. Optimize geometry with LOD, instancing, compressed meshes and texture budgets before sacrificing rendering resolution.
6. Test desktop Chrome/Edge, Android Chrome, and physical iPhone Safari; capture FPS, load time, memory and navigation errors.
7. Deploy only after human review of geometry and claims. Provide a real production URL after deployment is confirmed.

## Suggested local preview
`python -m http.server 8080` then visit `http://localhost:8080`.

This ZIP is GitHub-ready but has **not** been uploaded to the user's GitHub account or processed by a connected Codex agent.
