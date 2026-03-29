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
  "hsl(120 50% 50%)",
  "hsl(15 80% 55%)",
];

const SHAPES = ["circle", "rect", "star", "streamer", "ring"] as const;

const Confetti = ({ active, originX = 50, originY = 50 }: ConfettiProps) => {
  const particles = useMemo(
    () =>
      Array.from({ length: 80 }, (_, i) => ({
        id: i,
        angle: (Math.random() * 360 * Math.PI) / 180,
        distance: 120 + Math.random() * 300,
        size: 4 + Math.random() * 8,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rotateX: Math.random() * 1080 - 540,
        rotateY: Math.random() * 1080 - 540,
        rotateZ: Math.random() * 720 - 360,
        delay: Math.random() * 0.25,
        duration: 1.2 + Math.random() * 0.8,
        shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
        gravity: 30 + Math.random() * 80,
        wobbleAmplitude: 10 + Math.random() * 30,
        wobbleSpeed: 2 + Math.random() * 4,
      })),
    []
  );

  if (!active) return null;

  return (
    <div
      className="absolute pointer-events-none overflow-visible"
      style={{
        left: 0,
        top: 0,
        right: 0,
        bottom: 0,
        zIndex: 999,
        perspective: "800px",
      }}
    >
      {particles.map((p) => {
        const endX = Math.cos(p.angle) * p.distance;
        const endY = Math.sin(p.angle) * p.distance + p.gravity;

        return (
          <motion.div
            key={p.id}
            className="absolute"
            style={{
              left: `${originX}%`,
              top: `${originY}%`,
              transformStyle: "preserve-3d",
            }}
            initial={{
              scale: 0,
              x: 0,
              y: 0,
              rotateX: 0,
              rotateY: 0,
              rotateZ: 0,
              opacity: 1,
            }}
            animate={{
              scale: [0, 1.5, 1, 0.6],
              x: [0, endX * 0.4, endX * 0.8 + Math.sin(p.wobbleSpeed) * p.wobbleAmplitude, endX],
              y: [0, endY * 0.2, endY * 0.6, endY + p.gravity],
              rotateX: p.rotateX,
              rotateY: p.rotateY,
              rotateZ: p.rotateZ,
              opacity: [1, 1, 0.8, 0],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          >
            {p.shape === "circle" && (
              <div
                style={{
                  width: p.size,
                  height: p.size,
                  borderRadius: "50%",
                  backgroundColor: p.color,
                  boxShadow: `0 0 ${p.size}px ${p.color}`,
                }}
              />
            )}
            {p.shape === "rect" && (
              <div
                style={{
                  width: p.size * 0.5,
                  height: p.size * 1.2,
                  backgroundColor: p.color,
                  borderRadius: "1px",
                }}
              />
            )}
            {p.shape === "star" && (
              <div
                style={{
                  fontSize: p.size * 1.5,
                  color: p.color,
                  lineHeight: 1,
                  textShadow: `0 0 ${p.size}px ${p.color}`,
                }}
              >
                ✦
              </div>
            )}
            {p.shape === "streamer" && (
              <div
                style={{
                  width: p.size * 0.3,
                  height: p.size * 2.5,
                  background: `linear-gradient(180deg, ${p.color}, transparent)`,
                  borderRadius: "2px",
                }}
              />
            )}
            {p.shape === "ring" && (
              <div
                style={{
                  width: p.size,
                  height: p.size,
                  borderRadius: "50%",
                  border: `2px solid ${p.color}`,
                  boxShadow: `0 0 ${p.size / 2}px ${p.color}`,
                }}
              />
            )}
          </motion.div>
        );
      })}
    </div>
  );
};

export default Confetti;
