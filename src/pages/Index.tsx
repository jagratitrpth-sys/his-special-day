import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import nightBg from "@/assets/night-bg.jpg";
import bouquet from "@/assets/bouquet.png";
import heartGift from "@/assets/heart-gift.png";
import wrappedGift from "@/assets/wrapped-gift.png";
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
        className="relative z-10 text-center px-4"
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
          className="font-display text-4xl md:text-5xl text-gold-light mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
        >
          Darling ✨
        </motion.p>
      </motion.div>

      {/* Bouquet */}
      <motion.img
        src={bouquet}
        alt="Beautiful bouquet"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 md:w-80 z-10 animate-float"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
      />

      {/* Gifts */}
      <motion.img
        src={heartGift}
        alt="Heart gift"
        className="absolute bottom-8 left-8 md:left-20 w-28 md:w-36 z-10 cursor-pointer hover:scale-110 transition-transform"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        style={{ animationDelay: "1s" }}
      />
      <motion.img
        src={wrappedGift}
        alt="Wrapped gift"
        className="absolute bottom-8 right-8 md:right-20 w-28 md:w-36 z-10 cursor-pointer hover:scale-110 transition-transform"
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
      />

      {/* Enter Button */}
      <motion.button
        onClick={() => navigate("/letter")}
        className="relative z-20 mt-4 px-10 py-3 bg-primary/20 border border-primary rounded-full font-serif text-lg text-primary hover:bg-primary/30 transition-all backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.8 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Open Your Gifts ✨
      </motion.button>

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
