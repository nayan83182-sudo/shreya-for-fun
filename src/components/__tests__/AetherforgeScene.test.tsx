import { test, expect, mock } from 'bun:test';
import React from 'react';
import { renderToString } from 'react-dom/server';
import AetherforgeScene from '../AetherforgeScene';

// Mock the 3D libraries as they won't render in simple node/bun test environment
mock.module('@react-three/fiber', () => ({
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Canvas: ({ children }: any) => <div>{children}</div>,
  useFrame: () => {},
}));

mock.module('@react-three/drei', () => ({
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Sphere: ({ children }: any) => <div>{children}</div>,
  OrbitControls: () => null,
  Environment: () => null,
  PointMaterial: () => null,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Points: ({ children }: any) => <div>{children}</div>,
  MeshDistortMaterial: () => null,
}));

mock.module('@react-three/postprocessing', () => ({
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  EffectComposer: ({ children }: any) => <div>{children}</div>,
  Bloom: () => null,
  ChromaticAberration: () => null,
  DepthOfField: () => null,
  Noise: () => null,
}));

mock.module('postprocessing', () => ({
  BlendFunction: { NORMAL: 0, OVERLAY: 1 },
}));

test('AetherforgeScene renders with accessibility attributes', () => {
  const html = renderToString(<AetherforgeScene />);

  // Verify it renders
  expect(html).toContain('w-full h-screen bg-black');

  // Verify ARIA attributes
  expect(html).toContain('role="img"');
  expect(html).toContain('aria-label="Interactive 3D visualization of the Aetherforge quantum core"');
});
