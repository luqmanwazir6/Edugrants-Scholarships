import { motion } from 'framer-motion';

interface ParticleSpec {
  id: number;
  x: string;
  y: string;
  size: number;
  duration: number;
  delay: number;
  tint: string;
}

const particles: ParticleSpec[] = [
  { id: 1, x: '8%', y: '18%', size: 10, duration: 7, delay: 0, tint: 'bg-white/45' },
  { id: 2, x: '18%', y: '72%', size: 14, duration: 9, delay: 1.2, tint: 'bg-[#FFC928]/45' },
  { id: 3, x: '28%', y: '28%', size: 7, duration: 6.5, delay: 0.5, tint: 'bg-white/55' },
  { id: 4, x: '74%', y: '20%', size: 12, duration: 8, delay: 0.8, tint: 'bg-white/40' },
  { id: 5, x: '86%', y: '64%', size: 16, duration: 10, delay: 1.5, tint: 'bg-[#FFC928]/35' },
  { id: 6, x: '92%', y: '34%', size: 8, duration: 7.5, delay: 0.2, tint: 'bg-white/50' },
  { id: 7, x: '48%', y: '14%', size: 6, duration: 6, delay: 1.8, tint: 'bg-white/50' },
  { id: 8, x: '62%', y: '80%', size: 11, duration: 8.5, delay: 0.9, tint: 'bg-white/35' },
];

export function FloatingParticles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {particles.map((p) => (
        <motion.span
          key={p.id}
          style={{ left: p.x, top: p.y, width: p.size, height: p.size }}
          className={`absolute rounded-full blur-[0.5px] ${p.tint}`}
          animate={{
            y: [-10, 12, -10],
            x: [-6, 6, -6],
            opacity: [0.45, 0.9, 0.45],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
