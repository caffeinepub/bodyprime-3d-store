import { Toaster } from "@/components/ui/sonner";
import { useRef, useState } from "react";
import AdminPanel from "./components/AdminPanel";
import CartPanel from "./components/CartPanel";
import FeaturedStacks from "./components/FeaturedStacks";
import FloatingCartButton from "./components/FloatingCartButton";
import Footer from "./components/Footer";
import Hero3D from "./components/Hero3D";
import LoginPanel from "./components/LoginPanel";
import Navbar from "./components/Navbar";
import ProductPage from "./components/ProductPage";
import ProductsSection from "./components/ProductsSection";

export type CartItem = {
  id: bigint;
  name: string;
  price: number;
  quantity: number;
  image?: string;
};

export type Product = {
  id: bigint;
  name: string;
  price: number;
  description: string;
  image?: string;
};

export type User = {
  email: string;
};

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const productsRef = useRef<HTMLDivElement>(null);

  const addToCart = (item: Omit<CartItem, "quantity">) => {
    setCartItems((prev) => {
      const existing = prev.find((ci) => ci.id === item.id);
      if (existing) {
        return prev.map((ci) =>
          ci.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci,
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (id: bigint, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((ci) =>
          ci.id === id ? { ...ci, quantity: ci.quantity + delta } : ci,
        )
        .filter((ci) => ci.quantity > 0),
    );
  };

  const removeFromCart = (id: bigint) => {
    setCartItems((prev) => prev.filter((ci) => ci.id !== id));
  };

  const scrollToProducts = () => {
    productsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const cartCount = cartItems.reduce((sum, ci) => sum + ci.quantity, 0);

  if (selectedProduct) {
    return (
      <div
        className="min-h-screen"
        style={{ background: "#0a0a0a", color: "#f2f5f7" }}
      >
        <ProductPage
          product={selectedProduct}
          onBack={() => setSelectedProduct(null)}
          onAddToCart={(p) => {
            addToCart({ id: p.id, name: p.name, price: p.price });
            setSelectedProduct(null);
            setCartOpen(true);
          }}
        />
        <CartPanel
          isOpen={cartOpen}
          onClose={() => setCartOpen(false)}
          items={cartItems}
          onUpdateQuantity={updateQuantity}
          onRemove={removeFromCart}
        />
        <FloatingCartButton
          cartCount={cartCount}
          onClick={() => setCartOpen(true)}
        />
        <Toaster />
      </div>
    );
  }

  return (
    <div
      className="min-h-screen"
      style={{ background: "#0a0a0a", color: "#f2f5f7" }}
    >
      <Navbar
        cartCount={cartCount}
        onCartOpen={() => setCartOpen(true)}
        onLoginOpen={() => setLoginOpen(true)}
        onAdminOpen={() => setAdminOpen(true)}
        onScrollToProducts={scrollToProducts}
        user={user}
      />
      <Hero3D onScrollToProducts={scrollToProducts} />
      <div ref={productsRef}>
        <ProductsSection
          addToCart={addToCart}
          onViewProduct={setSelectedProduct}
        />
      </div>
      <FeaturedStacks addToCart={addToCart} />
      <Footer />

      <CartPanel
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
      />
      <LoginPanel
        isOpen={loginOpen}
        onClose={() => setLoginOpen(false)}
        user={user}
        onLogin={setUser}
        onLogout={() => setUser(null)}
      />
      <AdminPanel isOpen={adminOpen} onClose={() => setAdminOpen(false)} />
      <FloatingCartButton
        cartCount={cartCount}
        onClick={() => setCartOpen(true)}
      />
      <Toaster />
    </div>
  );
}
