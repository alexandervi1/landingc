import { describe, expect, it } from 'vitest';
import { buildOpticalFrame } from '../src/lib/optical-field';

const options = { count: 18, time: 0, pointerX: 0, pointerY: 0 };

describe('buildOpticalFrame', () => {
  it('genera anillos con radios crecientes', () => {
    const { rings } = buildOpticalFrame(options);

    expect(rings).toHaveLength(18);
    for (let index = 1; index < rings.length; index += 1) {
      expect(rings[index].radius).toBeGreaterThan(rings[index - 1].radius);
    }
  });

  it('desplaza el centro con el puntero', () => {
    const center = buildOpticalFrame(options);
    const moved = buildOpticalFrame({ ...options, pointerX: 0.8, pointerY: -0.4 });

    expect(moved.cx).not.toBe(center.cx);
    expect(moved.cy).not.toBe(center.cy);
  });

  it('anima la rotación y es determinista con la misma entrada', () => {
    const first = buildOpticalFrame(options);

    expect(buildOpticalFrame({ ...options, time: 2 }).rotation).not.toBe(first.rotation);
    expect(buildOpticalFrame(options)).toEqual(first);
  });
});
