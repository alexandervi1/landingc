import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import Footer from '../src/components/Footer.astro';
import { es } from '../src/i18n/es';
import { en } from '../src/i18n/en';

const render = async (dict: typeof es, locale: 'es' | 'en') => {
  const container = await AstroContainer.create();
  return container.renderToString(Footer, { props: { dict, locale } });
};

describe('pie de página', () => {
  it('no publica el stack técnico', async () => {
    const html = await render(es, 'es');

    expect(html).not.toContain('Astro + Tailwind');
  });

  it('marca el año para actualizarlo sin tocar código', async () => {
    const year = new Date().getFullYear();
    const html = await render(es, 'es');

    expect(html).toMatch(
      new RegExp(`©\\s*<span[^>]*data-year[^>]*>${year}</span>\\s*Alexander Villalva`)
    );
  });

  it('mantiene el nombre y el enlace de privacidad en ambos idiomas', async () => {
    for (const [dict, locale] of [
      [es, 'es'],
      [en, 'en'],
    ] as const) {
      const html = await render(dict, locale);

      expect(html).toContain('Alexander Villalva');
      expect(html).toContain(`href="${locale === 'es' ? '/privacidad/' : '/en/privacy/'}"`);
    }
  });
});
