import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import nightBg from "@/assets/night-bg.jpg";
import StarField from "@/components/StarField";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ backgroundImage: `url(${nightBg})`, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <div className="absolute inset-0 bg-background/40" />
      <StarField />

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

      {/* Big Gift Box */}
      <motion.div
        className="relative z-20 cursor-pointer group"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8, type: "spring" }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate("/letter")}
      >
        {/* Box body */}
        <div className="relative w-52 h-44 md:w-72 md:h-56 rounded-lg overflow-hidden shadow-2xl"
          style={{
            background: "repeating-linear-gradient(90deg, hsl(200 70% 75%) 0px, hsl(200 70% 75%) 18px, hsl(0 0% 95%) 18px, hsl(0 0% 95%) 28px)",
          }}
        >
          {/* Vertical ribbon */}
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-6 md:w-8"
            style={{ background: "hsl(340 60% 78%)" }}
          />
          {/* Horizontal ribbon */}
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-6 md:h-8"
            style={{ background: "hsl(340 60% 78%)" }}
          />
          {/* Lid line */}
          <div className="absolute left-0 right-0 top-0 h-[38%] rounded-t-lg border-b-4"
            style={{
              borderColor: "hsl(200 50% 60%)",
              background: "repeating-linear-gradient(90deg, hsl(200 70% 78%) 0px, hsl(200 70% 78%) 18px, hsl(0 0% 96%) 18px, hsl(0 0% 96%) 28px)",
            }}
          />
        </div>

        {/* Ribbon bow */}
        <div className="absolute -top-8 md:-top-10 left-1/2 -translate-x-1/2 flex items-end gap-0">
          {/* Left loop */}
          <div className="w-10 h-14 md:w-14 md:h-18 rounded-full border-4 -rotate-[30deg] origin-bottom-right"
            style={{ borderColor: "hsl(340 60% 78%)", background: "hsl(340 65% 82% / 0.6)" }}
          />
          {/* Right loop */}
          <div className="w-10 h-14 md:w-14 md:h-18 rounded-full border-4 rotate-[30deg] origin-bottom-left -ml-3"
            style={{ borderColor: "hsl(340 60% 78%)", background: "hsl(340 65% 82% / 0.6)" }}
          />
          {/* Center knot */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-5 md:w-6 md:h-6 rounded-full"
            style={{ background: "hsl(340 60% 75%)" }}
          />
        </div>

        {/* Tap hint */}
        <motion.p
          className="text-center mt-3 font-serif text-sm text-gold-light/80"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Tap to unwrap ✨
        </motion.p>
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
