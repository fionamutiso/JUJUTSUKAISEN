import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { path: '/', label: 'ENTER', icon: '⬡' },
  { path: '/seasons', label: 'SEASONS', icon: '◈' },
  { path: '/characters', label: 'CHARACTERS', icon: '◆' },
  { path: '/techniques', label: 'TECHNIQUES', icon: '◉' },
];

export default function Navbar({ onDomainExpand }) {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isLanding = location.pathname === '/';

  if (isLanding) return null;

  return (
    <>
      {/* Desktop Navbar */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="glass mx-4 md:mx-8 rounded-xl px-6 py-3 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group" data-hover>
            <div className="w-8 h-8 relative">
              <div className="absolute inset-0 border border-primary/60 rotate-45 group-hover:rotate-[135deg] transition-transform duration-500" />
              <div className="absolute inset-1 border border-accent/40 rotate-12 group-hover:rotate-[102deg] transition-transform duration-700" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-accent text-xs font-mono">呪</span>
              </div>
            </div>
            <span className="font-display text-sm text-white/80 group-hover:text-accent transition-colors">
              JJK
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  data-hover
                  className={`relative px-4 py-2 font-mono text-xs tracking-widest transition-all duration-200 group ${
                    active ? 'text-accent' : 'text-white/60 hover:text-white'
                  }`}
                >
                  <span className="mr-1 opacity-50">{link.icon}</span>
                  {link.label}
                  {active && (
                    <motion.div
                      layoutId="navIndicator"
                      className="absolute bottom-0 left-0 right-0 h-px bg-accent"
                    />
                  )}
                  <div className="absolute inset-0 border border-transparent group-hover:border-primary/30 rounded transition-all duration-200" />
                </Link>
              );
            })}
          </div>

          {/* Domain Expansion Button */}
          <div className="flex items-center gap-3">
            <button
              onClick={onDomainExpand}
              data-hover
              className="hidden md:flex items-center gap-2 px-4 py-2 border border-primary/50 text-primary hover:border-primary hover:text-accent hover:bg-primary/10 transition-all duration-200 font-mono text-xs tracking-widest rounded"
            >
              <span className="animate-pulse">◈</span>
              DOMAIN
            </button>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden text-white/60 hover:text-white p-2"
              onClick={() => setMenuOpen(!menuOpen)}
              data-hover
            >
              <div className="space-y-1.5">
                <span className={`block w-5 h-px bg-current transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                <span className={`block w-5 h-px bg-current transition-all ${menuOpen ? 'opacity-0' : ''}`} />
                <span className={`block w-5 h-px bg-current transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="md:hidden glass mx-4 mt-2 rounded-xl overflow-hidden"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  className={`block px-6 py-4 font-mono text-sm tracking-widest border-b border-white/5 transition-colors ${
                    location.pathname === link.path
                      ? 'text-accent bg-primary/10'
                      : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span className="mr-2">{link.icon}</span>
                  {link.label}
                </Link>
              ))}
              <button
                onClick={() => { onDomainExpand(); setMenuOpen(false); }}
                className="w-full px-6 py-4 font-mono text-sm text-primary hover:text-accent text-left tracking-widest"
              >
                ◈ DOMAIN EXPANSION
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
