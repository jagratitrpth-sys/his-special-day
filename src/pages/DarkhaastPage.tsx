import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import nightBg from "@/assets/night-bg.jpg";
import GlitterTrail from "@/components/GlitterTrail";

const lyrics = [
  { time: 0, text: "Raahon mein mere saath chal tu" },
  { time: 4, text: "Thaame mera haath chal tu" },
  { time: 8, text: "Waqt jitna bhi ho haasil" },
  { time: 12, text: "Saara mere naam kar tu" },
  { time: 18, text: "" },
  { time: 20, text: "Waqt jitna bhi ho haasil" },
  { time: 24, text: "Saara mere naam kar tu" },
  { time: 30, text: "" },
  { time: 32, text: "Ki armaan hai yeh" },
  { time: 36, text: "Guzaarish jaan hai yeh" },
  { time: 40, text: "Tu meri baahon mein duniya bhula de" },
  { time: 46, text: "" },
  { time: 48, text: "Jo ab lamhaat hai yeh" },
  { time: 52, text: "(Jo ab lamhaat hai yeh)" },
  { time: 56, text: "Bade hi khaas hai yeh" },
  { time: 60, text: "(Bade hi khaas hai yeh)" },
  { time: 64, text: "Tu meri baahon mein duniya bhula de" },
];

const MESSAGE = "I know the lyrics don't match the lyrics written there 😂, but despite this, or any other thing I can assure you that I will always match you in my own way and in hatho mai mera hath tham, bus mere sath chal tu and that also means I should be more special than anyone else understood 😌 warna thop dalegi tereko ☺️";

const TypewriterText = ({ text, delay = 2 }: { text: string; delay?: number }) => {
  const [displayed, setDisplayed] = useState("");
  const indexRef = useRef(0);

  useEffect(() => {
    const startTimeout = setTimeout(() => {
      const interval = setInterval(() => {
        indexRef.current += 1;
        setDisplayed(text.slice(0, indexRef.current));
        if (indexRef.current >= text.length) clearInterval(interval);
      }, 40);
      return () => clearInterval(interval);
    }, delay * 1000);
    return () => clearTimeout(startTimeout);
  }, [text, delay]);

  return (
    <span>
      {displayed}
      {displayed.length < text.length && (
        <motion.span
          className="inline-block w-0.5 h-4 bg-gold-light/80 ml-0.5 align-middle"
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.8, repeat: Infinity }}
        />
      )}
    </span>
  );
};

