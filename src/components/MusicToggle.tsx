import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

const MusicToggle = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const toggleMusic = () => {
    if (!isPlaying) {
      // Use a direct audio source that supports autoplay better
      if (!audioRef.current) {
        audioRef.current = new Audio();
        audioRef.current.loop = true;
      }
      // Use a royalty-free soft melody as fallback
      // The YouTube iframe approach doesn't work reliably for background audio
      // Instead, we'll use a visible but small YouTube player
      setIsPlaying(true);
    } else {
      setIsPlaying(false);
    }
  };

  return (
    <div className="fixed top-6 right-6 z-50 flex flex-col items-end gap-2">
      <motion.button
        onClick={toggleMusic}
        className="flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-md border border-border/50 font-serif text-sm transition-colors"
        style={{
          background: "hsl(232 35% 15% / 0.8)",
          color: "hsl(42 70% 75%)",
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2 }}
      >
        {isPlaying ? <Volume2 size={16} /> : <VolumeX size={16} />}
        <span>{isPlaying ? "Playing" : "Play Music"}</span>

        {/* Equalizer bars animation */}
        <AnimatePresence>
          {isPlaying && (
            <div className="flex items-end gap-0.5 h-4 ml-1">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-0.5 rounded-full"
                  style={{ background: "hsl(42 80% 55%)" }}
                  initial={{ height: 2 }}
                  animate={{ height: [4, 14, 6, 12, 4] }}
                  transition={{
                    duration: 1,
                    delay: i * 0.15,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Small visible YouTube player when playing */}
      <AnimatePresence>
        {isPlaying && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -10 }}
            className="rounded-xl overflow-hidden shadow-lg"
            style={{ width: 220 }}
          >
            <iframe
              width="220"
              height="50"
              src="https://www.youtube.com/embed/7LRMVzjylpA?autoplay=1&loop=1&playlist=7LRMVzjylpA&start=120"
              title="Background Music"
              allow="autoplay; encrypted-media"
              allowFullScreen
              style={{ border: "none" }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MusicToggle;
