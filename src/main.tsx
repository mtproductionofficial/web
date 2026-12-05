import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Normalize direct clean-path entry URLs (e.g. /vcard, /team, /about) into HashRouter routes
// while preserving any GitHub Pages repository subdirectory prefix.
if (typeof window !== 'undefined' && !window.location.hash) {
  const knownRoutes = [
    '/about',
    '/projects',
    '/services',
    '/team',
    '/gallery',
    '/contact',
    '/privacy',
    '/terms',
    '/vcard',
  ];
  const currentPath = window.location.pathname;
  for (const route of knownRoutes) {
    const idx = currentPath.indexOf(route);
    if (idx !== -1) {
      const basePrefix = currentPath.slice(0, idx) || '/';
      const normalizedBase = basePrefix.endsWith('/') ? basePrefix : `${basePrefix}/`;
      const routeSuffix = currentPath.slice(idx);
      const search = window.location.search || '';
      window.history.replaceState(null, '', `${normalizedBase}#${routeSuffix}${search}`);
      break;
    }
  }
}

createRoot(document.getElementById('root')!).render(<App />);
