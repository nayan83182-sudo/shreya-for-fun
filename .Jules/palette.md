## 2026-05-29 - React Three Fiber Canvas Accessibility
**Learning:** ThreeJS and React Three Fiber `<Canvas>` elements are purely visual WebGL contexts and are completely opaque to screen readers by default, leaving users without visual context unaware of the content.
**Action:** Always wrap purely visual 3D visualizations in a `div` with `role="img"` and a descriptive `aria-label` to provide equivalent text context to assistive technologies.
