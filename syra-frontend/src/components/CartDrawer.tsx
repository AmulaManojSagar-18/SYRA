import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { Product } from "./ProductCard";

export interface CartItem extends Product {
  quantity: number;
  size?: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemoveItem: (id: number) => void;
}

const CartDrawer = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
}: CartDrawerProps) => {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 500 ? 0 : 25;
  const total = subtotal + shipping;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-background/40 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Drawer - Curvier & More Compact */}
          <motion.div
            className="fixed right-4 top-4 bottom-4 w-full max-w-sm z-50 glass-elevated rounded-3xl flex flex-col overflow-hidden"
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
          >
            {/* Header - Compact */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-foreground/10">
              <div className="flex items-center gap-2">
                <ShoppingBag size={18} className="text-foreground" />
                <h2 className="font-display text-base text-foreground">Your Bag</h2>
                <span className="glass text-[10px] px-2 py-0.5 rounded-full text-foreground/70">
                  {items.length}
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 text-foreground/70 hover:text-foreground transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Cart Items - Compact */}
            <div className="flex-1 overflow-y-auto px-4 py-3">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="glass p-4 rounded-full mb-3">
                    <ShoppingBag size={32} className="text-foreground/30" />
                  </div>
                  <h3 className="text-foreground font-semibold text-sm mb-1">Your bag is empty</h3>
                  <p className="text-foreground/50 text-xs mb-4">
                    Start shopping to add items
                  </p>
                  <button onClick={onClose} className="btn-solid rounded-full text-xs px-5 py-2">
                    Start Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 50 }}
                      className="glass rounded-2xl p-3 flex gap-3"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-20 object-cover rounded-xl"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between gap-1">
                          <div className="min-w-0">
                            <span className="text-foreground/50 text-[10px] font-mono-accent block">
                              {item.brand}
                            </span>
                            <h4 className="text-foreground font-semibold text-xs truncate leading-tight">
                              {item.name}
                            </h4>
                            {item.size && (
                              <span className="text-foreground/50 text-[10px]">
                                Size: {item.size}
                              </span>
                            )}
                          </div>
                          <button
                            onClick={() => onRemoveItem(item.id)}
                            className="p-1 text-foreground/40 hover:text-foreground transition-colors shrink-0"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>

                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center glass rounded-full">
                            <button
                              onClick={() => {
                                if (item.quantity === 1) {
                                  onRemoveItem(item.id);
                                } else {
                                  onUpdateQuantity(item.id, item.quantity - 1);
                                }
                              }}
                              className="p-1.5 text-foreground/60 hover:text-foreground transition-colors"
                            >
                              <Minus size={10} />
                            </button>
                            <span className="text-foreground text-xs font-medium w-5 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                              className="p-1.5 text-foreground/60 hover:text-foreground transition-colors"
                            >
                              <Plus size={10} />
                            </button>
                          </div>
                          <span className="text-foreground font-bold text-xs">
                            ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer - Compact */}
            {items.length > 0 && (
              <div className="px-4 py-4 border-t border-foreground/10 space-y-3">
                {/* Order Summary */}
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-foreground/70">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-foreground/70">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? "FREE" : `₹${shipping}`}</span>
                  </div>
                  {subtotal < 500 && (
                    <p className="text-[10px] text-foreground/50">
                      Add ₹{(500 - subtotal).toLocaleString('en-IN')} more for free shipping
                    </p>
                  )}
                  <div className="flex justify-between text-foreground font-bold text-sm pt-2 border-t border-foreground/10">
                    <span>Total</span>
                    <span>₹{total.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Payment Options */}
                <div className="glass rounded-xl p-2.5 text-center">
                  <p className="text-[10px] text-foreground/60">
                    or 4 interest-free payments of <span className="font-semibold">₹{Math.floor(total / 4).toLocaleString('en-IN')}</span>
                  </p>
                </div>

                <Link
                  to="/checkout"
                  onClick={onClose}
                  className="block w-full btn-solid rounded-2xl py-3 text-sm font-semibold text-center"
                >
                  Proceed to Checkout
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
