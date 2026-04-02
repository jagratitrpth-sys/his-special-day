import { useState, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import nightBg from "@/assets/night-bg.jpg";
import StarField from "@/components/StarField";
import GlitterTrail from "@/components/GlitterTrail";

const NUM_CANDLES = 5;

const CakePage = () => {
  const navigate = useNavigate();
  const [candlesLit, setCandlesLit] = useState<boolean[]>(Array(NUM_CANDLES).fill(true));
  const [cakeSliced, setCakeSliced] = useState(false);
  const [sliceAngle, setSliceAngle] = useState(0);
  const [knifeActive, setKnifeActive] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [blowParticles, setBlowParticles] = useState<number[]>([]);
  const cakeRef = useRef<HTMLDivElement>(null);

  const allBlown = candlesLit.every((c) => !c);

  useEffect(() => {
    if (allBlown && !showMessage) {
      setTimeout(() => setShowMessage(true), 800);
    }
  }, [allBlown, showMessage]);

  const blowCandle = useCallback((index: number) => {
    setCandlesLit((prev) => {
      const next = [...prev];
      next[index] = false;
      return next;
    });
    // Add blow particles
    setBlowParticles((prev) => [...prev, index]);
    setTimeout(() => setBlowParticles((prev) => prev.filter((p) => p !== index)), 1000);
  }, []);

  const handleCakeClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!allBlown || !knifeActive || cakeSliced) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const centerX = rect.width / 2;
      const angle = ((x - centerX) / centerX) * 25;
      setSliceAngle(angle);
      setCakeSliced(true);
      setKnifeActive(false);
    },
    [allBlown, knifeActive, cakeSliced]
  );

  return (
    <div
      className="relative min-h-screen overflow-hidden"
      style={{ backgroundImage: `url(${nightBg})`, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <div className="absolute inset-0 bg-background/30" />
      <StarField />
      <GlitterTrail />

      <button
        onClick={() => navigate("/")}
        className="fixed top-6 left-6 z-50 flex items-center gap-2 px-4 py-2 rounded-full bg-black/50 text-white backdrop-blur-sm hover:bg-black/70 transition-colors"
      >
        <ArrowLeft size={18} />
        <span className="text-sm font-medium">Back</span>
      </button>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        <motion.h1
          className="font-display text-4xl md:text-5xl text-primary mb-8"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          {allBlown ? "🎉 Make a Wish! 🎉" : "Blow the Candles! 🎂"}
        </motion.h1>

        {/* Instruction text */}
        <motion.p
          className="text-gold-light/80 font-serif text-sm mb-6"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {!allBlown
            ? "Click on each candle flame to blow it out 🌬️"
            : !cakeSliced
            ? knifeActive
              ? "Click on the cake to slice it! 🔪"
              : "Click the knife to pick it up, then click the cake"
            : "Enjoy your cake! 🍰"}
        </motion.p>

        {/* 3D Cake Scene */}
        <div className="relative" style={{ perspective: "800px" }}>
          <motion.div
            ref={cakeRef}
            className="relative cursor-pointer"
            style={{ transformStyle: "preserve-3d", transform: "rotateX(12deg)" }}
            initial={{ scale: 0, rotateY: -30 }}
            animate={{ scale: 1, rotateY: 0 }}
            transition={{ duration: 1.2, type: "spring" }}
            onClick={handleCakeClick}
          >
            {/* Cake layers */}
            <div className="relative mx-auto" style={{ width: 280, height: 200 }}>
              {/* Bottom layer */}
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-2xl"
                style={{
                  width: 260,
                  height: 90,
                  background: "linear-gradient(180deg, #f5c6d0 0%, #e8a0b0 30%, #d4788a 100%)",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.3), inset 0 2px 0 rgba(255,255,255,0.3), inset 0 -4px 8px rgba(0,0,0,0.1)",
                  borderRadius: "16px / 20px",
                }}
              >
                {/* Frosting drips */}
                {[20, 60, 100, 140, 180, 220].map((left, i) => (
                  <div
                    key={i}
                    className="absolute"
                    style={{
                      left,
                      top: -2,
                      width: 18 + (i % 3) * 6,
                      height: 14 + (i % 2) * 10,
                      background: "linear-gradient(180deg, #fff0f3, #fcd5df)",
                      borderRadius: "0 0 50% 50%",
                    }}
                  />
                ))}
              </div>

              {/* Middle layer */}
              <div
                className="absolute bottom-[75px] left-1/2 -translate-x-1/2 rounded-2xl"
                style={{
                  width: 210,
                  height: 70,
                  background: "linear-gradient(180deg, #fce4ec 0%, #f8bbd0 30%, #f48fb1 100%)",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.2), inset 0 2px 0 rgba(255,255,255,0.4)",
                  borderRadius: "14px / 16px",
                }}
              >
                {[15, 50, 90, 130, 165].map((left, i) => (
                  <div
                    key={i}
                    className="absolute"
                    style={{
                      left,
                      top: -2,
                      width: 16 + (i % 2) * 8,
                      height: 12 + (i % 3) * 8,
                      background: "linear-gradient(180deg, #fff, #fce4ec)",
                      borderRadius: "0 0 50% 50%",
                    }}
                  />
                ))}
                {/* Sprinkles */}
                {[...Array(12)].map((_, i) => (
                  <div
                    key={`sprinkle-${i}`}
                    className="absolute rounded-full"
                    style={{
                      width: 4,
                      height: 4,
                      left: 20 + Math.random() * 170,
                      top: 15 + Math.random() * 35,
                      background: ["#ff6b6b", "#ffd93d", "#6bcb77", "#4d96ff", "#ff6eb4"][i % 5],
                      transform: `rotate(${Math.random() * 360}deg)`,
                    }}
                  />
                ))}
              </div>

              {/* Top layer */}
              <div
                className="absolute bottom-[130px] left-1/2 -translate-x-1/2 rounded-xl"
                style={{
                  width: 170,
                  height: 55,
                  background: "linear-gradient(180deg, #fce4ec 0%, #f8bbd0 50%, #f48fb1 100%)",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.15), inset 0 2px 0 rgba(255,255,255,0.5)",
                  borderRadius: "12px / 14px",
                }}
              >
                {[10, 40, 75, 110, 140].map((left, i) => (
                  <div
                    key={i}
                    className="absolute"
                    style={{
                      left,
                      top: -2,
                      width: 14 + (i % 2) * 6,
                      height: 10 + (i % 3) * 6,
                      background: "linear-gradient(180deg, #fff, #fce4ec)",
                      borderRadius: "0 0 50% 50%",
                    }}
                  />
                ))}
              </div>

              {/* Candles */}
              <div className="absolute bottom-[175px] left-1/2 -translate-x-1/2 flex gap-6">
                {Array.from({ length: NUM_CANDLES }).map((_, i) => (
                  <div key={i} className="relative flex flex-col items-center">
                    {/* Flame */}
                    <AnimatePresence>
                      {candlesLit[i] && (
                        <motion.div
                          className="cursor-pointer z-10 relative"
                          style={{ marginBottom: -4 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            blowCandle(i);
                          }}
                          exit={{ scale: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          whileHover={{ scale: 1.3 }}
                        >
                          {/* Glow */}
                          <div
                            className="absolute -inset-3 rounded-full"
                            style={{
                              background: "radial-gradient(circle, rgba(255,200,50,0.5) 0%, transparent 70%)",
                              filter: "blur(4px)",
                            }}
                          />
                          {/* Flame shape */}
                          <motion.div
                            className="relative"
                            style={{
                              width: 12,
                              height: 22,
                              background: "linear-gradient(180deg, #ff6b35 0%, #ffb347 40%, #ffe066 100%)",
                              borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
                              boxShadow: "0 0 8px #ffb347, 0 0 16px rgba(255,179,71,0.5)",
                            }}
                            animate={{
                              scaleX: [1, 0.85, 1.1, 0.9, 1],
                              scaleY: [1, 1.1, 0.9, 1.05, 1],
                              rotate: [0, -3, 3, -2, 0],
                            }}
                            transition={{ duration: 0.6, repeat: Infinity, ease: "easeInOut" }}
                          >
                            {/* Inner flame */}
                            <div
                              className="absolute bottom-1 left-1/2 -translate-x-1/2"
                              style={{
                                width: 5,
                                height: 10,
                                background: "linear-gradient(180deg, #fff 0%, #ffe066 100%)",
                                borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
                              }}
                            />
                          </motion.div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Smoke when blown */}
                    <AnimatePresence>
                      {!candlesLit[i] && blowParticles.includes(i) && (
                        <>
                          {[...Array(5)].map((_, j) => (
                            <motion.div
                              key={j}
                              className="absolute rounded-full"
                              style={{
                                width: 6,
                                height: 6,
                                background: "rgba(200,200,200,0.6)",
                                top: -10,
                              }}
                              initial={{ y: 0, x: 0, opacity: 0.8 }}
                              animate={{
                                y: -30 - Math.random() * 30,
                                x: (Math.random() - 0.5) * 30,
                                opacity: 0,
                                scale: [1, 2],
                              }}
                              transition={{ duration: 0.8, delay: j * 0.08 }}
                            />
                          ))}
                        </>
                      )}
                    </AnimatePresence>

                    {/* Candle stick */}
                    <div
                      style={{
                        width: 8,
                        height: 35,
                        background: `linear-gradient(90deg, ${
                          ["#ff6b6b", "#ffd93d", "#6bcb77", "#4d96ff", "#ff6eb4"][i % 5]
                        } 0%, ${
                          ["#ff8787", "#ffe066", "#85e085", "#74b3ff", "#ff8ec7"][i % 5]
                        } 50%, ${
                          ["#ff6b6b", "#ffd93d", "#6bcb77", "#4d96ff", "#ff6eb4"][i % 5]
                        } 100%)`,
                        borderRadius: "3px 3px 2px 2px",
                        boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                      }}
                    >
                      {/* Stripe */}
                      {[8, 18, 28].map((top) => (
                        <div
                          key={top}
                          className="absolute w-full"
                          style={{
                            top,
                            height: 2,
                            background: "rgba(255,255,255,0.3)",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Cake plate */}
              <div
                className="absolute -bottom-3 left-1/2 -translate-x-1/2"
                style={{
                  width: 300,
                  height: 16,
                  background: "linear-gradient(180deg, #e0e0e0 0%, #f5f5f5 50%, #bdbdbd 100%)",
                  borderRadius: "50%",
                  boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
                }}
              />

              {/* Cake slice animation */}
              <AnimatePresence>
                {cakeSliced && (
                  <motion.div
                    className="absolute inset-0 z-30 pointer-events-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    {/* Slice line */}
                    <motion.div
                      className="absolute left-1/2 top-0 bottom-0"
                      style={{
                        width: 3,
                        background: "linear-gradient(180deg, transparent, rgba(139,69,19,0.6), transparent)",
                        transformOrigin: "bottom center",
                        transform: `translateX(-50%) rotate(${sliceAngle}deg)`,
                      }}
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ duration: 0.5 }}
                    />
                    {/* Separated slice */}
                    <motion.div
                      className="absolute bottom-0 rounded-2xl overflow-hidden"
                      style={{
                        width: 70,
                        height: 180,
                        left: sliceAngle > 0 ? "58%" : "32%",
                        background: "linear-gradient(180deg, #fce4ec, #f48fb1, #d4788a)",
                        clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
                        transformOrigin: "bottom center",
                      }}
                      initial={{ x: 0, rotate: 0 }}
                      animate={{ x: sliceAngle > 0 ? 40 : -40, rotate: sliceAngle > 0 ? 15 : -15, y: 10 }}
                      transition={{ delay: 0.5, duration: 0.8, type: "spring" }}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Knife button */}
        {allBlown && !cakeSliced && (
          <motion.button
            className={`mt-8 px-6 py-3 rounded-full font-display text-lg flex items-center gap-3 transition-all ${
              knifeActive
                ? "bg-primary/30 border-2 border-primary text-primary shadow-lg shadow-primary/20"
                : "bg-white/10 border border-white/30 text-white hover:bg-white/20"
            }`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setKnifeActive(!knifeActive)}
          >
            <span className="text-2xl">🔪</span>
            {knifeActive ? "Knife Ready — Click the Cake!" : "Pick Up Knife"}
          </motion.button>
        )}

        {/* Birthday message after slice */}
        <AnimatePresence>
          {showMessage && (
            <motion.div
              className="mt-8 text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", bounce: 0.4 }}
            >
              <p className="font-display text-3xl text-primary mb-2">🎂 Happy Birthday! 🎂</p>
              <p className="font-serif text-gold-light/80">Now cut the cake and make it official!</p>
            </motion.div>
          )}
        </AnimatePresence>

        {cakeSliced && (
          <motion.div
            className="mt-6 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <p className="font-display text-2xl text-primary">🍰 Enjoy your cake! 🍰</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default CakePage;
