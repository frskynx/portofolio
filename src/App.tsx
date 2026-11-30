import { lazy, Suspense, useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Route, Routes, useLocation, useNavigationType } from 'react-router-dom';
import { SiteNav } from './components/SiteNav';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';

const AboutPage = lazy(() => import('./pages/AboutPage').then((module) => ({ default: module.AboutPage })));
const ProjectPage = lazy(() => import('./pages/ProjectPage').then((module) => ({ default: module.ProjectPage })));

function RouteContent() {
  const location = useLocation();
  const reducedMotion = useReducedMotion();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (location.pathname === '/' && navigationType === 'POP') {
      const frame = window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'instant' }));
      return () => window.cancelAnimationFrame(frame);
    }
    if (navigationType === 'PUSH') window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' });
  }, [location.pathname, navigationType, reducedMotion]);

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects/:slug" element={<Suspense fallback={<div className="route-loading" role="status">Opening project…</div>}><ProjectPage /></Suspense>} />
        <Route path="/about" element={<Suspense fallback={<div className="route-loading" role="status">Opening about page…</div>}><AboutPage /></Suspense>} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="app-shell">
      <SiteNav />
      <motion.div className="route-shell" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reducedMotion ? 0 : 0.35 }}>
        <RouteContent />
      </motion.div>
    </div>
  );
}
