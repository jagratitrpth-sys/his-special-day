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
    // dark blue - radiant
    highlight: "hsl(215 100% 88%)",
    mid: "hsl(220 90% 55%)",
    deep: "hsl(225 85% 25%)",
    shadow: "hsl(225 90% 15%)",
    glow: "hsl(220 100% 60% / 0.55)",
  },
  {
    // silver - mirror shine
    highlight: "hsl(0 0% 100%)",
    mid: "hsl(210 15% 88%)",
    deep: "hsl(215 12% 60%)",
    shadow: "hsl(215 15% 40%)",
    glow: "hsl(0 0% 95% / 0.6)",
  },
  {
    // gold - radiant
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

// Pretty bow component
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
      {/* Left loop */}
      <path
        d="M20 14 C 8 4, 2 8, 4 14 C 2 20, 8 24, 20 14 Z"
        fill={`url(#bowL-${colorIndex})`}
        stroke={c.shadow}
        strokeWidth="0.5"
      />
      {/* Right loop */}
      <path
        d="M20 14 C 32 4, 38 8, 36 14 C 38 20, 32 24, 20 14 Z"
        fill={`url(#bowR-${colorIndex})`}
        stroke={c.shadow}
        strokeWidth="0.5"
      />
      {/* Center knot */}
      <rect x="17" y="10" width="6" height="8" rx="1.5" fill={`url(#bowK-${colorIndex})`} stroke={c.shadow} strokeWidth="0.4" />
      {/* Tails */}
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
        {/* Vertical ribbon */}
        <div
          className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2"
          style={{
            width: Math.max(2, info.size * 0.1),
            background: `linear-gradient(90deg, ${c.ribbonDeep}, ${c.ribbon}, ${c.ribbonDeep})`,
          }}
        />
        {/* Horizontal ribbon */}
        <div
          className="absolute left-0 right-0 top-1/2 -translate-y-1/2"
          style={{
            height: Math.max(2, info.size * 0.1),
            background: `linear-gradient(180deg, ${c.ribbonDeep}, ${c.ribbon}, ${c.ribbonDeep})`,
          }}
        />
        {/* Bow on top */}
        <div className="absolute -top-2 left-1/2 -translate-x-1/2">
          <Bow colorIndex={info.colorIndex % 3} size={Math.max(14, info.size * 0.5)} />
        </div>
      </div>
    </motion.div>
  );
};

