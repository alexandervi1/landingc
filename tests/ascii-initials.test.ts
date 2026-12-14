import { describe, expect, it } from 'vitest';
import {
  INITIALS_RAMP,
  initialsDistance,
  initialsFieldToText,
  renderInitialsField,
} from '../src/lib/ascii-initials';

const options = { cols: 90, rows: 30, rotation: 0 };

describe('iniciales AV en ASCII', () => {
  it('rellena la A a la izquierda y la V a la derecha', () => {
    const { cols, rows, chars } = renderInitialsField(options);
    let left = 0;
    let right = 0;
    for (let index = 0; index < cols * rows; index += 1) {
      if (!chars[index]) continue;
      if (index % cols < cols / 2) left += 1;
      else right += 1;
    }
    expect(left).toBeGreaterThan(100);
    expect(right).toBeGreaterThan(100);
  });

  it('deja el hueco de la A vacío y su travesaño lleno', () => {
    // Puntos en el espacio del objeto: dentro del triángulo superior de la A y sobre el travesaño.
    expect(initialsDistance(-0.72, 0.25, 0)).toBeGreaterThan(0);
    expect(initialsDistance(-0.72, -0.28, 0)).toBeLessThan(0);
  });

  it('produce texto con las medidas pedidas y solo caracteres de la rampa', () => {
    const text = initialsFieldToText(renderInitialsField(options));
    const lines = text.split('\n');

    expect(lines).toHaveLength(30);
    for (const line of lines) {
      expect(line).toHaveLength(90);
      for (const char of line) expect(INITIALS_RAMP).toContain(char);
    }
  });

  it('cambia con el giro y es determinista', () => {
    const first = initialsFieldToText(renderInitialsField(options));

    expect(initialsFieldToText(renderInitialsField(options))).toBe(first);
    expect(initialsFieldToText(renderInitialsField({ ...options, rotation: 0.6 }))).not.toBe(first);
  });

  it('da tonos dentro de 0..1', () => {
    const { tones } = renderInitialsField({ ...options, shift: 0.7, sheen: 0 });
    for (const tone of tones) {
      expect(tone).toBeGreaterThanOrEqual(0);
      expect(tone).toBeLessThan(1);
    }
  });
});
