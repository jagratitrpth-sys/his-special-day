import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Flower2, Mail, Music, Gift, X } from "lucide-react";
import nightBg from "@/assets/night-bg.jpg";
import qrShare from "@/assets/qr-share.png";
import StarField from "@/components/StarField";
import GlitterTrail from "@/components/GlitterTrail";

interface DigitalGift {
  id: string;
  title: string;
  icon: React.ReactNode;
  type: "link" | "image" | "placeholder";
  href?: string;
  image?: string;
}

const gifts: DigitalGift[] = [
  {
    id: "bouquet",
    title: "A Bouquet for You",
    icon: <Flower2 size={36} className="text-primary" />,
    type: "link",
    href: "https://digibouquet.vercel.app/bouquet/fd242f17-1cf0-4427-b2fa-53edee85e257",
  },
  {
    id: "envelope",
    title: "A Secret Message",
    icon: <Mail size={36} className="text-primary" />,
    type: "image",
    image: qrShare,
  },
  {
    id: "audio",
    title: "A Special Track",
    icon: <Music size={36} className="text-primary" />,
    type: "link",
    href: "https://littlevoicenote.com/m/b525340c",
  },
  {
    id: "balloons",
    title: "Balloons For You",
    icon: <span className="text-4xl">🎈</span>,
    type: "link",
    href: "https://gifft.me/o/s/5l9byuwwiz7z98ronu9hbhb5",
  },
  {
    id: "soon-2",
    title: "We'll make more gifts for each other later, puri umar toh bakki hai 💛",
    icon: <Gift size={36} className="text-primary" />,
    type: "placeholder",
  },
  {
    id: "soon-3",
    title: "We'll make more gifts for each other later, puri umar toh bakki hai 💛",
    icon: <Gift size={36} className="text-primary" />,
    type: "placeholder",
  },
];

const DigitalGiftsPage = () => {
  const navigate = useNavigate();
  const [openImage, setOpenImage] = useState<string | null>(null);

  const handleClick = (gift: DigitalGift) => {
    if (gift.type === "link" && gift.href) {
      window.open(gift.href, "_blank");
    } else if (gift.type === "image" && gift.image) {
      setOpenImage(gift.image);
    }
  };

  return (
    <div
      className="relative min-h-screen flex flex-col items-center overflow-hidden"
      style={{ backgroundImage: `url(${nightBg})`, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <div className="absolute inset-0 bg-background/40" />
      <GlitterTrail />
      <StarField />

      {/* Hidden YouTube audio */}
      <iframe
        src="https://www.youtube.com/embed/ShA1VtiEQXc?autoplay=1&loop=1&playlist=ShA1VtiEQXc&controls=0"
        title="Background Music"
        allow="autoplay; encrypted-media"
        style={{ position: "absolute", width: 1, height: 1, opacity: 0, pointerEvents: "none", border: "none" }}
      />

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

      {/* Gifts grid */}
      <div className="relative z-10 grid grid-cols-2 md:grid-cols-3 gap-6 px-6 max-w-3xl w-full mb-16">
        {gifts.map((gift, i) => (
          <motion.div
            key={gift.id}
            onClick={() => handleClick(gift)}
            className="flex flex-col items-center justify-center gap-3 p-6 rounded-2xl backdrop-blur-md cursor-pointer text-center"
            style={{
              background: "hsl(232 35% 15% / 0.6)",
              border: "1px solid hsl(42 80% 55% / 0.3)",
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * i }}
            whileHover={{ scale: 1.05, borderColor: "hsl(42 80% 55% / 0.7)" }}
            whileTap={{ scale: 0.97 }}
          >
            {gift.icon}
            <span className="font-serif text-sm text-gold-light">{gift.title}</span>
          </motion.div>
        ))}
      </div>

      {/* Image modal */}
      <AnimatePresence>
        {openImage && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenImage(null)}
          >
            <motion.div
              className="relative max-w-md w-full"
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.7 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setOpenImage(null)}
                className="absolute -top-10 right-0 text-gold-light hover:text-primary"
              >
                <X size={24} />
              </button>
              <img src={openImage} alt="Gift" className="w-full rounded-xl shadow-2xl" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DigitalGiftsPage;