const CelebrationPage = () => {
  const navigate = useNavigate();

  // Balloon pattern per side: 3-2-3-2-3-2-3-2 = 20 balloons per side, 40 total
  // Artistic color pattern: never repeat same color adjacent (horiz or vert)
  const buildBalloons = (side: "left" | "right"): BalloonInfo[] => {
    const pattern = [3, 2, 3, 2, 3, 2, 3, 2];
    // Pre-designed artistic color sequences per row to avoid same-color clusters
    // 0=blue, 1=silver, 2=gold
    const colorRowsLeft = [
      [2, 0, 1],    // gold, blue, silver
      [0, 2],       // blue, gold
      [1, 2, 0],    // silver, gold, blue
      [2, 1],       // gold, silver
      [0, 1, 2],    // blue, silver, gold
      [1, 0],       // silver, blue
      [2, 0, 1],    // gold, blue, silver
      [0, 2],       // blue, gold
    ];
    const colorRowsRight = [
      [1, 2, 0],
      [2, 1],
      [0, 1, 2],
      [1, 0],
      [2, 0, 1],
      [0, 2],
      [1, 2, 0],
      [2, 1],
    ];
    const colorRows = side === "left" ? colorRowsLeft : colorRowsRight;
    const scales = [1.0, 0.85, 1.1, 0.9, 1.0, 0.8, 1.05, 0.9];
    const stringLens = [55, 70, 50, 65, 60, 75, 55, 68];

    const arr: BalloonInfo[] = [];
    pattern.forEach((count, rowIdx) => {
      const topPct = 4 + rowIdx * 11.5;
      for (let col = 0; col < count; col++) {
        // Stagger horizontally: row of 3 spreads more, row of 2 closer to edge
        const baseOffsets3 = [2, 9, 16];
        const baseOffsets2 = [5, 13];
        const sidePct = count === 3 ? baseOffsets3[col] : baseOffsets2[col];
        arr.push({
          side,
          topPct,
          sidePct,
          colorIndex: colorRows[rowIdx][col],
          scale: scales[rowIdx],
          stringLen: stringLens[rowIdx] + col * 4,
        });
      }
    });
    return arr;
  };

  const leftBalloons = buildBalloons("left");
  const rightBalloons = buildBalloons("right");

  // Varied gift sizes - mix of XL, L, M, S, XS
  const giftSizes = [54, 44, 38, 32, 26, 22, 48, 36, 28, 24, 40, 30, 22, 50, 34, 26, 20, 42, 30, 24, 36, 28];

  // Distribute: ~8 on table around cake, rest on ground
  const presents: PresentInfo[] = giftSizes.map((size, i) => {
    const onTable = i < 8;
    if (onTable) {
      // Around cake on the table top — avoid center where cake sits (center ~50%)
      const tableSlots = [10, 22, 34, 66, 78, 90, 16, 84];
      return {
        size,
        colorIndex: i,
        location: "table",
        posPct: tableSlots[i],
        bottomPx: 70 + (i % 2) * 8,
        rotate: (i % 2 === 0 ? -1 : 1) * (3 + (i % 4)),
      };
    }
    // Ground: spread along bottom
    const groundIdx = i - 8;
    const groundCount = giftSizes.length - 8;
    const posPct = (groundIdx / Math.max(groundCount - 1, 1)) * 96 + 2;
    return {
      size,
      colorIndex: i,
      location: "ground",
      posPct,
      bottomPx: 4 + (groundIdx % 3) * 6,
      rotate: (groundIdx % 2 === 0 ? -1 : 1) * (2 + (groundIdx % 5)),
    };
  });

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

      {/* Balloons */}
      {leftBalloons.map((b, i) => (
        <Balloon key={`l-${i}`} info={b} index={i} />
      ))}
      {rightBalloons.map((b, i) => (
        <Balloon key={`r-${i}`} info={b} index={i} />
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
      <div className="relative z-10 flex-1 flex items-end justify-center w-full pb-4">
        <div className="relative" style={{ width: "min(620px, 94vw)" }}>
          {/* Cake */}
          <div className="relative flex justify-center" style={{ marginBottom: "-8px" }}>
            <motion.div
              className="relative"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Tier 3 (top) with bows */}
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
                {/* Tier 3 bows - blue & silver on sides */}
                <div className="absolute -top-1 left-1"><Bow colorIndex={0} size={18} /></div>
                <div className="absolute -top-1 right-1"><Bow colorIndex={1} size={18} /></div>
              </div>
              {/* Tier 2 (middle) with gold bow center */}
              <div
                className="mx-auto w-32 h-14 rounded-md -mt-1 relative"
                style={{
                  background: "linear-gradient(180deg, hsl(45 80% 75%) 0%, hsl(45 70% 55%) 100%)",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.4)",
                }}
              >
                <div className="absolute top-0 left-0 right-0 h-2 bg-cream/80 rounded-t-md" />
                <div className="absolute -top-2 left-3"><Bow colorIndex={2} size={20} /></div>
                <div className="absolute -top-2 right-3"><Bow colorIndex={0} size={20} /></div>
                <div className="absolute -top-2 left-1/2 -translate-x-1/2"><Bow colorIndex={1} size={20} /></div>
              </div>
              {/* Tier 1 (bottom) with bows */}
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
                <div className="absolute -top-2 left-2"><Bow colorIndex={2} size={22} /></div>
                <div className="absolute -top-2 right-2"><Bow colorIndex={2} size={22} /></div>
                <div className="absolute -top-2 left-1/2 -translate-x-1/2"><Bow colorIndex={1} size={22} /></div>
              </div>
            </motion.div>
          </div>

          {/* Table */}
          <div className="relative">
            {/* Presents on the table top — sit ON the table around the cake */}
            <div className="relative h-0">
              {presents.filter((p) => p.location === "table").map((p, i) => (
                <Present key={`t-${i}`} info={p} index={i} />
              ))}
            </div>
            <div
              className="mx-auto h-3 rounded-full relative"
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

            {/* Presents on the ground around the table base */}
            <div className="relative h-20">
              {presents.filter((p) => p.location === "ground").map((p, i) => (
                <Present key={`g-${i}`} info={p} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CelebrationPage;
