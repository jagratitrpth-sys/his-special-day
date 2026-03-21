import { useMemo } from "react";
import { motion } from "framer-motion";

interface ConfettiProps {
  active: boolean;
  originX?: number;
  originY?: number;
}

const COLORS = [
  "hsl(42 80% 55%)",
  "hsl(340 50% 55%)",
  "hsl(205 65% 62%)",
  "hsl(42 70% 75%)",
  "hsl(280 30% 55%)",
  "hsl(0 0% 95%)",
];

const Confetti = ({ active, originX = 50, originY = 50 }: ConfettiProps) => {
  const particles = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        angle: (Math.random() * 360 * Math.PI) / 180,
        distance: 60 + Math.random() * 140,
        size: 4 + Math.random() * 6,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rotation: Math.random() * 720 - 360,
        delay: Math.random() * 0.15,
        shape: Math.random() > 0.5 ? "circle" : "rect",
      })),
    []
  );

  if (!active) return null;

  return (
    <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute"
          style={{
            left: `${originX}%`,
            top: `${originY}%`,
            width: p.shape === "circle" ? p.size : p.size * 0.6,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: p.shape === "circle" ? "50%" : "1px",
          }}
          initial={{ scale: 0, x: 0, y: 0, rotate: 0, opacity: 1 }}
          animate={{
            scale: [0, 1.2, 0.8],
            x: Math.cos(p.angle) * p.distance,
            y: Math.sin(p.angle) * p.distance + 40,
            rotate: p.rotation,
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: 0.8,
            delay: p.delay,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
};

export default Confetti;
