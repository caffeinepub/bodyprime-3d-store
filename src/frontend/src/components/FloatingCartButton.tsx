import { ShoppingCart } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

interface FloatingCartButtonProps {
  cartCount: number;
  onClick: () => void;
}

export default function FloatingCartButton({
  cartCount,
  onClick,
}: FloatingCartButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      className="fixed bottom-6 right-6 z-30 w-14 h-14 rounded-full flex items-center justify-center"
      style={{
        background: "#00ff88",
        color: "#000",
        boxShadow: "0 0 20px #00ff8866, 0 0 40px #00ff8833",
      }}
      whileHover={{
        scale: 1.1,
        boxShadow: "0 0 30px #00ff88aa, 0 0 60px #00ff8855",
      }}
      whileTap={{ scale: 0.9 }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", damping: 15, stiffness: 200 }}
      data-ocid="floating.cart.button"
    >
      <ShoppingCart size={22} />
      <AnimatePresence>
        {cartCount > 0 && (
          <motion.span
            key={cartCount}
            className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs font-black"
            style={{
              background: "#000",
              color: "#00ff88",
              border: "1.5px solid #00ff88",
            }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
          >
            {cartCount > 9 ? "9+" : cartCount}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
