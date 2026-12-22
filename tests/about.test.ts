import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import About from '../src/components/About.astro';
import { en } from '../src/i18n/en';
import { es } from '../src/i18n/es';
import { links } from '../src/data/site';

describe('Sobre mí', () => {
  for (const [locale, dict] of [['es', es], ['en', en]] as const) {
    it(`muestra la presentación, los datos y los enlaces (${locale})`, async () => {
      const container = await AstroContainer.create();
      const html = await container.renderToString(About, { props: { dict, number: 3 } });

      for (const paragraph of dict.about.paragraphs) expect(html).toContain(paragraph);
      for (const fact of dict.about.facts) expect(html).toContain(fact.value);
      expect(html).toContain('href="#contacto"');
      expect(html).toContain(`href="${links.github}"`);
      expect(html).toContain(`href="${links.linkedin}"`);
    });

    it(`no repite herramientas, que ya están en «Qué construyo» (${locale})`, async () => {
      const container = await AstroContainer.create();
      const html = await container.renderToString(About, { props: { dict, number: 3 } });

      expect(html).not.toContain('class="chip');
    });
  }
});
