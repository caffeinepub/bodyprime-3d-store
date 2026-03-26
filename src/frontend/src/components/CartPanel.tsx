import { CreditCard, Minus, Plus, ShoppingBag, Truck, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { SiWhatsapp } from "react-icons/si";
import type { CartItem } from "../App";

interface CartPanelProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: bigint, delta: number) => void;
  onRemove: (id: bigint) => void;
}

export default function CartPanel({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemove,
}: CartPanelProps) {
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const buildWhatsAppMessage = () => {
    const lines = items.map(
      (item) =>
        `\u2022 ${item.name} x${item.quantity} = \u20b9${(item.price * item.quantity).toLocaleString("en-IN")}`,
    );
    const msg = [
      "Hello! I'd like to order from BodyPrime Nutrition:",
      "",
      ...lines,
      "",
      `*Total: \u20b9${subtotal.toLocaleString("en-IN")}*`,
      "",
      "Please confirm my order. Thank you!",
    ].join("\n");
    return `https://wa.me/919999999999?text=${encodeURIComponent(msg)}`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-40"
            style={{
              background: "rgba(0,0,0,0.75)",
              backdropFilter: "blur(4px)",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            data-ocid="cart.modal"
          />

          {/* Panel */}
          <motion.div
            className="fixed inset-y-0 right-0 z-50 flex flex-col w-full max-w-md"
            style={{
              background: "#0a0a0a",
              borderLeft: "1px solid #00ff8844",
              boxShadow: "-6px 0 50px #00ff8815",
            }}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 220 }}
            data-ocid="cart.panel"
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-6 py-5 flex-shrink-0"
              style={{ borderBottom: "1px solid #00ff8822" }}
            >
              <div className="flex items-center gap-3">
                <ShoppingBag size={20} color="#00ff88" />
                <h2 className="font-black text-sm uppercase tracking-widest text-white">
                  YOUR CART{" "}
                  <span style={{ color: "#00ff88" }}>
                    ({items.reduce((s, i) => s + i.quantity, 0)} ITEMS)
                  </span>
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full transition-colors"
                style={{ color: "#a7b0b6" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#00ff88";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#a7b0b6";
                }}
                data-ocid="cart.close_button"
                aria-label="Close cart"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items scrollable area */}
            <div
              className="flex-1 overflow-y-auto px-6 py-4"
              style={{ overscrollBehavior: "contain" }}
            >
              {items.length === 0 ? (
                <div
                  className="flex flex-col items-center justify-center h-full gap-5 text-center py-16"
                  data-ocid="cart.empty_state"
                >
                  <ShoppingBag size={56} color="#00ff8830" />
                  <div>
                    <p className="font-bold text-white mb-1">
                      Your cart is empty
                    </p>
                    <p className="text-sm" style={{ color: "#a7b0b6" }}>
                      Add some supplements to get started!
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all"
                    style={{
                      border: "1px solid #00ff88",
                      color: "#00ff88",
                      background: "transparent",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background =
                        "#00ff8815";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background =
                        "transparent";
                    }}
                    data-ocid="cart.continue_shopping.button"
                  >
                    BROWSE PRODUCTS
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-0">
                  {items.map((item, idx) => (
                    <motion.div
                      key={item.id.toString()}
                      className="flex items-center gap-4 py-4"
                      style={{ borderBottom: "1px solid #00ff8811" }}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ delay: idx * 0.05 }}
                      data-ocid={`cart.item.${idx + 1}`}
                    >
                      {/* Thumbnail */}
                      <div
                        className="w-14 h-14 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{
                          background:
                            "linear-gradient(135deg, #0f2a1a, #0a1a10)",
                          border: "1px solid #00ff8830",
                          boxShadow: "0 0 10px #00ff8810",
                        }}
                      >
                        <span
                          className="font-black text-xs"
                          style={{ color: "#00ff88" }}
                        >
                          BP
                        </span>
                      </div>

                      {/* Name + price */}
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm uppercase text-white truncate">
                          {item.name}
                        </p>
                        <p
                          className="text-xs mt-0.5"
                          style={{ color: "#a7b0b6" }}
                        >
                          \u20b9{item.price.toLocaleString("en-IN")} each
                        </p>
                      </div>

                      {/* Quantity stepper */}
                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="w-7 h-7 rounded-full flex items-center justify-center transition-colors"
                          style={{
                            border: "1px solid #00ff8844",
                            color: "#00ff88",
                          }}
                          onMouseEnter={(e) => {
                            (
                              e.currentTarget as HTMLButtonElement
                            ).style.background = "#00ff8815";
                          }}
                          onMouseLeave={(e) => {
                            (
                              e.currentTarget as HTMLButtonElement
                            ).style.background = "transparent";
                          }}
                          aria-label="Decrease quantity"
                          data-ocid={`cart.quantity_minus.button.${idx + 1}`}
                        >
                          <Minus size={11} />
                        </button>
                        <span className="w-6 text-center text-sm font-black text-white">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="w-7 h-7 rounded-full flex items-center justify-center transition-colors"
                          style={{
                            border: "1px solid #00ff8844",
                            color: "#00ff88",
                          }}
                          onMouseEnter={(e) => {
                            (
                              e.currentTarget as HTMLButtonElement
                            ).style.background = "#00ff8815";
                          }}
                          onMouseLeave={(e) => {
                            (
                              e.currentTarget as HTMLButtonElement
                            ).style.background = "transparent";
                          }}
                          aria-label="Increase quantity"
                          data-ocid={`cart.quantity_plus.button.${idx + 1}`}
                        >
                          <Plus size={11} />
                        </button>
                      </div>

                      {/* Line total + remove */}
                      <div className="text-right flex-shrink-0">
                        <p
                          className="font-black text-sm"
                          style={{ color: "#00ff88" }}
                        >
                          \u20b9
                          {(item.price * item.quantity).toLocaleString("en-IN")}
                        </p>
                        <button
                          type="button"
                          onClick={() => onRemove(item.id)}
                          className="text-xs mt-1 transition-colors"
                          style={{ color: "#a7b0b6" }}
                          onMouseEnter={(e) => {
                            (e.currentTarget as HTMLButtonElement).style.color =
                              "#ff4444";
                          }}
                          onMouseLeave={(e) => {
                            (e.currentTarget as HTMLButtonElement).style.color =
                              "#a7b0b6";
                          }}
                          data-ocid={`cart.delete_button.${idx + 1}`}
                        >
                          Remove
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Checkout footer */}
            {items.length > 0 && (
              <div
                className="px-6 py-5 flex-shrink-0"
                style={{ borderTop: "1px solid #00ff8822" }}
              >
                {/* Subtotal */}
                <div
                  className="flex justify-between items-center mb-5 pb-4"
                  style={{ borderBottom: "1px solid #00ff8815" }}
                >
                  <span
                    className="text-xs font-bold tracking-widest uppercase"
                    style={{ color: "#a7b0b6" }}
                  >
                    Subtotal
                  </span>
                  <span
                    className="font-black text-2xl"
                    style={{ color: "#00ff88" }}
                  >
                    \u20b9{subtotal.toLocaleString("en-IN")}
                  </span>
                </div>

                {/* Action buttons */}
                <div className="flex flex-col gap-3">
                  {/* PAY ONLINE */}
                  <motion.button
                    type="button"
                    onClick={() => alert("Online payment coming soon!")}
                    className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full text-sm font-black uppercase tracking-wider"
                    style={{
                      background: "#00ff88",
                      color: "#000",
                      boxShadow: "0 0 20px #00ff8840",
                    }}
                    whileHover={{
                      scale: 1.02,
                      boxShadow: "0 0 30px #00ff8860",
                    }}
                    whileTap={{ scale: 0.98 }}
                    data-ocid="cart.pay_online.primary_button"
                  >
                    <CreditCard size={16} />
                    PAY ONLINE
                  </motion.button>

                  {/* CASH ON DELIVERY */}
                  <motion.button
                    type="button"
                    onClick={() =>
                      alert(
                        "Cash on Delivery order placed! We'll contact you to confirm.",
                      )
                    }
                    className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full text-sm font-black uppercase tracking-wider transition-colors"
                    style={{
                      background: "transparent",
                      color: "#00ff88",
                      border: "2px solid #00ff88",
                    }}
                    whileHover={{ scale: 1.02, background: "#00ff8810" }}
                    whileTap={{ scale: 0.98 }}
                    data-ocid="cart.cod.secondary_button"
                  >
                    <Truck size={16} />
                    CASH ON DELIVERY
                  </motion.button>

                  {/* WHATSAPP ORDER */}
                  <motion.a
                    href={buildWhatsAppMessage()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3.5 rounded-full text-sm font-black uppercase tracking-wider"
                    style={{
                      background: "#0f1a12",
                      color: "#00ff88",
                      border: "1px solid #00ff8844",
                      boxShadow: "inset 0 0 20px #00ff8808",
                    }}
                    whileHover={{
                      scale: 1.02,
                      boxShadow: "0 0 20px #00ff8830, inset 0 0 20px #00ff8810",
                    }}
                    whileTap={{ scale: 0.98 }}
                    data-ocid="cart.whatsapp.button"
                  >
                    <SiWhatsapp size={16} />
                    WHATSAPP ORDER
                  </motion.a>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
