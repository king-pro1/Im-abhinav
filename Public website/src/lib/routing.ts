export type PageType =
  | 'about'
  | 'services'
  | 'apps'
  | 'projects'
  | 'project-svain-ai'
  | 'svain-ai'
  | 'books'
  | 'experience'
  | 'achievements'
  | 'contact'
  | 'not-found';

export const VALID_PAGES: Exclude<PageType, 'not-found'>[] = [
  'about',
  'services',
  'apps',
  'projects',
  'project-svain-ai',
  'svain-ai',
  'books',
  'experience',
  'achievements',
  'contact',
];

export function isValidPage(route: string): route is Exclude<PageType, 'not-found'> {
  return VALID_PAGES.includes(route as Exclude<PageType, 'not-found'>);
}

/**
 * Normalizes hash fragments and clean URL path segments into canonical route keys.
 */
export function normalizeRouteSegment(raw: string): string {
  const cleaned = raw.replace(/^[#/]+|\/+$/g, '').replace(/\.html$/i, '').toLowerCase();
  if (!cleaned || cleaned === 'about' || cleaned === 'home' || cleaned === 'index') {
    return 'about';
  }

  if (cleaned === 'service' || cleaned === 'services' || cleaned === 'pricing' || cleaned === 'quote' || cleaned === 'plans') {
    return 'services';
  }
  if (cleaned === 'app' || cleaned === 'apps' || cleaned === 'gamehub' || cleaned === 'games' || cleaned === 'apk') {
    return 'apps';
  }
  if (
    cleaned === 'svain-ai' ||
    cleaned === 'svain' ||
    cleaned === 'svainai' ||
    cleaned === 'svain-ai-download' ||
    cleaned === 'download-svain-ai'
  ) {
    return 'svain-ai';
  }
  if (
    cleaned === 'projects/svain-ai' ||
    cleaned === 'projects/svain' ||
    cleaned === 'project/svain-ai' ||
    cleaned === 'apps/svain-ai'
  ) {
    return 'project-svain-ai';
  }
  if (cleaned === 'book' || cleaned === 'books' || cleaned === 'publication' || cleaned === 'publications') {
    return 'books';
  }
  if (cleaned === 'tech' || cleaned === 'techstack' || cleaned === 'skills') {
    return 'experience';
  }
  if (cleaned === 'certs' || cleaned === 'certificate' || cleaned === 'certificates') {
    return 'achievements';
  }
  return cleaned;
}

/**
 * Returns the clean display path for a canonical route key:
 * Front page ('about'/'home') strictly maps to bare '/'.
 */
export function getCleanRoutePath(route: string): string {
  const normalized = normalizeRouteSegment(route);
  if (normalized === 'about') {
    return '/';
  }
  if (normalized === 'project-svain-ai') {
    return '/projects/svain-ai';
  }
  if (!isValidPage(normalized)) {
    if (typeof window !== 'undefined' && window.location.pathname) {
      return window.location.pathname;
    }
    return '/';
  }
  return `/${normalized}`;
}

/**
 * Resolves the active page from hash (legacy links) first, then clean URL pathname.
 */
export function resolveCurrentRoute(): string {
  const hashRaw = window.location.hash.replace(/^#\/?/, '').replace(/\/$/, '').toLowerCase();
  if (hashRaw) {
    return normalizeRouteSegment(hashRaw);
  }
  const pathRaw = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (pathRaw) {
    return normalizeRouteSegment(pathRaw);
  }
  return 'about';
}

/**
 * Replaces legacy /about, /home, #about, or #/page URLs in the address bar with clean URLs
 * ('/' for the front page, '/page' for sub-pages) while preserving query parameters.
 */
export function syncCleanAddressBar(route: string): void {
  const expectedPath = getCleanRoutePath(route);
  const currentSearch = window.location.search || '';
  if (window.location.hash || window.location.pathname !== expectedPath) {
    window.history.replaceState(null, '', `${expectedPath}${currentSearch}`);
  }
}

/**
 * Navigates between SPA views using clean URLs ('/' for front page, '/contact', etc.).
 */
export function navigateToRoute(target: string): void {
  const normalized = normalizeRouteSegment(target);
  const nextPath = getCleanRoutePath(normalized);
  window.history.pushState(null, '', nextPath);
  window.dispatchEvent(new PopStateEvent('popstate'));
}
