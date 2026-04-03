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
  const [sliceFeeding, setSliceFeeding] = useState(false);
  const cakeRef = useRef<HTMLDivElement>(null);

  const allBlown = candlesLit.every((c) => !c);
  const anyLit = candlesLit.some((c) => c);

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
    setBlowParticles((prev) => [...prev, index]);
    setTimeout(() => setBlowParticles((prev) => prev.filter((p) => p !== index)), 1000);
  }, []);

  const blowAllCandles = useCallback(() => {
    setCandlesLit(Array(NUM_CANDLES).fill(false));
    const indices = Array.from({ length: NUM_CANDLES }, (_, i) => i);
    setBlowParticles(indices);
    setTimeout(() => setBlowParticles([]), 1200);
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
      // After slice separates, feed it toward the screen
      setTimeout(() => setSliceFeeding(true), 1200);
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

        <motion.p
          className="text-gold-light/80 font-serif text-sm mb-6"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {!allBlown
            ? "Click on each flame or blow them all at once 🌬️"
            : !cakeSliced
            ? knifeActive
              ? "Click on the cake to slice it! 🔪"
              : "Click the knife to pick it up, then click the cake"
            : sliceFeeding
            ? "Say Aaah! 🍰😋"
            : "Enjoy your cake! 🍰"}
        </motion.p>

        {/* Blow All button */}
        {anyLit && (
          <motion.button
            className="mb-6 px-5 py-2 rounded-full bg-orange-500/80 text-white font-serif text-sm hover:bg-orange-500 transition-colors backdrop-blur-sm border border-orange-300/30"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={blowAllCandles}
          >
            🌬️ Blow All Candles
          </motion.button>
        )}

        {/* 3D Cake Scene */}
        <div className="relative" style={{ perspective: "1000px" }}>
          <motion.div
            ref={cakeRef}
            className="relative cursor-pointer"
            style={{ transformStyle: "preserve-3d", transform: "rotateX(15deg) rotateY(-3deg)" }}
            initial={{ scale: 0, rotateY: -30 }}
            animate={{ scale: 1, rotateY: -3 }}
            transition={{ duration: 1.2, type: "spring" }}
            onClick={handleCakeClick}
          >
            <div className="relative mx-auto" style={{ width: 300, height: 220 }}>
              {/* Shadow under cake */}
              <div
                className="absolute -bottom-6 left-1/2 -translate-x-1/2"
                style={{
                  width: 280,
                  height: 30,
                  background: "radial-gradient(ellipse, rgba(0,0,0,0.5) 0%, transparent 70%)",
                  borderRadius: "50%",
                  filter: "blur(6px)",
                }}
              />

              {/* Cake plate / stand */}
              <div
                className="absolute -bottom-2 left-1/2 -translate-x-1/2"
                style={{
                  width: 310,
                  height: 20,
                  background: "linear-gradient(180deg, #f0f0f0 0%, #e8e8e8 30%, #d0d0d0 70%, #b8b8b8 100%)",
                  borderRadius: "50%",
                  boxShadow: "0 6px 20px rgba(0,0,0,0.35), inset 0 2px 0 rgba(255,255,255,0.8), inset 0 -2px 4px rgba(0,0,0,0.15)",
                }}
              />

              {/* Bottom tier */}
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2"
                style={{
                  width: 270,
                  height: 85,
                  background: "linear-gradient(135deg, #f7c5d0 0%, #e8a0b0 25%, #d4788a 50%, #c96b7d 75%, #d4788a 100%)",
                  boxShadow: "0 10px 35px rgba(0,0,0,0.35), inset 0 3px 0 rgba(255,255,255,0.35), inset 0 -6px 12px rgba(0,0,0,0.12), inset 6px 0 10px rgba(255,255,255,0.08), inset -6px 0 10px rgba(0,0,0,0.06)",
                  borderRadius: "18px / 22px",
                }}
              >
                {/* Frosting drips */}
                {[15, 45, 80, 115, 155, 195, 230].map((left, i) => (
                  <div
                    key={i}
                    className="absolute"
                    style={{
                      left,
                      top: -3,
                      width: 16 + (i % 3) * 5,
                      height: 16 + (i % 2) * 12 + (i % 3) * 5,
                      background: "linear-gradient(180deg, #fff2f5 0%, #fcd5df 40%, #f8bbd0 100%)",
                      borderRadius: "4px 4px 50% 50%",
                      boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                    }}
                  />
                ))}
                {/* Texture lines */}
                <div className="absolute inset-0 rounded-[18px] overflow-hidden opacity-10"
                  style={{
                    background: "repeating-linear-gradient(0deg, transparent 0px, transparent 8px, rgba(255,255,255,0.3) 8px, rgba(255,255,255,0.3) 9px)",
                  }}
                />
              </div>

              {/* Middle tier */}
              <div
                className="absolute bottom-[72px] left-1/2 -translate-x-1/2"
                style={{
                  width: 215,
                  height: 72,
                  background: "linear-gradient(135deg, #fce4ec 0%, #f8bbd0 25%, #f48fb1 50%, #ec6e96 75%, #f48fb1 100%)",
                  boxShadow: "0 6px 25px rgba(0,0,0,0.25), inset 0 3px 0 rgba(255,255,255,0.45), inset 0 -4px 10px rgba(0,0,0,0.1), inset 5px 0 8px rgba(255,255,255,0.1)",
                  borderRadius: "15px / 18px",
                }}
              >
                {/* Frosting drips */}
                {[12, 45, 80, 115, 150, 180].map((left, i) => (
                  <div
                    key={i}
                    className="absolute"
                    style={{
                      left,
                      top: -3,
                      width: 14 + (i % 2) * 7,
                      height: 14 + (i % 3) * 8,
                      background: "linear-gradient(180deg, #fff 0%, #fce4ec 50%, #f8bbd0 100%)",
                      borderRadius: "3px 3px 50% 50%",
                      boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
                    }}
                  />
                ))}
                {/* Sprinkles */}
                {[...Array(16)].map((_, i) => (
                  <div
                    key={`sprinkle-${i}`}
                    className="absolute"
                    style={{
                      width: i % 3 === 0 ? 3 : 5,
                      height: i % 3 === 0 ? 5 : 3,
                      left: 15 + (i * 12.5),
                      top: 18 + (i % 4) * 12,
                      background: ["#ff6b6b", "#ffd93d", "#6bcb77", "#4d96ff", "#ff6eb4", "#a855f7"][i % 6],
                      borderRadius: "2px",
                      transform: `rotate(${(i * 37) % 360}deg)`,
                      boxShadow: "0 1px 2px rgba(0,0,0,0.15)",
                    }}
                  />
                ))}
                {/* Pearl border */}
                <div className="absolute -bottom-1 left-3 right-3 flex justify-between">
                  {[...Array(11)].map((_, i) => (
                    <div key={i} className="rounded-full" style={{
                      width: 6, height: 6,
                      background: "radial-gradient(circle at 30% 30%, #fff, #f0e0e8)",
                      boxShadow: "0 1px 2px rgba(0,0,0,0.15)",
                    }} />
                  ))}
                </div>
              </div>

              {/* Top tier */}
              <div
                className="absolute bottom-[130px] left-1/2 -translate-x-1/2"
                style={{
                  width: 175,
                  height: 58,
                  background: "linear-gradient(135deg, #fce4ec 0%, #f8bbd0 30%, #f48fb1 60%, #f8bbd0 100%)",
                  boxShadow: "0 5px 18px rgba(0,0,0,0.2), inset 0 3px 0 rgba(255,255,255,0.55), inset 0 -4px 8px rgba(0,0,0,0.08), inset 4px 0 6px rgba(255,255,255,0.12)",
                  borderRadius: "13px / 15px",
                }}
              >
                {/* Frosting drips */}
                {[8, 35, 65, 95, 125, 150].map((left, i) => (
                  <div
                    key={i}
                    className="absolute"
                    style={{
                      left,
                      top: -3,
                      width: 12 + (i % 2) * 6,
                      height: 10 + (i % 3) * 7,
                      background: "linear-gradient(180deg, #fff, #fce4ec 60%, #f8bbd0 100%)",
                      borderRadius: "3px 3px 50% 50%",
                    }}
                  />
                ))}
                {/* Rosettes */}
                {[30, 85, 140].map((left, i) => (
                  <div key={`rose-${i}`} className="absolute" style={{
                    left, top: 15,
                    width: 14, height: 14,
                    background: "radial-gradient(circle, #ff6eb4 0%, #e91e63 60%, #c2185b 100%)",
                    borderRadius: "50%",
                    boxShadow: "0 0 6px rgba(233,30,99,0.4), 0 2px 3px rgba(0,0,0,0.15)",
                  }} />
                ))}
              </div>

              {/* Candles */}
              <div className="absolute bottom-[178px] left-1/2 -translate-x-1/2 flex gap-6">
                {Array.from({ length: NUM_CANDLES }).map((_, i) => (
                  <div key={i} className="relative flex flex-col items-center">
                    {/* Flame */}
                    <AnimatePresence>
                      {candlesLit[i] && (
                        <motion.div
                          className="cursor-pointer z-10 relative"
                          style={{ marginBottom: -4 }}
                          onClick={(e) => { e.stopPropagation(); blowCandle(i); }}
                          exit={{ scale: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          whileHover={{ scale: 1.3 }}
                        >
                          <div
                            className="absolute -inset-4 rounded-full"
                            style={{
                              background: "radial-gradient(circle, rgba(255,200,50,0.6) 0%, rgba(255,150,30,0.2) 40%, transparent 70%)",
                              filter: "blur(5px)",
                            }}
                          />
                          <motion.div
                            className="relative"
                            style={{
                              width: 13,
                              height: 24,
                              background: "linear-gradient(180deg, #ff4500 0%, #ff6b35 20%, #ffb347 50%, #ffe066 80%, #fff8b0 100%)",
                              borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
                              boxShadow: "0 0 12px #ffb347, 0 0 24px rgba(255,179,71,0.5), 0 0 40px rgba(255,100,0,0.2)",
                            }}
                            animate={{
                              scaleX: [1, 0.8, 1.15, 0.85, 1],
                              scaleY: [1, 1.15, 0.85, 1.08, 1],
                              rotate: [0, -4, 4, -2, 0],
                            }}
                            transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut" }}
                          >
                            <div
                              className="absolute bottom-1 left-1/2 -translate-x-1/2"
                              style={{
                                width: 5,
                                height: 11,
                                background: "linear-gradient(180deg, #ffffff 0%, #fff8dc 40%, #ffe066 100%)",
                                borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
                              }}
                            />
                          </motion.div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Smoke */}
                    <AnimatePresence>
                      {!candlesLit[i] && blowParticles.includes(i) && (
                        <>
                          {[...Array(6)].map((_, j) => (
                            <motion.div
                              key={j}
                              className="absolute rounded-full"
                              style={{ width: 7, height: 7, background: "rgba(180,180,180,0.5)", top: -12 }}
                              initial={{ y: 0, x: 0, opacity: 0.7 }}
                              animate={{
                                y: -35 - Math.random() * 35,
                                x: (Math.random() - 0.5) * 35,
                                opacity: 0,
                                scale: [1, 2.5],
                              }}
                              transition={{ duration: 0.9, delay: j * 0.07 }}
                            />
                          ))}
                        </>
                      )}
                    </AnimatePresence>

                    {/* Candle stick */}
                    <div
                      style={{
                        width: 9,
                        height: 38,
                        background: `linear-gradient(90deg, ${
                          ["#ff6b6b", "#ffd93d", "#6bcb77", "#4d96ff", "#ff6eb4"][i % 5]
                        } 0%, ${
                          ["#ff9999", "#ffe88a", "#9edd9e", "#99c8ff", "#ffadd4"][i % 5]
                        } 40%, ${
                          ["#ff6b6b", "#ffd93d", "#6bcb77", "#4d96ff", "#ff6eb4"][i % 5]
                        } 100%)`,
                        borderRadius: "3px 3px 2px 2px",
                        boxShadow: "0 3px 6px rgba(0,0,0,0.25), inset 1px 0 2px rgba(255,255,255,0.3)",
                      }}
                    >
                      {[6, 14, 22, 30].map((top) => (
                        <div key={top} className="absolute w-full"
                          style={{ top, height: 1.5, background: "rgba(255,255,255,0.25)" }}
                        />
                      ))}
                    </div>
                    {/* Wick */}
                    <div style={{
                      position: "absolute",
                      top: candlesLit[i] ? -28 : -6,
                      width: 2,
                      height: 6,
                      background: "#333",
                      borderRadius: "1px",
                    }} />
                  </div>
                ))}
              </div>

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
                      className="absolute bottom-0 overflow-hidden"
                      style={{
                        width: 80,
                        height: 190,
                        left: sliceAngle > 0 ? "56%" : "30%",
                        background: "linear-gradient(180deg, #fce4ec 0%, #f8bbd0 30%, #f48fb1 55%, #d4788a 100%)",
                        clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
                        transformOrigin: "bottom center",
                      }}
                      initial={{ x: 0, rotate: 0 }}
                      animate={
                        sliceFeeding
                          ? {
                              x: sliceAngle > 0 ? 20 : -20,
                              y: 200,
                              scale: 3,
                              rotate: sliceAngle > 0 ? 5 : -5,
                              opacity: 0.9,
                            }
                          : {
                              x: sliceAngle > 0 ? 45 : -45,
                              rotate: sliceAngle > 0 ? 18 : -18,
                              y: 12,
                            }
                      }
                      transition={
                        sliceFeeding
                          ? { duration: 1.5, ease: "easeInOut" }
                          : { delay: 0.5, duration: 0.8, type: "spring" }
                      }
                    >
                      {/* Inner cake layers visible on slice */}
                      <div className="absolute bottom-[30%] left-[20%] right-[20%] h-[8%] bg-white/40 rounded" />
                      <div className="absolute bottom-[55%] left-[30%] right-[30%] h-[6%] bg-white/30 rounded" />
                    </motion.div>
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

        {/* Birthday message after blowing */}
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
            <p className="font-display text-2xl text-primary">
              {sliceFeeding ? "🍰 Say Aaah! 😋🍰" : "🍰 Enjoy your cake! 🍰"}
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default CakePage;
