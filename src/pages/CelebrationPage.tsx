import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import nightBg from "@/assets/night-bg.jpg";
import banner from "@/assets/happy-birthday-banner.png";
import StarField from "@/components/StarField";
import GlitterTrail from "@/components/GlitterTrail";

// Balloon colors: dark blue, silver, gold
const balloonColors = [
  { top: "hsl(220 70% 35%)", bottom: "hsl(220 75% 20%)", highlight: "hsl(220 70% 60%)" }, // dark blue
  { top: "hsl(0 0% 85%)", bottom: "hsl(0 0% 65%)", highlight: "hsl(0 0% 98%)" }, // silver
  { top: "hsl(45 85% 60%)", bottom: "hsl(40 80% 40%)", highlight: "hsl(50 90% 80%)" }, // gold
];

const Balloon = ({ side, index }: { side: "left" | "right"; index: number }) => {
  const c = balloonColors[index % 3];
  const horiz = side === "left" ? `${4 + (index % 2) * 7}%` : `${4 + (index % 2) * 7}%`;
  const vert = `${10 + index * 14}%`;
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ [side]: horiz, top: vert } as any}
      animate={{ y: [0, -14, 0], rotate: [-3, 3, -3] }}
      transition={{ duration: 4 + index * 0.4, repeat: Infinity, ease: "easeInOut" }}
    >
      <div
        className="w-16 h-20 md:w-20 md:h-24 rounded-full relative"
        style={{
          background: `radial-gradient(circle at 35% 30%, ${c.highlight} 0%, ${c.top} 40%, ${c.bottom} 100%)`,
          boxShadow: `0 6px 18px ${c.bottom.replace(")", " / 0.5)")}`,
        }}
      >
        <div
          className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2"
          style={{ background: c.bottom, clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
        />
      </div>
      <svg className="block mx-auto" width="2" height="80">
        <line x1="1" y1="0" x2="1" y2="80" stroke="hsl(0 0% 70% / 0.6)" strokeWidth="1" />
      </svg>
    </motion.div>
  );
};

const Present = ({ index, total }: { index: number; total: number }) => {
  // Distribute presents around the cake on the table
  const palette = [
    { box: "hsl(220 70% 30%)", ribbon: "hsl(45 85% 60%)" },
    { box: "hsl(0 0% 80%)", ribbon: "hsl(220 70% 40%)" },
    { box: "hsl(45 80% 50%)", ribbon: "hsl(0 0% 95%)" },
    { box: "hsl(330 50% 50%)", ribbon: "hsl(45 85% 65%)" },
    { box: "hsl(280 50% 45%)", ribbon: "hsl(0 0% 90%)" },
  ];
  const c = palette[index % palette.length];
  const size = 28 + (index % 3) * 8;

  // Layout: spread across two rows around cake
  const row = index < Math.ceil(total / 2) ? 0 : 1;
  const inRow = row === 0 ? index : index - Math.ceil(total / 2);
  const perRow = row === 0 ? Math.ceil(total / 2) : Math.floor(total / 2);
  const xPct = (inRow / Math.max(perRow - 1, 1)) * 100;

  return (
    <motion.div
      className="absolute"
      style={{
        left: `${xPct}%`,
        bottom: row === 0 ? `${10 + (index % 2) * 6}px` : `${50 + (index % 2) * 8}px`,
        transform: "translateX(-50%)",
        width: size,
        height: size,
        zIndex: 100 - index,
      }}
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3 + index * 0.04, type: "spring" }}
    >
      <div
        className="w-full h-full rounded-sm relative"
        style={{
          background: `linear-gradient(180deg, ${c.box} 0%, ${c.box.replace("%)", "% / 0.85)")} 100%)`,
          boxShadow: "0 4px 8px rgba(0,0,0,0.4)",
        }}
      >
        <div
          className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-1.5"
          style={{ background: c.ribbon }}
        />
        <div
          className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1.5"
          style={{ background: c.ribbon }}
        />
        <div
          className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full"
          style={{ background: c.ribbon, boxShadow: "0 1px 2px rgba(0,0,0,0.3)" }}
        />
      </div>
    </motion.div>
  );
};

