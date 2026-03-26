import { Eye, ShoppingCart, Star } from "lucide-react";
import { motion } from "motion/react";
import type { CartItem, Product } from "../App";

interface ProductCardProps {
  id: bigint;
  name: string;
  description: string;
  price: number;
  image?: string;
  index: number;
  addToCart: (item: Omit<CartItem, "quantity">) => void;
  onViewProduct?: (product: Product) => void;
}

export default function ProductCard({
  id,
  name,
  description,
  price,
  image,
  index,
  addToCart,
  onViewProduct,
}: ProductCardProps) {
  return (
    <motion.div
      className="card-dark flex flex-col overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      data-ocid={`products.item.${index + 1}`}
    >
      {/* Product image */}
      <div
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #0a1a1a 0%, #0f1416 50%, #071010 100%)",
          minHeight: "200px",
        }}
      >
        {image ? (
          <img src={image} alt={name} className="w-full h-48 object-cover" />
        ) : (
          <div className="w-full h-48 flex items-center justify-center">
            <div
              className="w-20 h-28 rounded-xl flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #0f2a1a, #1a3a2a)",
                border: "2px solid #00ff8844",
                boxShadow: "0 0 20px #00ff8822",
              }}
            >
              <span
                className="font-black text-2xl"
                style={{ color: "#00ff88", textShadow: "0 0 15px #00ff88" }}
              >
                BP
              </span>
            </div>
          </div>
        )}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, transparent 60%, #0f1416 100%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        {/* Star rating */}
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star key={star} size={12} fill="#F5C542" color="#F5C542" />
          ))}
          <span className="text-xs ml-1" style={{ color: "#a7b0b6" }}>
            (128)
          </span>
        </div>

        <div>
          <h3 className="font-black uppercase text-sm tracking-wider text-white mb-1">
            {name}
          </h3>
          <p className="text-xs leading-relaxed" style={{ color: "#a7b0b6" }}>
            {description}
          </p>
        </div>

        <div className="flex items-center justify-between mt-auto pt-2">
          <span className="font-black text-lg text-white">
            \u20b9{price.toLocaleString("en-IN")}
          </span>
          <motion.button
            type="button"
            onClick={() => addToCart({ id, name, price })}
            className="btn-green flex items-center gap-1 px-4 py-2 text-xs"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            data-ocid={`products.add_to_cart.button.${index + 1}`}
          >
            <ShoppingCart size={12} />
            ADD TO CART
          </motion.button>
        </div>

        {/* VIEW DETAILS secondary button */}
        {onViewProduct && (
          <motion.button
            type="button"
            onClick={() => onViewProduct({ id, name, price, description })}
            className="flex items-center justify-center gap-2 w-full py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors"
            style={{
              border: "1px solid #00ff8840",
              color: "#00ff88",
              background: "transparent",
            }}
            whileHover={{ background: "#00ff8810", borderColor: "#00ff88" }}
            whileTap={{ scale: 0.97 }}
            data-ocid={`products.view_details.button.${index + 1}`}
          >
            <Eye size={12} />
            VIEW DETAILS
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