const DarkhaastPage = () => {
  const navigate = useNavigate();
  const [currentLine, setCurrentLine] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(true);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef(Date.now());

  useEffect(() => {
    if (!isPlaying) return;

    startTimeRef.current = Date.now() - (currentLine >= 0 ? (lyrics[currentLine]?.time ?? 0) * 1000 : 0);

    timerRef.current = setInterval(() => {
      const elapsed = (Date.now() - startTimeRef.current) / 1000;
      let lineIndex = -1;
      for (let i = lyrics.length - 1; i >= 0; i--) {
        if (lyrics[i].time <= elapsed) { lineIndex = i; break; }
      }
      if (lineIndex !== currentLine) {
        setCurrentLine(lineIndex);
      }
      if (elapsed > 70) {
        startTimeRef.current = Date.now();
        setCurrentLine(-1);
      }
    }, 200);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying]);

  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ backgroundImage: `url(${nightBg})`, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <div className="absolute inset-0 bg-background/70 backdrop-blur-sm" />
      <GlitterTrail />

      {/* Back button */}
      <motion.button
        onClick={() => navigate("/")}
        className="absolute top-6 left-6 z-20 flex items-center gap-2 text-gold-light/70 hover:text-gold-light transition-colors font-serif text-sm"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
      >
        <ArrowLeft size={18} />
        Back
      </motion.button>

      {/* Main 2-column layout: lyrics | message */}
      <div className="relative z-10 w-full max-w-6xl px-4 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-14">

        {/* Left: Lyrics + song info */}
        <div className="flex flex-col items-center flex-shrink-0">
          {/* Quote mark */}
          <motion.div
            className="text-accent text-7xl md:text-8xl font-display leading-none mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            "
          </motion.div>

          {/* Karaoke-style lyrics */}
          <div className="max-w-md md:max-w-lg px-6 text-center h-48 flex flex-col items-center justify-center relative">
            <AnimatePresence mode="wait">
              {currentLine >= 0 && lyrics[currentLine]?.text && (
                <motion.p
                  key={currentLine}
                  className="font-serif text-xl md:text-2xl italic leading-relaxed"
                  style={{ color: "hsl(42 70% 75%)" }}
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.9 }}
                  transition={{ duration: 0.5 }}
                >
                  {lyrics[currentLine].text}
                </motion.p>
              )}
            </AnimatePresence>

            {/* Previous and next lines (dimmed) */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-8 pointer-events-none">
              {currentLine > 0 && lyrics[currentLine - 1]?.text && (
                <motion.p
                  className="font-serif text-sm md:text-base italic text-foreground/20 absolute -top-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {lyrics[currentLine - 1].text}
                </motion.p>
              )}
              {currentLine < lyrics.length - 1 && lyrics[currentLine + 1]?.text && (
                <motion.p
                  className="font-serif text-sm md:text-base italic text-foreground/20 absolute -bottom-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {lyrics[currentLine + 1].text}
                </motion.p>
              )}
            </div>
          </div>

          {/* Divider */}
          <motion.div
            className="w-16 h-0.5 bg-accent mt-8 mb-6"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
          />

          {/* Song title & artist */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            <h2 className="font-display text-3xl md:text-4xl text-primary mb-1">Darkhaast</h2>
            <p className="font-serif text-sm text-muted-foreground">Arijit Singh</p>
          </motion.div>

          {/* Embedded YouTube audio */}
          <motion.div
            className="mt-6 w-full max-w-sm px-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.6 }}
          >
            <iframe
              className="w-full rounded-xl overflow-hidden"
              height="80"
              src="https://www.youtube.com/embed/LMnJp_dSdnw?autoplay=1&loop=1&playlist=LMnJp_dSdnw&start=52"
              title="Darkhaast - Arijit Singh"
              allow="autoplay; encrypted-media"
              allowFullScreen
              style={{ border: "none", opacity: 0.9 }}
            />
          </motion.div>
        </div>

        {/* Right: Personal message — enhanced hot pink Apple-style */}
        <motion.div
          className="flex-1 max-w-sm hidden md:block"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.8, duration: 1 }}
        >
          <div
            className="relative rounded-2xl p-6 overflow-hidden"
            style={{
              background: "linear-gradient(135deg, hsl(330 60% 15% / 0.6), hsl(340 40% 10% / 0.5))",
              backdropFilter: "blur(20px)",
              border: "1px solid hsl(330 80% 60% / 0.2)",
              boxShadow: "0 8px 32px hsl(330 80% 50% / 0.15), inset 0 1px 0 hsl(330 80% 70% / 0.1)",
            }}
          >
            {/* Glow accent */}
            <div
              className="absolute -top-10 -right-10 w-32 h-32 rounded-full pointer-events-none"
              style={{ background: "radial-gradient(circle, hsl(330 80% 60% / 0.15), transparent 70%)" }}
            />
            <div
              className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full pointer-events-none"
              style={{ background: "radial-gradient(circle, hsl(330 80% 60% / 0.1), transparent 70%)" }}
            />

            <p
              className="font-serif text-sm italic leading-relaxed relative z-10"
              style={{ color: "hsl(330 80% 70%)" }}
            >
              <TypewriterText text={MESSAGE} delay={2.5} />
            </p>

            {/* Heart accent */}
            <motion.div
              className="absolute top-3 right-4 text-lg"
              style={{ color: "hsl(330 80% 60% / 0.4)" }}
              animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              ♥
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Mobile: message below */}
      <motion.div
        className="relative z-10 md:hidden mt-6 px-6 max-w-sm"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <div
          className="rounded-2xl p-5 overflow-hidden relative"
          style={{
            background: "linear-gradient(135deg, hsl(330 60% 15% / 0.6), hsl(340 40% 10% / 0.5))",
            backdropFilter: "blur(20px)",
            border: "1px solid hsl(330 80% 60% / 0.2)",
          }}
        >
          <p className="font-serif text-xs italic leading-relaxed" style={{ color: "hsl(330 80% 70%)" }}>
            <TypewriterText text={MESSAGE} delay={2.5} />
          </p>
        </div>
      </motion.div>

      {/* Subtle floating particles */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-primary/40 pointer-events-none z-10"
          style={{ left: `${20 + i * 15}%`, top: `${30 + i * 10}%` }}
          animate={{ y: [-10, 10, -10], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
};

export default DarkhaastPage;
