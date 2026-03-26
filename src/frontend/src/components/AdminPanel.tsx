import { Loader2, Lock, Package, Plus, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useAddProduct, useListProducts } from "../hooks/useQueries";

const ADMIN_PASSWORD = "admin123";

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdminPanel({ isOpen, onClose }: AdminPanelProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newDesc, setNewDesc] = useState("");

  const { data: products, isLoading } = useListProducts();
  const addProduct = useAddProduct();

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setPasswordError("");
    } else {
      setPasswordError("Incorrect password. Try: admin123");
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newPrice || !newDesc) return;
    try {
      await addProduct.mutateAsync({
        name: newName,
        price: BigInt(Math.round(Number(newPrice))),
        description: newDesc,
      });
      toast.success("Product added successfully!");
      setNewName("");
      setNewPrice("");
      setNewDesc("");
    } catch {
      toast.error("Failed to add product");
    }
  };

  const handleClose = () => {
    setIsAuthenticated(false);
    setPasswordInput("");
    setPasswordError("");
    onClose();
  };

  const inputStyle = {
    background: "#0f1416",
    border: "1px solid #00ff8833",
    color: "#f2f5f7",
    borderRadius: "8px",
    padding: "10px 14px",
    width: "100%",
    fontSize: "14px",
    outline: "none",
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-40"
            style={{
              background: "rgba(0,0,0,0.8)",
              backdropFilter: "blur(6px)",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              className="w-full max-w-lg rounded-2xl overflow-hidden max-h-[90vh] flex flex-col"
              style={{
                background: "#0a0a0a",
                border: "1px solid #00ff8844",
                boxShadow: "0 0 60px #00ff8822",
              }}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 260 }}
              data-ocid="admin.dialog"
            >
              {/* Header */}
              <div
                className="flex items-center justify-between px-6 py-5 flex-shrink-0"
                style={{ borderBottom: "1px solid #00ff8822" }}
              >
                <h2 className="font-black uppercase tracking-widest text-white text-sm">
                  ADMIN PANEL
                </h2>
                <button
                  type="button"
                  onClick={handleClose}
                  style={{ color: "#a7b0b6" }}
                  data-ocid="admin.close_button"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="overflow-y-auto flex-1 p-6">
                {!isAuthenticated ? (
                  <form
                    onSubmit={handlePasswordSubmit}
                    className="flex flex-col gap-4 max-w-xs mx-auto py-8"
                  >
                    <div className="text-center mb-4">
                      <Lock
                        size={40}
                        color="#00ff88"
                        className="mx-auto mb-3"
                      />
                      <p className="font-bold text-white">
                        Admin Access Required
                      </p>
                      <p className="text-xs mt-1" style={{ color: "#a7b0b6" }}>
                        Enter the admin password to continue
                      </p>
                    </div>
                    <input
                      type="password"
                      placeholder="Admin password"
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      style={inputStyle}
                      data-ocid="admin.password.input"
                    />
                    {passwordError && (
                      <p
                        className="text-xs"
                        style={{ color: "#ff4444" }}
                        data-ocid="admin.password.error_state"
                      >
                        {passwordError}
                      </p>
                    )}
                    <motion.button
                      type="submit"
                      className="btn-green w-full py-3 text-sm"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      data-ocid="admin.password.submit_button"
                    >
                      UNLOCK
                    </motion.button>
                  </form>
                ) : (
                  <div className="flex flex-col gap-8">
                    <div>
                      <h3
                        className="font-black uppercase text-sm tracking-widest mb-4"
                        style={{ color: "#00ff88" }}
                      >
                        ADD NEW PRODUCT
                      </h3>
                      <form
                        onSubmit={handleAddProduct}
                        className="flex flex-col gap-3"
                      >
                        <input
                          type="text"
                          placeholder="Product name (e.g. MASS GAINER)"
                          value={newName}
                          onChange={(e) => setNewName(e.target.value)}
                          style={inputStyle}
                          data-ocid="admin.product_name.input"
                        />
                        <input
                          type="number"
                          placeholder="Price in \u20b9 (e.g. 1499)"
                          value={newPrice}
                          onChange={(e) => setNewPrice(e.target.value)}
                          style={inputStyle}
                          data-ocid="admin.product_price.input"
                        />
                        <textarea
                          placeholder="Product description"
                          value={newDesc}
                          onChange={(e) => setNewDesc(e.target.value)}
                          rows={3}
                          style={{ ...inputStyle, resize: "vertical" }}
                          data-ocid="admin.product_description.textarea"
                        />
                        <motion.button
                          type="submit"
                          className="btn-green flex items-center justify-center gap-2 py-3 text-sm"
                          disabled={addProduct.isPending}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          data-ocid="admin.add_product.submit_button"
                        >
                          {addProduct.isPending ? (
                            <Loader2 size={16} className="animate-spin" />
                          ) : (
                            <Plus size={16} />
                          )}
                          {addProduct.isPending ? "ADDING..." : "ADD PRODUCT"}
                        </motion.button>
                      </form>
                    </div>

                    <div>
                      <h3
                        className="font-black uppercase text-sm tracking-widest mb-4"
                        style={{ color: "#00ff88" }}
                      >
                        CURRENT PRODUCTS
                      </h3>
                      {isLoading ? (
                        <div
                          className="flex justify-center py-8"
                          data-ocid="admin.products.loading_state"
                        >
                          <div
                            className="w-6 h-6 rounded-full border-2 animate-spin"
                            style={{
                              borderColor: "#00ff8822",
                              borderTopColor: "#00ff88",
                            }}
                          />
                        </div>
                      ) : products && products.length > 0 ? (
                        <div
                          className="flex flex-col gap-2"
                          data-ocid="admin.products.list"
                        >
                          {products.map((p, idx) => (
                            <div
                              key={p.id.toString()}
                              className="flex items-center justify-between p-3 rounded-lg"
                              style={{
                                background: "#0f1416",
                                border: "1px solid #00ff8822",
                              }}
                              data-ocid={`admin.product.item.${idx + 1}`}
                            >
                              <div className="flex items-center gap-3">
                                <Package size={16} color="#00ff88" />
                                <div>
                                  <p className="font-bold text-sm text-white">
                                    {p.name}
                                  </p>
                                  <p
                                    className="text-xs"
                                    style={{ color: "#a7b0b6" }}
                                  >
                                    {p.description}
                                  </p>
                                </div>
                              </div>
                              <span
                                className="font-black text-sm"
                                style={{ color: "#00ff88" }}
                              >
                                \u20b9{Number(p.price).toLocaleString("en-IN")}
                              </span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p
                          className="text-sm text-center py-6"
                          style={{ color: "#a7b0b6" }}
                          data-ocid="admin.products.empty_state"
                        >
                          No products in backend yet. Add your first product
                          above.
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
