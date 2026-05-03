import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import nightBg from "@/assets/night-bg.jpg";
import banner from "@/assets/happy-birthday-banner.png";
import StarField from "@/components/StarField";
import GlitterTrail from "@/components/GlitterTrail";

// Shiny radiant balloon palette: dark blue, silver, gold
const balloonColors = [
  {
    highlight: "hsl(215 100% 88%)",
    mid: "hsl(220 90% 55%)",
    deep: "hsl(225 85% 25%)",
    shadow: "hsl(225 90% 15%)",
    glow: "hsl(220 100% 60% / 0.55)",
  },
  {
    highlight: "hsl(0 0% 100%)",
    mid: "hsl(210 15% 88%)",
    deep: "hsl(215 12% 60%)",
    shadow: "hsl(215 15% 40%)",
    glow: "hsl(0 0% 95% / 0.6)",
  },
  {
    highlight: "hsl(55 100% 92%)",
    mid: "hsl(48 100% 65%)",
    deep: "hsl(40 95% 42%)",
    shadow: "hsl(35 90% 28%)",
    glow: "hsl(48 100% 60% / 0.65)",
  },
];

type BalloonInfo = {
  side: "left" | "right";
  topPct: number;
  sidePct: number;
  colorIndex: number;
  scale: number;
  stringLen: number;
};

const Balloon = ({ info, index }: { info: BalloonInfo; index: number }) => {
  const c = balloonColors[info.colorIndex];
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ [info.side]: `${info.sidePct}%`, top: `${info.topPct}%` } as any}
      animate={{ y: [0, -10, 0], rotate: [-2, 2, -2] }}
      transition={{ duration: 4 + (index % 5) * 0.3, repeat: Infinity, ease: "easeInOut", delay: (index % 7) * 0.2 }}
    >
      <div
        className="rounded-full relative"
        style={{
          width: 36 * info.scale,
          height: 44 * info.scale,
          background: `radial-gradient(circle at 32% 28%, ${c.highlight} 0%, ${c.mid} 35%, ${c.deep} 75%, ${c.shadow} 100%)`,
          boxShadow: `0 0 14px ${c.glow}, 0 4px 10px rgba(0,0,0,0.4), inset -3px -4px 7px ${c.shadow}`,
        }}
      >
        <div
          className="absolute rounded-full"
          style={{
            top: "12%",
            left: "20%",
            width: "30%",
            height: "20%",
            background: `radial-gradient(ellipse, ${c.highlight} 0%, transparent 70%)`,
            filter: "blur(1px)",
          }}
        />
        <div
          className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5"
          style={{ background: c.deep, clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
        />
      </div>
      <svg className="block mx-auto" width="2" height={info.stringLen}>
        <line x1="1" y1="0" x2="1" y2={info.stringLen} stroke="hsl(0 0% 75% / 0.5)" strokeWidth="1" />
      </svg>
    </motion.div>
  );
};

const Bow = ({ colorIndex, size = 28 }: { colorIndex: number; size?: number }) => {
  const c = balloonColors[colorIndex];
  return (
    <svg width={size} height={size * 0.7} viewBox="0 0 40 28" style={{ filter: `drop-shadow(0 0 4px ${c.glow})` }}>
      <defs>
        <radialGradient id={`bowL-${colorIndex}`} cx="40%" cy="40%">
          <stop offset="0%" stopColor={c.highlight} />
          <stop offset="55%" stopColor={c.mid} />
          <stop offset="100%" stopColor={c.deep} />
        </radialGradient>
        <radialGradient id={`bowR-${colorIndex}`} cx="60%" cy="40%">
          <stop offset="0%" stopColor={c.highlight} />
          <stop offset="55%" stopColor={c.mid} />
          <stop offset="100%" stopColor={c.deep} />
        </radialGradient>
        <radialGradient id={`bowK-${colorIndex}`} cx="50%" cy="40%">
          <stop offset="0%" stopColor={c.highlight} />
          <stop offset="100%" stopColor={c.deep} />
        </radialGradient>
      </defs>
      <path d="M20 14 C 8 4, 2 8, 4 14 C 2 20, 8 24, 20 14 Z" fill={`url(#bowL-${colorIndex})`} stroke={c.shadow} strokeWidth="0.5" />
      <path d="M20 14 C 32 4, 38 8, 36 14 C 38 20, 32 24, 20 14 Z" fill={`url(#bowR-${colorIndex})`} stroke={c.shadow} strokeWidth="0.5" />
      <rect x="17" y="10" width="6" height="8" rx="1.5" fill={`url(#bowK-${colorIndex})`} stroke={c.shadow} strokeWidth="0.4" />
      <path d="M19 18 L 15 27 L 18 26 L 20 18 Z" fill={c.mid} stroke={c.shadow} strokeWidth="0.3" />
      <path d="M21 18 L 25 27 L 22 26 L 20 18 Z" fill={c.mid} stroke={c.shadow} strokeWidth="0.3" />
    </svg>
  );
};

