## 2026-04-12 - Accessibility for 3D Canvas Elements
**Learning:** ThreeJS and React Three Fiber `<Canvas>` elements are completely opaque to screen readers by default. Relying solely on visual cues excludes users who depend on assistive technologies.
**Action:** Always wrap purely visual `<Canvas>` elements in a container with `role="img"` and a descriptive `aria-label` that explains the visualization, as done in `AetherforgeScene.tsx`.
