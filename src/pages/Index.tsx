import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Clock, Gift, Star, Heart, Music } from "lucide-react";
import nightBg from "@/assets/night-bg.jpg";
import StarField from "@/components/StarField";
import Confetti from "@/components/Confetti";
import GlitterTrail from "@/components/GlitterTrail";
import MusicToggle from "@/components/MusicToggle";

const giftItems = [
  { id: "music", icon: Music, label: "A Song For You", route: "/darkhaast", color: "hsl(42 80% 55%)" },
  { id: "clock", icon: Clock, label: "Countdown", route: "/countdown", color: "hsl(205 65% 62%)" },
  { id: "placeholder2", icon: Star, label: "Coming Soon", route: null, color: "hsl(280 50% 60%)" },
  { id: "placeholder3", icon: Heart, label: "Coming Soon", route: null, color: "hsl(340 50% 55%)" },
  { id: "placeholder4", icon: Gift, label: "Coming Soon", route: null, color: "hsl(42 70% 75%)" },
];

const Index = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [hoverSparks, setHoverSparks] = useState(false);

  const handleUnwrap = useCallback(() => {
    if (isOpen) return;
    setIsOpen(true);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 1200);
  }, [isOpen]);

  const handleGiftClick = (route: string | null) => {
    if (route) navigate(route);
  };

  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ backgroundImage: `url(${nightBg})`, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <div className="absolute inset-0 bg-background/40" />
      <GlitterTrail />
      <StarField />
      <MusicToggle />

      <motion.div
        className="relative z-10 text-center px-4 mb-8"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <motion.h1
          className="font-display text-6xl md:text-8xl text-primary mb-2 animate-glow-pulse"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, type: "spring" }}
        >
          Happy Birthday
        </motion.h1>
        <motion.p
          className="font-display text-4xl md:text-5xl text-gold-light mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
        >
          Darling ✨
        </motion.p>
      </motion.div>

      {/* Gift Box */}
      <motion.div
        className="relative z-20"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8, type: "spring" }}
        onHoverStart={() => setHoverSparks(true)}
        onHoverEnd={() => setHoverSparks(false)}
      >
        {/* Hover sparkles */}
        <AnimatePresence>
          {hoverSparks && !isOpen && (
            <>
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={`spark-${i}`}
                  className="absolute z-30 text-primary pointer-events-none"
                  style={{
                    left: `${10 + Math.random() * 80}%`,
                    top: `${10 + Math.random() * 80}%`,
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: [0, 1, 0], scale: [0, 1, 0], rotate: [0, 180, 360] }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.2, delay: i * 0.15, repeat: Infinity }}
                >
                  ✦
                </motion.div>
              ))}
            </>
          )}
        </AnimatePresence>

        {/* Dramatic side confetti bursts */}
        <Confetti active={showConfetti} originX={-15} originY={50} />
        <Confetti active={showConfetti} originX={115} originY={50} />

        <motion.div
          className="relative cursor-pointer group"
          whileHover={!isOpen ? { scale: 1.05 } : {}}
          whileTap={!isOpen ? { scale: 0.95 } : {}}
          onClick={handleUnwrap}
        >
          <div className="relative" style={{ filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.5))", perspective: "800px" }}>
            {/* Box lid */}
            <motion.div
              className="relative z-10 w-56 h-14 md:w-80 md:h-18 rounded-t-md mx-auto"
              style={{
                background: "linear-gradient(180deg, hsl(330 70% 55%) 0%, hsl(330 65% 45%) 100%)",
                boxShadow: "0 -2px 8px rgba(0,0,0,0.15), inset 0 1px 0 hsl(330 75% 65%)",
              }}
              animate={
                isOpen
                  ? { y: -180, rotateX: -70, rotateZ: 15, scale: 0.6, opacity: 0 }
                  : { y: [0, -5, 0], rotateZ: [0, -1, 0, 1, 0] }
              }
              transition={
                isOpen
                  ? { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
                  : { duration: 3, repeat: Infinity, ease: "easeInOut" }
              }
            >
              <div
                className="ribbon-shimmer absolute left-0 right-0 top-1/2 -translate-y-1/2 h-5 md:h-6"
                style={{ background: "linear-gradient(180deg, hsl(42 90% 70%) 0%, hsl(42 80% 55%) 50%, hsl(42 90% 70%) 100%)" }}
              />
              <div
                className="ribbon-shimmer absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-5 md:w-6"
                style={{ background: "linear-gradient(90deg, hsl(42 90% 70%) 0%, hsl(42 80% 55%) 50%, hsl(42 90% 70%) 100%)" }}
              />
            </motion.div>

            {/* Ribbon bow - hides when open */}
            <motion.div
              className="absolute -top-12 md:-top-14 left-1/2 -translate-x-1/2 flex items-end z-20"
              animate={isOpen ? { y: -180, opacity: 0, rotateZ: -20, scale: 0.5 } : {}}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="w-10 h-16 md:w-14 md:h-20 rounded-full -rotate-[25deg] origin-bottom-right"
                style={{
                  background: "radial-gradient(ellipse at 40% 40%, hsl(42 90% 75%) 0%, hsl(42 80% 60%) 60%, hsl(42 70% 50%) 100%)",
                  boxShadow: "1px 2px 6px rgba(0,0,0,0.2)",
                }}
              />
              <div className="w-10 h-16 md:w-14 md:h-20 rounded-full rotate-[25deg] origin-bottom-left -ml-4"
                style={{
                  background: "radial-gradient(ellipse at 60% 40%, hsl(42 90% 75%) 0%, hsl(42 80% 60%) 60%, hsl(42 70% 50%) 100%)",
                  boxShadow: "-1px 2px 6px rgba(0,0,0,0.2)",
                }}
              />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-5 md:w-6 md:h-6 rounded-full"
                style={{
                  background: "radial-gradient(circle at 40% 35%, hsl(42 90% 75%), hsl(42 80% 55%))",
                  boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                }}
              />
              <div className="absolute -bottom-3 left-1/2 -translate-x-[120%] w-4 h-8 md:w-5 md:h-10 -rotate-[15deg]"
                style={{
                  background: "linear-gradient(180deg, hsl(42 85% 65%) 0%, hsl(42 90% 72%) 100%)",
                  clipPath: "polygon(30% 0%, 100% 0%, 70% 100%, 0% 100%)",
                }}
              />
              <div className="absolute -bottom-3 left-1/2 translate-x-[20%] w-4 h-8 md:w-5 md:h-10 rotate-[15deg]"
                style={{
                  background: "linear-gradient(180deg, hsl(42 85% 65%) 0%, hsl(42 90% 72%) 100%)",
                  clipPath: "polygon(0% 0%, 70% 0%, 100% 100%, 30% 100%)",
                }}
              />
            </motion.div>

            {/* Box body */}
            <div
              className="relative w-56 h-44 md:w-80 md:h-56 rounded-b-md mx-auto overflow-hidden"
              style={{
                background: "linear-gradient(180deg, hsl(330 60% 48%) 0%, hsl(330 55% 38%) 100%)",
                boxShadow: "inset 0 2px 4px rgba(0,0,0,0.2), inset 0 -1px 0 hsl(330 65% 55%)",
              }}
            >
              {/* Ribbons on body */}
              <div
                className="ribbon-shimmer absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-5 md:w-6"
                style={{ background: "linear-gradient(90deg, hsl(42 90% 70%) 0%, hsl(42 80% 55%) 50%, hsl(42 90% 70%) 100%)" }}
              />
              <div
                className="ribbon-shimmer absolute left-0 right-0 top-1/2 -translate-y-1/2 h-5 md:h-6"
                style={{ background: "linear-gradient(180deg, hsl(42 90% 70%) 0%, hsl(42 80% 55%) 50%, hsl(42 90% 70%) 100%)" }}
              />
              <div className="absolute inset-0 rounded-b-md" style={{ boxShadow: "inset 0 1px 0 hsl(330 65% 55% / 0.5)" }} />

              {/* Magical glow burst on open */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    className="absolute inset-0 z-20 pointer-events-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 0.8, 0] }}
                    transition={{ duration: 1.2 }}
                    style={{
                      background: "radial-gradient(circle at 50% 30%, hsl(330 80% 70% / 0.6), hsl(42 80% 55% / 0.3), transparent 70%)",
                    }}
                  />
                )}
              </AnimatePresence>

              {/* Gift items inside (visible when open) */}
              <AnimatePresence>
                {isOpen && (
                  <div className="absolute inset-0 flex flex-wrap items-center justify-center gap-3 p-4 z-30">
                    {giftItems.map((item, i) => (
                      <motion.button
                        key={item.id}
                        className="flex flex-col items-center gap-1 group/item"
                        initial={{ y: 60, opacity: 0, scale: 0 }}
                        animate={{ y: 0, opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + i * 0.12, type: "spring", stiffness: 300, damping: 15 }}
                        whileHover={{ scale: 1.15, y: -5 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleGiftClick(item.route);
                        }}
                      >
                        <div
                          className="w-12 h-12 md:w-14 md:h-14 rounded-lg flex items-center justify-center backdrop-blur-sm border border-white/30 transition-shadow group-hover/item:shadow-lg"
                          style={{
                            background: `linear-gradient(135deg, ${item.color}, hsl(0 0% 100% / 0.15))`,
                            boxShadow: `0 4px 12px ${item.color.replace(")", " / 0.3)")}`,
                          }}
                        >
                          <item.icon className="w-6 h-6 md:w-7 md:h-7 text-white drop-shadow-md" />
                        </div>
                        <span className="text-[10px] md:text-xs font-serif text-gold-light whitespace-nowrap">
                          {item.label}
                        </span>
                      </motion.button>
                    ))}
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Tap hint */}
          <AnimatePresence>
            {!isOpen && (
              <motion.p
                className="text-center mt-5 font-serif text-sm text-gold-light/80"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                exit={{ opacity: 0 }}
              >
                Tap to unwrap ✨
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>

      {/* Floating hearts */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-rose text-2xl pointer-events-none z-10"
          style={{ left: `${15 + i * 15}%`, bottom: "20%" }}
          animate={{ y: [-20, -80], opacity: [0.8, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: i * 0.8, repeatDelay: 2 }}
        >
          ♥
        </motion.div>
      ))}
    </div>
  );
};

export default Index;
