import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, X } from "lucide-react";
import { useState, useEffect } from "react";
import nightBg from "@/assets/night-bg.jpg";
import banner from "@/assets/happy-birthday-banner.png";
import StarField from "@/components/StarField";
import GlitterTrail from "@/components/GlitterTrail";
import Confetti from "@/components/Confetti";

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

const playPopSound = () => {
  try {
    const AC = (window.AudioContext || (window as any).webkitAudioContext);
    if (!AC) return;
    const ctx = new AC();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.connect(gain);
    gain.connect(ctx.destination);
    const t = ctx.currentTime;
    osc.frequency.setValueAtTime(900, t);
    osc.frequency.exponentialRampToValueAtTime(80, t + 0.18);
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.exponentialRampToValueAtTime(0.35, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
    osc.start(t);
    osc.stop(t + 0.24);
    window.setTimeout(() => ctx.close(), 350);
  } catch {}
};

const Balloon = ({ info, index, forcePop = false, onPop }: { info: BalloonInfo; index: number; forcePop?: boolean; onPop?: () => void }) => {
  const c = balloonColors[info.colorIndex];
  const [popped, setPopped] = useState(false);
  const [sparks] = useState(() =>
    Array.from({ length: 14 }, (_, i) => ({
      id: i,
      angle: (Math.PI * 2 * i) / 14 + Math.random() * 0.4,
      dist: 30 + Math.random() * 50,
      delay: Math.random() * 0.05,
    }))
  );

  const doPop = () => {
    if (popped) return;
    setPopped(true);
    playPopSound();
    onPop?.();
  };

  useEffect(() => {
    if (forcePop && !popped) doPop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [forcePop]);

  return (
    <motion.div
      className="absolute z-30"
      style={{ [info.side]: `${info.sidePct}%`, top: `${info.topPct}%`, pointerEvents: popped ? "none" : "auto" } as any}
      animate={popped ? {} : { y: [0, -10, 0], rotate: [-2, 2, -2] }}
      transition={{ duration: 4 + (index % 5) * 0.3, repeat: Infinity, ease: "easeInOut", delay: (index % 7) * 0.2 }}
    >
      <AnimatePresence>
        {!popped && (
          <motion.button
            type="button"
            onClick={doPop}
            className="rounded-full relative cursor-pointer focus:outline-none border-0 p-0"
            exit={{ scale: [1, 1.4, 0], opacity: [1, 1, 0] }}
            transition={{ duration: 0.3 }}
            whileHover={{ scale: 1.08 }}
            style={{
              width: 36 * info.scale,
              height: 44 * info.scale,
              background: `radial-gradient(circle at 32% 28%, ${c.highlight} 0%, ${c.mid} 35%, ${c.deep} 75%, ${c.shadow} 100%)`,
              boxShadow: `0 0 14px ${c.glow}, 0 4px 10px rgba(0,0,0,0.4), inset -3px -4px 7px ${c.shadow}`,
            }}
          >
            <div
              className="absolute rounded-full pointer-events-none"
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
              className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 pointer-events-none"
              style={{ background: c.deep, clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
            />
          </motion.button>
        )}
      </AnimatePresence>
      {!popped && (
        <svg className="block mx-auto pointer-events-none" width="2" height={info.stringLen}>
          <line x1="1" y1="0" x2="1" y2={info.stringLen} stroke="hsl(0 0% 75% / 0.5)" strokeWidth="1" />
        </svg>
      )}
      {popped && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none" style={{ width: 0, height: 0 }}>
          {sparks.map((s) => (
            <motion.div
              key={s.id}
              className="absolute rounded-full"
              style={{
                width: 4,
                height: 4,
                background: c.highlight,
                boxShadow: `0 0 8px ${c.mid}, 0 0 14px ${c.glow}`,
                left: 0,
                top: 0,
              }}
              initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
              animate={{
                x: Math.cos(s.angle) * s.dist,
                y: Math.sin(s.angle) * s.dist,
                opacity: 0,
                scale: 0.2,
              }}
              transition={{ duration: 0.7, delay: s.delay, ease: "easeOut" }}
            />
          ))}
          <motion.div
            className="absolute rounded-full"
            style={{
              left: -20,
              top: -20,
              width: 40,
              height: 40,
              background: `radial-gradient(circle, ${c.highlight}, transparent 70%)`,
            }}
            initial={{ scale: 0.3, opacity: 0.9 }}
            animate={{ scale: 2, opacity: 0 }}
            transition={{ duration: 0.5 }}
          />
        </div>
      )}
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

const presentMessages = [
  "💞 Wish #1: I will choose you on days we don't understand each other.",
  "🤝 Wish #2: I will hold onto you with my maximum caliper.",
  "☀️ Wish #3: I will brighten up those days which have always been dull for you.",
  "✨ Wish #4: I will not let you dim your shine ever due to me.",
  "💍 Wish #5: A happy forever with a person you are destined to be with.",
  "❤️‍🩹 Wish #6: I won't ever break your heart in a way that it cannot be fixed.",
  "🫶 Wish #7: I will always have a soft spot for you when I am yours.",
  "😊 Wish #8: I will try to make you smile on days when you are sad (even despite knowing the reason).",
  "🍫 Wish #9: Filling your life with lots of sweets, chocolates, cookies and what not.",
  "👑 Wish #10: Obviously extra special treatment because you are most special for me.",
  "💐 Wish #11: Flowers that never wilt — like my love for you.",
  "🪐 Wish #12: A universe that keeps spinning around you.",
  "☕ Wish #13: Slow mornings together, no rush, no end.",
  "📸 Wish #14: A million memories — and a million more to make.",
  "🍷 Wish #15: Late night talks until the sky turns pink.",
  "🌈 Wish #16: A rainbow after every hard day.",
  "🎈 Wish #17: All the laughter the world has to offer.",
  "💍 Wish #18: A forever, with me, if you'll have it.",
  "🦋 Wish #19: Soft, free, beautiful days — just like you.",
  "🌻 Wish #20: Sunlight on your face, always.",
  "💖 Wish #21: My heart, again and again, every birthday.",
  "🥂 Wish #22: 22 reasons I'm so lucky it's you. Happy belated birthday, my love.",
];

const Present = ({ info, index, onClick }: { info: PresentInfo; index: number; onClick: () => void }) => {
  const palette = [
    { box: "hsl(220 75% 32%)", boxLight: "hsl(220 80% 50%)", ribbon: "hsl(48 100% 65%)", ribbonDeep: "hsl(40 95% 42%)" },
    { box: "hsl(210 15% 82%)", boxLight: "hsl(0 0% 95%)", ribbon: "hsl(220 80% 45%)", ribbonDeep: "hsl(225 85% 25%)" },
    { box: "hsl(45 85% 52%)", boxLight: "hsl(50 95% 70%)", ribbon: "hsl(0 0% 95%)", ribbonDeep: "hsl(210 15% 60%)" },
    { box: "hsl(330 55% 50%)", boxLight: "hsl(330 65% 65%)", ribbon: "hsl(48 100% 65%)", ribbonDeep: "hsl(40 95% 42%)" },
    { box: "hsl(280 50% 42%)", boxLight: "hsl(280 60% 58%)", ribbon: "hsl(0 0% 95%)", ribbonDeep: "hsl(210 15% 60%)" },
  ];
  const c = palette[info.colorIndex % palette.length];

  return (
    <motion.button
      type="button"
      onClick={onClick}
      className="absolute cursor-pointer focus:outline-none"
      style={{
        left: `${info.posPct}%`,
        bottom: `${info.bottomPx}px`,
        width: info.size,
        height: info.size,
        zIndex: info.location === "table" ? 80 - index : 40 - index,
        transformOrigin: "50% 100%",
      }}
      initial={{ y: 30, opacity: 0 }}
      animate={{
        y: [0, -2, 0, -1, 0],
        rotate: [info.rotate - 1, info.rotate + 1, info.rotate - 1],
        opacity: 1,
      }}
      transition={{
        y: { duration: 3 + (index % 4) * 0.4, repeat: Infinity, ease: "easeInOut", delay: index * 0.05 },
        rotate: { duration: 4 + (index % 3) * 0.5, repeat: Infinity, ease: "easeInOut" },
        opacity: { delay: 0.2 + index * 0.04 },
      }}
      whileHover={{ scale: 1.12, rotate: 0, y: -6 }}
      whileTap={{ scale: 0.92 }}
    >
      <div
        className="w-full h-full rounded-sm relative overflow-hidden"
        style={{
          background: `linear-gradient(180deg, ${c.boxLight} 0%, ${c.box} 100%)`,
          boxShadow: "0 4px 8px rgba(0,0,0,0.5), inset 0 -2px 4px rgba(0,0,0,0.2)",
        }}
      >
        {/* Shimmer sweep */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.45) 50%, transparent 70%)",
            mixBlendMode: "overlay",
          }}
          animate={{ x: ["-120%", "120%"] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: index * 0.15, repeatDelay: 1.4 }}
        />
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
      </div>
      <div className="absolute -top-2 left-1/2 -translate-x-1/2 pointer-events-none">
        <Bow colorIndex={info.colorIndex % 3} size={Math.max(14, info.size * 0.5)} />
      </div>
    </motion.button>
  );
};

// Person with optional long hair (girl) and dressy outfit
type PersonProps = {
  skin: string;
  hair: string;
  outfit: { primary: string; secondary: string; accent: string };
  type: "girl-dress" | "girl-gown" | "boy-suit" | "boy-tux" | "boy-shirt";
  x: string;
  scale?: number;
  flip?: boolean;
  curlyHair?: boolean;
  showMessage?: boolean;
};

const Person = ({ skin, hair, outfit, type, x, scale = 1, flip = false, curlyHair = false, showMessage = false }: PersonProps) => {
  const isGirl = type.startsWith("girl");
  return (
    <motion.div
      className="absolute bottom-0"
      style={{ left: x, transform: `translateX(-50%) scale(${scale}) ${flip ? "scaleX(-1)" : ""}`, transformOrigin: "bottom center" }}
      animate={{ y: [0, -2, 0] }}
      transition={{ duration: 3 + Math.random() * 1.5, repeat: Infinity, ease: "easeInOut" }}
    >
      {/* "Happy Birthday!!!!!" speech bubble */}
      <AnimatePresence>
        {showMessage && (
          <motion.div
            className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap"
            style={{
              top: -42,
              transform: `translateX(-50%) ${flip ? "scaleX(-1)" : ""}`,
            }}
            initial={{ opacity: 0, y: 10, scale: 0.6 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.6 }}
            transition={{ type: "spring", damping: 14 }}
          >
            <div
              className="px-3 py-1 rounded-full font-display text-xs text-primary"
              style={{
                background: "linear-gradient(90deg, hsl(225 60% 18%), hsl(225 70% 12%))",
                border: "1px solid hsl(48 95% 60%)",
                boxShadow: "0 0 12px hsl(48 100% 55% / 0.6)",
                color: "hsl(48 100% 75%)",
              }}
            >
              Happy Birthday!!!!!
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <svg width="68" height="140" viewBox="0 0 68 140">
        {/* Long straight shiny hair back (girls) */}
        {isGirl && !curlyHair && (
          <g>
            <path
              d="M14 22 Q 10 60, 12 100 Q 16 112, 24 110 L 28 40 Z M 54 22 Q 58 60, 56 100 Q 52 112, 44 110 L 40 40 Z M 14 22 Q 34 6, 54 22 L 54 36 L 14 36 Z"
              fill={hair}
            />
            {/* Shine streaks */}
            <path d="M18 30 Q 16 60, 18 100" stroke="hsl(0 0% 100% / 0.35)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
            <path d="M50 30 Q 52 60, 50 100" stroke="hsl(0 0% 100% / 0.35)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
            <path d="M22 38 Q 21 70, 22 105" stroke="hsl(0 0% 100% / 0.18)" strokeWidth="0.8" fill="none" />
            <path d="M46 38 Q 47 70, 46 105" stroke="hsl(0 0% 100% / 0.18)" strokeWidth="0.8" fill="none" />
          </g>
        )}
        {/* Curly long hair back — fuller, longer, open */}
        {isGirl && curlyHair && (
          <g fill={hair}>
            <path d="M14 22 Q 34 4, 54 22 L 56 40 L 12 40 Z" />
            {/* Left flowing curls */}
            <circle cx="11" cy="34" r="8" />
            <circle cx="8" cy="46" r="8" />
            <circle cx="11" cy="58" r="8" />
            <circle cx="8" cy="70" r="8" />
            <circle cx="11" cy="82" r="8" />
            <circle cx="14" cy="94" r="7" />
            <circle cx="18" cy="104" r="6" />
            <circle cx="22" cy="112" r="5" />
            {/* Right flowing curls */}
            <circle cx="57" cy="34" r="8" />
            <circle cx="60" cy="46" r="8" />
            <circle cx="57" cy="58" r="8" />
            <circle cx="60" cy="70" r="8" />
            <circle cx="57" cy="82" r="8" />
            <circle cx="54" cy="94" r="7" />
            <circle cx="50" cy="104" r="6" />
            <circle cx="46" cy="112" r="5" />
            {/* Voluminous top */}
            <circle cx="20" cy="14" r="7" />
            <circle cx="28" cy="10" r="7" />
            <circle cx="36" cy="10" r="7" />
            <circle cx="44" cy="12" r="7" />
            <circle cx="50" cy="16" r="6" />
            {/* Side framing curls near face */}
            <circle cx="18" cy="26" r="5" />
            <circle cx="50" cy="26" r="5" />
          </g>
        )}
        {/* Hair cap back */}
        {!isGirl && <ellipse cx="34" cy="22" rx="13" ry="13" fill={hair} />}
        {/* Head */}
        <circle cx="34" cy="24" r="11" fill={skin} />
        {/* Hair front */}
        {isGirl ? (
          curlyHair ? (
            <g fill={hair}>
              <circle cx="24" cy="20" r="5" />
              <circle cx="30" cy="16" r="5" />
              <circle cx="38" cy="16" r="5" />
              <circle cx="44" cy="20" r="5" />
            </g>
          ) : (
            <path d="M22 22 Q 34 8, 46 22 Q 42 18, 34 18 Q 26 18, 22 22 Z M 22 22 Q 24 28, 28 30 L 26 22 Z" fill={hair} />
          )
        ) : (
          <path d="M23 20 Q 34 8, 45 20 Q 42 16, 34 16 Q 26 16, 23 20 Z" fill={hair} />
        )}

        {/* Neck */}
        <rect x="31" y="33" width="6" height="5" fill={skin} />

        {/* Outfit */}
        {type === "girl-gown" && (
          <>
            {/* Sweetheart bodice — fitted to cinched waist (hourglass) */}
            <path
              d="M16 40 Q 22 38, 28 40 Q 34 44, 40 40 Q 46 38, 52 40 L 46 56 Q 40 64, 34 64 Q 28 64, 22 56 Z"
              fill={outfit.primary}
            />
            {/* Bodice highlight */}
            <path d="M22 42 Q 34 46, 46 42 L 44 50 Q 34 54, 24 50 Z" fill={outfit.secondary} opacity="0.7" />
            {/* Cinched waist sash */}
            <path d="M22 60 Q 34 66, 46 60 L 46 65 Q 34 70, 22 65 Z" fill={outfit.accent} />
            <circle cx="34" cy="64" r="1.6" fill={outfit.secondary} />
            {/* Flowing A-line skirt — flares wide for hourglass silhouette */}
            <path
              d="M22 64 Q 34 70, 46 64 L 60 118 L 8 118 Z"
              fill={outfit.primary}
            />
            {/* Skirt drape highlights */}
            <path d="M28 70 Q 34 76, 40 70 L 46 118 L 22 118 Z" fill={outfit.secondary} opacity="0.45" />
            <path d="M22 64 L 14 118 L 18 118 L 26 70 Z" fill={outfit.secondary} opacity="0.35" />
            <path d="M46 64 L 54 118 L 50 118 L 42 70 Z" fill={outfit.secondary} opacity="0.35" />
            {/* Sparkle dots scattered on skirt */}
            <circle cx="20" cy="84" r="0.9" fill={outfit.accent} />
            <circle cx="30" cy="92" r="0.8" fill="hsl(48 100% 80%)" />
            <circle cx="40" cy="88" r="0.9" fill={outfit.accent} />
            <circle cx="48" cy="100" r="0.8" fill="hsl(48 100% 80%)" />
            <circle cx="26" cy="106" r="0.9" fill={outfit.accent} />
            <circle cx="38" cy="110" r="0.9" fill="hsl(48 100% 80%)" />
            <circle cx="34" cy="78" r="0.6" fill="hsl(0 0% 100%)" />
            {/* Neckline jewel */}
            <circle cx="34" cy="42" r="1.4" fill="hsl(48 100% 75%)" />
          </>
        )}
        {type === "girl-dress" && (
          <>
            {/* Cocktail dress */}
            <path d="M16 40 Q 34 36, 52 40 L 50 70 L 18 70 Z" fill={outfit.primary} />
            {/* Skirt flare */}
            <path d="M18 70 L 50 70 L 56 105 L 12 105 Z" fill={outfit.secondary} />
            <rect x="18" y="68" width="32" height="2.5" fill={outfit.accent} />
            <circle cx="34" cy="55" r="1.4" fill={outfit.accent} />
            {/* Legs */}
            <rect x="26" y="105" width="6" height="13" fill={skin} />
            <rect x="36" y="105" width="6" height="13" fill={skin} />
          </>
        )}
        {type === "boy-tux" && (
          <>
            {/* Tux jacket */}
            <path d="M14 40 Q 34 36, 54 40 L 52 90 L 16 90 Z" fill={outfit.primary} />
            {/* Lapels */}
            <path d="M34 40 L 24 44 L 30 75 L 34 60 Z" fill={outfit.secondary} />
            <path d="M34 40 L 44 44 L 38 75 L 34 60 Z" fill={outfit.secondary} />
            {/* Shirt */}
            <path d="M30 40 L 38 40 L 36 70 L 32 70 Z" fill="hsl(0 0% 96%)" />
            {/* Bow tie */}
            <path d="M30 41 L 26 38 L 26 44 Z M 38 41 L 42 38 L 42 44 Z" fill={outfit.accent} />
            <rect x="33" y="39" width="2" height="4" fill={outfit.accent} />
            {/* Pants */}
            <rect x="18" y="90" width="14" height="28" fill={outfit.primary} />
            <rect x="36" y="90" width="14" height="28" fill={outfit.primary} />
          </>
        )}
        {type === "boy-suit" && (
          <>
            <path d="M14 40 Q 34 36, 54 40 L 52 88 L 16 88 Z" fill={outfit.primary} />
            <path d="M30 40 L 38 40 L 36 68 L 32 68 Z" fill="hsl(0 0% 95%)" />
            {/* Tie */}
            <path d="M33 40 L 35 40 L 36 60 L 34 65 L 32 60 Z" fill={outfit.accent} />
            <rect x="18" y="88" width="14" height="30" fill={outfit.secondary} />
            <rect x="36" y="88" width="14" height="30" fill={outfit.secondary} />
          </>
        )}
        {type === "boy-shirt" && (
          <>
            <path d="M14 40 Q 34 36, 54 40 L 52 86 L 16 86 Z" fill={outfit.primary} />
            <rect x="32" y="40" width="4" height="40" fill={outfit.secondary} />
            {/* Vest accent */}
            <path d="M22 42 L 28 45 L 28 80 L 22 80 Z" fill={outfit.secondary} />
            <path d="M46 42 L 40 45 L 40 80 L 46 80 Z" fill={outfit.secondary} />
            <rect x="18" y="86" width="14" height="32" fill={outfit.accent} />
            <rect x="36" y="86" width="14" height="32" fill={outfit.accent} />
          </>
        )}

        {/* Arms */}
        <rect x="10" y="40" width="6" height="36" rx="3" fill={isGirl ? skin : outfit.primary} />
        <rect x="52" y="40" width="6" height="36" rx="3" fill={isGirl ? skin : outfit.primary} />
        {/* Hands */}
        <circle cx="13" cy="78" r="3.5" fill={skin} />
        <circle cx="55" cy="78" r="3.5" fill={skin} />

        {/* Shoes */}
        <ellipse cx="25" cy="120" rx="6" ry="2.5" fill="hsl(0 0% 8%)" />
        <ellipse cx="43" cy="120" rx="6" ry="2.5" fill="hsl(0 0% 8%)" />

        {/* Face */}
        <circle cx="30" cy="25" r="1.2" fill="#222" />
        <circle cx="38" cy="25" r="1.2" fill="#222" />
        <path d="M30 29 Q 34 32, 38 29" stroke="#5a2230" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        {/* Lips for girls */}
        {isGirl && <path d="M31 30 Q 34 31.5, 37 30" stroke="hsl(345 70% 55%)" strokeWidth="1" fill="none" />}
      </svg>
    </motion.div>
  );
};

const CelebrationPage = () => {
  const navigate = useNavigate();
  const [openGift, setOpenGift] = useState<number | null>(null);
  const [confettiKey, setConfettiKey] = useState(0);
  const [bigBurst, setBigBurst] = useState(0);
  const [glassesStep, setGlassesStep] = useState(0);
  const [autoPopLeft, setAutoPopLeft] = useState<Set<number>>(new Set());
  const [autoPopRight, setAutoPopRight] = useState<Set<number>>(new Set());
  const [showGreeting, setShowGreeting] = useState(false);
  const [popBursts, setPopBursts] = useState<{ id: number; x: number; y: number }[]>([]);
  const GLASSES_GIFT_INDEX = 0;

  const triggerPopBurst = (x: number, y: number) => {
    const id = Date.now() + Math.random();
    setPopBursts((b) => [...b, { id, x, y }]);
    window.setTimeout(() => {
      setPopBursts((b) => b.filter((p) => p.id !== id));
    }, 1600);
  };

  // Auto-hide greeting bubbles after a few seconds
  useEffect(() => {
    if (!showGreeting) return;
    const t = window.setTimeout(() => setShowGreeting(false), 4500);
    return () => window.clearTimeout(t);
  }, [showGreeting]);

  const handleEnter = () => {
    // Pop 6 random balloons (3 left, 3 right) sequentially
    const totalLeft = 20;
    const totalRight = 20;
    const pickRandom = (n: number, max: number) => {
      const set = new Set<number>();
      while (set.size < n) set.add(Math.floor(Math.random() * max));
      return Array.from(set);
    };
    const leftIdxs = pickRandom(3, totalLeft);
    const rightIdxs = pickRandom(3, totalRight);
    leftIdxs.forEach((idx, i) => {
      window.setTimeout(() => {
        setAutoPopLeft((s) => new Set(s).add(idx));
      }, 200 + i * 350);
    });
    rightIdxs.forEach((idx, i) => {
      window.setTimeout(() => {
        setAutoPopRight((s) => new Set(s).add(idx));
      }, 350 + i * 350);
    });
    // Show greeting message above people
    window.setTimeout(() => setShowGreeting(true), 400);
    setBigBurst((b) => b + 1);
  };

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

  const giftSizes = [108, 88, 76, 64, 52, 44, 96, 72, 56, 48, 80, 60, 44, 100, 68, 52, 40, 84, 60, 48, 72, 56];

  const tablePresents: PresentInfo[] = giftSizes.map((size, i) => {
    const row = i % 2;
    const idxInRow = Math.floor(i / 2);
    const totalInRow = Math.ceil(giftSizes.length / 2);
    const span = (idxInRow / Math.max(totalInRow - 1, 1)) * 96 + 2;
    let posPct = span;
    if (posPct > 38 && posPct < 62) {
      posPct = posPct < 50 ? 36 - (50 - posPct) * 0.3 : 64 + (posPct - 50) * 0.3;
    }
    return {
      size,
      colorIndex: i,
      location: "table",
      bottomPx: row === 0 ? 14 : 22,
      posPct,
      rotate: (i % 2 === 0 ? -1 : 1) * (2 + (i % 4)),
    };
  });

  // Ground presents around the people — similar style as table ones
  const groundSizes = [70, 54, 44, 84, 60, 50, 38, 76, 58, 46, 66, 52, 42, 80, 62];
  const groundPositions = [3, 7, 14, 19, 22, 33, 38, 46, 54, 62, 68, 79, 85, 92, 96];
  const groundPresents: PresentInfo[] = groundSizes.map((size, i) => ({
    size,
    colorIndex: i + 2,
    location: "ground",
    bottomPx: (i % 3) * 6,
    posPct: groundPositions[i] ?? (i * 7) % 100,
    rotate: (i % 2 === 0 ? -1 : 1) * (3 + (i % 5)),
  }));

  const allPresents = [...tablePresents, ...groundPresents];

  // 5 people — 2 girls (long hair) + 3 boys, all dressed up
  const people: PersonProps[] = [
    {
      type: "boy-suit",
      skin: "hsl(28 50% 78%)",
      hair: "hsl(25 40% 18%)",
      outfit: { primary: "hsl(225 60% 28%)", secondary: "hsl(225 50% 18%)", accent: "hsl(48 100% 60%)" },
      x: "8%", scale: 0.95, flip: false,
    },
    {
      type: "girl-gown",
      skin: "hsl(30 55% 78%)",
      hair: "hsl(15 40% 14%)", // long dark curly hair
      outfit: { primary: "hsl(330 55% 45%)", secondary: "hsl(330 65% 60%)", accent: "hsl(48 100% 65%)" },
      x: "26%", scale: 1.0, flip: false,
      curlyHair: false,
    },
    {
      type: "boy-tux",
      skin: "hsl(28 50% 80%)",
      hair: "hsl(25 30% 12%)",
      outfit: { primary: "hsl(225 35% 12%)", secondary: "hsl(225 30% 22%)", accent: "hsl(48 100% 60%)" },
      x: "50%", scale: 0.95, flip: false,
    },
    {
      type: "girl-dress",
      skin: "hsl(28 55% 80%)",
      hair: "hsl(35 65% 45%)", // long warm-brown hair
      outfit: { primary: "hsl(220 65% 35%)", secondary: "hsl(220 75% 50%)", accent: "hsl(0 0% 95%)" },
      x: "74%", scale: 1.0, flip: true,
    },
    {
      type: "boy-shirt",
      skin: "hsl(28 50% 78%)",
      hair: "hsl(25 40% 22%)",
      outfit: { primary: "hsl(0 0% 96%)", secondary: "hsl(48 100% 55%)", accent: "hsl(225 40% 22%)" },
      x: "92%", scale: 0.95, flip: true,
    },
  ];

  const glassesDesigns = [
    {
      name: "Round Wire Frames",
      msg: "Through these you'd see the world the way I see you — soft, glowing, and impossibly lovely.",
      render: () => (
        <svg viewBox="0 0 200 80" className="w-48 h-20 mx-auto">
          <circle cx="60" cy="40" r="26" fill="none" stroke="hsl(48 95% 60%)" strokeWidth="3" />
          <circle cx="140" cy="40" r="26" fill="none" stroke="hsl(48 95% 60%)" strokeWidth="3" />
          <line x1="86" y1="40" x2="114" y2="40" stroke="hsl(48 95% 60%)" strokeWidth="3" />
          <line x1="34" y1="38" x2="14" y2="30" stroke="hsl(48 95% 60%)" strokeWidth="3" />
          <line x1="166" y1="38" x2="186" y2="30" stroke="hsl(48 95% 60%)" strokeWidth="3" />
          <circle cx="60" cy="40" r="22" fill="hsl(220 70% 55% / 0.25)" />
          <circle cx="140" cy="40" r="22" fill="hsl(220 70% 55% / 0.25)" />
        </svg>
      ),
    },
    {
      name: "Cat-Eye",
      msg: "Sharp, beautiful, and a little dangerous — exactly like the way you tilt your head when you smile.",
      render: () => (
        <svg viewBox="0 0 200 80" className="w-48 h-20 mx-auto">
          <path d="M30 35 Q 50 18, 90 35 L 90 50 Q 60 58, 30 50 Z" fill="hsl(330 60% 45%)" stroke="hsl(330 70% 30%)" strokeWidth="2" />
          <path d="M110 35 Q 150 18, 170 35 L 170 50 Q 140 58, 110 50 Z" fill="hsl(330 60% 45%)" stroke="hsl(330 70% 30%)" strokeWidth="2" />
          <line x1="90" y1="42" x2="110" y2="42" stroke="hsl(330 70% 30%)" strokeWidth="2.5" />
        </svg>
      ),
    },
    {
      name: "Aviators",
      msg: "Cool, classic, timeless — the kind of love that doesn't go out of style.",
      render: () => (
        <svg viewBox="0 0 200 80" className="w-48 h-20 mx-auto">
          <path d="M30 30 L 90 30 L 85 60 Q 60 70, 35 60 Z" fill="hsl(210 30% 25% / 0.7)" stroke="hsl(210 15% 75%)" strokeWidth="2.5" />
          <path d="M110 30 L 170 30 L 165 60 Q 140 70, 115 60 Z" fill="hsl(210 30% 25% / 0.7)" stroke="hsl(210 15% 75%)" strokeWidth="2.5" />
          <line x1="90" y1="35" x2="110" y2="35" stroke="hsl(210 15% 75%)" strokeWidth="2.5" />
        </svg>
      ),
    },
    {
      name: "Square Geek Frames",
      msg: "Smart, dorky, adorable — a reminder that I love every nerdy little thing about you.",
      render: () => (
        <svg viewBox="0 0 200 80" className="w-48 h-20 mx-auto">
          <rect x="25" y="22" width="60" height="40" rx="6" fill="none" stroke="hsl(0 0% 15%)" strokeWidth="4" />
          <rect x="115" y="22" width="60" height="40" rx="6" fill="none" stroke="hsl(0 0% 15%)" strokeWidth="4" />
          <line x1="85" y1="40" x2="115" y2="40" stroke="hsl(0 0% 15%)" strokeWidth="4" />
        </svg>
      ),
    },
    {
      name: "Heart-Shaped",
      msg: "Because everything you look at deserves to be filtered through a little extra love.",
      render: () => (
        <svg viewBox="0 0 200 80" className="w-48 h-20 mx-auto">
          <path d="M60 22 C 45 14, 28 26, 30 40 C 32 54, 60 64, 60 64 C 60 64, 88 54, 90 40 C 92 26, 75 14, 60 22 Z" fill="hsl(345 75% 55% / 0.55)" stroke="hsl(345 80% 45%)" strokeWidth="2.5" />
          <path d="M140 22 C 125 14, 108 26, 110 40 C 112 54, 140 64, 140 64 C 140 64, 168 54, 170 40 C 172 26, 155 14, 140 22 Z" fill="hsl(345 75% 55% / 0.55)" stroke="hsl(345 80% 45%)" strokeWidth="2.5" />
          <line x1="90" y1="38" x2="110" y2="38" stroke="hsl(345 80% 45%)" strokeWidth="2.5" />
        </svg>
      ),
    },
    {
      name: "Starlit Party Shades",
      msg: "The last pair — for the night I get to dance with you under every single star. Happy birthday, my love.",
      render: () => (
        <svg viewBox="0 0 200 80" className="w-48 h-20 mx-auto">
          <path d="M28 28 L 90 28 L 86 60 L 32 60 Z" fill="hsl(225 70% 18%)" stroke="hsl(48 95% 60%)" strokeWidth="2.5" />
          <path d="M110 28 L 172 28 L 168 60 L 114 60 Z" fill="hsl(225 70% 18%)" stroke="hsl(48 95% 60%)" strokeWidth="2.5" />
          <line x1="90" y1="34" x2="110" y2="34" stroke="hsl(48 95% 60%)" strokeWidth="2.5" />
          <text x="55" y="50" fill="hsl(48 100% 70%)" fontSize="14">✦</text>
          <text x="135" y="50" fill="hsl(48 100% 70%)" fontSize="14">✦</text>
        </svg>
      ),
    },
  ];

  const handleGiftClick = (idx: number) => {
    setOpenGift(idx);
    setConfettiKey((k) => k + 1);
    if (idx === GLASSES_GIFT_INDEX) setGlassesStep(0);
    // Trigger a larger burst at the end of the open animation
    window.setTimeout(() => setBigBurst((b) => b + 1), 650);
  };

  const closeModal = () => {
    setOpenGift(null);
    setGlassesStep(0);
  };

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
        <Balloon
          key={`l-${i}`}
          info={b}
          index={i}
          forcePop={autoPopLeft.has(i)}
          onPop={() => triggerPopBurst(b.sidePct + 2, b.topPct + 3)}
        />
      ))}
      {rightBalloons.map((b, i) => (
        <Balloon
          key={`r-${i}`}
          info={b}
          index={i}
          forcePop={autoPopRight.has(i)}
          onPop={() => triggerPopBurst(100 - b.sidePct - 2, b.topPct + 3)}
        />
      ))}

      {/* Per-balloon pop confetti */}
      <div className="pointer-events-none fixed inset-0 z-40">
        {popBursts.map((p) => (
          <Confetti key={p.id} active originX={p.x} originY={p.y} />
        ))}
      </div>

      <motion.h1
        className="relative z-10 font-display text-2xl md:text-4xl text-center max-w-3xl px-6 mt-8 mb-4 text-primary animate-glow-pulse"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        How I Actually Want To Celebrate Your Birthday
      </motion.h1>

      <motion.div
        className="relative z-10 px-4 w-full flex justify-center"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <img src={banner} alt="Happy Birthday" className="max-w-xs md:max-w-md w-full drop-shadow-2xl" />
      </motion.div>

      <motion.button
        type="button"
        onClick={handleEnter}
        className="relative z-20 mt-4 px-7 py-3 rounded-full font-display text-base tracking-wide"
        style={{
          marginBottom: "calc(1rem + 1.5cm)",
          background: "linear-gradient(90deg, hsl(48 100% 60%), hsl(40 95% 45%))",
          color: "hsl(225 70% 12%)",
          boxShadow: "0 0 22px hsl(48 100% 55% / 0.6), 0 0 40px hsl(220 100% 55% / 0.35)",
          border: "1px solid hsl(48 95% 70%)",
        }}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1, y: [0, -3, 0] }}
        transition={{ opacity: { delay: 0.6, duration: 0.6 }, y: { duration: 2.4, repeat: Infinity, ease: "easeInOut" } }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
      >
        ✨ Click to Enter ✨
      </motion.button>

      <div className="relative z-10 flex-1 flex items-end justify-center w-full pb-4">
        <div className="relative" style={{ width: "min(720px, 96vw)" }}>
          {/* Cake — gentle sway + shimmer */}
          <div className="relative flex justify-center" style={{ marginBottom: "-8px" }}>
            <motion.div
              className="relative"
              animate={{ y: [0, -6, 0], rotate: [-1, 1, -1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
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
                <div className="absolute inset-0 rounded-md overflow-hidden">
                  <motion.div
                    className="absolute inset-0"
                    style={{ background: "linear-gradient(115deg, transparent 35%, rgba(255,255,255,0.55) 50%, transparent 65%)" }}
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", repeatDelay: 1.2 }}
                  />
                </div>
                {[20, 50, 80].map((p) => (
                  <div key={p} className="absolute top-2 w-1 h-1 rounded-full bg-cream" style={{ left: `${p}%`, boxShadow: "0 0 4px hsl(48 100% 80%)" }} />
                ))}
                {/* Gold candle (left) */}
                <div className="absolute -top-7 left-[35%] -translate-x-1/2 w-1.5 h-7 rounded-sm" style={{ background: "linear-gradient(180deg, hsl(0 0% 98%), hsl(45 60% 80%))" }} />
                <motion.div
                  className="absolute -top-10 left-[35%] -translate-x-1/2 w-2.5 h-3.5 rounded-full"
                  style={{
                    background: "radial-gradient(circle, hsl(45 100% 75%), hsl(20 90% 55%))",
                    boxShadow: "0 0 16px hsl(45 100% 60%)",
                  }}
                  animate={{ scale: [1, 1.25, 0.95, 1.15, 1], opacity: [0.85, 1, 0.9, 1, 0.85], rotate: [-2, 2, -1, 1, -2] }}
                  transition={{ duration: 0.55, repeat: Infinity }}
                />
                {/* sparkle for gold candle */}
                <motion.div
                  className="absolute -top-12 left-[35%] -translate-x-1/2 text-[10px]"
                  animate={{ opacity: [0, 1, 0], scale: [0.6, 1.2, 0.6], y: [0, -4, -8] }}
                  transition={{ duration: 1.6, repeat: Infinity, delay: 0.3 }}
                  style={{ color: "hsl(48 100% 80%)", textShadow: "0 0 6px hsl(48 100% 60%)" }}
                >✦</motion.div>
                {/* Blue candle (right) */}
                <div className="absolute -top-7 left-[65%] -translate-x-1/2 w-1.5 h-7 rounded-sm" style={{ background: "linear-gradient(180deg, hsl(215 90% 75%), hsl(225 85% 35%))", boxShadow: "0 0 4px hsl(220 100% 55% / 0.6)" }} />
                <motion.div
                  className="absolute -top-10 left-[65%] -translate-x-1/2 w-2.5 h-3.5 rounded-full"
                  style={{
                    background: "radial-gradient(circle, hsl(200 100% 85%), hsl(220 100% 55%))",
                    boxShadow: "0 0 16px hsl(220 100% 60%)",
                  }}
                  animate={{ scale: [1, 1.22, 0.95, 1.18, 1], opacity: [0.85, 1, 0.92, 1, 0.85], rotate: [2, -2, 1, -1, 2] }}
                  transition={{ duration: 0.7, repeat: Infinity, delay: 0.15 }}
                />
                <motion.div
                  className="absolute -top-12 left-[65%] -translate-x-1/2 text-[10px]"
                  animate={{ opacity: [0, 1, 0], scale: [0.6, 1.2, 0.6], y: [0, -4, -8] }}
                  transition={{ duration: 1.8, repeat: Infinity, delay: 0.8 }}
                  style={{ color: "hsl(200 100% 85%)", textShadow: "0 0 6px hsl(220 100% 60%)" }}
                >✦</motion.div>
                {/* Number "22" candle — centered, taller */}
                <div
                  className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center"
                  style={{
                    top: -34,
                    width: 30,
                    height: 24,
                    background: "linear-gradient(180deg, hsl(330 75% 65%), hsl(330 70% 45%))",
                    border: "1.5px solid hsl(330 70% 30%)",
                    borderRadius: 4,
                    boxShadow: "0 0 12px hsl(330 80% 55% / 0.7), inset 0 -2px 3px rgba(0,0,0,0.25)",
                    fontFamily: "serif",
                    fontWeight: 700,
                    fontSize: 14,
                    color: "hsl(0 0% 100%)",
                    letterSpacing: "1px",
                    textShadow: "0 1px 2px rgba(0,0,0,0.4)",
                  }}
                >
                  22
                </div>
                {/* Wick */}
                <div className="absolute left-1/2 -translate-x-1/2 w-[1.5px] h-2" style={{ top: -42, background: "hsl(0 0% 15%)" }} />
                {/* Number candle flame */}
                <motion.div
                  className="absolute left-1/2 -translate-x-1/2 w-3 h-4 rounded-full"
                  style={{
                    top: -52,
                    background: "radial-gradient(circle, hsl(48 100% 80%), hsl(15 95% 55%))",
                    boxShadow: "0 0 18px hsl(45 100% 60%), 0 0 28px hsl(20 95% 55% / 0.6)",
                  }}
                  animate={{ scale: [1, 1.25, 0.92, 1.2, 1], opacity: [0.85, 1, 0.92, 1, 0.85], rotate: [-3, 3, -1, 2, -3] }}
                  transition={{ duration: 0.55, repeat: Infinity }}
                />
                {/* sparkles around 22 candle */}
                {[
                  { left: "30%", delay: 0 },
                  { left: "70%", delay: 0.5 },
                  { left: "50%", delay: 1.0 },
                ].map((s, i) => (
                  <motion.div
                    key={i}
                    className="absolute text-[10px] pointer-events-none"
                    style={{ top: -62, left: s.left, color: "hsl(330 90% 80%)", textShadow: "0 0 6px hsl(330 90% 60%)" }}
                    animate={{ opacity: [0, 1, 0], scale: [0.5, 1.3, 0.5], y: [0, -6, -12] }}
                    transition={{ duration: 1.8, repeat: Infinity, delay: s.delay }}
                  >✦</motion.div>
                ))}
                <div className="absolute -top-1 left-1"><Bow colorIndex={0} size={20} /></div>
                <div className="absolute -top-1 right-1"><Bow colorIndex={1} size={20} /></div>
              </div>
              {/* Tier 2 */}
              <div
                className="mx-auto w-40 h-16 rounded-md -mt-1 relative overflow-hidden"
                style={{
                  background: "linear-gradient(180deg, hsl(0 0% 98%) 0%, hsl(210 15% 85%) 100%)",
                  boxShadow: "0 0 16px hsl(0 0% 95% / 0.4), 0 4px 10px rgba(0,0,0,0.4)",
                  border: "1px solid hsl(45 70% 55%)",
                }}
              >
                <motion.div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(115deg, transparent 35%, rgba(255,255,255,0.55) 50%, transparent 65%)" }}
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut", repeatDelay: 1.6, delay: 0.5 }}
                />
                <div className="absolute top-0 left-0 right-0 h-2.5" style={{ background: "linear-gradient(90deg, hsl(48 100% 65%), hsl(45 95% 55%), hsl(48 100% 65%))" }} />
                <div className="absolute bottom-0 left-0 right-0 h-1.5" style={{ background: "linear-gradient(90deg, hsl(48 100% 65%), hsl(45 95% 55%))" }} />
                {[10, 25, 40, 55, 70, 85].map((p) => (
                  <div key={p} className="absolute top-4 w-2 h-2 rounded-full" style={{ left: `${p}%`, background: "radial-gradient(circle at 30% 30%, white, hsl(210 15% 75%))", boxShadow: "0 0 3px white" }} />
                ))}
                <div className="absolute -top-2 left-3"><Bow colorIndex={2} size={22} /></div>
                <div className="absolute -top-2 right-3"><Bow colorIndex={0} size={22} /></div>
                <div className="absolute -top-2 left-1/2 -translate-x-1/2"><Bow colorIndex={2} size={22} /></div>
              </div>
              {/* Tier 1 */}
              <div
                className="mx-auto w-56 h-20 rounded-md -mt-1 relative overflow-hidden"
                style={{
                  background: "linear-gradient(180deg, hsl(225 70% 38%) 0%, hsl(225 75% 22%) 100%)",
                  boxShadow: "0 0 18px hsl(220 100% 50% / 0.45), 0 6px 14px rgba(0,0,0,0.5)",
                  border: "1px solid hsl(45 80% 50%)",
                }}
              >
                <motion.div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(115deg, transparent 35%, rgba(255,255,255,0.4) 50%, transparent 65%)" }}
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", repeatDelay: 1.8, delay: 1 }}
                />
                <div className="absolute top-0 left-0 right-0 h-2.5" style={{ background: "linear-gradient(90deg, hsl(48 100% 65%), hsl(45 95% 55%), hsl(48 100% 65%))" }} />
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
                {[15, 50, 85].map((p) => (
                  <div key={p} className="absolute bottom-3 text-gold-light text-xs" style={{ left: `${p}%`, textShadow: "0 0 6px hsl(48 100% 60%)" }}>★</div>
                ))}
                <div className="absolute -top-2 left-2"><Bow colorIndex={2} size={24} /></div>
                <div className="absolute -top-2 right-2"><Bow colorIndex={2} size={24} /></div>
                <div className="absolute -top-2 left-1/2 -translate-x-1/2"><Bow colorIndex={1} size={24} /></div>
              </div>
            </motion.div>
          </div>

          {/* Table with subtle sway + shimmer */}
          <motion.div
            className="relative"
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <div
              className="mx-auto h-3 rounded-full relative overflow-hidden"
              style={{
                width: "100%",
                background: "linear-gradient(180deg, hsl(25 50% 35%) 0%, hsl(25 55% 22%) 100%)",
                boxShadow: "0 6px 16px rgba(0,0,0,0.6)",
              }}
            >
              <motion.div
                className="absolute inset-0"
                style={{ background: "linear-gradient(115deg, transparent 35%, rgba(255,255,255,0.25) 50%, transparent 65%)" }}
                animate={{ x: ["-100%", "100%"] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", repeatDelay: 2 }}
              />
            </div>
            <div className="relative" style={{ height: 0 }}>
              {tablePresents.map((p, i) => (
                <Present key={`t-${i}`} info={p} index={i} onClick={() => handleGiftClick(i)} />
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
          </motion.div>

          {/* People + ground gifts */}
          <div className="relative" style={{ height: 150, marginTop: -20 }}>
            {groundPresents.map((p, i) => (
              <Present
                key={`g-${i}`}
                info={p}
                index={i + tablePresents.length}
                onClick={() => handleGiftClick(i + tablePresents.length)}
              />
            ))}
            {people.map((p, i) => (
              <Person key={`p-${i}`} {...p} showMessage={showGreeting} />
            ))}
          </div>
        </div>
      </div>

      {/* Confetti burst on click */}
      {openGift !== null && (
        <div className="fixed inset-0 pointer-events-none z-[60]">
          <Confetti key={confettiKey} active originX={50} originY={50} />
        </div>
      )}

      {/* Larger confetti burst at end of open animation */}
      {bigBurst > 0 && (
        <div key={`big-${bigBurst}`} className="fixed inset-0 pointer-events-none z-[65]">
          <Confetti active originX={30} originY={40} />
          <Confetti active originX={70} originY={40} />
          <Confetti active originX={50} originY={55} />
        </div>
      )}

      {/* Gift modal */}
      <AnimatePresence>
        {openGift !== null && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
            <motion.div
              className="relative max-w-md w-full p-8 rounded-2xl text-center"
              style={{
                background: "linear-gradient(135deg, hsl(225 60% 22%), hsl(225 70% 12%))",
                border: "1px solid hsl(48 90% 55% / 0.5)",
                boxShadow: "0 0 40px hsl(48 100% 55% / 0.35)",
              }}
              initial={{ scale: 0.6, opacity: 0, rotateX: 25 }}
              animate={{ scale: 1, opacity: 1, rotateX: 0 }}
              exit={{ scale: 0.6, opacity: 0 }}
              transition={{ type: "spring", damping: 18 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeModal}
                className="absolute top-3 right-3 text-gold-light/70 hover:text-gold-light"
              >
                <X size={20} />
              </button>

              {openGift === GLASSES_GIFT_INDEX ? (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={glassesStep}
                    initial={{ opacity: 0, y: 16, scale: 0.92 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -16, scale: 0.92 }}
                    transition={{ duration: 0.35 }}
                  >
                    <div className="text-3xl mb-2">👓</div>
                    <h3 className="font-display text-2xl text-gold-light mb-2">
                      {glassesDesigns[glassesStep].name}
                    </h3>
                    <div className="my-4">{glassesDesigns[glassesStep].render()}</div>
                    <p className="font-serif text-cream text-base leading-relaxed mb-5">
                      {glassesDesigns[glassesStep].msg}
                    </p>
                    <div className="flex items-center justify-center gap-2 mb-4">
                      {glassesDesigns.map((_, i) => (
                        <span
                          key={i}
                          className="rounded-full transition-all"
                          style={{
                            width: i === glassesStep ? 18 : 8,
                            height: 8,
                            background:
                              i <= glassesStep ? "hsl(48 95% 60%)" : "hsl(48 95% 60% / 0.25)",
                          }}
                        />
                      ))}
                    </div>
                    {glassesStep < glassesDesigns.length - 1 ? (
                      <button
                        onClick={() => {
                          setGlassesStep((s) => s + 1);
                          setConfettiKey((k) => k + 1);
                        }}
                        className="px-5 py-2 rounded-full font-serif text-sm"
                        style={{
                          background: "linear-gradient(90deg, hsl(48 95% 55%), hsl(40 95% 45%))",
                          color: "hsl(225 70% 12%)",
                          boxShadow: "0 0 16px hsl(48 100% 55% / 0.5)",
                        }}
                      >
                        Try the next pair →
                      </button>
                    ) : (
                      <button
                        onClick={closeModal}
                        className="px-5 py-2 rounded-full font-serif text-sm"
                        style={{
                          background: "linear-gradient(90deg, hsl(48 95% 55%), hsl(40 95% 45%))",
                          color: "hsl(225 70% 12%)",
                          boxShadow: "0 0 16px hsl(48 100% 55% / 0.5)",
                        }}
                      >
                        Close ✨
                      </button>
                    )}
                  </motion.div>
                </AnimatePresence>
              ) : (
                <>
                  <div className="text-4xl mb-3">🎁</div>
                  <h3 className="font-display text-2xl text-gold-light mb-3">A little surprise for you</h3>
                  <p className="font-serif text-cream text-lg leading-relaxed">
                    {presentMessages[openGift % presentMessages.length]}
                  </p>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CelebrationPage;
