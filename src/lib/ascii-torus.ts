const RAMP = ' .:-=+*#%@';
const MAJOR = 1;
const MINOR = 0.42;
const U_STEPS = 72;
const V_STEPS = 28;
const AMBIENT = 0.18;
const LIGHT = { x: 0.45, y: -0.55, z: -0.7 };

export interface TorusFrameOptions {
  width: number;
  height: number;
  rotation: number;
  tilt?: number;
  contrast?: number;
}

export const renderTorusFrame = ({
  width,
  height,
  rotation,
  tilt = 0.9,
  contrast = 1,
}: TorusFrameOptions): string => {
  const cols = Math.max(1, Math.floor(width));
  const rows = Math.max(1, Math.floor(height));
  const depth = new Float32Array(cols * rows).fill(-Infinity);
  const chars = new Uint8Array(cols * rows);
  const scale = Math.min(cols / 3.1, rows / 1.7);
  const cosRotation = Math.cos(rotation);
  const sinRotation = Math.sin(rotation);
  const cosTilt = Math.cos(tilt);
  const sinTilt = Math.sin(tilt);

  for (let u = 0; u < U_STEPS; u += 1) {
    const theta = (u / U_STEPS) * Math.PI * 2;
    const cosTheta = Math.cos(theta);
    const sinTheta = Math.sin(theta);

    for (let v = 0; v < V_STEPS; v += 1) {
      const phi = (v / V_STEPS) * Math.PI * 2;
      const cosPhi = Math.cos(phi);
      const sinPhi = Math.sin(phi);
      const ring = MAJOR + MINOR * cosPhi;
      const x = ring * cosTheta;
      const y = MINOR * sinPhi;
      const z = ring * sinTheta;

      const x1 = x * cosRotation + z * sinRotation;
      const z1 = -x * sinRotation + z * cosRotation;
      const y1 = y * cosTilt - z1 * sinTilt;
      const z2 = y * sinTilt + z1 * cosTilt;

      const nx = cosPhi * cosTheta;
      const ny = sinPhi;
      const nz = cosPhi * sinTheta;
      const nx1 = nx * cosRotation + nz * sinRotation;
      const nz1 = -nx * sinRotation + nz * cosRotation;
      const ny1 = ny * cosTilt - nz1 * sinTilt;
      const nz2 = ny * sinTilt + nz1 * cosTilt;

      const sx = Math.round(cols / 2 + x1 * scale);
      const sy = Math.round(rows / 2 - y1 * scale * 0.56);
      if (sx < 0 || sx >= cols || sy < 0 || sy >= rows) continue;

      const index = sy * cols + sx;
      if (z2 <= depth[index]) continue;

      depth[index] = z2;
      const light = Math.max(0, nx1 * LIGHT.x + ny1 * LIGHT.y + nz2 * LIGHT.z);
      const brightness = (AMBIENT + light * 0.82) * contrast;
      chars[index] = Math.max(
        0,
        Math.min(RAMP.length - 1, Math.round(brightness * (RAMP.length - 1)))
      );
    }
  }

  const lines: string[] = [];
  for (let row = 0; row < rows; row += 1) {
    let line = '';
    for (let col = 0; col < cols; col += 1) line += RAMP[chars[row * cols + col]];
    lines.push(line);
  }

  return lines.join('\n');
};
