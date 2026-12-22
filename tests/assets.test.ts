import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { publishedProjects } from '../src/data/projects';

describe('imágenes de proyectos', () => {
  it('cada PNG publicado tiene sus versiones WebP', () => {
    for (const project of publishedProjects()) {
      for (const image of Object.values(project.image ?? {})) {
        for (const file of [image.src, ...[640, 1200].map((w) => image.src.replace(/\.png$/, `-${w}.webp`))]) {
          expect(existsSync(`public${file}`), file).toBe(true);
        }
      }
      for (const shot of project.gallery ?? []) {
        if (shot.mobile) expect(existsSync(`public${shot.mobile.src}`), shot.mobile.src).toBe(true);
        for (const w of [800, 1600]) expect(existsSync(`public${shot.src}-${w}.webp`), shot.src).toBe(true);
      }
    }
  });
});
