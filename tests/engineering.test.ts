import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import Engineering from '../src/components/Engineering.astro';
import { projectPath, publishedProjects } from '../src/data/projects';
import { en } from '../src/i18n/en';
import { es } from '../src/i18n/es';

describe('Qué construyo', () => {
  for (const [locale, dict] of [['es', es], ['en', en]] as const) {
    it(`cada trabajo enlaza una prueba real (${locale})`, async () => {
      const container = await AstroContainer.create();
      const html = await container.renderToString(Engineering, { props: { dict, locale, number: 2 } });
      const hrefs = [...html.matchAll(/<a class="group-proof"[^>]*href="([^"]+)"/g)].map((match) => match[1]);
      const cases = publishedProjects().map((project) => projectPath(project, locale));

      expect(hrefs).toHaveLength(dict.engineering.groups.length);
      for (const href of hrefs) expect(cases.includes(href) || href.startsWith('https://')).toBe(true);
    });
  }
});
