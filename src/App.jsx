import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useState, useEffect, lazy, Suspense } from 'react';
import Navbar from './components/ui/Navbar';
import DomainExpansion from './components/effects/DomainExpansion';
import { useCursor } from './hooks/useCursor';

const Landing = lazy(() => import('./pages/Landing'));
const Characters = lazy(() => import('./pages/Characters'));
const Seasons = lazy(() => import('./pages/Seasons'));
const Techniques = lazy(() => import('./pages/Techniques'));

function PageLoader() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-bg z-50">
      <div className="relative">
        <div className="w-16 h-16 border border-primary/50 rotate-45 animate-spin" />
        <div className="absolute inset-2 border border-accent/30 rotate-12 animate-spin"
          style={{ animationDirection: 'reverse', animationDuration: '1s' }} />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-mono text-xs text-accent/60">呪</span>
        </div>
      </div>
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Routes location={location}>
          <Route path="/" element={<Landing />} />
          <Route path="/characters" element={<Characters />} />
          <Route path="/seasons" element={<Seasons />} />
          <Route path="/techniques" element={<Techniques />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function AppContent() {
  const [domainActive, setDomainActive] = useState(false);
  const { dotRef, ringRef } = useCursor();

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
      <div
        className="fixed inset-0 pointer-events-none z-[60] opacity-[0.025]"
        style={{
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
      <Navbar onDomainExpand={() => setDomainActive(true)} />
      <Suspense fallback={<PageLoader />}>
        <AnimatedRoutes />
      </Suspense>
      <DomainExpansion active={domainActive} onClose={() => setDomainActive(false)} />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
