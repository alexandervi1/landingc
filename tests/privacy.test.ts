import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import PrivacyBody from '../src/components/PrivacyBody.astro';
import { privacy } from '../src/data/privacy';

describe('índice del aviso de privacidad', () => {
  it('da a cada sección un ancla no vacía y única', () => {
    for (const doc of Object.values(privacy)) {
      expect(doc.tocLabel.trim()).not.toBe('');

      const ids = doc.sections.map((section) => section.id);
      expect(ids.every((id) => id.trim() !== '')).toBe(true);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it('enlaza el índice con todas las secciones en el mismo orden', async () => {
    const container = await AstroContainer.create();

    for (const doc of Object.values(privacy)) {
      const html = await container.renderToString(PrivacyBody, { props: { doc } });
      const links = [...html.matchAll(/<a href="#([^"]+)"/g)].map((match) => match[1]);

      expect(links).toEqual(doc.sections.map((section) => section.id));
      for (const id of links) expect(html).toContain(`id="${id}"`);
    }
  });
});
