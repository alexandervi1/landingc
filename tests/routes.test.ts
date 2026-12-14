import { describe, expect, it } from 'vitest';
import { alternatePath } from '../src/i18n/utils';
import { GET } from '../src/pages/sitemap.xml';

describe('alternatePath', () => {
  it('conserva las barras finales al cambiar de idioma', () => {
    expect(alternatePath('/privacidad/', 'en')).toBe('/en/privacy/');
    expect(alternatePath('/en/privacy/', 'es')).toBe('/privacidad/');
    expect(alternatePath('/gracias/', 'en')).toBe('/en/thanks/');
    expect(alternatePath('/en/send-error/', 'es')).toBe('/problema/');
  });

  it('conserva el slug del proyecto con barra final', () => {
    expect(alternatePath('/proyectos/foo', 'en')).toBe('/en/projects/foo/');
    expect(alternatePath('/en/projects/foo/', 'es')).toBe('/proyectos/foo/');
  });

  it('mantiene la portada de cada idioma', () => {
    expect(alternatePath('/', 'en')).toBe('/en/');
    expect(alternatePath('/en/', 'es')).toBe('/');
  });
});

describe('sitemap', () => {
  it('publica las URLs con barra final', async () => {
    const response = await GET({
      site: new URL('https://example.com'),
    } as Parameters<typeof GET>[0]);
    const xml = await response.text();

    expect(xml).toContain('<loc>https://example.com/privacidad/</loc>');
    expect(xml).toContain('<loc>https://example.com/en/privacy/</loc>');
  });
});
