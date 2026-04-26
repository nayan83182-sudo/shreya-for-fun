## 2024-05-18 - Making 3D Canvas Accessible
**Learning:** ThreeJS and React Three Fiber `<Canvas>` elements create opaque WebGL elements that are completely inaccessible to screen readers, meaning users reliant on assistive technologies miss out on purely visual elements entirely.
**Action:** Always wrap purely visual 3D and WebGL elements with a container div that includes `role="img"` and a descriptive `aria-label` to communicate the visual experience to screen readers.