type PresentInfo = {
  size: number;
  colorIndex: number;
  location: "table" | "ground";
  posPct: number;
  bottomPx: number;
  rotate: number;
};

const Present = ({ info, index }: { info: PresentInfo; index: number }) => {
  const palette = [
    { box: "hsl(220 75% 32%)", boxLight: "hsl(220 80% 50%)", ribbon: "hsl(48 100% 65%)", ribbonDeep: "hsl(40 95% 42%)" },
    { box: "hsl(210 15% 82%)", boxLight: "hsl(0 0% 95%)", ribbon: "hsl(220 80% 45%)", ribbonDeep: "hsl(225 85% 25%)" },
    { box: "hsl(45 85% 52%)", boxLight: "hsl(50 95% 70%)", ribbon: "hsl(0 0% 95%)", ribbonDeep: "hsl(210 15% 60%)" },
    { box: "hsl(330 55% 50%)", boxLight: "hsl(330 65% 65%)", ribbon: "hsl(48 100% 65%)", ribbonDeep: "hsl(40 95% 42%)" },
    { box: "hsl(280 50% 42%)", boxLight: "hsl(280 60% 58%)", ribbon: "hsl(0 0% 95%)", ribbonDeep: "hsl(210 15% 60%)" },
  ];
  const c = palette[info.colorIndex % palette.length];

  return (
    <motion.div
      className="absolute"
      style={{
        left: `${info.posPct}%`,
        bottom: `${info.bottomPx}px`,
        transform: `translateX(-50%) rotate(${info.rotate}deg)`,
        width: info.size,
        height: info.size,
        zIndex: info.location === "table" ? 80 - index : 40 - index,
      }}
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2 + index * 0.04, type: "spring" }}
    >
      <div
        className="w-full h-full rounded-sm relative"
        style={{
          background: `linear-gradient(180deg, ${c.boxLight} 0%, ${c.box} 100%)`,
          boxShadow: "0 4px 8px rgba(0,0,0,0.5), inset 0 -2px 4px rgba(0,0,0,0.2)",
        }}
      >
        <div
          className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2"
          style={{
            width: Math.max(2, info.size * 0.1),
            background: `linear-gradient(90deg, ${c.ribbonDeep}, ${c.ribbon}, ${c.ribbonDeep})`,
          }}
        />
        <div
          className="absolute left-0 right-0 top-1/2 -translate-y-1/2"
          style={{
            height: Math.max(2, info.size * 0.1),
            background: `linear-gradient(180deg, ${c.ribbonDeep}, ${c.ribbon}, ${c.ribbonDeep})`,
          }}
        />
        <div className="absolute -top-2 left-1/2 -translate-x-1/2">
          <Bow colorIndex={info.colorIndex % 3} size={Math.max(14, info.size * 0.5)} />
        </div>
      </div>
    </motion.div>
  );
};

