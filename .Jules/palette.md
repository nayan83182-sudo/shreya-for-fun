## 2024-05-18 - ThreeJS/R3F Canvas Accessibility
**Learning:** ThreeJS/React Three Fiber canvases are opaque to screen readers by default. The purely visual `<Canvas>` elements in the Aetherforge app require explicit descriptive `aria-label` and `role="img"` attributes on their wrapper divs to explain the visualization.
**Action:** Always add an explicit descriptive `aria-label` and `role="img"` to the wrapper div of purely visual `<Canvas>` elements.