const CelebrationPage = () => {
  const navigate = useNavigate();
  const presents = Array.from({ length: 22 });
  const balloons = Array.from({ length: 5 });

  return (
    <div
      className="relative min-h-screen flex flex-col items-center overflow-hidden"
      style={{ backgroundImage: `url(${nightBg})`, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <div className="absolute inset-0 bg-background/50" />
      <GlitterTrail />
      <StarField />

      {/* Hidden background music */}
      <iframe
        src="https://www.youtube.com/embed/BcqxLCWn-CE?autoplay=1&loop=1&playlist=BcqxLCWn-CE&controls=0"
        title="Background Music"
        allow="autoplay; encrypted-media"
        style={{ position: "absolute", width: 1, height: 1, opacity: 0, pointerEvents: "none", border: "none" }}
      />

      {/* Back button */}
      <motion.button
        onClick={() => navigate("/")}
        className="fixed top-6 left-6 z-50 flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md border border-border/50 font-serif text-sm text-gold-light"
        style={{ background: "hsl(232 35% 15% / 0.8)" }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <ArrowLeft size={16} />
        Back
      </motion.button>

      {/* Balloons - left & right sides */}
      {balloons.map((_, i) => (
        <Balloon key={`l-${i}`} side="left" index={i} />
      ))}
      {balloons.map((_, i) => (
        <Balloon key={`r-${i}`} side="right" index={i} />
      ))}

      {/* Banner at top */}
      <motion.div
        className="relative z-10 mt-10 mb-6 px-4 w-full flex justify-center"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <img
          src={banner}
          alt="Happy Birthday"
          className="max-w-xs md:max-w-md w-full drop-shadow-2xl"
        />
      </motion.div>

      {/* Title */}
      <motion.h1
        className="relative z-10 font-display text-3xl md:text-5xl text-center max-w-2xl px-6 mb-8 text-primary animate-glow-pulse"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 1 }}
      >
        How I Actually Want To Celebrate Your Birthday Late
      </motion.h1>

      {/* Cake on table - lower middle */}
      <div className="relative z-10 flex-1 flex items-end justify-center w-full pb-16">
        <div className="relative" style={{ width: "min(560px, 92vw)" }}>
          {/* Presents around the cake */}
          <div className="relative h-32 mb-2">
            {presents.map((_, i) => (
              <Present key={i} index={i} total={presents.length} />
            ))}
          </div>

          {/* Cake */}
          <div className="relative flex justify-center">
            <motion.div
              className="relative"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Tier 3 (top) */}
              <div
                className="mx-auto w-20 h-12 rounded-md relative"
                style={{
                  background: "linear-gradient(180deg, hsl(330 60% 80%) 0%, hsl(330 50% 65%) 100%)",
                  boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
                }}
              >
                {/* Candle */}
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-1.5 h-6 bg-cream rounded-sm" />
                <motion.div
                  className="absolute -top-9 left-1/2 -translate-x-1/2 w-2 h-3 rounded-full"
                  style={{
                    background: "radial-gradient(circle, hsl(45 100% 70%), hsl(20 90% 55%))",
                    boxShadow: "0 0 12px hsl(45 100% 60%)",
                  }}
                  animate={{ scale: [1, 1.15, 1], opacity: [0.9, 1, 0.9] }}
                  transition={{ duration: 0.6, repeat: Infinity }}
                />
              </div>
              {/* Tier 2 (middle) */}
              <div
                className="mx-auto w-32 h-14 rounded-md -mt-1 relative"
                style={{
                  background: "linear-gradient(180deg, hsl(45 80% 75%) 0%, hsl(45 70% 55%) 100%)",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.4)",
                }}
              >
                <div className="absolute top-0 left-0 right-0 h-2 bg-cream/80 rounded-t-md" />
              </div>
              {/* Tier 1 (bottom) */}
              <div
                className="mx-auto w-48 h-16 rounded-md -mt-1 relative"
                style={{
                  background: "linear-gradient(180deg, hsl(220 60% 35%) 0%, hsl(220 65% 22%) 100%)",
                  boxShadow: "0 6px 14px rgba(0,0,0,0.5)",
                }}
              >
                <div className="absolute top-0 left-0 right-0 h-2 bg-cream/80 rounded-t-md" />
                {/* Drip details */}
                {[15, 35, 55, 75].map((p) => (
                  <div
                    key={p}
                    className="absolute top-2 w-2 h-3 bg-cream/80 rounded-b-full"
                    style={{ left: `${p}%` }}
                  />
                ))}
              </div>
            </motion.div>
          </div>

          {/* Table */}
          <div className="relative -mt-1">
            <div
              className="mx-auto h-3 rounded-full"
              style={{
                width: "100%",
                background: "linear-gradient(180deg, hsl(25 50% 35%) 0%, hsl(25 55% 22%) 100%)",
                boxShadow: "0 6px 16px rgba(0,0,0,0.6)",
              }}
            />
            <div
              className="mx-auto h-8"
              style={{
                width: "92%",
                background: "linear-gradient(180deg, hsl(25 45% 25%) 0%, hsl(25 50% 15%) 100%)",
              }}
            />
            {/* Table legs */}
            <div className="flex justify-between px-6">
              <div className="w-3 h-12" style={{ background: "hsl(25 50% 18%)" }} />
              <div className="w-3 h-12" style={{ background: "hsl(25 50% 18%)" }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CelebrationPage;
