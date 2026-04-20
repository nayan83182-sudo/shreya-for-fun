## 2025-04-07 - ThreeJS Canvas Accessibility
**Learning:** ThreeJS standard canvases are completely opaque to screen readers by default. Screen reader users can get trapped inside the empty canvas context, or it's simply read out as generic uninformative visual noise.
**Action:** Always add an explicit descriptive `aria-label` along with `role="img"` to the wrapper div or container of a purely visual `<Canvas>` element to explain the visualization and prevent confusion. Provide `aria-hidden="true"` to any surrounding UI that is purely visual/decorative.

## 2025-04-07 - Vestibular Accessibility with Tailwind
**Learning:** Unconditional animations (like `animate-pulse`) can trigger vestibular disorders for some users. Enterprise UX requires respecting system-level reduced motion preferences.
**Action:** When using Tailwind CSS utility animations, prefix them with `motion-safe:` (e.g., `motion-safe:animate-pulse`) instead of using them raw. This ensures animations are only played for users who have not opted out, aligning with enterprise WCAG standards.