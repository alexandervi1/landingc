/**
 * Iniciales «AV» extruidas en 3D y trazadas por raymarching sobre una rejilla
 * de caracteres. Cada celda devuelve un carácter de la rampa (según la luz) y
 * un tono 0..1 (según hacia dónde mira la superficie), que la vista convierte
 * en el degradado iridiscente esmeralda → violeta → oro.
 */

export const INITIALS_RAMP = ' .:-=+*#%@';

const STROKE = 0.17;
const DEPTH = 0.3;
const MAX_STEPS = 48;
const HIT = 0.004;
const FAR = 7;
const BOUND = 1.95;
const LIGHT = normalize(-0.45, 0.6, -0.65);

type Segment = [number, number, number, number];

// Trazos de cada letra en un espacio de -1..1 de alto. La A y la V comparten
// ángulo para que el par se lea como un monograma.
const SEGMENTS: Segment[] = [
  // A
  [-1.35, -1, -0.72, 1],
  [-0.72, 1, -0.09, -1],
  [-1.06, -0.28, -0.38, -0.28],
  // V
  [0.09, 1, 0.72, -1],
  [0.72, -1, 1.35, 1],
];

function normalize(x: number, y: number, z: number): [number, number, number] {
  const length = Math.hypot(x, y, z) || 1;
  return [x / length, y / length, z / length];
}

const segmentDistance = (px: number, py: number, [ax, ay, bx, by]: Segment) => {
  const dx = bx - ax;
  const dy = by - ay;
  const h = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(px - ax - dx * h, py - ay - dy * h);
};

/** Distancia con signo al perfil 2D: trazos con grosor, cortados en plano arriba y abajo. */
const glyphDistance = (x: number, y: number) => {
  let d = Infinity;
  for (const segment of SEGMENTS) d = Math.min(d, segmentDistance(x, y, segment));
  return Math.max(d - STROKE, Math.abs(y) - 1);
};

/** Extrusión exacta del perfil 2D en z. */
export const initialsDistance = (x: number, y: number, z: number) => {
  const wx = glyphDistance(x, y);
  const wy = Math.abs(z) - DEPTH;
  return Math.min(Math.max(wx, wy), 0) + Math.hypot(Math.max(wx, 0), Math.max(wy, 0));
};

export interface InitialsTraceOptions {
  cols: number;
  rows: number;
  /** Alto de la celda dividido por su ancho (≈1.65 en una monoespaciada con line-height 1). */
  cellAspect?: number;
  rotation: number;
  tilt?: number;
}

export interface InitialsShadeOptions {
  contrast?: number;
  /** Posición del brillo que barre la cara frontal, en unidades del mundo. Lejos = apagado. */
  sheen?: number;
  /** Desplaza el tono por todo el monograma; 0..1 da una vuelta completa a la paleta. */
  shift?: number;
}

export type InitialsFieldOptions = InitialsTraceOptions & InitialsShadeOptions;

/**
 * Resultado del raymarching para un ángulo: qué celdas tocan la superficie y
 * cómo mira esta en cada una. Es la parte cara; la vista la guarda por ángulo
 * y solo vuelve a sombrear en cada fotograma.
 */
export interface InitialsGeometry {
  cols: number;
  rows: number;
  cellAspect: number;
  /** Unidades del mundo por columna. */
  unit: number;
  /** 1 si el rayo de la celda toca las letras. */
  hit: Uint8Array;
  /** 0..255: cuánto mira la superficie a la cámara. */
  facing: Uint8Array;
  /** 0..255: luz difusa de la superficie. */
  diffuse: Uint8Array;
}

export interface InitialsField {
  cols: number;
  rows: number;
  /** Índice en INITIALS_RAMP; 0 es vacío. */
  chars: Uint8Array;
  /** Tono iridiscente 0..1 de cada celda; la paleta es cíclica. */
  tones: Float32Array;
}

