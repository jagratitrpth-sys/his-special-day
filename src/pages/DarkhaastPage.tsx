import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import nightBg from "@/assets/night-bg.jpg";

const verses = [
  [
    "Raahon mein mere saath chal tu",
    "Thaame mera haath chal tu",
    "Waqt jitna bhi ho haasil",
    "Saara mere naam kar tu",
  ],
  [
    "Waqt jitna bhi ho haasil",
    "Saara mere naam kar tu",
  ],
  [
    "Ki armaan hai yeh",
    "Guzaarish jaan hai yeh",
    "Tu meri baahon mein duniya bhula de",
  ],
  [
    "Jo ab lamhaat hai yeh",
    "(Jo ab lamhaat hai yeh)",
    "Bade hi khaas hai yeh",
    "(Bade hi khaas hai yeh)",
    "Tu meri baahon mein duniya bhula de",
  ],
];

const DarkhaastPage = () => {
  const navigate = useNavigate();

  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ backgroundImage: `url(${nightBg})`, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      {/* Dark overlay with blur feel */}
      <div className="absolute inset-0 bg-background/70 backdrop-blur-sm" />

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

      {/* Quote mark */}
      <motion.div
        className="relative z-10 text-accent text-7xl md:text-8xl font-display leading-none mb-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        "
      </motion.div>

      {/* Lyrics */}
      <div className="relative z-10 max-w-md md:max-w-lg px-6 text-center space-y-6">
        {verses.map((verse, vi) => (
          <motion.div
            key={vi}
            className="space-y-1"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + vi * 0.3, duration: 0.6 }}
          >
            {verse.map((line, li) => (
              <p
                key={li}
                className="font-serif text-base md:text-lg text-foreground/85 italic leading-relaxed"
              >
                {line}
              </p>
            ))}
          </motion.div>
        ))}
      </div>

      {/* Divider */}
      <motion.div
        className="relative z-10 w-16 h-0.5 bg-accent mt-10 mb-6"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
      />

      {/* Song title & artist */}
      <motion.div
        className="relative z-10 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.8 }}
      >
        <h2 className="font-display text-3xl md:text-4xl text-primary mb-1">Darkhaast</h2>
        <p className="font-serif text-sm text-muted-foreground">Arijit Singh</p>
      </motion.div>

      {/* Embedded YouTube audio */}
      <motion.div
        className="relative z-10 mt-8 w-full max-w-sm px-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.5, duration: 0.6 }}
      >
        <iframe
          className="w-full rounded-xl overflow-hidden"
          height="80"
          src="https://www.youtube.com/embed/s8KJBGMkO3A?autoplay=1&loop=1"
          title="Darkhaast - Arijit Singh"
          allow="autoplay; encrypted-media"
          allowFullScreen
          style={{ border: "none", opacity: 0.9 }}
        />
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
