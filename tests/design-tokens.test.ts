import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');

const tokenValue = (name: string) =>
  new RegExp(`--${name}:\\s*([^;]+);`).exec(css)?.[1]?.trim().toLowerCase() ?? '';

const lightDark = (name: string) => {
  const match = /light-dark\(\s*(#[0-9a-f]{6})\s*,\s*(#[0-9a-f]{6})\s*\)/.exec(tokenValue(name));
  if (!match) throw new Error(`--${name} no es un light-dark de dos colores`);
  return { light: match[1], dark: match[2] };
};

const luminance = (hex: string) => {
  const channels = [1, 3, 5].map((index) => Number.parseInt(hex.slice(index, index + 2), 16) / 255);
  const [r, g, b] = channels.map((value) =>
    value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

describe('tokens de color', () => {
  it('usa la paleta cálida aprobada', () => {
    expect(lightDark('color-canvas')).toEqual({ light: '#f4f3ef', dark: '#111110' });
    expect(lightDark('color-canvas-2')).toEqual({ light: '#ffffff', dark: '#1a1a18' });
    expect(lightDark('color-ink')).toEqual({ light: '#20201e', dark: '#f0efea' });
    expect(lightDark('color-accent')).toEqual({ light: '#7a4a38', dark: '#c9a596' });
  });

  it('mantiene AA en texto secundario y acento', () => {
    const canvas = lightDark('color-canvas');
    const muted = lightDark('color-ink-muted');
    const accent = lightDark('color-accent');

    expect(contrast(muted.light, canvas.light)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(muted.dark, canvas.dark)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(accent.light, canvas.light)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(accent.dark, canvas.dark)).toBeGreaterThanOrEqual(4.5);
  });

  it('da contraste al color de acción y a sus enlaces', () => {
    const action = lightDark('color-action');
    const onAction = lightDark('color-on-action');
    const canvas = lightDark('color-canvas');
    const link = lightDark('color-link');

    expect(contrast(action.light, onAction.light)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(action.dark, onAction.dark)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(link.light, canvas.light)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(link.dark, canvas.dark)).toBeGreaterThanOrEqual(4.5);
  });

  it('adapta el terminal al tema con contraste suficiente', () => {
    const background = lightDark('terminal-bg');
    const ink = lightDark('terminal-ink');
    const accent = lightDark('terminal-accent');

    expect(contrast(ink.light, background.light)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(ink.dark, background.dark)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(accent.light, background.light)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(accent.dark, background.dark)).toBeGreaterThanOrEqual(4.5);
  });

  it('usa un verde apagado y legible para el éxito', () => {
    const canvas = lightDark('color-canvas');
    const success = lightDark('color-success');

    expect(contrast(success.light, canvas.light)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(success.dark, canvas.dark)).toBeGreaterThanOrEqual(4.5);
  });

  it('elimina los acentos eléctricos anteriores', () => {
    expect(css.toLowerCase()).not.toMatch(/#0000f2|#0000c8|#f2f200|#8a8aff/);
  });
});
