import { useEffect, useRef, useCallback } from "react";

interface GlitterPoint {
  x: number;
  y: number;
  size: number;
  opacity: number;
  hue: number;
  createdAt: number;
  vx: number;
  vy: number;
}

const LIFETIME = 10000; // 10 seconds

const GlitterTrail = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointsRef = useRef<GlitterPoint[]>([]);
  const rafRef = useRef<number>(0);
  const lastMouseRef = useRef({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const now = Date.now();
    const dx = e.clientX - lastMouseRef.current.x;
    const dy = e.clientY - lastMouseRef.current.y;
    const speed = Math.sqrt(dx * dx + dy * dy);

    // Spawn more particles when moving faster
    const count = Math.min(Math.floor(speed / 3) + 1, 5);
    for (let i = 0; i < count; i++) {
      pointsRef.current.push({
        x: e.clientX + (Math.random() - 0.5) * 8,
        y: e.clientY + (Math.random() - 0.5) * 8,
        size: 1.5 + Math.random() * 3,
        opacity: 0.7 + Math.random() * 0.3,
        hue: Math.random() > 0.5 ? 42 : (Math.random() > 0.5 ? 340 : 205),
        createdAt: now,
        vx: (Math.random() - 0.5) * 0.5,
        vy: Math.random() * 0.3 + 0.1,
      });
    }

    lastMouseRef.current = { x: e.clientX, y: e.clientY };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);

    const animate = () => {
      const now = Date.now();
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Remove expired
      pointsRef.current = pointsRef.current.filter(
        (p) => now - p.createdAt < LIFETIME
      );

      for (const p of pointsRef.current) {
        const age = now - p.createdAt;
        const life = 1 - age / LIFETIME;
        const alpha = p.opacity * life * life; // quadratic fade

        // Drift
        p.x += p.vx;
        p.y += p.vy;

        // Twinkle
        const twinkle = 0.5 + 0.5 * Math.sin(age * 0.008 + p.x);
        const finalAlpha = alpha * twinkle;

        if (finalAlpha <= 0.01) continue;

        const size = p.size * (0.5 + life * 0.5);

        // Glow
        ctx.save();
        ctx.globalAlpha = finalAlpha * 0.3;
        ctx.fillStyle = `hsl(${p.hue} 80% 70%)`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, size * 3, 0, Math.PI * 2);
        ctx.fill();

        // Core sparkle
        ctx.globalAlpha = finalAlpha;
        ctx.fillStyle = `hsl(${p.hue} 80% 85%)`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
        ctx.fill();

        // Star cross
        if (size > 2) {
          ctx.globalAlpha = finalAlpha * 0.6;
          ctx.strokeStyle = `hsl(${p.hue} 70% 90%)`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(p.x - size * 2, p.y);
          ctx.lineTo(p.x + size * 2, p.y);
          ctx.moveTo(p.x, p.y - size * 2);
          ctx.lineTo(p.x, p.y + size * 2);
          ctx.stroke();
        }

        ctx.restore();
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, [handleMouseMove]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[100]"
      style={{ mixBlendMode: "screen" }}
    />
  );
};

export default GlitterTrail;
