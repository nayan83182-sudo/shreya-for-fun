## 2026-04-23 - R3F Canvas Accessibility
**Learning:** ThreeJS/React Three Fiber canvases are opaque to screen readers by default. Screen readers cannot interpret the visual 3D content rendered on the `<Canvas>`.
**Action:** Always add an explicit descriptive `aria-label` and `role="img"` to the wrapper `div` of a purely visual `<Canvas>` element to explain the visualization to users relying on assistive technologies.
