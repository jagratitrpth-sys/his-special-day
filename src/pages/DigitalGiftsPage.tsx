import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Gift } from "lucide-react";

const DigitalGiftsPage = () => {
  const navigate = useNavigate();

  return (
    <div
      className="relative min-h-screen flex flex-col items-center overflow-hidden"
      style={{
        background: `linear-gradient(
          180deg,
          hsl(25 90% 55%) 0%,
          hsl(15 85% 50%) 15%,
          hsl(350 70% 50%) 30%,
          hsl(320 55% 45%) 45%,
          hsl(280 45% 40%) 55%,
          hsl(250 50% 35%) 70%,
          hsl(230 55% 25%) 85%,
          hsl(220 60% 15%) 100%
        )`,
      }}
    >
      {/* Subtle sun glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full opacity-40 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, hsl(45 100% 70%), transparent 70%)" }}
      />

      {/* Floating clouds */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full opacity-10 pointer-events-none"
          style={{
            width: 120 + i * 40,
            height: 30 + i * 8,
            background: "hsl(0 0% 100%)",
            top: 40 + i * 50,
            left: `${10 + i * 18}%`,
          }}
          animate={{ x: [0, 20, 0] }}
          transition={{ duration: 8 + i * 2, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* Back button */}
      <motion.button
        onClick={() => navigate("/")}
        className="fixed top-6 left-6 z-50 flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md border border-white/20 font-serif text-sm text-white/90"
        style={{ background: "hsl(220 60% 15% / 0.6)" }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <ArrowLeft size={16} />
        Back
      </motion.button>

      {/* Title */}
      <motion.h1
        className="relative z-10 font-display text-4xl md:text-6xl text-center mt-20 mb-4"
        style={{ color: "hsl(45 100% 90%)", textShadow: "0 2px 20px hsl(25 90% 50% / 0.5)" }}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Digital Gifts 🎁
      </motion.h1>

      <motion.p
        className="relative z-10 font-serif text-base md:text-lg text-center max-w-md mb-12 px-4"
        style={{ color: "hsl(45 80% 85%)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Special gifts picked just for you ✨
      </motion.p>

      {/* Placeholder grid for future gifts */}
      <div className="relative z-10 grid grid-cols-2 md:grid-cols-3 gap-6 px-6 max-w-3xl w-full mb-16">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="flex flex-col items-center justify-center gap-3 p-6 rounded-2xl backdrop-blur-md cursor-pointer"
            style={{
              background: "hsl(220 50% 20% / 0.4)",
              border: "1px solid hsl(45 80% 70% / 0.2)",
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * i }}
            whileHover={{ scale: 1.05, borderColor: "hsl(45 80% 70% / 0.5)" }}
          >
            <Gift size={32} style={{ color: "hsl(45 80% 70%)" }} />
            <span className="font-serif text-sm" style={{ color: "hsl(45 80% 85%)" }}>
              Coming Soon
            </span>
          </motion.div>
        ))}
      </div>

      {/* Bottom horizon glow */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: "linear-gradient(0deg, hsl(220 60% 10%), transparent)" }}
      />
    </div>
  );
};

export default DigitalGiftsPage;
