import { useMemo } from "react";
import { motion } from "framer-motion";

const MagicalBackground = () => {
  const orbs = useMemo(
    () =>
      Array.from({ length: 5 }, (_, i) => ({
        id: i,
        left: 10 + Math.random() * 80,
        top: 10 + Math.random() * 80,
        size: 80 + Math.random() * 160,
        duration: 12 + Math.random() * 10,
        delay: Math.random() * 5,
        hue: [42, 280, 340, 205, 42][i],
      })),
    []
  );

  const particles = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 2 + Math.random() * 4,
        duration: 6 + Math.random() * 8,
        delay: Math.random() * 8,
      })),
    []
  );

  const fireflies = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 3 + Math.random() * 5,
        duration: 4 + Math.random() * 6,
        delay: Math.random() * 4,
      })),
    []
  );

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Glowing orbs */}
      {orbs.map((orb) => (
        <motion.div
          key={`orb-${orb.id}`}
          className="absolute rounded-full"
          style={{
            left: `${orb.left}%`,
            top: `${orb.top}%`,
            width: orb.size,
            height: orb.size,
            background: `radial-gradient(circle, hsl(${orb.hue} 60% 50% / 0.08) 0%, transparent 70%)`,
            filter: "blur(30px)",
          }}
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -25, 15, 0],
            scale: [1, 1.2, 0.9, 1],
            opacity: [0.4, 0.7, 0.3, 0.4],
          }}
          transition={{
            duration: orb.duration,
            delay: orb.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Rising particles */}
      {particles.map((p) => (
        <motion.div
          key={`particle-${p.id}`}
          className="absolute rounded-full"
          style={{
            left: `${p.left}%`,
            bottom: -10,
            width: p.size,
            height: p.size,
            background: `radial-gradient(circle, hsl(42 80% 55% / 0.6), transparent)`,
          }}
          animate={{
            y: [0, -window.innerHeight - 50],
            x: [0, Math.sin(p.id) * 40],
            opacity: [0, 0.8, 0.6, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}

      {/* Fireflies */}
      {fireflies.map((f) => (
        <motion.div
          key={`firefly-${f.id}`}
          className="absolute rounded-full"
          style={{
            left: `${f.left}%`,
            top: `${f.top}%`,
            width: f.size,
            height: f.size,
            background: `radial-gradient(circle, hsl(42 80% 70% / 0.9), hsl(42 80% 55% / 0.3), transparent)`,
            boxShadow: `0 0 ${f.size * 2}px hsl(42 80% 55% / 0.4)`,
          }}
          animate={{
            x: [0, 20, -15, 10, 0],
            y: [0, -15, 10, -20, 0],
            opacity: [0, 1, 0.4, 1, 0],
            scale: [0.5, 1, 0.7, 1.1, 0.5],
          }}
          transition={{
            duration: f.duration,
            delay: f.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

export default MagicalBackground;
