import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function DomainExpansion({ active, onClose }) {
  useEffect(() => {
    if (active) {
      const timer = setTimeout(onClose, 4000);
      return () => clearTimeout(timer);
    }
  }, [active, onClose]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
        >
          {/* Dark overlay */}
          <motion.div
            className="absolute inset-0 bg-black"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.92 }}
            exit={{ opacity: 0 }}
          />

          {/* Expanding rings */}
          {[1, 2, 3, 4, 5].map((i) => (
            <motion.div
              key={i}
              className="absolute rounded-full border"
              style={{ borderColor: i % 2 === 0 ? '#6a0dad' : '#00f0ff' }}
              initial={{ width: 0, height: 0, opacity: 1 }}
              animate={{
                width: `${i * 22}vmax`,
                height: `${i * 22}vmax`,
                opacity: 0,
              }}
              transition={{ duration: 1.5, delay: i * 0.15, ease: 'easeOut' }}
            />
          ))}

          {/* Floor pattern */}
          <motion.div
            className="absolute inset-0 opacity-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.15 }}
            style={{
              backgroundImage: `
                repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(106,13,173,0.3) 40px, rgba(106,13,173,0.3) 41px),
                repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(106,13,173,0.3) 40px, rgba(106,13,173,0.3) 41px)
              `,
            }}
          />

          {/* Bone pattern overlay */}
          <motion.div
            className="absolute inset-0 flex items-end justify-center pb-12 opacity-20"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 0.25, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            <div className="font-mono text-xs text-white/30 tracking-widest text-center">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="mb-1">
                  {'◆ ◇ ◆ ◇ ◆ ◇ ◆ ◇ ◆ ◇ ◆ ◇ ◆ ◇ ◆'}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Central shrine effect */}
          <motion.div
            className="relative z-10 text-center"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, ease: 'backOut', delay: 0.2 }}
          >
            {/* Rotating outer ring */}
            <motion.div
              className="absolute inset-[-60px] border-2 border-primary/60 rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute inset-[-40px] border border-accent/40 rounded-full"
              animate={{ rotate: -360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            />

            {/* Japanese text */}
            <motion.div
              className="font-display text-8xl md:text-[10rem] text-white relative"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              style={{ textShadow: '0 0 30px #6a0dad, 0 0 60px #6a0dad, 0 0 100px #8b0000' }}
            >
              呪域
            </motion.div>

            <motion.div
              className="font-mono text-lg md:text-2xl text-accent tracking-[0.4em] mt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              style={{ textShadow: '0 0 20px #00f0ff' }}
            >
              DOMAIN EXPANSION
            </motion.div>

            <motion.div
              className="font-mono text-sm text-white/50 tracking-[0.6em] mt-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              MALEVOLENT SHRINE
            </motion.div>
          </motion.div>

          {/* Particle burst */}
          {Array.from({ length: 24 }).map((_, i) => {
            const angle = (i / 24) * 360;
            const distance = 200 + Math.random() * 200;
            return (
              <motion.div
                key={i}
                className="absolute w-1 h-1 rounded-full"
                style={{
                  background: i % 3 === 0 ? '#00f0ff' : i % 3 === 1 ? '#6a0dad' : '#ff2020',
                  left: '50%',
                  top: '50%',
                }}
                initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                animate={{
                  x: Math.cos((angle * Math.PI) / 180) * distance,
                  y: Math.sin((angle * Math.PI) / 180) * distance,
                  opacity: 0,
                  scale: 3,
                }}
                transition={{ duration: 1.5, delay: 0.3, ease: 'easeOut' }}
              />
            );
          })}

          {/* Skip hint */}
          <motion.div
            className="absolute bottom-8 left-0 right-0 text-center font-mono text-xs text-white/30 tracking-widest"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            CLICK ANYWHERE TO CLOSE
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
