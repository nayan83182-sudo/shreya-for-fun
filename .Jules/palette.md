## 2024-05-15 - Accessible 3D Canvases
**Learning:** ThreeJS and React Three Fiber canvases are opaque to screen readers by default, hiding purely visual but contextually important 3D elements from visually impaired users.
**Action:** Always add an explicit descriptive `aria-label` and `role="img"` to the wrapper div of a purely visual `<Canvas>` element to explain the visualization.
