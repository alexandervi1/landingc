/**
 * Paleta iridiscente cíclica (esmeralda → violeta → oro → esmeralda) para el
 * arte generativo. Se interpola en OKLab para que los tonos intermedios no se
 * agrisen como ocurre al mezclar en sRGB.
 */

export type Rgb = [number, number, number];

/** Lee «rgb(r, g, b)», «rgba(...)» o «#rrggbb». Devuelve null si no lo entiende. */
export const parseColor = (value: string): Rgb | null => {
  const hex = /^#([0-9a-f]{6})$/i.exec(value.trim());
  if (hex) {
    const n = Number.parseInt(hex[1], 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  const rgb = /rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(value);
  return rgb ? [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])] : null;
};

const toLinear = (c: number) => {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
};

const fromLinear = (v: number) => {
  const c = v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055;
  return Math.round(Math.max(0, Math.min(1, c)) * 255);
};

const toOklab = ([r, g, b]: Rgb): Rgb => {
  const lr = toLinear(r);
  const lg = toLinear(g);
  const lb = toLinear(b);
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
};

const fromOklab = ([L, a, b]: Rgb): Rgb => {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    fromLinear(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    fromLinear(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    fromLinear(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  ];
};

/** Degradado cíclico de `steps` colores que recorre los `stops` y vuelve al primero. */
export const buildIrisGradient = (stops: Rgb[], steps: number): Rgb[] => {
  if (stops.length === 0) return [];
  const labs = stops.map(toOklab);
  return Array.from({ length: steps }, (_, index) => {
    const position = (index / steps) * labs.length;
    const from = Math.floor(position) % labs.length;
    const to = (from + 1) % labs.length;
    const t = position - Math.floor(position);
    const eased = t * t * (3 - 2 * t);
    return fromOklab([0, 1, 2].map((k) => labs[from][k] + (labs[to][k] - labs[from][k]) * eased) as Rgb);
  });
};

/** Lee un token de color CSS ya resuelto (incluido light-dark()) como RGB. */
export const readCssColor = (token: string, fallback: Rgb): Rgb => {
  const probe = document.createElement('span');
  probe.style.color = `var(${token})`;
  probe.style.display = 'none';
  document.body.append(probe);
  const parsed = parseColor(getComputedStyle(probe).color);
  probe.remove();
  return parsed ?? fallback;
};

/** Llama a `callback` cuando cambia el tema (botón o preferencia del sistema). */
export const onThemeChange = (callback: () => void) => {
  new MutationObserver(callback).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', callback);
};
