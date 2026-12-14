import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// The page scrolls inside .app-container (not window), so reset that on every route change.
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.querySelector('.app-container')?.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}
