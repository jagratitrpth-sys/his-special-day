import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Gift } from "lucide-react";
import nightBg from "@/assets/night-bg.jpg";
import StarField from "@/components/StarField";
import GlitterTrail from "@/components/GlitterTrail";

const DigitalGiftsPage = () => {
  const navigate = useNavigate();

  return (
    <div
      className="relative min-h-screen flex flex-col items-center overflow-hidden"
      style={{ backgroundImage: `url(${nightBg})`, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <div className="absolute inset-0 bg-background/40" />
      <GlitterTrail />
      <StarField />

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

      {/* Title */}
      <motion.h1
        className="relative z-10 font-display text-5xl md:text-7xl text-center mt-20 mb-4 text-primary animate-glow-pulse"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Digital Gifts 🎁
      </motion.h1>

      <motion.p
        className="relative z-10 font-serif text-base md:text-lg text-center max-w-md mb-12 px-4 text-gold-light"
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
              background: "hsl(232 35% 15% / 0.6)",
              border: "1px solid hsl(42 80% 55% / 0.3)",
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * i }}
            whileHover={{ scale: 1.05, borderColor: "hsl(42 80% 55% / 0.7)" }}
          >
            <Gift size={32} className="text-primary" />
            <span className="font-serif text-sm text-gold-light">
              Coming Soon
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default DigitalGiftsPage;
