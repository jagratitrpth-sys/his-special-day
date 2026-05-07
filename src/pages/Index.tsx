import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Clock, Gift, Star, Heart, Music, Cake, PartyPopper, Flower } from "lucide-react";
import nightBg from "@/assets/night-bg.jpg";
import StarField from "@/components/StarField";
import Confetti from "@/components/Confetti";
import GlitterTrail from "@/components/GlitterTrail";
import MusicToggle from "@/components/MusicToggle";

const giftItems = [
  { id: "music", icon: Music, label: "A Song For You", route: "/darkhaast", color: "hsl(42 80% 55%)" },
  { id: "clock", icon: Clock, label: "Countdown", route: "/countdown", color: "hsl(205 65% 62%)" },
  { id: "scroll", icon: Star, label: "A Letter", route: "/scroll-letter", color: "hsl(280 50% 60%)" },
  { id: "things", icon: Flower, label: "You Are…", route: "/things", color: "hsl(340 70% 60%)" },
  { id: "cake", icon: Cake, label: "Birthday Cake", route: "/cake", color: "hsl(340 50% 55%)" },
  { id: "digital-gifts", icon: Gift, label: "Digital Gifts", route: "/digital-gifts", color: "hsl(42 70% 75%)" },
  { id: "celebration", icon: PartyPopper, label: "Late Celebration", route: "/celebration", color: "hsl(220 70% 55%)" },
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

      {/* Hidden auto-playing background music */}
      <iframe
        src="https://www.youtube.com/embed/7LRMVzjylpA?autoplay=1&loop=1&playlist=7LRMVzjylpA&start=120&controls=0&mute=0"
        title="bg-music"
        allow="autoplay; encrypted-media"
        style={{ position: "absolute", width: 0, height: 0, border: 0, opacity: 0, pointerEvents: "none" }}
      />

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
                background: "linear-gradient(180deg, hsl(205 65% 62%) 0%, hsl(205 60% 52%) 100%)",
                boxShadow: "0 -2px 8px rgba(0,0,0,0.15), inset 0 1px 0 hsl(205 70% 72%)",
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
                style={{ background: "linear-gradient(180deg, hsl(0 0% 98%) 0%, hsl(0 0% 88%) 50%, hsl(0 0% 98%) 100%)" }}
              />
              <div
                className="ribbon-shimmer absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-5 md:w-6"
                style={{ background: "linear-gradient(90deg, hsl(0 0% 98%) 0%, hsl(0 0% 88%) 50%, hsl(0 0% 98%) 100%)" }}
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
                  background: "radial-gradient(ellipse at 40% 40%, hsl(0 0% 98%) 0%, hsl(0 0% 90%) 60%, hsl(0 0% 82%) 100%)",
                  boxShadow: "1px 2px 6px rgba(0,0,0,0.2)",
                }}
              />
              <div className="w-10 h-16 md:w-14 md:h-20 rounded-full rotate-[25deg] origin-bottom-left -ml-4"
                style={{
                  background: "radial-gradient(ellipse at 60% 40%, hsl(0 0% 98%) 0%, hsl(0 0% 90%) 60%, hsl(0 0% 82%) 100%)",
                  boxShadow: "-1px 2px 6px rgba(0,0,0,0.2)",
                }}
              />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-5 md:w-6 md:h-6 rounded-full"
                style={{
                  background: "radial-gradient(circle at 40% 35%, hsl(0 0% 98%), hsl(0 0% 85%))",
                  boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                }}
              />
              <div className="absolute -bottom-3 left-1/2 -translate-x-[120%] w-4 h-8 md:w-5 md:h-10 -rotate-[15deg]"
                style={{
                  background: "linear-gradient(180deg, hsl(0 0% 92%) 0%, hsl(0 0% 96%) 100%)",
                  clipPath: "polygon(30% 0%, 100% 0%, 70% 100%, 0% 100%)",
                }}
              />
              <div className="absolute -bottom-3 left-1/2 translate-x-[20%] w-4 h-8 md:w-5 md:h-10 rotate-[15deg]"
                style={{
                  background: "linear-gradient(180deg, hsl(0 0% 92%) 0%, hsl(0 0% 96%) 100%)",
                  clipPath: "polygon(0% 0%, 70% 0%, 100% 100%, 30% 100%)",
                }}
              />
            </motion.div>

            {/* Box body */}
            <div
              className="relative w-56 h-44 md:w-80 md:h-56 rounded-b-md mx-auto overflow-visible"
              style={{
                background: "linear-gradient(180deg, hsl(205 55% 50%) 0%, hsl(205 50% 42%) 100%)",
                boxShadow: "inset 0 2px 4px rgba(0,0,0,0.2), inset 0 -1px 0 hsl(205 60% 55%)",
              }}
            >
              {/* Ribbons on body */}
              <div
                className="ribbon-shimmer absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-5 md:w-6"
                style={{ background: "linear-gradient(90deg, hsl(0 0% 95%) 0%, hsl(0 0% 85%) 50%, hsl(0 0% 95%) 100%)" }}
              />
              <div
                className="ribbon-shimmer absolute left-0 right-0 top-1/2 -translate-y-1/2 h-5 md:h-6"
                style={{ background: "linear-gradient(180deg, hsl(0 0% 95%) 0%, hsl(0 0% 85%) 50%, hsl(0 0% 95%) 100%)" }}
              />
              <div className="absolute inset-0 rounded-b-md" style={{ boxShadow: "inset 0 1px 0 hsl(205 60% 58% / 0.5)" }} />

              {/* Magical glow burst on open */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    className="absolute inset-0 z-20 pointer-events-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 0.9, 0] }}
                    transition={{ duration: 1.2 }}
                    style={{
                      background: "radial-gradient(circle at 50% 20%, hsl(42 80% 70% / 0.7), hsl(205 60% 60% / 0.3), transparent 70%)",
                    }}
                  />
                )}
              </AnimatePresence>

              {/* Sparkle particles bursting out */}
              <AnimatePresence>
                {isOpen && (
                  <>
                    {[...Array(20)].map((_, i) => {
                      const angle = (i / 20) * 360;
                      const distance = 80 + Math.random() * 120;
                      const x = Math.cos((angle * Math.PI) / 180) * distance;
                      const y = Math.sin((angle * Math.PI) / 180) * distance - 40;
                      const size = 4 + Math.random() * 8;
                      const colors = [
                        "hsl(42 90% 65%)",
                        "hsl(205 70% 65%)",
                        "hsl(330 70% 65%)",
                        "hsl(0 0% 95%)",
                        "hsl(280 60% 65%)",
                      ];
                      const color = colors[i % colors.length];
                      return (
                        <motion.div
                          key={`sparkle-${i}`}
                          className="absolute z-50 pointer-events-none rounded-full"
                          style={{
                            width: size,
                            height: size,
                            left: "50%",
                            top: "30%",
                            background: `radial-gradient(circle, ${color}, transparent)`,
                            boxShadow: `0 0 ${size * 2}px ${color}`,
                          }}
                          initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
                          animate={{
                            x: x,
                            y: y,
                            opacity: [1, 1, 0],
                            scale: [0, 1.5, 0.5],
                            rotate: [0, 360],
                          }}
                          transition={{
                            duration: 1.2 + Math.random() * 0.8,
                            delay: 0.1 + i * 0.03,
                            ease: "easeOut",
                          }}
                        />
                      );
                    })}
                    {/* Star sparkles */}
                    {[...Array(30)].map((_, i) => {
                      const angle = (i / 30) * 360;
                      const distance = 60 + Math.random() * 100;
                      const x = Math.cos((angle * Math.PI) / 180) * distance;
                      const y = Math.sin((angle * Math.PI) / 180) * distance - 60;
                      return (
                        <motion.div
                          key={`star-${i}`}
                          className="absolute z-50 pointer-events-none text-primary"
                          style={{
                            left: "50%",
                            top: "30%",
                            fontSize: 12 + Math.random() * 10,
                          }}
                          initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
                          animate={{
                            x: x,
                            y: y,
                            opacity: [1, 1, 0],
                            scale: [0, 1.8, 0],
                            rotate: [0, 180, 360],
                          }}
                          transition={{
                            duration: 1.5,
                            delay: 0.2 + i * 0.08,
                            ease: "easeOut",
                          }}
                        >
                          ✦
                        </motion.div>
                      );
                    })}
                  </>
                )}
              </AnimatePresence>

              {/* Gift items inside (visible when open) */}
              <AnimatePresence>
                {isOpen && (
                  <div className="absolute inset-0 flex flex-wrap items-center justify-center content-center gap-x-2 gap-y-2 p-3 z-30 [&>*]:basis-[22%]">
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
                        <span className="text-[10px] md:text-xs font-serif text-gold-light whitespace-nowrap drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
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
