import { useState } from "react";
import { motion } from "framer-motion";
import nightBg from "@/assets/night-bg.jpg";
import sun from "@/assets/sun.png";
import moon from "@/assets/moon.png";
import bouquet from "@/assets/bouquet.png";
import heartGift from "@/assets/heart-gift.png";
import glassesGift from "@/assets/glasses-gift.png";
import glassesCollection from "@/assets/glasses-collection.png";
import watchGift from "@/assets/watch-gift.png";
import perfumeGift from "@/assets/perfume-gift.png";
import StarField from "@/components/StarField";
import GiftModal from "@/components/GiftModal";

const LetterPage = () => {
  const [openGift, setOpenGift] = useState<string | null>(null);

  const gifts = [
    {
      id: "bouquet",
      image: bouquet,
      label: "A Bouquet",
      content: (
        <div className="text-center space-y-4">
          <img src={bouquet} alt="Bouquet" className="w-48 mx-auto" />
          <p className="text-lg leading-relaxed">
            Every petal in this bouquet represents a beautiful moment we've shared together. 
            Just like these flowers, your presence brightens every room you walk into. 🌸
          </p>
        </div>
      ),
    },
    {
      id: "heart",
      image: heartGift,
      label: "A Special Gift",
      content: (
        <div className="text-center space-y-4">
          <img src={heartGift} alt="Heart gift" className="w-36 mx-auto" />
          <p className="text-lg leading-relaxed">
            This heart holds all the love I have for you — which is honestly infinite. 
            You deserve the world and more. Today and every day, you are my favorite person. ❤️
          </p>
        </div>
      ),
    },
    {
      id: "glasses",
      image: glassesGift,
      label: "Sunglasses",
      content: (
        <div className="space-y-4">
          <p className="text-lg text-center leading-relaxed mb-4">
            Because your future is SO bright, you're gonna need shades! 😎 
            Pick your favorite style:
          </p>
          <img src={glassesCollection} alt="6 glasses designs" className="w-full rounded-lg" />
          <p className="text-center text-sm italic mt-2">
            Aviator • Wayfarer • Round • Cat-Eye • Clubmaster • Sport
          </p>
        </div>
      ),
    },
    {
      id: "watch",
      image: watchGift,
      label: "A Watch",
      content: (
        <div className="text-center space-y-4">
          <img src={watchGift} alt="Watch" className="w-40 mx-auto" />
          <p className="text-lg leading-relaxed">
            Time flies when I'm with you, but every second is worth treasuring. 
            This watch is a reminder that every moment with you is golden. ⏰✨
          </p>
        </div>
      ),
    },
    {
      id: "perfume",
      image: perfumeGift,
      label: "Cologne",
      content: (
        <div className="text-center space-y-4">
          <img src={perfumeGift} alt="Cologne" className="w-36 mx-auto" />
          <p className="text-lg leading-relaxed">
            A scent as unforgettable as you are. Every time you wear it, 
            remember someone out there thinks you're absolutely amazing. 💙
          </p>
        </div>
      ),
    },
  ];

  return (
    <div
      className="relative min-h-screen overflow-hidden"
      style={{ backgroundImage: `url(${nightBg})`, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <div className="absolute inset-0 bg-background/30" />
      <StarField />

      {/* Sun - left */}
      <motion.img
        src={sun}
        alt="Sun"
        className="absolute top-10 left-8 md:left-16 w-24 md:w-36 z-10 animate-glow-pulse"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, type: "spring" }}
      />

      {/* Moon - right */}
      <motion.img
        src={moon}
        alt="Moon"
        className="absolute top-10 right-8 md:right-16 w-20 md:w-32 z-10 animate-glow-pulse"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 1.2, type: "spring" }}
        style={{ animationDelay: "1.5s" }}
      />

      {/* Scroll Letter */}
      <div className="relative z-10 flex flex-col items-center pt-24 md:pt-16 px-4 pb-8">
        <motion.div
          className="scroll-paper w-full max-w-xl p-8 md:p-12 mb-12"
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8, type: "spring" }}
          style={{ transformOrigin: "top" }}
        >
          <h2 className="font-display text-4xl md:text-5xl text-primary-foreground text-center mb-6">
            Happy Birthday{" "}
            <span className="text-rose">Darling</span>
          </h2>
          <div className="font-serif text-primary-foreground/85 text-base md:text-lg leading-relaxed space-y-4">
            <p>
              On this special day, I just want to remind you how amazing you are. 
              Your smile, your kindness, and your presence make life so much more beautiful. 
              I'm really grateful to have you in my life.
            </p>
            <p>
              May this year bring you endless happiness, success, and all the things 
              your heart wishes for.
            </p>
            <p>
              Enjoy your day to the fullest — you truly deserve it! 🎂
            </p>
            <p className="text-center text-xl mt-4">♥</p>
          </div>
        </motion.div>

        {/* Gifts Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8 }}
        >
          <h3 className="font-display text-3xl text-primary text-center mb-6">
            Your Gifts ✨
          </h3>
          <div className="flex flex-wrap justify-center gap-6 max-w-2xl">
            {gifts.map((gift, i) => (
              <motion.button
                key={gift.id}
                onClick={() => setOpenGift(gift.id)}
                className="group flex flex-col items-center gap-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.6 + i * 0.2 }}
                whileHover={{ scale: 1.1, y: -8 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="w-24 h-24 md:w-28 md:h-28 rounded-xl bg-muted/30 backdrop-blur-sm border border-primary/30 p-3 flex items-center justify-center group-hover:border-primary/60 transition-colors group-hover:shadow-lg group-hover:shadow-primary/20">
                  <img src={gift.image} alt={gift.label} className="w-full h-full object-contain" />
                </div>
                <span className="text-sm font-serif text-gold-light">{gift.label}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Gift Modals */}
      {gifts.map((gift) => (
        <GiftModal
          key={gift.id}
          isOpen={openGift === gift.id}
          onClose={() => setOpenGift(null)}
          title={gift.label}
        >
          {gift.content}
        </GiftModal>
      ))}
    </div>
  );
};

export default LetterPage;
