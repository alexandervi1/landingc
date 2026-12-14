import { describe, expect, it } from 'vitest';
import { buildIrisGradient, parseColor } from '../src/lib/iris';

describe('paleta iridiscente', () => {
  it('lee colores hexadecimales y rgb()', () => {
    expect(parseColor('#45e0b4')).toEqual([69, 224, 180]);
    expect(parseColor('rgb(164, 149, 255)')).toEqual([164, 149, 255]);
    expect(parseColor('rgb(10 20 30 / 0.5)')).toEqual([10, 20, 30]);
    expect(parseColor('transparent')).toBeNull();
  });

  it('pasa por cada color base y vuelve al primero', () => {
    const stops: [number, number, number][] = [
      [69, 224, 180],
      [164, 149, 255],
      [246, 196, 83],
    ];
    const gradient = buildIrisGradient(stops, 30);

    expect(gradient).toHaveLength(30);
    for (const [index, stop] of [[0, stops[0]], [10, stops[1]], [20, stops[2]]] as const) {
      gradient[index].forEach((channel, k) => expect(Math.abs(channel - stop[k])).toBeLessThanOrEqual(1));
    }
  });
});
