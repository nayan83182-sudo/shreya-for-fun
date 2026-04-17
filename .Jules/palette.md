## 2024-04-17 - 3D Canvas Accessibility
**Learning:** ThreeJS/React Three Fiber canvases are entirely opaque to screen readers by default. Wrapping them in a simple `div` without semantic meaning leaves out a massive piece of the visual context for assistive technology.
**Action:** Always wrap purely visual `<Canvas>` elements in a container with an explicit `role="img"` and a descriptive `aria-label` detailing the contents and behavior of the 3D scene.
