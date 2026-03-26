import {
  Environment,
  MeshDistortMaterial,
  OrbitControls,
} from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { ArrowLeft, Check, Minus, Plus } from "lucide-react";
import { ShoppingCart } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { SiWhatsapp } from "react-icons/si";
import type { Product } from "../App";

const BENEFITS: Record<string, string[]> = {
  default: [
    "Superior bioavailability & absorption",
    "Clinically dosed key ingredients",
    "Zero artificial fillers",
    "Banned-substance tested",
  ],
  whey: [
    "25g of fast-absorbing whey protein per serving",
    "All 9 essential amino acids included",
    "Only 2g sugar — zero junk calories",
    "Supports muscle repair within 30 minutes",
  ],
  pre: [
    "Explosive energy surge without the crash",
    "Enhanced focus with L-Tyrosine & Caffeine",
    "Skin-splitting pumps via L-Citrulline",
    "Beta-Alanine for endurance & performance",
  ],
  creatine: [
    "Pure pharmaceutical-grade creatine monohydrate",
    "Clinically proven 5g daily dosage",
    "Increases strength and peak power output",
    "Supports rapid ATP regeneration",
  ],
  bcaa: [
    "Optimal 2:1:1 leucine-isoleucine-valine ratio",
    "Electrolytes for superior hydration",
    "Reduces muscle soreness post-workout",
    "Stimulant-free — perfect for any time of day",
  ],
};

function getBenefits(name: string) {
  const lower = name.toLowerCase();
  if (
    lower.includes("whey") ||
    lower.includes("iso") ||
    lower.includes("protein")
  )
    return BENEFITS.whey;
  if (
    lower.includes("pre") ||
    lower.includes("pump") ||
    lower.includes("energy")
  )
    return BENEFITS.pre;
  if (lower.includes("creatine")) return BENEFITS.creatine;
  if (
    lower.includes("bcaa") ||
    lower.includes("amino") ||
    lower.includes("recover")
  )
    return BENEFITS.bcaa;
  return BENEFITS.default;
}

function GlowTorusKnot() {
  return (
    <>
      <ambientLight intensity={0.1} />
      <pointLight position={[3, 3, 3]} intensity={2} color="#00ff88" />
      <pointLight position={[-3, -2, -2]} intensity={1} color="#00aa55" />
      <spotLight
        position={[0, 5, 5]}
        angle={0.4}
        penumbra={1}
        intensity={3}
        color="#00ff88"
      />
      <mesh rotation={[0.4, 0, 0]}>
        <torusKnotGeometry args={[1.2, 0.35, 200, 20, 2, 3]} />
        <MeshDistortMaterial
          color="#00ff88"
          emissive="#003322"
          emissiveIntensity={0.6}
          metalness={0.8}
          roughness={0.15}
          distort={0.15}
          speed={1.5}
        />
      </mesh>
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={1.8}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={(2 * Math.PI) / 3}
      />
      <Environment preset="night" />
    </>
  );
}

interface ProductPageProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product) => void;
}

