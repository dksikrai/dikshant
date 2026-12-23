'use client';

import { usePathname } from 'next/navigation';
import { useLayoutEffect } from 'react';

/**
 * On route change: scroll to top, or to the `#section` in the URL.
 * Home sections can mount after the route change, so a hash target may need a few retries.
 */
const ScrollToTop = () => {
  const pathname = usePathname();

  useLayoutEffect(() => {
    const hash = window.location.hash;
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      return undefined;
    }
    let tries = 0;
    let timer;
    const seek = () => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else if (tries++ < 30) {
        timer = setTimeout(seek, 100);
      }
    };
    seek();
    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
};

export default ScrollToTop;
