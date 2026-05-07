import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import StarField from "@/components/StarField";
import GlitterTrail from "@/components/GlitterTrail";
import sunflower from "@/assets/things-sunflower.png";
import sun from "@/assets/things-sun.png";
import angryBird from "@/assets/things-angrybird.png";
import flynn from "@/assets/things-flynn.png";
import grumpy from "@/assets/things-grumpy.png";
import road from "@/assets/things-road.png";

type Thing = {
  title: string;
  image: string;
  message: string;
  imageSide: "left" | "right";
  accent: string;
};

const things: Thing[] = [
  {
    title: "Sunflower",
    image: sunflower,
    imageSide: "left",
    accent: "hsl(45 95% 60%)",
    message:
      "you are sunflower because even when the whole world is there, i would still look at you.",
  },
  {
    title: "Sun",
    image: sun,
    imageSide: "right",
    accent: "hsl(25 95% 60%)",
    message:
      "you are sun because when you appear, everything else disappears for a second — even if it's one of the important things or persons in my life, it's all just you, I see.",
  },
  {
    title: "Angry Bird",
    image: angryBird,
    imageSide: "left",
    accent: "hsl(0 80% 60%)",
    message:
      "because you get angry like this red Angry Bird — you blast like this when you get jal kukdhu, my jealous baby 😚😚😚😂😂 but i love you like this only, fully mine……… and extra red like hot chilly.",
  },
  {
    title: "Flynn Rider",
    image: flynn,
    imageSide: "right",
    accent: "hsl(200 70% 60%)",
    message:
      "you know he is considered the most attractive and charming character in disney and i really did not know that earlier, when i even told you that you are most alike this character — but now i can proudly say that you are the most attractive and charming person in my eyes.",
  },
  {
    title: "Grumpy",
    image: grumpy,
    imageSide: "left",
    accent: "hsl(15 80% 55%)",
    message:
      "because you get grumpy even when I don't try to make you mad, and when you get mad i become like…… tu devta mai poojaran saajna, mai tujhpe mai arpaan 🙏🏻🙏🏻🙏🏻😂😂",
  },
  {
    title: "A long…………… Road",
    image: road,
    imageSide: "right",
    accent: "hsl(150 40% 55%)",
    message:
      "because i keep waiting for soooo long but many a times you don't come, and that's the only thing that reminds me of you in a sad or bad way 🥺🥺🥺🥺🥺🥺🥺🥺🥺🥺🥺🥺🥺🥺🥺🥺🥺🥺🥺🥺🥺🥺🥺🥺🥺🥺🥺🥺🥺🥺🥺🥺  it's like i keep waiting but you never come……………",
  },
];

const ThingsPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen relative overflow-hidden bg-[hsl(225_70%_8%)]">
      <StarField />
      <GlitterTrail />

      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(circle at 50% 0%, hsl(45 80% 30% / 0.25), transparent 60%)"
      }} />

      <button
        onClick={() => navigate(-1)}
        className="absolute top-6 left-6 z-20 flex items-center gap-2 text-cream/90 hover:text-cream transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="text-sm">Back</span>
      </button>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-16">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center text-4xl md:text-5xl font-serif text-cream mb-4"
          style={{ textShadow: "0 0 20px hsl(48 100% 60% / 0.5)" }}
        >
          You Are…
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center text-cream/70 italic mb-16"
        >
          a few of the things you remind me of ✨
        </motion.p>

        <div className="space-y-12">
          {things.map((t, i) => (
            <motion.div
              key={t.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className={`flex flex-col md:flex-row items-center gap-8 ${
                t.imageSide === "right" ? "md:flex-row-reverse" : ""
              }`}
            >
              <motion.div
                className="flex-shrink-0 w-full md:w-1/2 max-w-sm"
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <div
                  className="rounded-2xl overflow-hidden relative"
                  style={{
                    boxShadow: `0 0 30px ${t.accent}55, 0 10px 30px rgba(0,0,0,0.5)`,
                    border: `2px solid ${t.accent}`,
                  }}
                >
                  <img
                    src={t.image}
                    alt={t.title}
                    className="w-full h-64 md:h-72 object-cover"
                  />
                </div>
              </motion.div>

              <div className="flex-1 text-center md:text-left">
                <h2
                  className="text-2xl md:text-3xl font-serif mb-3"
                  style={{ color: t.accent, textShadow: `0 0 12px ${t.accent}77` }}
                >
                  {t.title}
                </h2>
                {t.message ? (
                  <p className="text-cream/90 text-base md:text-lg leading-relaxed italic">
                    “{t.message}”
                  </p>
                ) : (
                  <p className="text-cream/40 text-sm italic">
                    (a message just for you, soon ✨)
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ThingsPage;
