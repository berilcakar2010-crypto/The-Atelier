import { useEffect, useState } from 'react';

/**
 * Minimal hash router: "#/study/calc-u2-derivative?tab=theory".
 * Hash routing works from any static host or a local file server without
 * rewrite rules.
 */
export interface Route {
  path: string[];
  query: URLSearchParams;
}

function parse(): Route {
  const raw = window.location.hash.replace(/^#\/?/, '');
  const [p, q] = raw.split('?');
  return { path: p ? p.split('/').map(decodeURIComponent) : [], query: new URLSearchParams(q ?? '') };
}

export function useRoute(): Route {
  const [route, setRoute] = useState(parse);
  useEffect(() => {
    const on = () => {
      setRoute(parse());
      window.scrollTo({ top: 0 });
    };
    const onQuery = () => setRoute(parse());
    window.addEventListener('hashchange', on);
    window.addEventListener('atelier:query', onQuery);
    return () => {
      window.removeEventListener('hashchange', on);
      window.removeEventListener('atelier:query', onQuery);
    };
  }, []);
  return route;
}

export function href(...parts: (string | undefined)[]): string {
  return '#/' + parts.filter(Boolean).map((p) => encodeURIComponent(p!)).join('/');
}

export function navigate(to: string) {
  window.location.hash = to.startsWith('#') ? to : `#${to}`;
}

export function setQuery(key: string, value: string | null) {
  const r = parse();
  if (value === null) r.query.delete(key);
  else r.query.set(key, value);
  const q = r.query.toString();
  const next = '#/' + r.path.map(encodeURIComponent).join('/') + (q ? `?${q}` : '');
  history.replaceState(null, '', next);
  window.dispatchEvent(new Event('atelier:query'));
}
