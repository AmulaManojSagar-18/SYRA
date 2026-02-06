import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Heart, Eye, Maximize2 } from "lucide-react";
import { useWishlist } from "@/contexts/WishlistContext";

export interface SyraProduct {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  imageHover?: string;
  badge?: string;
  categoryLabel?: string;
  color?: string;
  sizes?: string[];
  description?: string;
  details?: {
    fabric?: string;
    gsm?: string;
    fit?: string;
  };
  sizeAndFit?: string;
  compositionCare?: string;
  deliveryReturns?: string;
  coins?: number;
  isNew?: boolean;
  collection?: string;
  brand?: string;
}

interface SyraProductCardProps {
  product: SyraProduct;
  onClick: (product: SyraProduct) => void;
  onQuickAdd: (product: SyraProduct, size?: string) => void;
  onWishlist?: (product: SyraProduct) => void;
  index?: number;
}

const SyraProductCard = ({ product, onClick, onQuickAdd, index = 0 }: SyraProductCardProps) => {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const isWishlisted = isInWishlist(product.id);
  const [isHovered, setIsHovered] = useState(false);
  const [showSizeSelector, setShowSizeSelector] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const sizes = product.sizes || ["XS", "S", "M", "L", "XL"];
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (showSizeSelector && selectedSize) {
      onQuickAdd(product, selectedSize);
      setShowSizeSelector(false);
      setSelectedSize(null);
    } else {
      setShowSizeSelector(true);
    }
  };

  const handleSizeSelect = (e: React.MouseEvent, size: string) => {
    e.stopPropagation();
    setSelectedSize(size);
    onQuickAdd(product, size);
    setShowSizeSelector(false);
    setSelectedSize(null);
  };

  const handleViewProduct = (e: React.MouseEvent) => {
    e.stopPropagation();
    onClick(product);
  };

  return (
    <motion.div
      className="group relative"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      viewport={{ once: true }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setShowSizeSelector(false);
      }}
    >
      {/* Card Container with SYRA glass styling */}
      <div
        className="relative overflow-hidden rounded-2xl glass border border-foreground/10 
                   transition-all duration-500 hover:border-foreground/20 
                   hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] cursor-pointer"
        onClick={() => onClick(product)}
      >
        {/* Image Container - 3:4 Aspect Ratio with better fitting */}
        <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-b from-foreground/5 to-foreground/10">
          {/* Loading skeleton */}
          {!imageLoaded && !imageError && (
            <div className="absolute inset-0 bg-foreground/10 animate-pulse" />
          )}

          {/* Main Image */}
          <motion.img
            src={product.image}
            alt={product.name}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            className={`w-full h-full object-contain transition-all duration-700 
                       ${imageLoaded ? 'opacity-100' : 'opacity-0'}
                       ${isHovered ? 'scale-105' : 'scale-100'}`}
            style={{ objectPosition: 'center center' }}
          />

          {/* Hover overlay image (if available) */}
          {product.imageHover && isHovered && (
            <motion.img
              src={product.imageHover}
              alt={`${product.name} alt view`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 w-full h-full object-cover"
              style={{ objectPosition: 'center top' }}
            />
          )}

          {/* Error placeholder */}
          {imageError && (
            <div className="absolute inset-0 flex items-center justify-center bg-foreground/10">
              <span className="text-foreground/30 text-sm">Image unavailable</span>
            </div>
          )}

          {/* Badge */}
          {(product.badge || product.isNew || discount > 0) && (
            <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
              {product.badge && (
                <div className="glass-elevated px-3 py-1.5 rounded-full">
                  <span className="text-[10px] font-bold text-foreground tracking-widest uppercase">
                    {product.badge}
                  </span>
                </div>
              )}
              {product.isNew && !product.badge && (
                <div className="bg-foreground text-background px-3 py-1.5 rounded-full">
                  <span className="text-[10px] font-bold tracking-widest uppercase">NEW</span>
                </div>
              )}
              {discount > 0 && (
                <div className="bg-gradient-to-r from-rose-500 to-pink-500 px-3 py-1.5 rounded-full">
                  <span className="text-[10px] font-bold text-white tracking-widest uppercase">
                    -{discount}%
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Wishlist Button - Fixed positioning within container */}
          <motion.button
            onClick={handleWishlist}
            whileTap={{ scale: 0.85 }}
            className={`absolute top-2 right-2 z-20 w-9 h-9 rounded-full 
                       flex items-center justify-center backdrop-blur-xl 
                       border transition-all duration-300 shrink-0
                       ${isWishlisted
                ? 'bg-rose-500 border-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.4)]'
                : 'glass border-foreground/20 hover:border-foreground/40 hover:bg-foreground/10'}`}
          >
            <motion.div
              animate={isWishlisted ? { scale: [1, 1.3, 1] } : {}}
              transition={{ duration: 0.3 }}
            >
              <Heart
                size={16}
                strokeWidth={2}
                fill={isWishlisted ? "white" : "none"}
                className={isWishlisted ? "text-white" : "text-foreground"}
              />
            </motion.div>
          </motion.button>

          {/* Quick View Button - Shows on hover */}
          <AnimatePresence>
            {isHovered && (
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                onClick={handleViewProduct}
                className="absolute top-3 right-16 z-20 w-10 h-10 rounded-full 
                          glass border border-foreground/20 
                          flex items-center justify-center backdrop-blur-xl
                          hover:border-foreground/40 transition-all duration-300"
              >
                <Eye size={16} className="text-foreground" />
              </motion.button>
            )}
          </AnimatePresence>

          {/* Bottom Action Area */}
          <div className="absolute inset-x-0 bottom-0 z-20">
            {/* Size Selector Overlay */}
            <AnimatePresence>
              {showSizeSelector && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="absolute inset-x-0 bottom-full mb-2 px-3"
                >
                  <div className="glass-elevated rounded-2xl p-3 border border-foreground/10">
                    <p className="text-[10px] font-semibold text-foreground/70 uppercase tracking-wider mb-2 text-center">
                      Select Size
                    </p>
                    <div className="flex flex-wrap justify-center gap-1.5">
                      {sizes.map((size) => (
                        <button
                          key={size}
                          onClick={(e) => handleSizeSelect(e, size)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase 
                                     transition-all duration-200
                                     ${selectedSize === size
                              ? 'bg-foreground text-background'
                              : 'glass border border-foreground/20 text-foreground hover:bg-foreground/10'}`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Action Buttons - Always visible on mobile, hover on desktop */}
            <motion.div
              initial={false}
              animate={{
                opacity: isHovered ? 1 : 0.9,
                y: isHovered ? 0 : 0
              }}
              className="p-3 bg-gradient-to-t from-background/90 via-background/60 to-transparent"
            >
              <div className="flex gap-2 items-stretch">
                {/* Quick Add Button */}
                <button
                  onClick={handleQuickAdd}
                  className="flex-1 glass-elevated py-3 px-4 rounded-xl 
                            flex items-center justify-center gap-2 
                            text-foreground text-xs font-bold uppercase tracking-wider
                            border border-foreground/10
                            hover:bg-foreground hover:text-background 
                            transition-all duration-300 group/btn"
                >
                  <ShoppingBag size={14} className="group-hover/btn:scale-110 transition-transform" />
                  {showSizeSelector ? 'Select Size' : 'Add to Bag'}
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-4 space-y-2">
          {/* Category Label */}
          {product.categoryLabel && (
            <span className="text-[10px] font-mono-accent text-foreground/50 uppercase tracking-widest">
              {product.categoryLabel}
            </span>
          )}

          {/* Product Name */}
          <h3 className="text-foreground font-display font-bold text-sm uppercase tracking-wide 
                        line-clamp-2 leading-tight group-hover:text-foreground/80 transition-colors">
            {product.name}
          </h3>

          {/* Short Description */}
          {product.description && (
            <p className="text-foreground/60 text-xs line-clamp-2 leading-relaxed">
              {product.description.length > 60
                ? `${product.description.substring(0, 60)}...`
                : product.description}
            </p>
          )}

          {/* Available Sizes Preview */}
          <div className="flex items-center gap-1 pt-1">
            <span className="text-[10px] text-foreground/40 uppercase tracking-wider">Sizes:</span>
            <div className="flex gap-1">
              {sizes.slice(0, 5).map((size) => (
                <span
                  key={size}
                  className="text-[10px] text-foreground/60 font-medium"
                >
                  {size}
                </span>
              ))}
              {sizes.length > 5 && (
                <span className="text-[10px] text-foreground/40">+{sizes.length - 5}</span>
              )}
            </div>
          </div>

          {/* Price Row */}
          <div className="flex items-baseline gap-2 pt-1">
            <span className="text-foreground font-bold text-base">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.originalPrice && (
              <>
                <span className="text-foreground/40 text-sm line-through">
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </span>
                <span className="text-rose-500 text-xs font-semibold">
                  ({discount}% off)
                </span>
              </>
            )}
          </div>

          {/* Coins Reward */}
          {product.coins && product.coins > 0 && (
            <div className="flex items-center gap-1 pt-1">
              <span className="text-[10px] text-foreground/50">
                Earn <span className="text-foreground font-semibold">{product.coins}</span> SYRA coins
              </span>
            </div>
          )}

          {/* Color indicator */}
          {product.color && (
            <div className="flex items-center gap-2 pt-1">
              <span className="text-[10px] text-foreground/40 uppercase tracking-wider">Color:</span>
              <span className="text-[10px] text-foreground/70 capitalize">{product.color}</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default SyraProductCard;