export default function ProductPage({
  product,
  onBack,
  onAddToCart,
}: ProductPageProps) {
  const [qty, setQty] = useState(1);
  const benefits = getBenefits(product.name);

  const buildWhatsAppMessage = () => {
    const msg = [
      `Hello! I'd like to order from BodyPrime Nutrition:`,
      "",
      `\u2022 ${product.name} x${qty} = \u20b9${(product.price * qty).toLocaleString("en-IN")}`,
      "",
      `*Total: \u20b9${(product.price * qty).toLocaleString("en-IN")}*`,
      "",
      "Please confirm my order. Thank you!",
    ].join("\n");
    return `https://wa.me/919999999999?text=${encodeURIComponent(msg)}`;
  };

  return (
    <motion.div
      className="min-h-screen"
      style={{ background: "#0a0a0a" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      data-ocid="product.page"
    >
      {/* Top bar */}
      <div
        className="flex items-center px-6 py-5"
        style={{
          borderBottom: "1px solid #00ff8818",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <motion.button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 font-bold text-sm uppercase tracking-wider transition-colors"
          style={{ color: "#00ff88" }}
          whileHover={{ x: -4 }}
          whileTap={{ scale: 0.95 }}
          data-ocid="product.back.button"
        >
          <ArrowLeft size={16} />
          Back to Products
        </motion.button>
      </div>

      {/* Main content */}
      <div
        className="px-6 py-12"
        style={{ maxWidth: "1200px", margin: "0 auto" }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: 3D Visual */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div
              className="rounded-2xl overflow-hidden relative"
              style={{
                height: "480px",
                background:
                  "linear-gradient(135deg, #060f09 0%, #0a1a10 50%, #060e07 100%)",
                border: "1px solid #00ff8830",
                boxShadow: "0 0 60px #00ff8818, inset 0 0 40px #00ff8808",
              }}
            >
              <Canvas camera={{ position: [0, 0, 4.5], fov: 50 }}>
                <GlowTorusKnot />
              </Canvas>

              {/* Glow overlay */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse at center, transparent 40%, #00ff8808 100%)",
                }}
              />

              {/* Badge */}
              <div
                className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest"
                style={{
                  background: "#00ff8820",
                  color: "#00ff88",
                  border: "1px solid #00ff8840",
                  backdropFilter: "blur(8px)",
                }}
              >
                PREMIUM
              </div>
            </div>

            {/* Ambient glow */}
            <div
              className="absolute -inset-4 rounded-3xl pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at center, #00ff8808 0%, transparent 70%)",
                zIndex: -1,
              }}
            />
          </motion.div>

          {/* Right: Product Details */}
          <motion.div
            className="flex flex-col gap-6"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Category tag */}
            <div
              className="inline-flex items-center gap-2 w-fit px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest"
              style={{
                background: "#00ff8815",
                color: "#00ff88",
                border: "1px solid #00ff8830",
              }}
            >
              BODYPRIME NUTRITION
            </div>

            {/* Name */}
            <h1
              className="font-black uppercase text-white leading-none"
              style={{
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                letterSpacing: "0.04em",
                textShadow: "0 0 40px #00ff8820",
              }}
            >
              {product.name}
            </h1>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span
                className="font-black"
                style={{
                  fontSize: "clamp(2rem, 4vw, 2.8rem)",
                  color: "#00ff88",
                  textShadow: "0 0 20px #00ff8850",
                }}
              >
                \u20b9{product.price.toLocaleString("en-IN")}
              </span>
              <span className="text-sm" style={{ color: "#a7b0b6" }}>
                / pack
              </span>
            </div>

            {/* Description */}
            <p
              className="text-base leading-relaxed"
              style={{
                color: "#8a9299",
                borderLeft: "2px solid #00ff8830",
                paddingLeft: "12px",
              }}
            >
              {product.description}
            </p>

            {/* Key Benefits */}
            <div
              className="rounded-xl p-5"
              style={{
                background: "#0a1410",
                border: "1px solid #00ff8820",
              }}
            >
              <p
                className="text-xs font-black uppercase tracking-widest mb-4"
                style={{ color: "#00ff88" }}
              >
                Key Benefits
              </p>
              <ul className="flex flex-col gap-2.5">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <span
                      className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{
                        background: "#00ff8820",
                        border: "1px solid #00ff8840",
                      }}
                    >
                      <Check size={9} color="#00ff88" strokeWidth={3} />
                    </span>
                    <span className="text-sm" style={{ color: "#c8d4cc" }}>
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quantity + Add to Cart */}
            <div className="flex flex-col gap-4">
              {/* Qty stepper */}
              <div className="flex items-center gap-4">
                <span
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: "#a7b0b6" }}
                >
                  Quantity
                </span>
                <div
                  className="flex items-center gap-3 px-4 py-2 rounded-full"
                  style={{
                    border: "1px solid #00ff8830",
                    background: "#0f1a12",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="w-7 h-7 rounded-full flex items-center justify-center transition-colors"
                    style={{ color: "#00ff88" }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background =
                        "#00ff8820";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background =
                        "transparent";
                    }}
                    aria-label="Decrease quantity"
                    data-ocid="product.qty_minus.button"
                  >
                    <Minus size={13} />
                  </button>
                  <span
                    className="font-black text-lg text-white w-6 text-center"
                    data-ocid="product.qty.panel"
                  >
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    className="w-7 h-7 rounded-full flex items-center justify-center transition-colors"
                    style={{ color: "#00ff88" }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background =
                        "#00ff8820";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background =
                        "transparent";
                    }}
                    aria-label="Increase quantity"
                    data-ocid="product.qty_plus.button"
                  >
                    <Plus size={13} />
                  </button>
                </div>
                <span
                  className="text-sm font-bold"
                  style={{ color: "#a7b0b6" }}
                >
                  = \u20b9{(product.price * qty).toLocaleString("en-IN")}
                </span>
              </div>

              {/* ADD TO CART */}
              <motion.button
                type="button"
                onClick={() => onAddToCart({ ...product })}
                className="flex items-center justify-center gap-3 w-full py-4 rounded-full font-black text-sm uppercase tracking-wider"
                style={{
                  background: "#00ff88",
                  color: "#000",
                  boxShadow: "0 0 30px #00ff8840",
                }}
                whileHover={{ scale: 1.02, boxShadow: "0 0 50px #00ff8860" }}
                whileTap={{ scale: 0.97 }}
                data-ocid="product.add_to_cart.primary_button"
              >
                <ShoppingCart size={18} />
                ADD TO CART — \u20b9
                {(product.price * qty).toLocaleString("en-IN")}
              </motion.button>

              {/* WHATSAPP ORDER */}
              <motion.a
                href={buildWhatsAppMessage()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full py-4 rounded-full font-black text-sm uppercase tracking-wider"
                style={{
                  background: "transparent",
                  color: "#00ff88",
                  border: "2px solid #00ff8844",
                }}
                whileHover={{
                  scale: 1.02,
                  borderColor: "#00ff88",
                  boxShadow: "0 0 20px #00ff8820",
                }}
                whileTap={{ scale: 0.97 }}
                data-ocid="product.whatsapp.button"
              >
                <SiWhatsapp size={18} />
                WHATSAPP ORDER
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
