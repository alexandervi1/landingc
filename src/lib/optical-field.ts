export interface OpticalFrameOptions {
  count: number;
  time: number;
  pointerX: number;
  pointerY: number;
}

export interface OpticalRing {
  radius: number;
  alpha: number;
  width: number;
  squash: number;
  tilt: number;
}

export interface OpticalFrame {
  cx: number;
  cy: number;
  rotation: number;
  rings: OpticalRing[];
}

export const buildOpticalFrame = ({
  count,
  time,
  pointerX,
  pointerY,
}: OpticalFrameOptions): OpticalFrame => {
  const rings = Array.from({ length: count }, (_, index) => {
    const t = count === 1 ? 0 : index / (count - 1);

    return {
      radius: 0.08 + t * 0.86,
      alpha: 0.18 + (1 - t) * 0.46,
      width: 0.9 + (index % 3) * 0.55,
      squash: 0.18 * Math.sin(time * 0.5 + index * 0.7),
      tilt: Math.sin(time * 0.3 + index * 0.4) * 0.15,
    };
  });

  return {
    cx: pointerX * 0.18,
    cy: pointerY * 0.18,
    rotation: time * 0.08,
    rings,
  };
};
