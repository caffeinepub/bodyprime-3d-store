import { Search, ShoppingCart, User, Zap } from "lucide-react";
import { motion } from "motion/react";
import type { User as UserType } from "../App";

interface NavbarProps {
  cartCount: number;
  onCartOpen: () => void;
  onLoginOpen: () => void;
  onAdminOpen: () => void;
  onScrollToProducts: () => void;
  user: UserType | null;
}

export default function Navbar({
  cartCount,
  onCartOpen,
  onLoginOpen,
  onAdminOpen,
  onScrollToProducts,
  user,
}: NavbarProps) {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background:
          "linear-gradient(180deg, rgba(0,0,0,0.95) 0%, rgba(7,22,27,0.9) 100%)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid #00ff8822",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center font-black text-sm"
              style={{ background: "#00ff88", color: "#000" }}
            >
              BP
            </div>
            <div className="hidden sm:block">
              <span
                style={{ color: "#00ff88" }}
                className="font-black text-sm tracking-widest"
              >
                BODYPRIME
              </span>
              <span className="text-white font-black text-sm tracking-widest">
                {" "}
                NUTRITION
              </span>
            </div>
          </div>

          {/* Nav links */}
          <nav className="hidden md:flex items-center gap-8">
            {[
              {
                label: "HOME",
                action: () => window.scrollTo({ top: 0, behavior: "smooth" }),
              },
              { label: "PRODUCTS", action: onScrollToProducts },
              { label: "LOGIN", action: onLoginOpen },
              { label: "ADMIN", action: onAdminOpen },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.action}
                className="text-xs font-semibold tracking-widest transition-all duration-200 nav-link-hover"
                style={{ color: "#a7b0b6" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#00ff88";
                  e.currentTarget.style.textShadow = "0 0 10px #00ff88";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#a7b0b6";
                  e.currentTarget.style.textShadow = "none";
                }}
                data-ocid={`nav.${item.label.toLowerCase()}.link`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="p-2 rounded-full transition-colors hidden sm:flex"
              style={{ color: "#a7b0b6" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#00ff88";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#a7b0b6";
              }}
              data-ocid="nav.search_input"
            >
              <Search size={18} />
            </button>
            <button
              type="button"
              onClick={onLoginOpen}
              className="p-2 rounded-full transition-colors hidden sm:flex items-center gap-1"
              style={{ color: user ? "#00ff88" : "#a7b0b6" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#00ff88";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = user ? "#00ff88" : "#a7b0b6";
              }}
              data-ocid="nav.login.button"
            >
              <User size={18} />
              {user && (
                <span className="text-xs font-medium">
                  {user.email.split("@")[0]}
                </span>
              )}
            </button>

            <motion.button
              type="button"
              onClick={onScrollToProducts}
              className="btn-green hidden sm:flex items-center gap-1 px-4 py-2 text-xs"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              data-ocid="nav.shop_now.button"
            >
              <Zap size={12} />
              SHOP NOW
            </motion.button>

            <button
              type="button"
              onClick={onCartOpen}
              className="relative p-2 rounded-full transition-all"
              style={{ color: "#a7b0b6" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#00ff88";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#a7b0b6";
              }}
              data-ocid="nav.cart.button"
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-xs font-bold flex items-center justify-center"
                  style={{ background: "#00ff88", color: "#000" }}
                >
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
