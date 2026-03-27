import { useState, Suspense, lazy } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { techniques } from '../data/jjkData';

const TechniquesScene = lazy(() => import('../components/three/TechniquesScene'));

function PowerBar({ level, color }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-1.5 bg-surface2 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: color }}
          initial={{ width: 0 }}
          animate={{ width: `${level * 10}%` }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
        />
      </div>
      <span className="font-mono text-xs text-white/40 w-8">{level}/10</span>
    </div>
  );
}

function TechniqueNode({ technique, isActive, onClick, index }) {
  const angle = (index / techniques.length) * 360;
  const radius = typeof window !== 'undefined' && window.innerWidth < 640 ? 120 : 180;
  const x = Math.cos((angle * Math.PI) / 180) * radius;
  const y = Math.sin((angle * Math.PI) / 180) * radius;

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.06 }}
      onClick={() => onClick(technique)}
      data-hover
      className="absolute flex flex-col items-center gap-1 group"
      style={{
        left: `calc(50% + ${x}px)`,
        top: `calc(50% + ${y}px)`,
        transform: 'translate(-50%, -50%)',
      }}
    >
      {/* Node */}
      <motion.div
        className="w-10 h-10 rounded-full border-2 flex items-center justify-center relative"
        style={{ borderColor: technique.color }}
        animate={isActive ? {
          boxShadow: [`0 0 10px ${technique.color}`, `0 0 25px ${technique.color}`, `0 0 10px ${technique.color}`],
        } : {}}
        transition={{ duration: 1, repeat: Infinity }}
      >
        <div
          className="w-3 h-3 rounded-full"
          style={{
            background: technique.color,
            boxShadow: `0 0 8px ${technique.color}`,
          }}
        />
        {isActive && (
          <motion.div
            className="absolute inset-[-4px] rounded-full border"
            style={{ borderColor: technique.color }}
            animate={{ scale: [1, 1.5, 1], opacity: [1, 0, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        )}
      </motion.div>
      {/* Label */}
      <span
        className="font-mono text-[9px] text-white/50 group-hover:text-white/90 transition-colors text-center max-w-[80px] leading-tight"
        style={isActive ? { color: technique.color } : {}}
      >
        {technique.name}
      </span>
    </motion.button>
  );
}

export default function Techniques() {
  const [active, setActive] = useState(techniques[0]);

  return (
    <div className="min-h-screen bg-bg pt-20 pb-16">
      {/* Header */}
      <div className="px-6 md:px-12 mb-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="font-mono text-xs text-accent/60 tracking-[0.5em] mb-3">◆ CURSED ENERGY LIBRARY</div>
          <h1 className="font-display text-4xl md:text-6xl text-white mb-2">TECHNIQUES</h1>
          <div className="h-px w-24 bg-primary" />
          <p className="mt-4 font-body text-sm text-white/40 max-w-lg">
            The complete archive of cursed techniques. Each node in the network represents a technique — select any to explore.
          </p>
        </motion.div>
      </div>

      <div className="px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Neural Network Visualization */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="relative rounded-xl overflow-hidden border border-white/5"
            style={{ height: '520px', background: '#0a0a0a' }}
          >
            {/* 3D Background */}
            <Suspense fallback={
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 border border-primary/40 rotate-45 animate-spin" />
              </div>
            }>
              <TechniquesScene techniques={techniques} activeId={active?.id} />
            </Suspense>

            {/* Node overlay */}
            <div className="absolute inset-0 pointer-events-none">
              <svg className="w-full h-full absolute inset-0" style={{ zIndex: 5 }}>
                {techniques.map((t, i) => {
                  const a1 = (i / techniques.length) * 360;
                  const r = 180;
                  const x1 = 50 + (Math.cos((a1 * Math.PI) / 180) * r * 100) / window.innerWidth * 50;
                  const y1 = 50 + (Math.sin((a1 * Math.PI) / 180) * r * 100) / 520 * 50;
                  const nextT = techniques[(i + 1) % techniques.length];
                  const a2 = ((i + 1) / techniques.length) * 360;
                  const x2 = 50 + (Math.cos((a2 * Math.PI) / 180) * r * 100) / window.innerWidth * 50;
                  const y2 = 50 + (Math.sin((a2 * Math.PI) / 180) * r * 100) / 520 * 50;
                  return (
                    <line
                      key={i}
                      x1={`${x1}%`} y1={`${y1}%`}
                      x2={`${x2}%`} y2={`${y2}%`}
                      stroke={active?.id === t.id ? t.color : '#6a0dad'}
                      strokeOpacity={active?.id === t.id ? 0.4 : 0.1}
                      strokeWidth="1"
                    />
                  );
                })}
              </svg>
            </div>

            <div className="absolute inset-0 pointer-events-auto" style={{ zIndex: 10 }}>
              {/* Center label */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center">
                  <div className="font-display text-2xl text-white/10">呪術</div>
                </div>
              </div>

              {/* Nodes */}
              {techniques.map((t, i) => (
                <TechniqueNode
                  key={t.id}
                  technique={t}
                  isActive={active?.id === t.id}
                  onClick={setActive}
                  index={i}
                />
              ))}
            </div>
          </motion.div>

          {/* Technique Detail */}
          <AnimatePresence mode="wait">
            {active && (
              <motion.div
                key={active.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="glass rounded-xl overflow-hidden"
              >
                {/* Top accent */}
                <div className="h-1 w-full" style={{ background: active.color }} />

                <div className="p-6 md:p-8">
                  {/* Category badge */}
                  <div className="flex items-center gap-3 mb-4">
                    <span
                      className="font-mono text-xs px-3 py-1 rounded border tracking-widest"
                      style={{ borderColor: `${active.color}40`, color: active.color, background: `${active.color}10` }}
                    >
                      {active.category}
                    </span>
                    <span className="font-mono text-xs text-white/30">POWER LEVEL</span>
                    <div className="flex-1">
                      <PowerBar level={active.level} color={active.color} />
                    </div>
                  </div>

                  {/* Name */}
                  <h2
                    className="font-display text-3xl text-white mb-1"
                    style={{ textShadow: `0 0 20px ${active.color}60` }}
                  >
                    {active.name}
                  </h2>
                  <div className="font-mono text-xs text-white/30 mb-6 tracking-widest">
                    USER: {active.user}
                  </div>

                  <div
                    className="h-px w-full mb-6"
                    style={{ background: active.color, opacity: 0.3 }}
                  />

                  {/* Description */}
                  <div className="mb-5">
                    <div className="font-mono text-xs text-white/30 tracking-widest mb-2">DESCRIPTION</div>
                    <p className="font-body text-sm text-white/70 leading-relaxed">{active.description}</p>
                  </div>

                  {/* Effect */}
                  <div
                    className="mb-5 rounded-lg p-4 border"
                    style={{ borderColor: `${active.color}30`, background: `${active.color}08` }}
                  >
                    <div className="font-mono text-xs mb-2" style={{ color: active.color }}>
                      EFFECT
                    </div>
                    <p className="font-body text-sm text-white/70">{active.effect}</p>
                  </div>

                  {/* Weakness */}
                  <div className="rounded-lg p-4 border border-danger/20 bg-danger/5">
                    <div className="font-mono text-xs text-danger-bright/60 mb-2">WEAKNESS</div>
                    <p className="font-body text-sm text-white/60">{active.weakness}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Technique quick-select grid */}
        <motion.div
          className="mt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="font-mono text-xs text-white/20 tracking-widest mb-4">ALL TECHNIQUES</div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {techniques.map((t) => (
              <button
                key={t.id}
                onClick={() => setActive(t)}
                data-hover
                className={`p-3 rounded-lg border text-left transition-all duration-200 ${
                  active?.id === t.id
                    ? 'border-opacity-60'
                    : 'border-white/5 hover:border-white/15'
                }`}
                style={active?.id === t.id ? {
                  borderColor: t.color,
                  background: `${t.color}10`,
                  boxShadow: `0 0 10px ${t.color}20`,
                } : {}}
              >
                <div
                  className="w-2 h-2 rounded-full mb-2"
                  style={{ background: t.color, boxShadow: `0 0 6px ${t.color}` }}
                />
                <div className="font-mono text-xs text-white/60 leading-tight">{t.name}</div>
                <div className="font-mono text-[10px] text-white/30 mt-1">{t.user}</div>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
