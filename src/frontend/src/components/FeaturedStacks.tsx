import { Shield, TrendingUp, Zap } from "lucide-react";
import { motion } from "motion/react";
import type { CartItem } from "../App";

const STACKS = [
  {
    id: 100n,
    name: "STRENGTH STACK",
    items: ["ISO PRO WHEY", "CREATINE MONO"],
    price: 2799,
    saving: 199,
    icon: <TrendingUp size={20} color="#00ff88" />,
    description:
      "Build raw strength and pack on lean muscle mass with this proven combo.",
  },
  {
    id: 101n,
    name: "PERFORMANCE STACK",
    items: ["PUMP ADVANCE", "BCAA RECOVERY"],
    price: 2599,
    saving: 199,
    icon: <Zap size={20} color="#00ff88" />,
    description:
      "Maximize training intensity and recover faster between sessions.",
  },
];

interface FeaturedStacksProps {
  addToCart: (item: Omit<CartItem, "quantity">) => void;
}

export default function FeaturedStacks({ addToCart }: FeaturedStacksProps) {
  return (
    <section className="py-24 px-4 sm:px-6" style={{ background: "#0a0a0a" }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p
            className="text-xs font-bold tracking-widest mb-2"
            style={{ color: "#00ff88" }}
          >
            — CURATED COMBOS
          </p>
          <h2
            className="font-black uppercase text-white"
            style={{
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              letterSpacing: "0.05em",
            }}
          >
            FEATURED STACKS
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Stack cards */}
          {STACKS.map((stack, i) => (
            <motion.div
              key={stack.id.toString()}
              className="card-dark p-6 flex flex-col gap-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              viewport={{ once: true }}
              data-ocid={`stacks.item.${i + 1}`}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{
                    background: "#00ff8811",
                    border: "1px solid #00ff8833",
                  }}
                >
                  {stack.icon}
                </div>
                <div>
                  <h3 className="font-black text-sm uppercase tracking-widest text-white">
                    {stack.name}
                  </h3>
                  <p className="text-xs" style={{ color: "#a7b0b6" }}>
                    {stack.items.join(" + ")}
                  </p>
                </div>
              </div>
              <p className="text-sm" style={{ color: "#a7b0b6" }}>
                {stack.description}
              </p>
              <div
                className="p-3 rounded-lg text-xs"
                style={{
                  background: "#00ff8808",
                  border: "1px solid #00ff8822",
                }}
              >
                <span style={{ color: "#00ff88" }}>✓ SAVE ₹{stack.saving}</span>{" "}
                <span style={{ color: "#a7b0b6" }}>with this bundle</span>
              </div>
              <div className="flex items-center justify-between mt-auto">
                <div>
                  <span className="font-black text-xl text-white">
                    ₹{stack.price}
                  </span>
                  <span
                    className="text-xs ml-2 line-through"
                    style={{ color: "#a7b0b6" }}
                  >
                    ₹{stack.price + stack.saving}
                  </span>
                </div>
                <motion.button
                  onClick={() =>
                    addToCart({
                      id: stack.id,
                      name: stack.name,
                      price: stack.price,
                    })
                  }
                  className="btn-green px-4 py-2 text-xs"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  data-ocid={`stacks.add_to_cart.button.${i + 1}`}
                >
                  ADD STACK
                </motion.button>
              </div>
            </motion.div>
          ))}

          {/* Promo card */}
          <motion.div
            className="lg:col-span-1 rounded-xl overflow-hidden relative"
            style={{
              background:
                "linear-gradient(135deg, #0a1a0a 0%, #071a0f 50%, #0a2a10 100%)",
              border: "1px solid #00ff8844",
              minHeight: "280px",
            }}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            data-ocid="stacks.promo.card"
          >
            <div className="p-6 h-full flex flex-col justify-between relative z-10">
              <div>
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
                  style={{
                    background: "#00ff8822",
                    border: "1px solid #00ff8855",
                  }}
                >
                  <Shield size={24} color="#00ff88" />
                </div>
                <h3 className="font-black uppercase text-2xl text-white leading-tight mb-2">
                  ULTIMATE
                  <br />
                  <span style={{ color: "#00ff88" }}>PRIME</span>
                  <br />
                  BUNDLE
                </h3>
                <p className="text-sm" style={{ color: "#a7b0b6" }}>
                  All 4 products for the complete athlete. Maximum results
                  guaranteed.
                </p>
              </div>
              <div>
                <div className="font-black text-3xl text-white mb-3">
                  ₹5,499{" "}
                  <span
                    className="text-sm line-through"
                    style={{ color: "#a7b0b6" }}
                  >
                    ₹6,796
                  </span>
                </div>
                <motion.button
                  onClick={() =>
                    addToCart({
                      id: 200n,
                      name: "ULTIMATE PRIME BUNDLE",
                      price: 5499,
                    })
                  }
                  className="btn-green w-full py-3 text-sm"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  data-ocid="stacks.bundle.primary_button"
                >
                  GET THE BUNDLE
                </motion.button>
              </div>
            </div>
            {/* BG glow */}
            <div
              className="absolute bottom-0 right-0 w-32 h-32 rounded-full opacity-20"
              style={{
                background:
                  "radial-gradient(circle, #00ff88 0%, transparent 70%)",
                filter: "blur(20px)",
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
