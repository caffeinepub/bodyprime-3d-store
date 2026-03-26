import { motion } from "motion/react";
import type { CartItem, Product } from "../App";
import { useListProducts } from "../hooks/useQueries";
import ProductCard from "./ProductCard";

const FALLBACK_PRODUCTS = [
  {
    id: 1n,
    name: "ISO PRO WHEY",
    description:
      "25g protein per serving. Zero sugar, ultra-filtered for maximum absorption.",
    price: 1999,
    image: "/assets/generated/whey-protein.dim_400x400.png",
  },
  {
    id: 2n,
    name: "PUMP ADVANCE",
    description:
      "Explosive energy & laser focus. Enhanced with Beta-Alanine & L-Citrulline.",
    price: 1499,
    image: "/assets/generated/pre-workout.dim_400x400.png",
  },
  {
    id: 3n,
    name: "CREATINE MONO",
    description:
      "Pure creatine monohydrate. Clinically dosed for strength & power output.",
    price: 999,
    image: "/assets/generated/creatine.dim_400x400.png",
  },
  {
    id: 4n,
    name: "BCAA RECOVERY",
    description:
      "2:1:1 BCAA ratio with electrolytes. Accelerate recovery and reduce soreness.",
    price: 1299,
    image: "/assets/generated/bcaa.dim_400x400.png",
  },
];

interface ProductsSectionProps {
  addToCart: (item: Omit<CartItem, "quantity">) => void;
  onViewProduct: (product: Product) => void;
}

export default function ProductsSection({
  addToCart,
  onViewProduct,
}: ProductsSectionProps) {
  const { data: backendProducts, isLoading } = useListProducts();

  const products =
    backendProducts && backendProducts.length > 0
      ? backendProducts.map((p) => ({
          id: p.id,
          name: p.name,
          description: p.description,
          price: Number(p.price),
          image: undefined as string | undefined,
        }))
      : FALLBACK_PRODUCTS;

  return (
    <section
      id="products"
      className="py-24 px-4 sm:px-6"
      style={{
        background: "linear-gradient(180deg, #000 0%, #07161b 50%, #000 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="flex items-end justify-between mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p
              className="text-xs font-bold tracking-widest mb-2"
              style={{ color: "#00ff88" }}
            >
              — PERFORMANCE LINE
            </p>
            <h2
              className="font-black uppercase text-white"
              style={{
                fontSize: "clamp(1.8rem, 4vw, 3rem)",
                letterSpacing: "0.05em",
              }}
            >
              BEST SELLERS
            </h2>
          </motion.div>
          <motion.div
            className="hidden sm:flex items-center gap-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <span
              className="text-xs tracking-widest"
              style={{ color: "#a7b0b6" }}
            >
              VIEW ALL
            </span>
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ border: "1px solid #00ff8855", color: "#00ff88" }}
            >
              →
            </div>
          </motion.div>
        </div>

        {/* Loading state */}
        {isLoading && (
          <div
            className="flex justify-center py-12"
            data-ocid="products.loading_state"
          >
            <div
              className="w-8 h-8 rounded-full border-2 animate-spin"
              style={{ borderColor: "#00ff8822", borderTopColor: "#00ff88" }}
            />
          </div>
        )}

        {/* Product grid */}
        {!isLoading && (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            data-ocid="products.list"
          >
            {products.map((product, i) => (
              <ProductCard
                key={product.id.toString()}
                id={product.id}
                name={product.name}
                description={product.description}
                price={product.price}
                image={product.image}
                index={i}
                addToCart={addToCart}
                onViewProduct={onViewProduct}
              />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!isLoading && products.length === 0 && (
          <div className="text-center py-16" data-ocid="products.empty_state">
            <p style={{ color: "#a7b0b6" }}>
              No products found. Add some from the Admin panel.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
