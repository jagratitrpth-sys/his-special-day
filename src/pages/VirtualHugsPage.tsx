import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import MagicalBackground from "@/components/MagicalBackground";
import GlitterTrail from "@/components/GlitterTrail";
import Confetti from "@/components/Confetti";
import usHugging from "@/assets/us-hugging.jpg";
import usKiss from "@/assets/us-kiss.jpg";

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
  const [activePhoto, setActivePhoto] = useState<"hug" | "kiss" | null>(null);
  const playerRef = useRef<any>(null);
  const [musicReady, setMusicReady] = useState(false);

  const totalLove = hugCount + kissCount;

  // Load YouTube IFrame API and play song from 0:20
  useEffect(() => {
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(tag);

    (window as any).onYouTubeIframeAPIReady = () => {
      playerRef.current = new (window as any).YT.Player("yt-player-hugs", {
        height: "0",
        width: "0",
        videoId: "Sv_kEdNwYtQ",
        playerVars: { autoplay: 1, start: 20, loop: 1, playlist: "Sv_kEdNwYtQ" },
        events: {
          onReady: (e: any) => { e.target.playVideo(); setMusicReady(true); },
        },
      });
    };

    return () => { playerRef.current?.destroy(); };
  }, []);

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
    setActivePhoto("hug");
    const emoji = hugEmojis[Math.floor(Math.random() * hugEmojis.length)];
    spawnEmoji(emoji, window.innerWidth / 2, window.innerHeight / 2);
    setTimeout(() => setGirlState("idle"), 1500);
    setTimeout(() => setActivePhoto(null), 7000);
  };

  const handleKiss = () => {
    setKissCount((p) => p + 1);
    setGirlState("kissing");
    setActivePhoto("kiss");
    const emoji = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    for (let i = 0; i < 3; i++) {
      setTimeout(() => spawnEmoji(emoji, window.innerWidth / 2 + (Math.random() - 0.5) * 200, window.innerHeight / 2), i * 150);
    }
    setTimeout(() => setGirlState("idle"), 1500);
    setTimeout(() => setActivePhoto(null), 7000);
  };

  const girlMessages: Record<string, string> = {
    idle: totalLove === 0 ? "Hey! I'm here since she can't be 💕" : "Aww, you're so sweet! 🥰",
    hugging: "Sending the warmest hug! 🤗💕",
    kissing: "Mwaaah! 😘💋💕",
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Hidden YouTube player */}
      <div id="yt-player-hugs" className="hidden" />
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

      {/* Hug photo on the left */}
      <AnimatePresence>
        {activePhoto === "hug" && (
          <motion.div
            className="fixed left-4 md:left-12 top-1/2 -translate-y-1/2 z-30 rounded-2xl overflow-hidden shadow-2xl"
            style={{ border: "3px solid hsl(42 80% 55% / 0.6)" }}
            initial={{ opacity: 0, x: -100, scale: 0.7 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -100, scale: 0.7 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <img src={usHugging} alt="Us hugging" className="w-48 md:w-64 h-auto object-cover rounded-2xl" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Kiss photo on the right */}
      <AnimatePresence>
        {activePhoto === "kiss" && (
          <motion.div
            className="fixed right-4 md:right-12 top-1/2 -translate-y-1/2 z-30 rounded-2xl overflow-hidden shadow-2xl"
            style={{ border: "3px solid hsl(42 80% 55% / 0.6)" }}
            initial={{ opacity: 0, x: 100, scale: 0.7 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.7 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <img src={usKiss} alt="Us together" className="w-48 md:w-64 h-auto object-cover rounded-2xl" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center gap-6 px-4 max-w-lg mx-auto pt-16">
        <motion.h1
          className="font-display text-3xl md:text-5xl text-primary text-center animate-glow-pulse mt-4"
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

        {/* Animated Girl Character - Fair skin, curly hair, pink barbie dress */}
        <motion.div
          className="relative w-48 h-56 md:w-64 md:h-72 flex items-center justify-center"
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
          <div className="relative">
            {/* Curly hair - long length */}
            <div
              className="absolute -top-8 left-1/2 -translate-x-1/2 w-32 h-24 rounded-t-full"
              style={{ background: "linear-gradient(180deg, hsl(25 30% 18%), hsl(20 35% 14%))" }}
            />
            {/* Long hair sides */}
            <div className="absolute -top-2 -left-5 w-9 h-32 rounded-full" style={{ background: "hsl(25 30% 16%)" }} />
            <div className="absolute -top-2 -right-5 w-9 h-32 rounded-full" style={{ background: "hsl(25 30% 16%)" }} />
            {/* Long hair back */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-28 h-36 rounded-b-full -z-10" style={{ background: "hsl(20 28% 14%)" }} />
            {/* Curly tendrils */}
            {[...Array(7)].map((_, i) => (
              <div key={i} className="absolute rounded-full" style={{
                width: 6, height: 10,
                background: "hsl(25 30% 18%)",
                left: i < 4 ? -8 : undefined,
                right: i >= 4 ? -8 : undefined,
                top: 8 + (i % 4) * 16,
                borderRadius: "50%",
              }} />
            ))}

            {/* Face - fair skin */}
            <div
              className="relative w-26 h-26 rounded-full border-2 flex items-center justify-center"
              style={{
                width: 100, height: 100,
                background: "linear-gradient(135deg, hsl(25 60% 88%), hsl(20 50% 85%))",
                borderColor: "hsl(25 40% 78%)",
              }}
            >
              {/* Eyes */}
              <div className="absolute top-8 flex gap-5">
                <motion.div
                  className="w-3.5 h-3.5 rounded-full relative"
                  style={{ background: "hsl(220 40% 25%)" }}
                  animate={girlState === "kissing" ? { scaleY: 0.1 } : { scaleY: [1, 0.1, 1] }}
                  transition={girlState === "kissing" ? { duration: 0.3 } : { duration: 3, repeat: Infinity, repeatDelay: 2 }}
                >
                  <div className="absolute top-0.5 left-0.5 w-1.5 h-1.5 rounded-full bg-white/60" />
                </motion.div>
                <motion.div
                  className="w-3.5 h-3.5 rounded-full relative"
                  style={{ background: "hsl(220 40% 25%)" }}
                  animate={girlState === "kissing" ? { scaleY: 0.1 } : { scaleY: [1, 0.1, 1] }}
                  transition={girlState === "kissing" ? { duration: 0.3 } : { duration: 3, repeat: Infinity, repeatDelay: 2 }}
                >
                  <div className="absolute top-0.5 left-0.5 w-1.5 h-1.5 rounded-full bg-white/60" />
                </motion.div>
              </div>
              {/* Eyelashes */}
              <div className="absolute top-[26px] left-[22px] w-5 h-[2px] rounded" style={{ background: "hsl(25 30% 18%)" }} />
              <div className="absolute top-[26px] right-[22px] w-5 h-[2px] rounded" style={{ background: "hsl(25 30% 18%)" }} />
              {/* Blush */}
              <AnimatePresence>
                {girlState !== "idle" && (
                  <>
                    <motion.div
                      className="absolute top-11 left-2 w-5 h-3 rounded-full"
                      style={{ background: "hsl(350 70% 75% / 0.5)" }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    />
                    <motion.div
                      className="absolute top-11 right-2 w-5 h-3 rounded-full"
                      style={{ background: "hsl(350 70% 75% / 0.5)" }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    />
                  </>
                )}
              </AnimatePresence>
              {/* Nose */}
              <div className="absolute top-12 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full" style={{ background: "hsl(25 40% 80%)" }} />
              {/* Mouth */}
              <motion.div
                className="absolute top-[60px]"
                style={{
                  background: girlState === "kissing" ? "hsl(350 60% 55%)" : "hsl(350 50% 60%)",
                  borderRadius: girlState === "kissing" ? "50%" : "0 0 9999px 9999px",
                  width: girlState === "kissing" ? 10 : 16,
                  height: girlState === "kissing" ? 10 : 8,
                }}
              />
            </div>

            {/* Neck */}
            <div className="mx-auto w-6 h-3" style={{ background: "hsl(25 55% 86%)" }} />

            {/* Pink corset dress top (barbie style) */}
            <div className="relative mx-auto" style={{ width: 80 }}>
              {/* Thin straps */}
              <div className="absolute -top-1 left-3 w-[3px] h-5 rounded" style={{ background: "hsl(340 65% 75%)", transform: "rotate(-15deg)" }} />
              <div className="absolute -top-1 right-3 w-[3px] h-5 rounded" style={{ background: "hsl(340 65% 75%)", transform: "rotate(15deg)" }} />
              {/* Corset bodice */}
              <div
                className="w-full rounded-t-lg overflow-hidden"
                style={{
                  height: 40,
                  background: "linear-gradient(180deg, hsl(340 65% 75%), hsl(340 55% 65%))",
                  borderTop: "2px solid hsl(340 70% 80%)",
                }}
              >
                {/* Center line detail */}
                <div className="mx-auto w-[2px] h-full" style={{ background: "hsl(340 60% 60%)" }} />
              </div>
              {/* Waist pinch - hourglass */}
              <div
                className="mx-auto"
                style={{
                  width: 60,
                  height: 8,
                  background: "linear-gradient(180deg, hsl(340 55% 65%), hsl(340 50% 70%))",
                }}
              />
              {/* Tulle skirt - flared out */}
              <div
                className="mx-auto rounded-b-[50%]"
                style={{
                  width: 100,
                  height: 50,
                  background: "linear-gradient(180deg, hsl(340 50% 72%), hsl(340 45% 78%), hsl(340 40% 82%))",
                  marginLeft: -10,
                  boxShadow: "inset 0 -4px 10px hsl(340 40% 85% / 0.5)",
                }}
              />
              {/* Tulle layers */}
              <div className="absolute bottom-1 left-[-14px] right-[-14px] h-6 rounded-b-[50%]" style={{ background: "hsl(340 35% 85% / 0.4)" }} />
            </div>

            {/* Arms - fair skin */}
            <motion.div
              className="absolute top-[108px] -left-7 w-5 h-16 rounded-full origin-top"
              style={{ background: "linear-gradient(180deg, hsl(25 55% 87%), hsl(25 50% 84%))" }}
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
              className="absolute top-[108px] -right-7 w-5 h-16 rounded-full origin-top"
              style={{ background: "linear-gradient(180deg, hsl(25 55% 87%), hsl(25 50% 84%))" }}
              animate={
                girlState === "hugging"
                  ? { rotate: [0, 60, 50] }
                  : girlState === "kissing"
                  ? { rotate: [0, 20, 0] }
                  : { rotate: [0, 5, 0] }
              }
              transition={{ duration: girlState === "idle" ? 3 : 0.6, repeat: girlState === "idle" ? Infinity : 0, ease: "easeInOut" }}
            />

            {/* Pink bow on hair */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center">
              <div className="w-4 h-3 rounded-full" style={{ background: "hsl(340 70% 70%)", transform: "rotate(-20deg)" }} />
              <div className="w-2 h-2 rounded-full" style={{ background: "hsl(340 65% 60%)" }} />
              <div className="w-4 h-3 rounded-full" style={{ background: "hsl(340 70% 70%)", transform: "rotate(20deg)" }} />
            </div>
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
                    animate={{ opacity: 0, x: (i - 1) * 60, y: -80 - i * 20, scale: 1.5 }}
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
