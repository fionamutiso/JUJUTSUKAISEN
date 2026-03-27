import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { seasons } from '../data/jjkData';

function ArcCard({ arc, index, color }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className="border border-white/5 hover:border-white/10 rounded-lg overflow-hidden transition-all"
    >
      <button
        onClick={() => setOpen(!open)}
        data-hover
        className="w-full flex items-center justify-between p-4 text-left hover:bg-white/2 transition-colors"
      >
        <div>
          <div className="font-mono text-xs text-white/30 mb-1">ARC {String(index + 1).padStart(2, '0')} — EP {arc.episodes}</div>
          <div className="font-display text-sm text-white">{arc.name}</div>
        </div>
        <motion.div
          animate={{ rotate: open ? 45 : 0 }}
          className="text-white/40 text-lg flex-shrink-0 ml-4"
          style={{ color }}
        >
          ◆
        </motion.div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4">
              <div
                className="h-px w-full mb-4"
                style={{ background: color, opacity: 0.3 }}
              />
              <p className="font-body text-sm text-white/60 leading-relaxed mb-4">
                {arc.description}
              </p>
              <div>
                <div className="font-mono text-xs text-white/30 tracking-widest mb-2">KEY BATTLES</div>
                <div className="space-y-1">
                  {arc.fights.map((fight, i) => (
                    <div key={i} className="flex items-center gap-2 font-body text-sm text-white/50">
                      <span style={{ color, opacity: 0.6 }}>▸</span>
                      {fight}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function SeasonPanel({ season, index, onClick, isActive }) {
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 15;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -15;
    ref.current.style.transform = `perspective(800px) rotateX(${y}deg) rotateY(${x}deg) translateY(-8px)`;
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onClick(season)}
      data-hover
      className={`relative cursor-pointer rounded-xl overflow-hidden transition-all duration-300 group ${
        isActive ? 'ring-2' : ''
      }`}
      style={{
        background: '#111111',
        borderColor: season.color,
        boxShadow: isActive ? `0 0 30px ${season.color}40, 0 0 60px ${season.color}20` : '',
        transformStyle: 'preserve-3d',
        transition: 'box-shadow 0.3s',
      }}
    >
      {/* Color accent bar */}
      <div className="h-1 w-full" style={{ background: season.color }} />

      <div className="p-6">
        {/* Season label */}
        <div className="font-mono text-xs tracking-[0.4em] mb-3" style={{ color: season.color }}>
          {season.year} · {season.episodes} EPISODES
        </div>

        <h3 className="font-display text-2xl text-white mb-1 group-hover:text-accent transition-colors">
          {season.title}
        </h3>
        <div className="font-body text-sm text-white/50 mb-4 italic">{season.subtitle}</div>

        {/* Arc count */}
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-8 h-8 flex items-center justify-center border rounded"
            style={{ borderColor: `${season.color}40`, color: season.color }}
          >
            <span className="font-display text-sm">{season.arcs.length}</span>
          </div>
          <div>
            <div className="font-mono text-xs text-white/30">MAJOR ARCS</div>
          </div>
        </div>

        {/* Arc names preview */}
        <div className="space-y-1">
          {season.arcs.map((arc) => (
            <div key={arc.name} className="flex items-center gap-2 font-mono text-xs text-white/40">
              <span style={{ color: season.color, opacity: 0.6 }}>◆</span>
              {arc.name}
            </div>
          ))}
        </div>

        {/* Hover indicator */}
        <div className="absolute bottom-4 right-4 font-mono text-xs text-white/0 group-hover:text-accent/60 transition-colors">
          EXPLORE →
        </div>
      </div>

      {/* Hover overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity rounded-xl"
        style={{ background: season.color }}
      />
    </motion.div>
  );
}

export default function Seasons() {
  const [activeSeason, setActiveSeason] = useState(null);

  return (
    <div className="min-h-screen bg-bg pt-20 pb-16">
      {/* Header */}
      <div className="px-6 md:px-12 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="font-mono text-xs text-accent/60 tracking-[0.5em] mb-3">◆ STORY ARCHIVE</div>
          <h1 className="font-display text-4xl md:text-6xl text-white mb-2">SEASONS</h1>
          <div className="h-px w-24 bg-primary" />
          <p className="mt-4 font-body text-sm text-white/40 max-w-lg">
            Explore every season, arc, and battle in the Jujutsu Kaisen universe. Select a season to dive into detailed story arcs.
          </p>
        </motion.div>
      </div>

      {/* Season Grid */}
      <div className="px-6 md:px-12 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {seasons.map((season, i) => (
            <SeasonPanel
              key={season.id}
              season={season}
              index={i}
              onClick={(s) => setActiveSeason(activeSeason?.id === s.id ? null : s)}
              isActive={activeSeason?.id === season.id}
            />
          ))}
        </div>
      </div>

      {/* Season Detail */}
      <AnimatePresence>
        {activeSeason && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="px-6 md:px-12"
          >
            <div className="glass rounded-xl overflow-hidden">
              {/* Detail Header */}
              <div
                className="px-6 md:px-10 py-6 flex items-center justify-between border-b border-white/5"
              >
                <div>
                  <div className="font-mono text-xs tracking-widest mb-1" style={{ color: activeSeason.color }}>
                    SEASON DETAIL
                  </div>
                  <h2 className="font-display text-2xl text-white">
                    {activeSeason.title}: {activeSeason.subtitle}
                  </h2>
                </div>
                <button
                  onClick={() => setActiveSeason(null)}
                  data-hover
                  className="w-8 h-8 border border-white/20 hover:border-danger-bright flex items-center justify-center text-white/40 hover:text-danger-bright transition-all rounded"
                >
                  ✕
                </button>
              </div>

              {/* Timeline */}
              <div className="px-6 md:px-10 py-8">
                <div className="flex items-center gap-2 mb-8">
                  <div className="h-px flex-1" style={{ background: `${activeSeason.color}30` }} />
                  <div className="font-mono text-xs text-white/30 tracking-widest">STORY ARCS</div>
                  <div className="h-px flex-1" style={{ background: `${activeSeason.color}30` }} />
                </div>

                {/* Arc cards */}
                <div className="space-y-3">
                  {activeSeason.arcs.map((arc, i) => (
                    <ArcCard key={arc.name} arc={arc} index={i} color={activeSeason.color} />
                  ))}
                </div>

                {/* Stats */}
                <div className="mt-8 grid grid-cols-3 gap-4">
                  {[
                    { label: 'EPISODES', value: activeSeason.episodes },
                    { label: 'STORY ARCS', value: activeSeason.arcs.length },
                    {
                      label: 'MAJOR FIGHTS',
                      value: activeSeason.arcs.reduce((acc, a) => acc + a.fights.length, 0),
                    },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-surface2 rounded-lg p-4 text-center">
                      <div className="font-display text-2xl" style={{ color: activeSeason.color }}>
                        {stat.value}
                      </div>
                      <div className="font-mono text-xs text-white/30 mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
