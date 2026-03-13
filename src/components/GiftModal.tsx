import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface GiftModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const GiftModal = ({ isOpen, onClose, title, children }: GiftModalProps) => (
  <AnimatePresence>
    {isOpen && (
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />
        <motion.div
          className="relative scroll-paper p-8 max-w-lg w-full max-h-[80vh] overflow-y-auto"
          initial={{ scale: 0.5, opacity: 0, rotateX: 20 }}
          animate={{ scale: 1, opacity: 1, rotateX: 0 }}
          exit={{ scale: 0.5, opacity: 0 }}
          transition={{ type: "spring", damping: 20 }}
        >
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-primary-foreground/60 hover:text-primary-foreground transition-colors"
          >
            <X size={20} />
          </button>
          <h3 className="font-display text-3xl text-primary-foreground text-center mb-4">{title}</h3>
          <div className="text-primary-foreground/80 font-serif">{children}</div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

export default GiftModal;
