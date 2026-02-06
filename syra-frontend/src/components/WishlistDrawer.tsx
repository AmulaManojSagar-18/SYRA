import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, Heart, ShoppingBag } from "lucide-react";
import { SyraProduct } from "./SyraProductCard";

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: SyraProduct[];
  onRemoveItem: (id: number) => void;
  onAddToCart: (product: SyraProduct) => void;
}

const WishlistDrawer = ({
  isOpen,
  onClose,
  items,
  onRemoveItem,
  onAddToCart,
}: WishlistDrawerProps) => {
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

          {/* Drawer */}
          <motion.div
            className="fixed right-4 top-4 bottom-4 w-full max-w-sm z-50 glass-elevated rounded-3xl flex flex-col overflow-hidden"
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-foreground/10">
              <div className="flex items-center gap-2">
                <Heart size={18} className="text-foreground" />
                <h2 className="font-display text-base text-foreground">Wishlist</h2>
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

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-4 py-3">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="glass p-4 rounded-full mb-3">
                    <Heart size={32} className="text-foreground/30" />
                  </div>
                  <h3 className="text-foreground font-semibold text-sm mb-1">Your wishlist is empty</h3>
                  <p className="text-foreground/50 text-xs mb-4">
                    Save items you love for later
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
                              SYRA
                            </span>
                            <h4 className="text-foreground font-semibold text-xs truncate leading-tight">
                              {item.name}
                            </h4>
                          </div>
                          <button
                            onClick={() => onRemoveItem(item.id)}
                            className="p-1 text-foreground/40 hover:text-foreground transition-colors shrink-0"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>

                        <div className="flex items-center justify-between mt-2">
                          <span className="text-foreground font-bold text-xs">
                            ₹{item.price.toLocaleString('en-IN')}
                          </span>
                          <button
                            onClick={() => onAddToCart(item)}
                            className="flex items-center gap-1 glass px-2 py-1 rounded-full text-[10px] font-medium text-foreground hover:bg-foreground/10 transition-colors"
                          >
                            <ShoppingBag size={10} />
                            Add to Bag
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default WishlistDrawer;
