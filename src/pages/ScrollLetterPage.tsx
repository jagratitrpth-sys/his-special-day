import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import nightBg from "@/assets/night-bg.jpg";
import StarField from "@/components/StarField";
import GlitterTrail from "@/components/GlitterTrail";

const nicknames = [
  { name: "Mr. Angry Bird", emoji: "😤😡", note: "(well I am creative, aren't I? 😂)", color: "#8B0000", delay: 1.2 },
  { name: "Mr. Kareela", emoji: "", note: "(it was a popular one)", color: "#006400", delay: 1.5 },
  { name: "Mr. Boss Baby", emoji: "", note: "(well you are too cute 🥺🥺🥺🥺)", color: "#89CFF0", delay: 1.8 },
  { name: "Mr. Challu Khopdhi", emoji: "", note: "(that's true too 😂)", color: "#4169E1", delay: 2.1 },
  { name: "Mr. Grumpy", emoji: "", note: "(can't forget that one)", color: "#FF8C00", delay: 2.4 },
  { name: "Mr. Akdhu 🎀🎀🎀", emoji: "", note: "", color: "#FF69B4", delay: 2.7 },
];

const ScrollLetterPage = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Auto-play music from 0:20
  }, []);

  return (
    <div
      className="relative min-h-screen overflow-hidden"
      style={{ backgroundImage: `url(${nightBg})`, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <div className="absolute inset-0 bg-background/30" />
      <StarField />
      <GlitterTrail />

      {/* Back button */}
      <button
        onClick={() => navigate("/")}
        className="fixed top-6 left-6 z-50 flex items-center gap-2 px-4 py-2 rounded-full bg-black/50 text-white backdrop-blur-sm hover:bg-black/70 transition-colors"
      >
        <ArrowLeft size={18} />
        <span className="text-sm font-medium">Back</span>
      </button>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-16">
        <motion.div
          className="scroll-letter w-full max-w-2xl"
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ duration: 1, type: "spring", bounce: 0.3 }}
          style={{ transformOrigin: "top" }}
        >
          <div className="scroll-roll-top" />

          <div className="scroll-body px-8 md:px-14 py-10 md:py-14">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
            >
              <h2 className="font-display text-4xl md:text-5xl text-center mb-8" style={{ color: "hsl(30 35% 25%)" }}>
                The Unique Address
              </h2>

              <div className="font-serif text-base md:text-lg leading-relaxed space-y-5" style={{ color: "#1a1a1a" }}>
                <p>
                  Well, to begin this I have to address you — and you do know that you have at least a dozen names according to me, like:
                </p>

                <ul className="space-y-3 pl-4">
                  {nicknames.map((n, i) => (
                    <motion.li
                      key={i}
                      className="flex items-start gap-2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: n.delay }}
                    >
                      <span className="text-xl">📜</span>
                      <span>
                        <strong className="font-display text-2xl" style={{ color: n.color }}>
                          {n.name}
                        </strong>{" "}
                        {n.emoji && <>{n.emoji} </>}
                        {n.note && <><br /><em className="text-sm opacity-75">{n.note}</em></>}
                      </span>
                    </motion.li>
                  ))}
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

                <motion.div
                  className="space-y-5 mt-8 pt-6"
                  style={{ borderTop: "1px solid hsl(30 35% 65%)" }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 3.5 }}
                >
                  <p>
                    Well you know, our story has been anything but ordinary and I know we have gone through many phases like sometimes we are happy, some other time sad, sometimes we don't even argue on situations anybody else would be, some other times either of us would be angry about the situation not the person and many more who knows them more than us, 😂 right? But I want to tell you this honestly —
                  </p>

                  <p>
                    I love you more than these situations we faced till now and 99% more, we will face in future but by any chance if we don't work out no matter the reason, I genuinely want you to end up someone who you know you can share your life with (well you don't know but it can be me too 😂) but jokes aside remember the last part too.
                  </p>
                </motion.div>

                <motion.div
                  className="text-center mt-10 pt-6"
                  style={{ borderTop: "1px solid hsl(30 35% 65%)" }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 4.2, type: "spring", bounce: 0.4 }}
                >
                  <p className="text-3xl md:text-4xl font-black tracking-wide" style={{ color: "#d4145a", fontFamily: "'Arial Black', 'Arial Bold', Gadget, sans-serif" }}>
                    HAPPY!!!!!!! BIRTHDAY!!!!!!<br />BOYFRIEND!!!!!!!
                  </p>
                  <p className="text-3xl mt-3">
                    🥳🎂🎉🎂🥳🥳🎂🎉🎉🎉
                  </p>
                  <p className="text-lg mt-4 italic" style={{ color: "#1a1a1a", fontFamily: "'Arial Black', 'Arial Bold', Gadget, sans-serif" }}>
                    I wish you get what you actually deserve in your life ❤️
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>

          <div className="scroll-roll-bottom" />
        </motion.div>
      </div>

      {/* Hidden YouTube player for background music starting at 0:20 */}
      <iframe
        ref={iframeRef}
        width="0"
        height="0"
        src="https://www.youtube.com/embed/rtOvBOTyX00?autoplay=1&start=20&loop=1&playlist=rtOvBOTyX00"
        title="Background Music"
        allow="autoplay; encrypted-media"
        style={{ position: "absolute", width: 0, height: 0, border: "none", opacity: 0, pointerEvents: "none" }}
      />
    </div>
  );
};

export default ScrollLetterPage;
