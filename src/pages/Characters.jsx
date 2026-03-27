import { useState, useRef, useEffect, Suspense, lazy } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { characters, filterOptions } from '../data/jjkData';

const CharacterScene = lazy(() => import('../components/three/CharacterScene'));
const CARD_BLUE = '#38bdf8';

function StatusBadge({ status }) {
  const cls = status === 'Alive' ? 'status-alive' : status === 'Dead' ? 'status-dead' : 'status-unknown';
  return (
    <span className={`${cls} text-xs font-mono px-2 py-0.5 rounded tracking-widest`}>
      {status === 'Alive' ? '● ALIVE' : status === 'Dead' ? '✕ DEAD' : '? UNKNOWN'}
    </span>
  );
}

function CharacterCard({ character, onClick, index }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -20;
    cardRef.current.style.transform = `perspective(600px) rotateX(${y}deg) rotateY(${x}deg) translateY(-4px)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(600px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onClick(character)}
      data-hover
      className="relative bg-surface border border-white/5 hover:border-sky-400/60 rounded-lg overflow-hidden cursor-pointer transition-all duration-300 group"
      style={{ transformStyle: 'preserve-3d', willChange: 'transform', transition: 'border-color 0.3s' }}
    >
      {/* Energy color bar */}
      <div
        className="absolute top-0 left-0 right-0 h-px transition-all duration-300 group-hover:h-0.5"
        style={{ background: CARD_BLUE, boxShadow: `0 0 8px ${CARD_BLUE}` }}
      />

      {/* Animated background glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-lg"
        style={{ background: CARD_BLUE }}
      />

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="font-display text-sm text-white group-hover:text-sky-300 transition-colors mb-1">
              {character.name}
            </h3>
            <div className="font-mono text-xs text-white/40 tracking-wider">{character.grade}</div>
          </div>
          <StatusBadge status={character.status} />
        </div>

        {/* Energy orb */}
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center border relative overflow-hidden"
            style={{ borderColor: `${CARD_BLUE}55`, background: `${CARD_BLUE}1A` }}
          >
            <div
              className="w-4 h-4 rounded-full animate-pulse"
              style={{ background: CARD_BLUE, boxShadow: `0 0 10px ${CARD_BLUE}` }}
            />
          </div>
          <div>
            <div className="font-mono text-xs text-white/40 mb-0.5">ROLE</div>
            <div className="font-body text-sm text-white/70">{character.role}</div>
          </div>
        </div>

        {/* Technique preview */}
        <div className="bg-surface2 rounded px-3 py-2 mb-3">
          <div className="font-mono text-xs text-white/30 mb-1">CURSED TECHNIQUE</div>
          <div
            className="font-body text-sm font-semibold truncate"
            style={{ color: CARD_BLUE }}
          >
            {character.cursedTechnique}
          </div>
        </div>

        {/* Affiliation */}
        <div className="font-mono text-xs text-white/30 truncate">{character.affiliation}</div>

        {/* Hover action */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-transparent group-hover:bg-sky-400/40 transition-all duration-300" />
        <div className="absolute bottom-3 right-3 font-mono text-xs text-white/0 group-hover:text-sky-300/70 transition-colors tracking-widest">
          ENTER →
        </div>
      </div>
    </motion.div>
  );
}

function CharacterDetail({ character, onClose }) {
  const [techniqueActive, setTechniqueActive] = useState(false);
  const [activeAbility, setActiveAbility] = useState(null);

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* 3D Background */}
      <div className="absolute inset-0" style={{ background: character.bgColor || '#0a0a0a' }}>
        <Suspense fallback={null}>
          <CharacterScene character={character} techniqueActive={techniqueActive} />
        </Suspense>
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content Panel */}
      <motion.div
        className="relative z-10 ml-auto w-full md:w-[480px] h-full overflow-y-auto no-scrollbar"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      >
        <div className="glass h-full p-6 md:p-8">
          {/* Close */}
          <div className="flex items-center justify-between mb-8">
            <div className="font-mono text-xs text-white/30 tracking-widest">CHARACTER FILE</div>
            <button
              onClick={onClose}
              data-hover
              className="w-8 h-8 border border-white/20 hover:border-danger-bright flex items-center justify-center text-white/50 hover:text-danger-bright transition-all"
            >
              ✕
            </button>
          </div>

          {/* Name + Status */}
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <StatusBadge status={character.status} />
              <span className="font-mono text-xs text-white/30">{character.grade}</span>
            </div>
            <h2
              className="font-display text-3xl md:text-4xl text-white mb-1"
              style={{ textShadow: `0 0 20px ${character.energyColor}60` }}
            >
              {character.name}
            </h2>
            <div className="font-mono text-xs text-white/40 tracking-widest">{character.affiliation}</div>
          </div>

          {/* Energy bar */}
          <div
            className="h-px w-full mb-6"
            style={{ background: character.energyColor, boxShadow: `0 0 8px ${character.energyColor}` }}
          />

          {/* Description */}
          <div className="mb-6">
            <div className="font-mono text-xs text-white/30 tracking-widest mb-2">BACKGROUND</div>
            <p className="font-body text-sm text-white/70 leading-relaxed">{character.description}</p>
          </div>

          {/* Personality */}
          <div className="mb-6">
            <div className="font-mono text-xs text-white/30 tracking-widest mb-2">PERSONALITY</div>
            <p className="font-body text-sm text-white/70 leading-relaxed">{character.personality}</p>
          </div>

          {/* Cursed Technique */}
          <div className="mb-6 bg-surface2 rounded-lg p-4 border"
            style={{ borderColor: `${character.energyColor}30` }}>
            <div className="font-mono text-xs text-white/30 tracking-widest mb-2">CURSED TECHNIQUE</div>
            <h3
              className="font-display text-lg mb-2"
              style={{ color: character.energyColor, textShadow: `0 0 10px ${character.energyColor}60` }}
            >
              {character.cursedTechnique}
            </h3>
            <p className="font-body text-sm text-white/60 leading-relaxed">{character.techniqueDescription}</p>

            {/* Activate technique button */}
            <button
              onClick={() => setTechniqueActive(!techniqueActive)}
              data-hover
              className={`mt-4 w-full py-2.5 font-mono text-xs tracking-widest border transition-all duration-300 ${
                techniqueActive
                  ? 'border-danger-bright text-danger-bright bg-danger/20'
                  : 'border-primary/50 text-primary hover:border-accent hover:text-accent'
              }`}
              style={techniqueActive ? { boxShadow: `0 0 15px ${character.energyColor}50` } : {}}
            >
              {techniqueActive ? '◉ TECHNIQUE ACTIVE' : '◈ ACTIVATE TECHNIQUE'}
            </button>
          </div>

          {/* Abilities */}
          <div className="mb-6">
            <div className="font-mono text-xs text-white/30 tracking-widest mb-3">ABILITIES</div>
            <div className="flex flex-wrap gap-2">
              {character.abilities.map((ability) => (
                <button
                  key={ability}
                  data-hover
                  onClick={() => setActiveAbility(activeAbility === ability ? null : ability)}
                  className={`px-3 py-1.5 font-mono text-xs rounded border transition-all duration-200 ${
                    activeAbility === ability
                      ? 'border-accent/60 text-accent bg-accent/10'
                      : 'border-white/10 text-white/50 hover:border-white/30 hover:text-white/80'
                  }`}
                >
                  {ability}
                </button>
              ))}
            </div>
          </div>

          {/* Technique visualization when active */}
          <AnimatePresence>
            {techniqueActive && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-6 overflow-hidden"
              >
                <div
                  className="rounded-lg p-4 border"
                  style={{
                    borderColor: `${character.energyColor}50`,
                    background: `${character.energyColor}10`,
                  }}
                >
                  <div
                    className="font-display text-xl mb-1 animate-flicker"
                    style={{
                      color: character.energyColor,
                      textShadow: `0 0 20px ${character.energyColor}`,
                    }}
                  >
                    ⚡ {character.cursedTechnique.toUpperCase()}
                  </div>
                  <div className="font-mono text-xs text-white/40">TECHNIQUE UNLEASHED</div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Role info */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-surface2 rounded p-3">
              <div className="font-mono text-xs text-white/30 mb-1">ROLE</div>
              <div className="font-body text-sm text-white/70">{character.role}</div>
            </div>
            <div className="bg-surface2 rounded p-3">
              <div className="font-mono text-xs text-white/30 mb-1">GRADE</div>
              <div className="font-body text-sm text-white/70">{character.grade}</div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Characters() {
  const [selected, setSelected] = useState(null);
  const [statusFilter, setStatusFilter] = useState('All');
  const [roleFilter, setRoleFilter] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = characters.filter((c) => {
    if (statusFilter !== 'All' && c.status !== statusFilter) return false;
    if (roleFilter !== 'All' && c.role !== roleFilter) return false;
    if (search && !c.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-bg pt-20 pb-16">
      {/* Header */}
      <div className="px-6 md:px-12 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="font-mono text-xs text-accent/60 tracking-[0.5em] mb-3">◆ SORCERER DATABASE</div>
          <h1 className="font-display text-4xl md:text-6xl text-white mb-2">CHARACTERS</h1>
          <div className="h-px w-24 bg-primary" />
        </motion.div>
      </div>

      {/* Filters */}
      <motion.div
        className="px-6 md:px-12 mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
          {/* Search */}
          <div className="relative flex-1 max-w-xs">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="SEARCH SORCERERS..."
              className="w-full bg-surface border border-white/10 focus:border-accent/50 rounded px-4 py-2.5 font-mono text-xs text-white placeholder-white/20 outline-none tracking-wider transition-colors"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-white/20 text-xs">◉</span>
          </div>

          {/* Status filter */}
          <div className="flex gap-2 flex-wrap">
            {filterOptions.status.map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                data-hover
                className={`px-3 py-1.5 font-mono text-xs rounded border transition-all ${
                  statusFilter === s
                    ? 'border-primary text-accent bg-primary/20'
                    : 'border-white/10 text-white/40 hover:border-white/30 hover:text-white/70'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Role filter */}
          <div className="flex gap-2 flex-wrap">
            {filterOptions.role.map((r) => (
              <button
                key={r}
                onClick={() => setRoleFilter(r)}
                data-hover
                className={`px-3 py-1.5 font-mono text-xs rounded border transition-all ${
                  roleFilter === r
                    ? 'border-accent text-accent bg-accent/10'
                    : 'border-white/10 text-white/40 hover:border-white/30'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Grid */}
      <div className="px-6 md:px-12">
        {filtered.length === 0 ? (
          <div className="text-center py-20 font-mono text-white/20 text-sm">
            NO MATCHES FOUND
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((char, i) => (
              <CharacterCard
                key={char.id}
                character={char}
                onClick={setSelected}
                index={i}
              />
            ))}
          </div>
        )}
      </div>

      {/* Character Detail Modal */}
      <AnimatePresence>
        {selected && (
          <CharacterDetail character={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
