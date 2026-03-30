import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Volume2, VolumeX } from "lucide-react";
import MagicalBackground from "@/components/MagicalBackground";
import GlitterTrail from "@/components/GlitterTrail";
import StarField from "@/components/StarField";

const TARGET_DATE = new Date("2026-05-29T00:00:00");

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const getTimeLeft = (): TimeLeft => {
  const now = new Date();
  const diff = Math.max(TARGET_DATE.getTime() - now.getTime(), 0);
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
};

const CountdownPage = () => {
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft());

  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  const units: { label: string; value: number }[] = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-background">
      <MagicalBackground />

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

      {/* Main content - 3 column layout */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 flex items-center justify-center gap-6 md:gap-10">
        {/* Left GIF */}
        <motion.div
          className="hidden md:flex flex-shrink-0"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <img
            src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExeTZpbWFreWg3cm1qZHA3aXFidW9xMW5lNXpmeGYzYnp2a2N2bDRrYSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/ePaw7nwYmSI1t389Sy/giphy.gif"
            alt="Birthday gif"
            className="w-48 h-48 lg:w-56 lg:h-56 rounded-2xl object-cover shadow-2xl border-2 border-primary/30"
          />
        </motion.div>

        {/* Center - Countdown */}
        <motion.div
          className="flex flex-col items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.h1
            className="font-display text-4xl md:text-6xl text-primary mb-2 animate-glow-pulse text-center"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.2, type: "spring" }}
          >
            Counting Down ⏳
          </motion.h1>
          <motion.p
            className="font-serif text-lg md:text-xl text-gold-light/80 mb-10 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            to 29th May 2026
          </motion.p>

          <div className="flex gap-3 md:gap-5">
            {units.map((unit, i) => (
              <motion.div
                key={unit.label}
                className="flex flex-col items-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.15, type: "spring" }}
              >
                <div
                  className="w-16 h-20 md:w-24 md:h-28 rounded-xl flex items-center justify-center border border-primary/40 backdrop-blur-md"
                  style={{
                    background: "linear-gradient(135deg, hsl(232 35% 18% / 0.9), hsl(232 30% 12% / 0.9))",
                    boxShadow: "0 8px 32px hsl(42 80% 55% / 0.15), inset 0 1px 0 hsl(42 80% 55% / 0.1)",
                  }}
                >
                  <motion.span
                    key={unit.value}
                    className="font-display text-3xl md:text-5xl text-primary"
                    initial={{ y: -10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    {String(unit.value).padStart(2, "0")}
                  </motion.span>
                </div>
                <span className="font-serif text-xs md:text-sm text-gold-light/70 mt-2 tracking-wider uppercase">
                  {unit.label}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Mobile GIFs below timer */}
          <div className="flex md:hidden gap-4 mt-8">
            <img
              src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExeTZpbWFreWg3cm1qZHA3aXFidW9xMW5lNXpmeGYzYnp2a2N2bDRrYSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/ePaw7nwYmSI1t389Sy/giphy.gif"
              alt="Birthday gif"
              className="w-32 h-32 rounded-2xl object-cover shadow-xl border-2 border-primary/30"
            />
            <img
              src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExeWoycDhtb3RrNnp4YWFneXlrOXp0bWRmd3VxbDlzODQzNXJibmhiYiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/7NON3hH96H4InrrkPy/giphy.gif"
              alt="Birthday gif"
              className="w-32 h-32 rounded-2xl object-cover shadow-xl border-2 border-primary/30"
            />
          </div>
        </motion.div>

        {/* Right GIF */}
        <motion.div
          className="hidden md:flex flex-shrink-0"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <img
            src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExeWoycDhtb3RrNnp4YWFneXlrOXp0bWRmd3VxbDlzODQzNXJibmhiYiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/7NON3hH96H4InrrkPy/giphy.gif"
            alt="Birthday gif"
            className="w-48 h-48 lg:w-56 lg:h-56 rounded-2xl object-cover shadow-2xl border-2 border-primary/30"
          />
        </motion.div>
      </div>
    </div>
  );
};

export default CountdownPage;
