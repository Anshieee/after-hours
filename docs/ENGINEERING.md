# Engineering proposal

Browser-first real-time 3D. Vite, TypeScript, React, Three.js via React Three Fiber and Drei. WebGL2 on Linux Firefox first, optional WebGPU later. Keep per-frame transforms outside React state. Zustand for local UI, explicit state machines for complex interactions. Prototype Rapier and Ecctrl for character control, Recast for click navigation. Use a shared humanoid rig, evaluate VRM and procedural hand/foot placement.

## Boundaries

- Start with apps/web, apps/server and packages/protocol in a pnpm workspace. Add apps/connector and apps/mcp when needed. Split world, editor, rendering, avatars, audio and integrations when interfaces stabilize.
- One authoritative Colyseus room for five friends. Validate movement, permissions and seat claims on the server. Interpolate remote movement, predict local input, reconcile on correction. Try 15–20 updates per second. Rejoin from a snapshot. Never trust client ownership IDs.
- Node/Fastify, PostgreSQL with Drizzle, authentication and room membership checks. Persist layouts, ownership, messages, notes and project history. Local camera and graphics settings stay local. S3-compatible storage for uploads. Consider Yjs and Excalidraw for whiteboards. Redis only when needed. Start with one backend deployment.
- LiveKit for voice, video and screen sharing. Web Audio position and distance for ambience. Use server-authorized rooms and separate private tracks for privacy. Enforce room membership on the server and test revocation. Muting in the browser alone cannot ensure privacy.
- Blender to GLB with named anchors and glTF extras for interactions, seats, collision proxies, doors, docks and lights. Validate IDs on import. Use glTF Transform, Meshopt, KTX2, instancing, LOD, streaming, baked static light, reflection probes and selective dynamic shadows. Movable furniture needs independent shading. Measure before adding post effects.
- Provisional targets only: 60 FPS normal, 30 FPS low power, initial download under 25 MB and roughly 200 draw calls for first room. Measure cold load, idle and active GPU/CPU, frame-time percentiles and audio continuity in a background tab. Throttle rendering without losing voice.
- Use original assets or check web redistribution rights per item. Keep evidence of terms and attribution with assets. Avoid importing the moodboard into runtime code.
