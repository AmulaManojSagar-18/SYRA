import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Eye } from "lucide-react";

export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  imageHover?: string;
  badge?: string;
  isNew?: boolean;
}

interface ProductCardProps {
  product: Product;
  onQuickAdd: (product: Product) => void;
  index?: number;
}

const ProductCard = ({ product, onQuickAdd, index = 0 }: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  return (
    <motion.div
      className="group relative"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="glass glass-hover rounded-2xl overflow-hidden">
        {/* Image Container */}
        <div className="relative aspect-[3/4] overflow-hidden">
          <motion.img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            animate={{ scale: isHovered ? 1.05 : 1 }}
            transition={{ duration: 0.4 }}
          />
          
          {product.imageHover && (
            <motion.img
              src={product.imageHover}
              alt={product.name}
              className="absolute inset-0 w-full h-full object-cover"
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered ? 1 : 0 }}
              transition={{ duration: 0.3 }}
            />
          )}

          {/* Badge */}
          {product.badge && (
            <div className="absolute top-3 left-3 glass px-3 py-1 rounded-full">
              <span className="text-xs font-semibold text-foreground tracking-wide">
                {product.badge}
              </span>
            </div>
          )}

          {/* Quick Actions */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <motion.button
              className="glass p-3 rounded-full hover:bg-foreground hover:text-[hsl(var(--background))] transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsLiked(!isLiked)}
            >
              <Heart size={18} className={isLiked ? "fill-current" : ""} />
            </motion.button>
            <motion.button
              className="bg-foreground text-[hsl(var(--background))] p-3 rounded-full hover:bg-foreground/90 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onQuickAdd(product)}
            >
              <ShoppingBag size={18} />
            </motion.button>
            <motion.button
              className="glass p-3 rounded-full hover:bg-foreground hover:text-[hsl(var(--background))] transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Eye size={18} />
            </motion.button>
          </motion.div>
        </div>

        {/* Product Info */}
        <div className="p-4">
          <span className="text-foreground/50 text-xs font-mono-accent tracking-wider">
            {product.brand}
          </span>
          <h3 className="text-foreground font-semibold mt-1 truncate">
            {product.name}
          </h3>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-foreground font-bold">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-foreground/40 text-sm line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
