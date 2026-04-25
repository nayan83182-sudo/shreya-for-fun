## 2025-01-20 - Adding Accessibility to 3D Canvases
**Learning:** ThreeJS and React Three Fiber `<Canvas>` elements are completely opaque to screen readers by default. The visual information they present is lost to visually impaired users unless described.
**Action:** Always add `role="img"` and a descriptive `aria-label` to the HTML element (e.g., a `div`) wrapping any purely visual `<Canvas>` element to ensure the visualization is explained to screen readers.
