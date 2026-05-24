## 2024-05-24 - [Aetherforge 3D Canvas Accessibility]
**Learning:** ThreeJS/React Three Fiber canvases are opaque to screen readers by default. Purely visual interactive elements need to be explicitly described so visually impaired users understand the content and interactions available.
**Action:** Added `role="img"` and a descriptive `aria-label` to the wrapper div of purely visual `<Canvas>` elements to describe the scene and its interactive capabilities.
