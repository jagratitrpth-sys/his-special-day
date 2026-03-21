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
        <div className="relative" style={{ filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.5))" }}>
          {/* Box lid - slightly offset on hover */}
          <motion.div
            className="relative z-10 w-56 h-14 md:w-80 md:h-18 rounded-t-md mx-auto"
            style={{
              background: "linear-gradient(180deg, hsl(205 65% 62%) 0%, hsl(205 60% 52%) 100%)",
              boxShadow: "0 -2px 8px rgba(0,0,0,0.15), inset 0 1px 0 hsl(205 70% 72%)",
            }}
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* Lid ribbon horizontal */}
            <div className="ribbon-shimmer absolute left-0 right-0 top-1/2 -translate-y-1/2 h-5 md:h-6"
              style={{ background: "linear-gradient(180deg, hsl(0 0% 98%) 0%, hsl(0 0% 88%) 50%, hsl(0 0% 98%) 100%)" }}
            />
            {/* Lid ribbon vertical */}
            <div className="ribbon-shimmer absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-5 md:w-6"
              style={{ background: "linear-gradient(90deg, hsl(0 0% 98%) 0%, hsl(0 0% 88%) 50%, hsl(0 0% 98%) 100%)" }}
            />
          </motion.div>

          {/* Box body */}
          <div className="relative w-56 h-44 md:w-80 md:h-56 rounded-b-md mx-auto"
            style={{
              background: "linear-gradient(180deg, hsl(205 55% 50%) 0%, hsl(205 50% 42%) 100%)",
              boxShadow: "inset 0 2px 4px rgba(0,0,0,0.2), inset 0 -1px 0 hsl(205 60% 55%)",
            }}
          >
            {/* Vertical ribbon */}
            <div className="ribbon-shimmer absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-5 md:w-6"
              style={{ background: "linear-gradient(90deg, hsl(0 0% 95%) 0%, hsl(0 0% 85%) 50%, hsl(0 0% 95%) 100%)" }}
            />
            {/* Horizontal ribbon */}
            <div className="ribbon-shimmer absolute left-0 right-0 top-1/2 -translate-y-1/2 h-5 md:h-6"
              style={{ background: "linear-gradient(180deg, hsl(0 0% 95%) 0%, hsl(0 0% 85%) 50%, hsl(0 0% 95%) 100%)" }}
            />
            {/* Subtle inner edge highlight */}
            <div className="absolute inset-0 rounded-b-md"
              style={{ boxShadow: "inset 0 1px 0 hsl(205 60% 58% / 0.5)" }}
            />
          </div>

          {/* Ribbon bow */}
          <div className="absolute -top-12 md:-top-14 left-1/2 -translate-x-1/2 flex items-end z-20">
            {/* Left loop */}
            <div className="w-10 h-16 md:w-14 md:h-20 rounded-full -rotate-[25deg] origin-bottom-right"
              style={{
                background: "radial-gradient(ellipse at 40% 40%, hsl(0 0% 98%) 0%, hsl(0 0% 90%) 60%, hsl(0 0% 82%) 100%)",
                boxShadow: "1px 2px 6px rgba(0,0,0,0.2)",
              }}
            />
            {/* Right loop */}
            <div className="w-10 h-16 md:w-14 md:h-20 rounded-full rotate-[25deg] origin-bottom-left -ml-4"
              style={{
                background: "radial-gradient(ellipse at 60% 40%, hsl(0 0% 98%) 0%, hsl(0 0% 90%) 60%, hsl(0 0% 82%) 100%)",
                boxShadow: "-1px 2px 6px rgba(0,0,0,0.2)",
              }}
            />
            {/* Center knot */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-5 md:w-6 md:h-6 rounded-full"
              style={{
                background: "radial-gradient(circle at 40% 35%, hsl(0 0% 98%), hsl(0 0% 85%))",
                boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
              }}
            />
            {/* Tail left */}
            <div className="absolute -bottom-3 left-1/2 -translate-x-[120%] w-4 h-8 md:w-5 md:h-10 -rotate-[15deg]"
              style={{
                background: "linear-gradient(180deg, hsl(0 0% 92%) 0%, hsl(0 0% 96%) 100%)",
                clipPath: "polygon(30% 0%, 100% 0%, 70% 100%, 0% 100%)",
              }}
            />
            {/* Tail right */}
            <div className="absolute -bottom-3 left-1/2 translate-x-[20%] w-4 h-8 md:w-5 md:h-10 rotate-[15deg]"
              style={{
                background: "linear-gradient(180deg, hsl(0 0% 92%) 0%, hsl(0 0% 96%) 100%)",
                clipPath: "polygon(0% 0%, 70% 0%, 100% 100%, 30% 100%)",
              }}
            />
          </div>
        </div>

        {/* Tap hint */}
        <motion.p
          className="text-center mt-5 font-serif text-sm text-gold-light/80"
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