export const traceInitials = ({
  cols: rawCols,
  rows: rawRows,
  cellAspect = 1.65,
  rotation,
  tilt = 0.18,
}: InitialsTraceOptions): InitialsGeometry => {
  const cols = Math.max(1, Math.floor(rawCols));
  const rows = Math.max(1, Math.floor(rawRows));
  const hit = new Uint8Array(cols * rows);
  const facing = new Uint8Array(cols * rows);
  const diffuse = new Uint8Array(cols * rows);

  // Unidades del mundo por columna, de modo que el par (≈3.1 × 2.1) quepa con aire.
  const unit = Math.max(3.9 / cols, 2.9 / (rows * cellAspect));
  const cosR = Math.cos(rotation);
  const sinR = Math.sin(rotation);
  const cosT = Math.cos(tilt);
  const sinT = Math.sin(tilt);

  // Vista → objeto: deshace la inclinación (eje X) y luego el giro (eje Y).
  const toObject = (x: number, y: number, z: number): [number, number, number] => {
    const y1 = y * cosT + z * sinT;
    const z1 = -y * sinT + z * cosT;
    return [x * cosR - z1 * sinR, y1, x * sinR + z1 * cosR];
  };
  // Objeto → vista, para las normales.
  const toView = (x: number, y: number, z: number): [number, number, number] => {
    const x1 = x * cosR + z * sinR;
    const z1 = -x * sinR + z * cosR;
    return [x1, y * cosT - z1 * sinT, y * sinT + z1 * cosT];
  };

  const [dx, dy, dz] = toObject(0, 0, 1);
  const e = 0.002;

  for (let row = 0; row < rows; row += 1) {
    const vy = -(row - rows / 2 + 0.5) * unit * cellAspect;

    for (let col = 0; col < cols; col += 1) {
      const vx = (col - cols / 2 + 0.5) * unit;
      if (vx * vx + vy * vy > BOUND * BOUND) continue;

      // Cámara ortográfica: el rayo sale de z = -3 en vista y avanza hacia +z.
      let [ox, oy, oz] = toObject(vx, vy, -3);
      let travelled = 0;
      let touched = false;

      for (let step = 0; step < MAX_STEPS && travelled < FAR; step += 1) {
        const d = initialsDistance(ox, oy, oz);
        if (d < HIT) {
          touched = true;
          break;
        }
        ox += dx * d;
        oy += dy * d;
        oz += dz * d;
        travelled += d;
      }

      if (!touched) continue;

      const [nx, ny, nz] = normalize(
        initialsDistance(ox + e, oy, oz) - initialsDistance(ox - e, oy, oz),
        initialsDistance(ox, oy + e, oz) - initialsDistance(ox, oy - e, oz),
        initialsDistance(ox, oy, oz + e) - initialsDistance(ox, oy, oz - e)
      );
      const [wx, wy, wz] = toView(nx, ny, nz);
      const index = row * cols + col;

      hit[index] = 1;
      facing[index] = Math.round(Math.max(0, -wz) * 255);
      diffuse[index] = Math.round(Math.max(0, wx * LIGHT[0] + wy * LIGHT[1] + wz * LIGHT[2]) * 255);
    }
  }

  return { cols, rows, cellAspect, unit, hit, facing, diffuse };
};

/** Convierte la geometría en caracteres y tonos. Barato: se puede llamar en cada fotograma. */
export const shadeInitials = (
  { cols, rows, cellAspect, unit, hit, facing: facings, diffuse: diffuses }: InitialsGeometry,
  { contrast = 1, sheen = 99, shift = 0 }: InitialsShadeOptions = {},
  into?: InitialsField
): InitialsField => {
  const field =
    into && into.cols === cols && into.rows === rows
      ? into
      : { cols, rows, chars: new Uint8Array(cols * rows), tones: new Float32Array(cols * rows) };
  const { chars, tones } = field;
  const ramp = INITIALS_RAMP.length - 1;
  chars.fill(0);

  for (let row = 0; row < rows; row += 1) {
    const vy = -(row - rows / 2 + 0.5) * unit * cellAspect;

    for (let col = 0; col < cols; col += 1) {
      const index = row * cols + col;
      if (!hit[index]) continue;

      const vx = (col - cols / 2 + 0.5) * unit;
      const facing = facings[index] / 255;
      const rim = (1 - facing) ** 3;
      const band = vx * 0.8 + vy * 0.45 - sheen;
      const glint = Math.exp(-band * band * 5) * facing;
      const brightness = (0.3 + (diffuses[index] / 255) * 0.6 + rim * 0.3 + glint * 0.45) * contrast;

      chars[index] = Math.max(1, Math.min(ramp, Math.round(brightness * ramp)));
      // La cara frontal parte del esmeralda; los cantos y el brillo viran a violeta y oro.
      const tone = (1 - facing) * 0.55 + vx * 0.06 + vy * 0.05 + glint * 0.3 + shift + 1;
      tones[index] = tone - Math.floor(tone);
    }
  }

  return field;
};

export const renderInitialsField = ({
  contrast,
  sheen,
  shift,
  ...trace
}: InitialsFieldOptions): InitialsField =>
  shadeInitials(traceInitials(trace), { contrast, sheen, shift });

export const initialsFieldToText = ({ cols, rows, chars }: InitialsField): string => {
  const lines: string[] = [];
  for (let row = 0; row < rows; row += 1) {
    let line = '';
    for (let col = 0; col < cols; col += 1) line += INITIALS_RAMP[chars[row * cols + col]];
    lines.push(line);
  }
  return lines.join('\n');
};
