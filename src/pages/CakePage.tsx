import { useState, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import nightBg from "@/assets/night-bg.jpg";
import StarField from "@/components/StarField";
import GlitterTrail from "@/components/GlitterTrail";

const NUM_CANDLES = 5;
const TOTAL_BITES = 6;

/* Concentric expanding star rings */
const ConcentricStars = ({ side }: { side: "left" | "right" }) => {
  const rings = Array.from({ length: 5 }, (_, ring) => (
    <motion.div
      key={ring}
      className="absolute"
      style={{
        top: "50%",
        [side]: "8%",
        transform: "translate(0, -50%)",
      }}
    >
      {Array.from({ length: 6 }, (_, star) => {
        const angle = (star * 60) + ring * 12;
        const radius = 40 + ring * 35;
        const rad = (angle * Math.PI) / 180;
        const x = Math.cos(rad) * radius;
        const y = Math.sin(rad) * radius;
        return (
          <motion.div
            key={star}
            className="absolute text-xl"
            initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
            animate={{
              opacity: [0, 1, 0.8, 1, 0.6],
              scale: [0, 1.2, 0.9, 1.1, 1],
              x: [0, x * 0.5, x, x * 1.1, x],
              y: [0, y * 0.5, y, y * 1.1, y],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 2.5,
              delay: ring * 0.2 + star * 0.08,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          >
            ⭐
          </motion.div>
        );
      })}
    </motion.div>
  ));
  return <div className="absolute inset-0 pointer-events-none z-20">{rings}</div>;
};

const CakePage = () => {
  const navigate = useNavigate();
  const [candlesLit, setCandlesLit] = useState<boolean[]>(Array(NUM_CANDLES).fill(true));
  const [cakeSliced, setCakeSliced] = useState(false);
  const [sliceAngle, setSliceAngle] = useState(0);
  const [knifeActive, setKnifeActive] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [blowParticles, setBlowParticles] = useState<number[]>([]);
  const [sliceFeeding, setSliceFeeding] = useState(false);
  const [bitesEaten, setBitesEaten] = useState(0);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const allBlown = candlesLit.every((c) => !c);
  const anyLit = candlesLit.some((c) => c);
  const sliceFullyEaten = bitesEaten >= TOTAL_BITES;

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
      setTimeout(() => setSliceFeeding(true), 1200);
    },
    [allBlown, knifeActive, cakeSliced]
  );

  const handleBite = useCallback(() => {
    if (!sliceFeeding || sliceFullyEaten) return;
    setBitesEaten((prev) => prev + 1);
  }, [sliceFeeding, sliceFullyEaten]);

  // Bite marks as clip-path holes
  const getBiteClipPath = (bites: number) => {
    if (bites === 0) return "polygon(50% 0%, 100% 100%, 0% 100%)";
    // Progressive eating from top
    const eaten = Math.min(bites / TOTAL_BITES, 1);
    const topY = eaten * 100;
    return `polygon(50% ${topY}%, 100% 100%, 0% 100%)`;
  };

  return (
    <div
      className="relative min-h-screen overflow-hidden"
      style={{ backgroundImage: `url(${nightBg})`, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <div className="absolute inset-0 bg-background/30" />
      <StarField />
      <GlitterTrail />

      {/* Concentric stars when all candles blown */}
      {allBlown && (
        <>
          <ConcentricStars side="left" />
          <ConcentricStars side="right" />
        </>
      )}

      <button
        onClick={() => navigate("/")}
        className="fixed top-6 left-6 z-50 flex items-center gap-2 px-4 py-2 rounded-full bg-black/50 text-white backdrop-blur-sm hover:bg-black/70 transition-colors"
      >
        <ArrowLeft size={18} />
        <span className="text-sm font-medium">Back</span>
      </button>

      {/* Hidden YouTube player for "Ordinary" song */}
      <iframe
        ref={iframeRef}
        width="0"
        height="0"
        src="https://www.youtube.com/embed/Yww4BLjReEo?autoplay=1&loop=1&playlist=Yww4BLjReEo"
        title="Ordinary Song"
        allow="autoplay; encrypted-media"
        style={{ position: "absolute", top: -9999, left: -9999 }}
      />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        {/* Special message before blowing */}
        {!allBlown && (
          <motion.p
            className="font-serif text-lg md:text-xl text-gold-light/90 italic mb-4 text-center max-w-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
          >
            well you have never been ordinary for me but since you love it so much so.....
          </motion.p>
        )}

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
            ? sliceFullyEaten
              ? "Yummy! All gone! 😋✨"
              : "Click the slice to take a bite! 🍰😋"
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

        {/* Cake */}
        <div className="relative" style={{ perspective: "1000px" }}>
          <motion.div
            className="relative cursor-pointer"
            style={{ transformStyle: "preserve-3d", transform: "rotateX(15deg) rotateY(-3deg)" }}
            initial={{ scale: 0, rotateY: -30 }}
            animate={{ scale: 1, rotateY: -3 }}
            transition={{ duration: 1.2, type: "spring" }}
            onClick={handleCakeClick}
          >
            <div className="relative mx-auto" style={{ width: 260, height: 180 }}>
              {/* Shadow */}
              <div
                className="absolute -bottom-4 left-1/2 -translate-x-1/2"
                style={{
                  width: 240,
                  height: 24,
                  background: "radial-gradient(ellipse, rgba(0,0,0,0.45) 0%, transparent 70%)",
                  borderRadius: "50%",
                  filter: "blur(4px)",
                }}
              />

              {/* Plate */}
              <div
                className="absolute -bottom-2 left-1/2 -translate-x-1/2"
                style={{
                  width: 270,
                  height: 16,
                  background: "linear-gradient(180deg, #f0f0f0, #d0d0d0)",
                  borderRadius: "50%",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                }}
              />

              {/* Bottom tier */}
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-2xl"
                style={{
                  width: 240,
                  height: 70,
                  background: "linear-gradient(135deg, #f7c5d0, #d4788a)",
                  boxShadow: "0 8px 25px rgba(0,0,0,0.3), inset 0 2px 0 rgba(255,255,255,0.3)",
                }}
              />

              {/* Middle tier */}
              <div
                className="absolute bottom-[58px] left-1/2 -translate-x-1/2 rounded-xl"
                style={{
                  width: 185,
                  height: 58,
                  background: "linear-gradient(135deg, #fce4ec, #f48fb1)",
                  boxShadow: "0 6px 18px rgba(0,0,0,0.25), inset 0 2px 0 rgba(255,255,255,0.4)",
                }}
              />

              {/* Top tier */}
              <div
                className="absolute bottom-[105px] left-1/2 -translate-x-1/2 rounded-lg"
                style={{
                  width: 140,
                  height: 48,
                  background: "linear-gradient(135deg, #fce4ec, #f8bbd0)",
                  boxShadow: "0 4px 14px rgba(0,0,0,0.2), inset 0 2px 0 rgba(255,255,255,0.5)",
                }}
              />

              {/* Candles */}
              <div className="absolute bottom-[145px] left-1/2 -translate-x-1/2 flex gap-5">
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
                              background: "radial-gradient(circle, rgba(255,200,50,0.6) 0%, transparent 70%)",
                              filter: "blur(5px)",
                            }}
                          />
                          <motion.div
                            style={{
                              width: 12,
                              height: 22,
                              background: "linear-gradient(180deg, #ff4500, #ffb347 50%, #fff8b0 100%)",
                              borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
                              boxShadow: "0 0 12px #ffb347, 0 0 24px rgba(255,179,71,0.5)",
                            }}
                            animate={{
                              scaleX: [1, 0.8, 1.15, 0.85, 1],
                              scaleY: [1, 1.15, 0.85, 1.08, 1],
                              rotate: [0, -4, 4, -2, 0],
                            }}
                            transition={{ duration: 0.5, repeat: Infinity, ease: "easeInOut" }}
                          />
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
                              style={{ width: 6, height: 6, background: "rgba(180,180,180,0.5)", top: -10 }}
                              initial={{ y: 0, x: 0, opacity: 0.7 }}
                              animate={{
                                y: -30 - Math.random() * 30,
                                x: (Math.random() - 0.5) * 30,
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
                        width: 8,
                        height: 34,
                        background: `linear-gradient(90deg, ${
                          ["#ff6b6b", "#ffd93d", "#6bcb77", "#4d96ff", "#ff6eb4"][i % 5]
                        }, ${
                          ["#ff9999", "#ffe88a", "#9edd9e", "#99c8ff", "#ffadd4"][i % 5]
                        })`,
                        borderRadius: "3px",
                        boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                      }}
                    />
                  </div>
                ))}
              </div>

              {/* Slice animation */}
              <AnimatePresence>
                {cakeSliced && (
                  <motion.div
                    className="absolute inset-0 z-30"
                    style={{ pointerEvents: sliceFeeding && !sliceFullyEaten ? "auto" : "none" }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onClick={handleBite}
                  >
                    {/* Slice line */}
                    <motion.div
                      className="absolute left-1/2 top-0 bottom-0"
                      style={{
                        width: 2,
                        background: "linear-gradient(180deg, transparent, rgba(139,69,19,0.5), transparent)",
                        transformOrigin: "bottom center",
                        transform: `translateX(-50%) rotate(${sliceAngle}deg)`,
                      }}
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ duration: 0.5 }}
                    />
                    {/* Separated slice */}
                    <motion.div
                      className="absolute bottom-0 overflow-hidden cursor-pointer"
                      style={{
                        width: 70,
                        height: 160,
                        left: sliceAngle > 0 ? "56%" : "30%",
                        background: "linear-gradient(180deg, #fce4ec, #f48fb1 55%, #d4788a 100%)",
                        clipPath: getBiteClipPath(bitesEaten),
                        transformOrigin: "bottom center",
                      }}
                      initial={{ x: 0, rotate: 0 }}
                      animate={
                        sliceFeeding
                          ? {
                              x: sliceAngle > 0 ? 20 : -20,
                              y: 180,
                              scale: 2.8,
                              rotate: sliceAngle > 0 ? 5 : -5,
                              opacity: sliceFullyEaten ? 0 : 0.95,
                            }
                          : {
                              x: sliceAngle > 0 ? 40 : -40,
                              rotate: sliceAngle > 0 ? 15 : -15,
                              y: 10,
                            }
                      }
                      transition={
                        sliceFeeding
                          ? { duration: 1.5, ease: "easeInOut" }
                          : { delay: 0.5, duration: 0.8, type: "spring" }
                      }
                    >
                      {/* Layers inside slice */}
                      <div className="absolute bottom-[30%] left-[20%] right-[20%] h-[8%] bg-white/40 rounded" />
                      <div className="absolute bottom-[55%] left-[30%] right-[30%] h-[6%] bg-white/30 rounded" />
                    </motion.div>

                    {/* Bite crumb particles */}
                    <AnimatePresence>
                      {bitesEaten > 0 && (
                        <>
                          {[...Array(4)].map((_, j) => (
                            <motion.div
                              key={`crumb-${bitesEaten}-${j}`}
                              className="absolute rounded-full"
                              style={{
                                width: 5 + Math.random() * 4,
                                height: 5 + Math.random() * 4,
                                background: ["#f8bbd0", "#f48fb1", "#fce4ec", "#d4788a"][j % 4],
                                left: "50%",
                                top: "60%",
                              }}
                              initial={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                              animate={{
                                opacity: 0,
                                scale: 0.5,
                                x: (Math.random() - 0.5) * 80,
                                y: 30 + Math.random() * 40,
                              }}
                              transition={{ duration: 0.6 }}
                            />
                          ))}
                        </>
                      )}
                    </AnimatePresence>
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

        {/* Birthday message */}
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
              {sliceFullyEaten ? "😋 Yummy! All done! ✨" : sliceFeeding ? "🍰 Click to take a bite! 😋" : "🍰 Enjoy your cake! 🍰"}
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default CakePage;
