# Codex implementation brief — BeforeBuild V7.0 (based on V6.7)

You are improving an existing interactive 3D PropTech demo, not creating a new product from scratch.

Read `index.html` and `README.md` in full. Use `V6_6_BACKUP.html` for regression comparison. Keep the current site's interactions, business logic, floor/unit mappings, and all four tiers. In particular preserve the independent Find a Spot project unchanged.

**Problem**: The current procedural cube/ellipsoid renderer produces a stylized prototype appearance. Adding surface stripes and more polygons will not achieve photorealism. The user wants high-end architectural visualization comparable to professional interactive property tours.

**Implementation order**:
1. Refactor the monolithic file into source modules while maintaining functional parity; add automated smoke tests and screenshot regression checks.
2. Install and configure a maintained 3D engine (Three.js or Babylon.js). Use physically based rendering, ACES filmic tone mapping, proper color space, real directional/area light behavior and layered environment lighting.
3. Replace the demo building's overly simplistic facade materials and geometric repetitions with authored, dimensionally coherent architecture; use PBR assets with known licenses.
4. Replace trees, vehicles, furniture and interior fixtures with professionally modeled GLB assets and authored LOD. Prioritize salon, kitchen, entrance and exterior before incidental rooms.
5. Build a parcel-specific but clearly marked **illustrative** neighborhood composition: real road widths and building locations should only be claimed if provided by lawful GIS/cadastral sources. Sinpaş / İstanbul Palace references must not be falsely placed by guesswork.
6. Preserve first-person and orbit navigation with collision; preserve elevator, doors, stairs, day/night, solar slider and tier comparisons.
7. Keep the same high-quality shading in Klasik, Seçkin, Elit and Prestij; only features vary.
8. Add responsive mobile UI, testing, accessibility and performance instrumentation. Verify actual physical devices. Do not claim real-time reflections or photorealism without screenshots/metrics from functioning GPU hardware.
9. Deliver production source, `npm` scripts, tests, a deployable `dist/`, and an evidence-backed QA report. Do not deploy without explicit instruction.

**Acceptance**: No broken existing function, no blank interior opening, no false location/availability claims, no dependence on copyrighted Google Earth imagery, and a visibly more professional scene. Before/after camera-matched screenshots and actual performance measurements are required.

Work on the supplied files rather than only writing a plan. Never claim that the code is already committed to GitHub or that an external Codex session ran unless you actually do so.