// Simple cute person silhouette
const Person = ({ skin, shirt, hair, x, scale = 1, flip = false }: { skin: string; shirt: string; hair: string; x: string; scale?: number; flip?: boolean }) => (
  <div
    className="absolute bottom-0"
    style={{ left: x, transform: `translateX(-50%) scale(${scale}) ${flip ? "scaleX(-1)" : ""}`, transformOrigin: "bottom center" }}
  >
    <svg width="60" height="120" viewBox="0 0 60 120">
      {/* Hair back */}
      <ellipse cx="30" cy="22" rx="14" ry="14" fill={hair} />
      {/* Head */}
      <circle cx="30" cy="24" r="11" fill={skin} />
      {/* Hair front */}
      <path d="M19 20 Q 30 8, 41 20 Q 38 16, 30 16 Q 22 16, 19 20 Z" fill={hair} />
      {/* Neck */}
      <rect x="27" y="33" width="6" height="5" fill={skin} />
      {/* Body / shirt */}
      <path d="M14 40 Q 30 36, 46 40 L 44 78 L 16 78 Z" fill={shirt} />
      {/* Arms */}
      <rect x="10" y="40" width="6" height="32" rx="3" fill={shirt} />
      <rect x="44" y="40" width="6" height="32" rx="3" fill={shirt} />
      {/* Hands */}
      <circle cx="13" cy="74" r="3.5" fill={skin} />
      <circle cx="47" cy="74" r="3.5" fill={skin} />
      {/* Legs / pants */}
      <rect x="18" y="78" width="10" height="38" fill="hsl(225 35% 20%)" />
      <rect x="32" y="78" width="10" height="38" fill="hsl(225 35% 20%)" />
      {/* Eyes */}
      <circle cx="26" cy="25" r="1.2" fill="#222" />
      <circle cx="34" cy="25" r="1.2" fill="#222" />
      {/* Smile */}
      <path d="M26 29 Q 30 32, 34 29" stroke="#5a2230" strokeWidth="1.2" fill="none" strokeLinecap="round" />
    </svg>
  </div>
);

