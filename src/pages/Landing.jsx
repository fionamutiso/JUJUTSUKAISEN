import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Suspense, lazy } from 'react';

const LandingScene = lazy(() => import('../components/three/LandingScene'));

export default function Landing() {
  const navigate = useNavigate();
  const [entered, setEntered] = useState(false);
  const mousePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    document.documentElement.classList.add('landing-no-scroll');
    document.body.classList.add('landing-no-scroll');

    const handleMouse = (e) => {
      mousePos.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: -(e.clientY / window.innerHeight - 0.5) * 2,
      };
    };
    window.addEventListener('mousemove', handleMouse);
    return () => {
      window.removeEventListener('mousemove', handleMouse);
      document.documentElement.classList.remove('landing-no-scroll');
      document.body.classList.remove('landing-no-scroll');
    };
  }, []);

  const handleEnter = () => {
    setEntered(true);
    setTimeout(() => navigate('/characters'), 800);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-bg flex items-center justify-center">
      {/* 3D Background */}
      <Suspense fallback={
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 border border-primary/50 rotate-45 animate-spin" />
        </div>
      }>
        <LandingScene mousePos={mousePos} />
      </Suspense>

      {/* Scanline effect */}
      <div
        className="absolute inset-0 pointer-events-none z-10 opacity-5"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.5) 2px, rgba(0,0,0,0.5) 4px)',
        }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{ background: 'radial-gradient(ellipse at center, transparent 40%, #0a0a0a 100%)' }}
      />

      {/* Content */}
      <div className="relative z-20 text-center px-4">
        {/* Top label */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="font-mono text-xs tracking-[0.5em] text-primary/70 mb-8"
        >
          ◆ JUJUTSU KAISEN UNIVERSE ◆
        </motion.div>

        {/* Main title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 1, ease: 'easeOut' }}
          className="mb-2"
        >
          <h1
            className="font-display text-5xl md:text-8xl lg:text-9xl text-white glitch-text"
            data-text="呪術廻戦"
            style={{ textShadow: '0 0 40px rgba(106,13,173,0.8), 0 0 80px rgba(106,13,173,0.4)' }}
          >
            呪術廻戦
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mb-12"
        >
          <h2 className="font-display text-lg md:text-3xl text-white/70 tracking-widest">
            JUJUTSU KAISEN
          </h2>
          <div className="mt-2 font-mono text-xs text-primary/60 tracking-[0.6em]">
            INTERACTIVE UNIVERSE
          </div>
        </motion.div>

        {/* Divider */}
        <motion.div
          className="flex items-center justify-center gap-4 mb-12"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <div className="h-px w-24 bg-primary/60" />
          <div className="w-2 h-2 bg-primary/70 rotate-45" />
          <div className="h-px w-24 bg-primary/60" />
        </motion.div>

        {/* Enter button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.8 }}
        >
          <button
            onClick={handleEnter}
            disabled={entered}
            data-hover
            className="group relative px-12 py-4 font-mono text-sm tracking-[0.4em] text-white border border-primary/60 hover:border-primary transition-all duration-300 overflow-hidden"
          >
            <span className="relative z-10 group-hover:text-primary/90 transition-colors">
              {entered ? 'ENTERING...' : 'ENTER DOMAIN'}
            </span>
            <div className="absolute inset-0 bg-primary/20 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300" />
            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary/60 opacity-70" />
            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-primary/60 opacity-70" />
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-primary/60 opacity-70" />
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary/60 opacity-70" />
          </button>
        </motion.div>
      </div>

      {/* Corner decorations */}
      <div className="absolute top-6 left-6 pointer-events-none z-20">
        <div className="w-8 h-8 border-t-2 border-l-2 border-primary/40" />
      </div>
      <div className="absolute top-6 right-6 pointer-events-none z-20">
        <div className="w-8 h-8 border-t-2 border-r-2 border-primary/40" />
      </div>
      <div className="absolute bottom-6 left-6 pointer-events-none z-20">
        <div className="w-8 h-8 border-b-2 border-l-2 border-primary/40" />
      </div>
      <div className="absolute bottom-6 right-6 pointer-events-none z-20">
        <div className="w-8 h-8 border-b-2 border-r-2 border-primary/40" />
      </div>

      {/* Exit transition */}
      {entered && (
        <motion.div
          className="absolute inset-0 bg-black z-30"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        />
      )}
    </div>
  );
}
