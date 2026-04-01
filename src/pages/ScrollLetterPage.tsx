import { motion } from "framer-motion";
import nightBg from "@/assets/night-bg.jpg";
import StarField from "@/components/StarField";
import GlitterTrail from "@/components/GlitterTrail";

const ScrollLetterPage = () => {
  return (
    <div
      className="relative min-h-screen overflow-hidden"
      style={{ backgroundImage: `url(${nightBg})`, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <div className="absolute inset-0 bg-background/30" />
      <StarField />
      <GlitterTrail />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-16">
        <motion.div
          className="scroll-letter w-full max-w-2xl"
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ duration: 1, type: "spring", bounce: 0.3 }}
          style={{ transformOrigin: "top" }}
        >
          {/* Top scroll roll */}
          <div className="scroll-roll-top" />

          {/* Letter content */}
          <div className="scroll-body px-8 md:px-14 py-10 md:py-14">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
            >
              <h2 className="font-display text-4xl md:text-5xl text-center mb-8" style={{ color: "hsl(30 35% 25%)" }}>
                A Royal Address
              </h2>

              <div className="font-serif text-base md:text-lg leading-relaxed space-y-5" style={{ color: "hsl(30 30% 20%)" }}>
                <p>
                  Well, to begin this I have to address you — and you do know that you have at least a dozen names according to me, like:
                </p>

                <ul className="space-y-3 pl-4">
                  <motion.li
                    className="flex items-start gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.2 }}
                  >
                    <span className="text-xl">📜</span>
                    <span><strong className="font-display text-2xl" style={{ color: "hsl(340 50% 40%)" }}>Mr. Angry Bird</strong> 😤😡 <br /><em className="text-sm opacity-75">(well I am creative, aren't I? 😂)</em></span>
                  </motion.li>

                  <motion.li
                    className="flex items-start gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.5 }}
                  >
                    <span className="text-xl">📜</span>
                    <span><strong className="font-display text-2xl" style={{ color: "hsl(340 50% 40%)" }}>Mr. Kareela</strong> <br /><em className="text-sm opacity-75">(it was a popular one)</em></span>
                  </motion.li>

                  <motion.li
                    className="flex items-start gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.8 }}
                  >
                    <span className="text-xl">📜</span>
                    <span><strong className="font-display text-2xl" style={{ color: "hsl(340 50% 40%)" }}>Mr. Boss Baby</strong> <br /><em className="text-sm opacity-75">(well you are too cute 🥺🥺🥺🥺)</em></span>
                  </motion.li>

                  <motion.li
                    className="flex items-start gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 2.1 }}
                  >
                    <span className="text-xl">📜</span>
                    <span><strong className="font-display text-2xl" style={{ color: "hsl(340 50% 40%)" }}>Mr. Challu Khopdhi</strong> <br /><em className="text-sm opacity-75">(that's true too 😂)</em></span>
                  </motion.li>

                  <motion.li
                    className="flex items-start gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 2.4 }}
                  >
                    <span className="text-xl">📜</span>
                    <span><strong className="font-display text-2xl" style={{ color: "hsl(340 50% 40%)" }}>Mr. Grumpy</strong> <br /><em className="text-sm opacity-75">(can't forget that one)</em></span>
                  </motion.li>

                  <motion.li
                    className="flex items-start gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 2.7 }}
                  >
                    <span className="text-xl">📜</span>
                    <span><strong className="font-display text-2xl" style={{ color: "hsl(340 50% 40%)" }}>Mr. Akdhu</strong></span>
                  </motion.li>
                </ul>

                <motion.p
                  className="text-center italic mt-6 pt-4"
                  style={{ borderTop: "1px solid hsl(30 35% 65%)" }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 3.0 }}
                >
                  Our first meeting will give you the reason for the last one 😉
                </motion.p>
              </div>
            </motion.div>
          </div>

          {/* Bottom scroll roll */}
          <div className="scroll-roll-bottom" />
        </motion.div>
      </div>
    </div>
  );
};

export default ScrollLetterPage;
