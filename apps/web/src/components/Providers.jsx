'use client';

import { MotionConfig, LazyMotion } from 'framer-motion';
import { IconContext } from 'react-icons';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import ErrorBoundary from '@/components/ErrorBoundary.jsx';
import ScrollProgress from '@/components/ScrollProgress.jsx';
import ScrollToTop from '@/components/ScrollToTop.jsx';
import WhatsAppFloat from '@/components/WhatsAppFloat.jsx';
import { Toaster } from '@/components/ui/sonner';

/** Client-only app shell (motion, icons, toasts, analytics). Wraps every server-rendered route. */
export default function Providers({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={() => import('@/lib/motionFeatures.js').then((mod) => mod.default)}>
        <IconContext.Provider value={{ attr: { 'aria-hidden': 'true', focusable: 'false' } }}>
          <ScrollProgress />
          <ScrollToTop />
          <ErrorBoundary>{children}</ErrorBoundary>
          <Toaster position="bottom-right" richColors />
          <WhatsAppFloat />
          <Analytics />
          <SpeedInsights />
        </IconContext.Provider>
      </LazyMotion>
    </MotionConfig>
  );
}
