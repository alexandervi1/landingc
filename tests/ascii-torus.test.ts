import { describe, expect, it } from 'vitest';
import { renderTorusFrame } from '../src/lib/ascii-torus';

const options = { width: 40, height: 20, rotation: 0 };

describe('renderTorusFrame', () => {
  it('devuelve una rejilla con las dimensiones pedidas', () => {
    const lines = renderTorusFrame(options).split('\n');

    expect(lines).toHaveLength(20);
    for (const line of lines) expect(line).toHaveLength(40);
  });

  it('dibuja el toroide con la rampa de caracteres', () => {
    const frame = renderTorusFrame(options);
    const allowed = new Set(' .:-=+*#%@');

    expect(frame.replace(/\n/g, '').trim().length).toBeGreaterThan(40);
    for (const char of frame) {
      expect(char === '\n' || allowed.has(char)).toBe(true);
    }
  });

  it('cambia al girar y es determinista con la misma entrada', () => {
    const frame = renderTorusFrame(options);

    expect(renderTorusFrame({ ...options, rotation: 1.2 })).not.toBe(frame);
    expect(renderTorusFrame(options)).toBe(frame);
  });

  it('ajusta el contraste del sombreado', () => {
    const base = renderTorusFrame(options);

    expect(renderTorusFrame({ ...options, contrast: 0 })).not.toBe(base);
    expect(renderTorusFrame({ ...options, contrast: 2 })).not.toBe(base);
  });
});
