# Rain sheet: one environment prototype

An asset-free weather component for trying the rain-and-shelter contrast in the After Hours art direction. This is not a new application, default art-style decision, or performance benchmark.

- Line pairs rise in opacity toward the leading tip and fade with view depth. Their seed is stable when the renderer uses fewer streaks.
- The sample has a world-space cover gate for one street-side shop, with less visible rain in the reflection pass. Parameters describe a Y-forward, Z-up room and are illustrative, not a site map.
- The layer uses the existing line batch, does not require a noise texture, and can be omitted when weather is off.

## Run the small checks

```sh
node --test rain-sheet.test.mjs
```

These checks cover deterministic attributes, quality scaling and shader interface, not GPU speed. The shaders use the usual Three.js ShaderMaterial vertex matrices.

## Integrate in a prototype

1. Set the position attribute as consecutive pairs of endpoints for a line segment batch. Set a two-component attribute named `rainSheetInfo` using `rainSheetAttributes(segmentCount)`.
2. Apply `rainSheetVertex` and `rainSheetFragment` to a transparent, depth-tested, non-depth-writing material. Set `rainZone` to 1 for the example covered shop, or 0 to disable its fixed cover gate; set `rainReflection` to 1 only in the reflection pass.
3. Scale line lean with `rainSheetWind(elapsedSeconds)`; compute it once per update, not per particle. Keep one batched draw and omit weather work in dry scenes. Adjust cover boundaries to actual architecture before reusing the example. In low settings you can take a prefix of the original stable batch.
4. Compare the same entrance, standing window and seat views before/after. Check that windows, lamps, storefront signage and dark silhouettes remain legible, and that rain stays outdoors. Measure frame time on the target rather than extrapolating from rendered footage.

No game bundle, third-party art, audio, or private project dependency is included.