const CelebrationPage = () => {
  const navigate = useNavigate();

  const buildBalloons = (side: "left" | "right"): BalloonInfo[] => {
    const pattern = [3, 2, 3, 2, 3, 2, 3, 2];
    const colorRowsLeft = [
      [2, 0, 1], [0, 2], [1, 2, 0], [2, 1],
      [0, 1, 2], [1, 0], [2, 0, 1], [0, 2],
    ];
    const colorRowsRight = [
      [1, 2, 0], [2, 1], [0, 1, 2], [1, 0],
      [2, 0, 1], [0, 2], [1, 2, 0], [2, 1],
    ];
    const colorRows = side === "left" ? colorRowsLeft : colorRowsRight;
    const scales = [1.0, 0.85, 1.1, 0.9, 1.0, 0.8, 1.05, 0.9];
    // Strings ~1/3 of previous length
    const stringLens = [18, 24, 16, 22, 20, 25, 18, 22];

    const arr: BalloonInfo[] = [];
    pattern.forEach((count, rowIdx) => {
      const topPct = 4 + rowIdx * 9;
      for (let col = 0; col < count; col++) {
        const baseOffsets3 = [2, 9, 16];
        const baseOffsets2 = [5, 13];
        const sidePct = count === 3 ? baseOffsets3[col] : baseOffsets2[col];
        arr.push({
          side, topPct, sidePct,
          colorIndex: colorRows[rowIdx][col],
          scale: scales[rowIdx],
          stringLen: stringLens[rowIdx] + col * 2,
        });
      }
    });
    return arr;
  };

  const leftBalloons = buildBalloons("left");
  const rightBalloons = buildBalloons("right");

  // Doubled gift sizes
  const giftSizes = [108, 88, 76, 64, 52, 44, 96, 72, 56, 48, 80, 60, 44, 100, 68, 52, 40, 84, 60, 48, 72, 56];

  // All presents on the table (no floating in air); spread across two rows on table top
  const presents: PresentInfo[] = giftSizes.map((size, i) => {
    const row = i % 2; // 0 = front row, 1 = back row
    const idxInRow = Math.floor(i / 2);
    const totalInRow = Math.ceil(giftSizes.length / 2);
    // Spread across table width, avoid dead-center where cake sits (skip 42-58%)
    const span = (idxInRow / Math.max(totalInRow - 1, 1)) * 96 + 2;
    let posPct = span;
    if (posPct > 38 && posPct < 62) {
      posPct = posPct < 50 ? 36 - (50 - posPct) * 0.3 : 64 + (posPct - 50) * 0.3;
    }
    return {
      size,
      colorIndex: i,
      location: "table",
      // Sit ON the table; back row slightly higher to look layered
      bottomPx: row === 0 ? 14 : 22,
      posPct,
      rotate: (i % 2 === 0 ? -1 : 1) * (2 + (i % 4)),
    };
  });

  // 5 people around the table
  const people = [
    { skin: "hsl(28 50% 78%)", shirt: "hsl(220 70% 40%)", hair: "hsl(25 40% 18%)", x: "10%", scale: 0.9, flip: false },
    { skin: "hsl(30 55% 72%)", shirt: "hsl(48 90% 55%)", hair: "hsl(15 35% 12%)", x: "26%", scale: 1.0, flip: false },
    { skin: "hsl(28 50% 80%)", shirt: "hsl(330 55% 55%)", hair: "hsl(35 60% 50%)", x: "50%", scale: 0.85, flip: false },
    { skin: "hsl(28 55% 75%)", shirt: "hsl(0 0% 92%)", hair: "hsl(20 30% 15%)", x: "74%", scale: 1.0, flip: true },
    { skin: "hsl(28 50% 78%)", shirt: "hsl(280 50% 50%)", hair: "hsl(25 40% 22%)", x: "90%", scale: 0.9, flip: true },
  ];

  return (
    <div
      className="relative min-h-screen flex flex-col items-center overflow-hidden"
      style={{ backgroundImage: `url(${nightBg})`, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <div className="absolute inset-0 bg-background/50" />
      <GlitterTrail />
      <StarField />

      <iframe
        src="https://www.youtube.com/embed/BcqxLCWn-CE?autoplay=1&loop=1&playlist=BcqxLCWn-CE&controls=0"
        title="Background Music"
        allow="autoplay; encrypted-media"
        style={{ position: "absolute", width: 1, height: 1, opacity: 0, pointerEvents: "none", border: "none" }}
      />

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

      {leftBalloons.map((b, i) => (
        <Balloon key={`l-${i}`} info={b} index={i} />
      ))}
      {rightBalloons.map((b, i) => (
        <Balloon key={`r-${i}`} info={b} index={i} />
      ))}

      {/* Title at top middle, above banner */}
      <motion.h1
        className="relative z-10 font-display text-2xl md:text-4xl text-center max-w-3xl px-6 mt-8 mb-4 text-primary animate-glow-pulse"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        How I Actually Want To Celebrate Your Birthday
      </motion.h1>

      {/* Banner under the title */}
      <motion.div
        className="relative z-10 mb-6 px-4 w-full flex justify-center"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <img src={banner} alt="Happy Birthday" className="max-w-xs md:max-w-md w-full drop-shadow-2xl" />
      </motion.div>

      {/* Cake on table */}
      <div className="relative z-10 flex-1 flex items-end justify-center w-full pb-4">
        <div className="relative" style={{ width: "min(720px, 96vw)" }}>
          {/* Cake — pretty, matching banner theme (blue/gold/pink) */}
          <div className="relative flex justify-center" style={{ marginBottom: "-8px" }}>
            <motion.div
              className="relative"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Tier 3 (top) - gold */}
              <div
                className="mx-auto w-24 h-14 rounded-md relative"
                style={{
                  background: "linear-gradient(180deg, hsl(48 100% 78%) 0%, hsl(45 95% 55%) 100%)",
                  boxShadow: "0 0 14px hsl(48 100% 60% / 0.6), 0 4px 8px rgba(0,0,0,0.3)",
                  border: "1px solid hsl(45 80% 45%)",
                }}
              >
                {/* Sparkle dots */}
                {[20, 50, 80].map((p) => (
                  <div key={p} className="absolute top-2 w-1 h-1 rounded-full bg-cream" style={{ left: `${p}%`, boxShadow: "0 0 4px hsl(48 100% 80%)" }} />
                ))}
                {/* Candle */}
                <div className="absolute -top-7 left-1/2 -translate-x-1/2 w-1.5 h-7 rounded-sm" style={{ background: "linear-gradient(180deg, hsl(0 0% 98%), hsl(45 60% 80%))" }} />
                <motion.div
                  className="absolute -top-10 left-1/2 -translate-x-1/2 w-2.5 h-3.5 rounded-full"
                  style={{
                    background: "radial-gradient(circle, hsl(45 100% 75%), hsl(20 90% 55%))",
                    boxShadow: "0 0 16px hsl(45 100% 60%)",
                  }}
                  animate={{ scale: [1, 1.18, 1], opacity: [0.9, 1, 0.9] }}
                  transition={{ duration: 0.6, repeat: Infinity }}
                />
                <div className="absolute -top-1 left-1"><Bow colorIndex={0} size={20} /></div>
                <div className="absolute -top-1 right-1"><Bow colorIndex={1} size={20} /></div>
              </div>
              {/* Tier 2 - silver/cream with gold trim */}
              <div
                className="mx-auto w-40 h-16 rounded-md -mt-1 relative overflow-hidden"
                style={{
                  background: "linear-gradient(180deg, hsl(0 0% 98%) 0%, hsl(210 15% 85%) 100%)",
                  boxShadow: "0 0 16px hsl(0 0% 95% / 0.4), 0 4px 10px rgba(0,0,0,0.4)",
                  border: "1px solid hsl(45 70% 55%)",
                }}
              >
                <div className="absolute top-0 left-0 right-0 h-2.5" style={{ background: "linear-gradient(90deg, hsl(48 100% 65%), hsl(45 95% 55%), hsl(48 100% 65%))" }} />
                <div className="absolute bottom-0 left-0 right-0 h-1.5" style={{ background: "linear-gradient(90deg, hsl(48 100% 65%), hsl(45 95% 55%))" }} />
                {/* Pearl row */}
                {[10, 25, 40, 55, 70, 85].map((p) => (
                  <div key={p} className="absolute top-4 w-2 h-2 rounded-full" style={{ left: `${p}%`, background: "radial-gradient(circle at 30% 30%, white, hsl(210 15% 75%))", boxShadow: "0 0 3px white" }} />
                ))}
                <div className="absolute -top-2 left-3"><Bow colorIndex={2} size={22} /></div>
                <div className="absolute -top-2 right-3"><Bow colorIndex={0} size={22} /></div>
                <div className="absolute -top-2 left-1/2 -translate-x-1/2"><Bow colorIndex={2} size={22} /></div>
              </div>
              {/* Tier 1 (bottom) - deep blue with gold drips */}
              <div
                className="mx-auto w-56 h-20 rounded-md -mt-1 relative overflow-hidden"
                style={{
                  background: "linear-gradient(180deg, hsl(225 70% 38%) 0%, hsl(225 75% 22%) 100%)",
                  boxShadow: "0 0 18px hsl(220 100% 50% / 0.45), 0 6px 14px rgba(0,0,0,0.5)",
                  border: "1px solid hsl(45 80% 50%)",
                }}
              >
                <div className="absolute top-0 left-0 right-0 h-2.5" style={{ background: "linear-gradient(90deg, hsl(48 100% 65%), hsl(45 95% 55%), hsl(48 100% 65%))" }} />
                {/* Gold drips */}
                {[8, 22, 38, 52, 68, 84].map((p, idx) => (
                  <div
                    key={p}
                    className="absolute top-2 rounded-b-full"
                    style={{
                      left: `${p}%`,
                      width: 6,
                      height: 8 + (idx % 3) * 4,
                      background: "linear-gradient(180deg, hsl(48 100% 70%), hsl(45 90% 45%))",
                      boxShadow: "0 0 4px hsl(48 100% 60%)",
                    }}
                  />
                ))}
                {/* Stars on cake */}
                {[15, 50, 85].map((p) => (
                  <div key={p} className="absolute bottom-3 text-gold-light text-xs" style={{ left: `${p}%`, textShadow: "0 0 6px hsl(48 100% 60%)" }}>★</div>
                ))}
                <div className="absolute -top-2 left-2"><Bow colorIndex={2} size={24} /></div>
                <div className="absolute -top-2 right-2"><Bow colorIndex={2} size={24} /></div>
                <div className="absolute -top-2 left-1/2 -translate-x-1/2"><Bow colorIndex={1} size={24} /></div>
              </div>
            </motion.div>
          </div>

          {/* Table */}
          <div className="relative">
            {/* Table top */}
            <div
              className="mx-auto h-3 rounded-full relative"
              style={{
                width: "100%",
                background: "linear-gradient(180deg, hsl(25 50% 35%) 0%, hsl(25 55% 22%) 100%)",
                boxShadow: "0 6px 16px rgba(0,0,0,0.6)",
              }}
            />
            {/* Presents sitting ON the table */}
            <div className="relative" style={{ height: 0 }}>
              {presents.map((p, i) => (
                <Present key={`t-${i}`} info={p} index={i} />
              ))}
            </div>
            <div
              className="mx-auto h-8"
              style={{
                width: "92%",
                background: "linear-gradient(180deg, hsl(25 45% 25%) 0%, hsl(25 50% 15%) 100%)",
              }}
            />
            <div className="flex justify-between px-6">
              <div className="w-3 h-16" style={{ background: "hsl(25 50% 18%)" }} />
              <div className="w-3 h-16" style={{ background: "hsl(25 50% 18%)" }} />
            </div>
          </div>

          {/* People around the table */}
          <div className="relative" style={{ height: 130, marginTop: -16 }}>
            {people.map((p, i) => (
              <Person key={`p-${i}`} {...p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CelebrationPage;
