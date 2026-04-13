## 2024-04-13 - Accessible 3D Canvases
**Learning:** ThreeJS/React Three Fiber `<Canvas>` elements are inherently opaque to screen readers by default. This makes critical visual content completely inaccessible to visually impaired users unless explicitly annotated.
**Action:** Always wrap purely visual 3D visualizations in a container (like `div`) with `role="img"` and a descriptive `aria-label` explaining what is being visualized.
