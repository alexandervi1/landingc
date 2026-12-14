import type { Locale } from './types';
import { es } from './es';
import { en } from './en';

export const dicts = { es, en } as const;
export const localePath = (locale: Locale): string => (locale === 'es' ? '/' : '/en/');

/** Ruta equivalente en el otro idioma para el pathname actual. */
export function alternatePath(pathname: string, target: Locale): string {
  const path = pathname.replace(/\/+$/, '') || '/';
  const toEs = target === 'es';

  if (path === '/') return toEs ? '/' : '/en/';
  if (path === '/privacidad' || path === '/en/privacy') {
    return toEs ? '/privacidad/' : '/en/privacy/';
  }
  if (path === '/gracias' || path === '/en/thanks') {
    return toEs ? '/gracias/' : '/en/thanks/';
  }
  if (path === '/problema' || path === '/en/send-error') {
    return toEs ? '/problema/' : '/en/send-error/';
  }
  if (path === '/proyectos' || path === '/en/projects') {
    return toEs ? '/proyectos/' : '/en/projects/';
  }
  if (path.startsWith('/proyectos/')) {
    const slug = path.slice('/proyectos/'.length);
    return toEs ? `${path}/` : `/en/projects/${slug}/`;
  }
  if (path.startsWith('/en/projects/')) {
    const slug = path.slice('/en/projects/'.length);
    return toEs ? `/proyectos/${slug}/` : path;
  }

  return localePath(target);
}

/** Numera las secciones según cuáles se rendericen. 0 significa que no se muestra. */
export function sectionNumbers(hasProjects: boolean): {
  projects: number;
  lab: number;
  engineering: number;
  about: number;
  contact: number;
} {
  return hasProjects
    ? { projects: 1, lab: 2, engineering: 3, about: 4, contact: 5 }
    : { projects: 0, lab: 1, engineering: 2, about: 3, contact: 4 };
}
