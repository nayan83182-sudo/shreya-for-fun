
## 2024-03-24 - Accessible 3D Canvases
**Learning:** ThreeJS/React Three Fiber canvases are completely opaque to screen readers by default. Since they render to a `<canvas>` element without internal semantic structure, screen reader users cannot perceive what is being shown, even if it's the primary content of the page.
**Action:** Always wrap purely visual `<Canvas>` elements in a container `div` (or add to the canvas itself if possible/supported) with an explicit `role="img"` and a descriptive `aria-label` to explain the visualization.
