import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Heart, Sparkles } from "lucide-react";
import MagicalBackground from "@/components/MagicalBackground";
import GlitterTrail from "@/components/GlitterTrail";
import Confetti from "@/components/Confetti";

const heartEmojis = ["💕", "💗", "💖", "💘", "💝", "❤️", "🥰", "😘"];
const hugEmojis = ["🤗", "🫂", "💕", "✨", "🥰", "💞"];

interface FloatingEmoji {
  id: number;
  emoji: string;
  x: number;
  y: number;
}

const VirtualHugsPage = () => {
  const navigate = useNavigate();
  const [hugCount, setHugCount] = useState(0);
  const [kissCount, setKissCount] = useState(0);
  const [floatingEmojis, setFloatingEmojis] = useState<FloatingEmoji[]>([]);
  const [showMessage, setShowMessage] = useState(false);
  const [girlState, setGirlState] = useState<"idle" | "hugging" | "kissing">("idle");
  const [showConfetti, setShowConfetti] = useState(false);

  const totalLove = hugCount + kissCount;

  useEffect(() => {
    if (totalLove > 0 && totalLove % 10 === 0) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
    if (totalLove >= 5 && !showMessage) {
      setShowMessage(true);
    }
  }, [totalLove]);

  const spawnEmoji = (emoji: string, originX: number, originY: number) => {
    const id = Date.now() + Math.random();
    setFloatingEmojis((prev) => [...prev, { id, emoji, x: originX + (Math.random() - 0.5) * 100, y: originY }]);
    setTimeout(() => setFloatingEmojis((prev) => prev.filter((e) => e.id !== id)), 2000);
  };

  const handleHug = () => {
    setHugCount((p) => p + 1);
    setGirlState("hugging");
    const emoji = hugEmojis[Math.floor(Math.random() * hugEmojis.length)];
    spawnEmoji(emoji, window.innerWidth / 2, window.innerHeight / 2);
    setTimeout(() => setGirlState("idle"), 1500);
  };

  const handleKiss = () => {
    setKissCount((p) => p + 1);
    setGirlState("kissing");
    const emoji = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    for (let i = 0; i < 3; i++) {
      setTimeout(() => spawnEmoji(emoji, window.innerWidth / 2 + (Math.random() - 0.5) * 200, window.innerHeight / 2), i * 150);
    }
    setTimeout(() => setGirlState("idle"), 1500);
  };

  const girlMessages: Record<string, string> = {
    idle: totalLove === 0 ? "Hey! I'm here since she can't be 💕" : "Aww, you're so sweet! 🥰",
    hugging: "Sending the warmest hug! 🤗💕",
    kissing: "Mwaaah! 😘💋💕",
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-background">
      <MagicalBackground />
      <GlitterTrail />
      {showConfetti && <Confetti active={showConfetti} />}

      {/* Back button */}
      <motion.button
        onClick={() => navigate("/")}
        className="fixed top-6 left-6 z-50 flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md border border-border/50 font-serif text-sm"
        style={{ background: "hsl(232 35% 15% / 0.8)", color: "hsl(42 70% 75%)" }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <ArrowLeft size={16} />
        Back
      </motion.button>

      {/* Floating emojis */}
      <AnimatePresence>
        {floatingEmojis.map((fe) => (
          <motion.div
            key={fe.id}
            className="fixed z-40 text-4xl pointer-events-none"
            style={{ left: fe.x, top: fe.y }}
            initial={{ opacity: 1, scale: 0.5, y: 0 }}
            animate={{ opacity: 0, scale: 1.5, y: -200, x: (Math.random() - 0.5) * 100 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, ease: "easeOut" }}
          >
            {fe.emoji}
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center gap-6 px-4 max-w-lg mx-auto">
        <motion.h1
          className="font-display text-3xl md:text-5xl text-primary text-center animate-glow-pulse"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Virtual Hugs & Kisses 💕
        </motion.h1>

        <motion.p
          className="font-serif text-sm md:text-base text-center"
          style={{ color: "hsl(42 70% 75%)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Since she can't be there right now... here's the next best thing!
        </motion.p>

        {/* Animated Girl Character */}
        <motion.div
          className="relative w-48 h-48 md:w-64 md:h-64 flex items-center justify-center"
          animate={
            girlState === "hugging"
              ? { scale: [1, 1.15, 1.1], rotate: [0, -5, 5, 0] }
              : girlState === "kissing"
              ? { scale: [1, 1.1, 1], y: [0, -10, 0] }
              : { y: [0, -8, 0] }
          }
          transition={
            girlState === "idle"
              ? { duration: 3, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.8 }
          }
        >
          {/* Girl body */}
          <div className="relative">
            {/* Hair */}
            <motion.div
              className="absolute -top-6 left-1/2 -translate-x-1/2 w-28 h-20 rounded-t-full"
              style={{ background: "linear-gradient(180deg, hsl(30 60% 15%), hsl(30 50% 20%))" }}
              animate={girlState === "kissing" ? { rotateZ: [0, 3, -3, 0] } : {}}
              transition={{ duration: 0.5 }}
            />
            {/* Face */}
            <div
              className="relative w-24 h-24 rounded-full border-2 flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, hsl(30 50% 75%), hsl(25 45% 70%))",
                borderColor: "hsl(30 40% 60%)",
              }}
            >
              {/* Eyes */}
              <div className="absolute top-7 flex gap-4">
                <motion.div
                  className="w-3 h-3 rounded-full"
                  style={{ background: "hsl(220 40% 25%)" }}
                  animate={girlState === "kissing" ? { scaleY: 0.1 } : { scaleY: [1, 0.1, 1] }}
                  transition={girlState === "kissing" ? { duration: 0.3 } : { duration: 3, repeat: Infinity, repeatDelay: 2 }}
                />
                <motion.div
                  className="w-3 h-3 rounded-full"
                  style={{ background: "hsl(220 40% 25%)" }}
                  animate={girlState === "kissing" ? { scaleY: 0.1 } : { scaleY: [1, 0.1, 1] }}
                  transition={girlState === "kissing" ? { duration: 0.3 } : { duration: 3, repeat: Infinity, repeatDelay: 2 }}
                />
              </div>
              {/* Blush */}
              <AnimatePresence>
                {girlState !== "idle" && (
                  <>
                    <motion.div
                      className="absolute top-10 left-1 w-4 h-2.5 rounded-full"
                      style={{ background: "hsl(350 70% 70% / 0.6)" }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    />
                    <motion.div
                      className="absolute top-10 right-1 w-4 h-2.5 rounded-full"
                      style={{ background: "hsl(350 70% 70% / 0.6)" }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    />
                  </>
                )}
              </AnimatePresence>
              {/* Mouth */}
              <motion.div
                className="absolute top-14 w-4 h-2 rounded-b-full"
                style={{
                  background: girlState === "kissing" ? "hsl(350 60% 55%)" : "hsl(350 50% 60%)",
                  borderRadius: girlState === "kissing" ? "50%" : "0 0 9999px 9999px",
                  width: girlState === "kissing" ? "10px" : "16px",
                  height: girlState === "kissing" ? "10px" : "8px",
                }}
              />
            </div>
            {/* Body / Dress */}
            <div
              className="mx-auto w-20 h-16 rounded-b-3xl mt-1"
              style={{
                background: "linear-gradient(180deg, hsl(340 60% 55%), hsl(340 50% 45%))",
              }}
            />
            {/* Arms */}
            <motion.div
              className="absolute top-24 -left-6 w-6 h-16 rounded-full origin-top"
              style={{ background: "linear-gradient(180deg, hsl(30 50% 75%), hsl(30 45% 70%))" }}
              animate={
                girlState === "hugging"
                  ? { rotate: [0, -60, -50] }
                  : girlState === "kissing"
                  ? { rotate: [0, -20, 0] }
                  : { rotate: [0, -5, 0] }
              }
              transition={{ duration: girlState === "idle" ? 3 : 0.6, repeat: girlState === "idle" ? Infinity : 0, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute top-24 -right-6 w-6 h-16 rounded-full origin-top"
              style={{ background: "linear-gradient(180deg, hsl(30 50% 75%), hsl(30 45% 70%))" }}
              animate={
                girlState === "hugging"
                  ? { rotate: [0, 60, 50] }
                  : girlState === "kissing"
                  ? { rotate: [0, 20, 0] }
                  : { rotate: [0, 5, 0] }
              }
              transition={{ duration: girlState === "idle" ? 3 : 0.6, repeat: girlState === "idle" ? Infinity : 0, ease: "easeInOut" }}
            />
          </div>

          {/* Hug/Kiss effects */}
          <AnimatePresence>
            {girlState === "hugging" && (
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: [0, 1, 0], scale: [0.5, 1.5, 2] }}
                transition={{ duration: 1.5 }}
              >
                <span className="text-6xl">🤗</span>
              </motion.div>
            )}
            {girlState === "kissing" && (
              <>
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="absolute text-3xl"
                    initial={{ opacity: 1, x: 0, y: 0 }}
                    animate={{
                      opacity: 0,
                      x: (i - 1) * 60,
                      y: -80 - i * 20,
                      scale: 1.5,
                    }}
                    transition={{ duration: 1, delay: i * 0.15 }}
                  >
                    💋
                  </motion.div>
                ))}
              </>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Speech bubble */}
        <motion.div
          className="relative px-6 py-3 rounded-2xl font-serif text-center text-sm md:text-base max-w-xs"
          style={{
            background: "hsl(232 35% 18% / 0.9)",
            border: "1px solid hsl(42 80% 55% / 0.3)",
            color: "hsl(42 70% 75%)",
          }}
          key={girlState + totalLove}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {girlMessages[girlState]}
          <div
            className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rotate-45"
            style={{ background: "hsl(232 35% 18% / 0.9)", borderTop: "1px solid hsl(42 80% 55% / 0.3)", borderLeft: "1px solid hsl(42 80% 55% / 0.3)" }}
          />
        </motion.div>

        {/* Action Buttons */}
        <div className="flex gap-4 mt-2">
          <motion.button
            onClick={handleHug}
            className="flex items-center gap-2 px-6 py-3 rounded-full font-serif text-base font-bold"
            style={{
              background: "linear-gradient(135deg, hsl(340 60% 50%), hsl(350 55% 45%))",
              color: "hsl(0 0% 100%)",
              boxShadow: "0 4px 20px hsl(340 60% 50% / 0.4)",
            }}
            whileHover={{ scale: 1.08, boxShadow: "0 6px 30px hsl(340 60% 50% / 0.6)" }}
            whileTap={{ scale: 0.95 }}
          >
            🤗 Hug Me!
          </motion.button>
          <motion.button
            onClick={handleKiss}
            className="flex items-center gap-2 px-6 py-3 rounded-full font-serif text-base font-bold"
            style={{
              background: "linear-gradient(135deg, hsl(350 70% 55%), hsl(0 65% 50%))",
              color: "hsl(0 0% 100%)",
              boxShadow: "0 4px 20px hsl(350 70% 55% / 0.4)",
            }}
            whileHover={{ scale: 1.08, boxShadow: "0 6px 30px hsl(350 70% 55% / 0.6)" }}
            whileTap={{ scale: 0.95 }}
          >
            😘 Kiss Me!
          </motion.button>
        </div>

        {/* Love counter */}
        <motion.div
          className="flex gap-6 font-serif text-sm"
          style={{ color: "hsl(42 70% 75%)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <span>🤗 Hugs: {hugCount}</span>
          <span>💋 Kisses: {kissCount}</span>
        </motion.div>

        {/* Special message */}
        <AnimatePresence>
          {showMessage && (
            <motion.p
              className="font-serif text-center text-sm md:text-base mt-2 max-w-sm"
              style={{ color: "hsl(42 80% 55%)" }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              She may not be here physically, but every hug and kiss you give here, she feels it in her heart 💕 
              <br />
              <span className="font-bold" style={{ color: "hsl(340 60% 55%)" }}>
                Until she can hold you for real... this will have to do! 🥰
              </span>
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default VirtualHugsPage;
