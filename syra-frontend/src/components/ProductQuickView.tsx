import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, Heart, ChevronLeft, ChevronRight, Truck, RotateCcw, Shield } from "lucide-react";
import { SyraProduct } from "./SyraProductCard";
import { useWishlist } from "@/contexts/WishlistContext";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface ProductQuickViewProps {
  product: SyraProduct | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: SyraProduct, size: string) => void;
}

const ProductQuickView = ({ product, isOpen, onClose, onAddToCart }: ProductQuickViewProps) => {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });
  const [sizeError, setSizeError] = useState(false);
  const { isInWishlist, toggleWishlist } = useWishlist();

  if (!product) return null;

  const images = product.images || [product.image];
  const sizes = product.sizes || ["XS", "S", "M", "L", "XL", "XXL"];
  const coins = product.coins || Math.floor(product.price / 100);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPosition({ x, y });
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    onAddToCart(product, selectedSize);
    onClose();
  };

  const handleBuyNow = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    onAddToCart(product, selectedSize);
    // Navigate to checkout - can be implemented
    onClose();
  };

  const handleSizeSelect = (size: string) => {
    setSelectedSize(size);
    setSizeError(false);
  };

  const nextImage = () => {
    setSelectedImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setSelectedImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            className="fixed inset-0 z-50 bg-background/60 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal Container */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="relative w-full max-w-6xl max-h-[90vh] glass-elevated 
                         border border-foreground/10 rounded-3xl overflow-hidden 
                         pointer-events-auto shadow-2xl"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-30 glass p-3 rounded-full 
                           hover:bg-foreground hover:text-background transition-all duration-300"
              >
                <X size={20} />
              </button>

              {/* Content Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] h-full max-h-[90vh]">
                {/* Left Column - Image Gallery */}
                <div className="relative flex flex-col h-full bg-foreground/5">
                  {/* Main Image */}
                  <div
                    className="flex-1 relative overflow-hidden cursor-zoom-in"
                    onClick={() => setIsZoomed(!isZoomed)}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={() => setIsZoomed(false)}
                  >
                    <motion.img
                      src={images[selectedImageIndex]}
                      alt={product.name}
                      className="w-full h-full object-cover object-center"
                      style={{
                        transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
                      }}
                      animate={{ scale: isZoomed ? 2 : 1 }}
                      transition={{ duration: 0.3 }}
                    />

                    {/* Navigation Arrows */}
                    {images.length > 1 && (
                      <>
                        <button
                          onClick={(e) => { e.stopPropagation(); prevImage(); }}
                          className="absolute left-4 top-1/2 -translate-y-1/2 glass p-2 rounded-full
                                   hover:bg-foreground hover:text-background transition-all"
                        >
                          <ChevronLeft size={20} />
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); nextImage(); }}
                          className="absolute right-4 top-1/2 -translate-y-1/2 glass p-2 rounded-full
                                   hover:bg-foreground hover:text-background transition-all"
                        >
                          <ChevronRight size={20} />
                        </button>
                      </>
                    )}

                    {/* Image counter */}
                    {images.length > 1 && (
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 glass px-3 py-1.5 rounded-full">
                        <span className="text-xs font-medium text-foreground">
                          {selectedImageIndex + 1} / {images.length}
                        </span>
                      </div>
                    )}

                    {/* Badge */}
                    {(product.badge || discount > 0) && (
                      <div className="absolute top-4 left-4 flex flex-col gap-2">
                        {product.badge && (
                          <div className="glass-elevated px-4 py-2 rounded-full">
                            <span className="text-xs font-bold text-foreground tracking-widest uppercase">
                              {product.badge}
                            </span>
                          </div>
                        )}
                        {discount > 0 && (
                          <div className="bg-gradient-to-r from-rose-500 to-pink-500 px-4 py-2 rounded-full">
                            <span className="text-xs font-bold text-white tracking-widest uppercase">
                              {discount}% OFF
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Thumbnail Strip */}
                  {images.length > 1 && (
                    <div className="flex gap-2 p-4 overflow-x-auto border-t border-foreground/10">
                      {images.map((img, idx) => (
                        <button
                          key={idx}
                          onClick={() => setSelectedImageIndex(idx)}
                          className={`relative w-16 h-20 rounded-xl overflow-hidden border-2 
                                    transition-all shrink-0
                                    ${selectedImageIndex === idx
                              ? "border-foreground shadow-lg"
                              : "border-transparent opacity-60 hover:opacity-100"}`}
                        >
                          <img
                            src={img}
                            alt={`${product.name} view ${idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right Column - Product Details */}
                <div className="flex flex-col h-full overflow-hidden">
                  <div className="flex-1 overflow-y-auto p-6 lg:p-8 space-y-6">
                    {/* Category */}
                    {product.categoryLabel && (
                      <span className="text-xs font-mono-accent text-foreground/50 uppercase tracking-widest">
                        {product.categoryLabel}
                      </span>
                    )}

                    {/* Title */}
                    <h2 className="text-foreground text-2xl lg:text-3xl font-display font-bold uppercase tracking-wide leading-tight">
                      {product.name}
                    </h2>

                    {/* Rewards Text */}
                    <div className="glass rounded-xl px-4 py-2 inline-flex items-center gap-2">
                      <span className="text-foreground/70 text-sm">
                        Earn <span className="font-bold text-foreground">{coins}</span> SYRA coins
                      </span>
                    </div>

                    {/* Price */}
                    <div className="space-y-1">
                      <div className="flex items-baseline gap-3">
                        <span className="text-foreground text-3xl font-bold">
                          ₹{product.price.toLocaleString('en-IN')}
                        </span>
                        {product.originalPrice && (
                          <>
                            <span className="text-foreground/40 text-xl line-through">
                              ₹{product.originalPrice.toLocaleString('en-IN')}
                            </span>
                            <span className="text-rose-500 text-sm font-bold">
                              {discount}% OFF
                            </span>
                          </>
                        )}
                      </div>
                      <p className="text-foreground/50 text-xs">Inclusive of all taxes</p>
                    </div>

                    {/* Description */}
                    {product.description && (
                      <div className="space-y-2">
                        <h4 className="text-foreground text-sm font-semibold uppercase tracking-wide">
                          Description
                        </h4>
                        <p className="text-foreground/70 text-sm leading-relaxed">
                          {product.description}
                        </p>
                      </div>
                    )}

                    {/* Size Selector */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="text-foreground text-sm font-semibold uppercase tracking-wide">
                          Select Size
                        </label>
                        <button className="text-foreground/50 text-xs underline hover:text-foreground transition-colors">
                          Size Guide
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {sizes.map((size) => (
                          <button
                            key={size}
                            onClick={() => handleSizeSelect(size)}
                            className={`px-5 py-3 rounded-xl text-sm font-semibold uppercase tracking-wide 
                                      transition-all duration-300
                                      ${selectedSize === size
                                ? "bg-foreground text-background shadow-lg"
                                : "glass border border-foreground/20 text-foreground hover:border-foreground/40"}`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                      {sizeError && (
                        <motion.p
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-rose-500 text-xs font-medium"
                        >
                          Please select a size to continue
                        </motion.p>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-3 pt-2">
                      <div className="flex gap-3">
                        <button
                          onClick={handleAddToCart}
                          className="flex-1 glass-elevated py-4 px-6 rounded-xl 
                                   flex items-center justify-center gap-2 
                                   text-foreground text-sm font-bold uppercase tracking-wider
                                   border border-foreground/20
                                   hover:bg-foreground hover:text-background 
                                   transition-all duration-300"
                        >
                          <ShoppingBag size={16} />
                          Add to Bag
                        </button>
                        <button
                          onClick={handleBuyNow}
                          className="flex-1 bg-foreground py-4 px-6 rounded-xl 
                                   text-background text-sm font-bold uppercase tracking-wider
                                   hover:bg-foreground/90 transition-all duration-300"
                        >
                          Buy Now
                        </button>
                      </div>

                      {/* Wishlist Button */}
                      <button
                        onClick={() => toggleWishlist(product)}
                        className={`w-full py-3 px-4 rounded-xl flex items-center justify-center gap-2 
                                  text-sm font-semibold uppercase tracking-wider transition-all duration-300
                                  ${isInWishlist(product.id)
                            ? "bg-rose-500 text-white"
                            : "glass border border-foreground/20 text-foreground hover:border-rose-500 hover:text-rose-500"}`}
                      >
                        <Heart size={16} fill={isInWishlist(product.id) ? "currentColor" : "none"} />
                        {isInWishlist(product.id) ? "Added to Wishlist" : "Add to Wishlist"}
                      </button>
                    </div>

                    {/* Trust Badges */}
                    <div className="grid grid-cols-3 gap-3 pt-4 border-t border-foreground/10">
                      <div className="glass rounded-xl p-3 text-center">
                        <Truck size={20} className="mx-auto text-foreground/60 mb-1" />
                        <span className="text-[10px] text-foreground/60 uppercase tracking-wider">
                          Free Shipping
                        </span>
                      </div>
                      <div className="glass rounded-xl p-3 text-center">
                        <RotateCcw size={20} className="mx-auto text-foreground/60 mb-1" />
                        <span className="text-[10px] text-foreground/60 uppercase tracking-wider">
                          Easy Returns
                        </span>
                      </div>
                      <div className="glass rounded-xl p-3 text-center">
                        <Shield size={20} className="mx-auto text-foreground/60 mb-1" />
                        <span className="text-[10px] text-foreground/60 uppercase tracking-wider">
                          Secure Pay
                        </span>
                      </div>
                    </div>

                    {/* Accordion Details */}
                    <div className="border-t border-foreground/10 pt-6">
                      <Accordion type="single" collapsible defaultValue="details" className="w-full">
                        <AccordionItem value="details" className="border-foreground/10">
                          <AccordionTrigger className="text-foreground text-sm font-semibold uppercase tracking-wide hover:no-underline">
                            Product Details
                          </AccordionTrigger>
                          <AccordionContent className="text-foreground/70 text-sm leading-relaxed">
                            <div className="space-y-2">
                              <p><strong className="text-foreground">Fabric:</strong> {product.details?.fabric || "100% Premium Cotton"}</p>
                              <p><strong className="text-foreground">GSM:</strong> {product.details?.gsm || "320 GSM Heavy Weight"}</p>
                              <p><strong className="text-foreground">Fit:</strong> {product.details?.fit || "Oversized relaxed fit with dropped shoulders"}</p>
                            </div>
                          </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="size-fit" className="border-foreground/10">
                          <AccordionTrigger className="text-foreground text-sm font-semibold uppercase tracking-wide hover:no-underline">
                            Size & Fit
                          </AccordionTrigger>
                          <AccordionContent className="text-foreground/70 text-sm leading-relaxed">
                            {product.sizeAndFit || "Model is 6'1\" and wearing size L. For an oversized look, we recommend sizing up. Refer to our size guide for detailed measurements."}
                          </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="care" className="border-foreground/10">
                          <AccordionTrigger className="text-foreground text-sm font-semibold uppercase tracking-wide hover:no-underline">
                            Care Instructions
                          </AccordionTrigger>
                          <AccordionContent className="text-foreground/70 text-sm leading-relaxed">
                            {product.compositionCare || "Machine wash cold with like colors. Do not bleach. Tumble dry low. Iron on low heat if needed. Do not dry clean."}
                          </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="delivery" className="border-foreground/10">
                          <AccordionTrigger className="text-foreground text-sm font-semibold uppercase tracking-wide hover:no-underline">
                            Delivery & Returns
                          </AccordionTrigger>
                          <AccordionContent className="text-foreground/70 text-sm leading-relaxed">
                            {product.deliveryReturns || "Free shipping on orders above ₹999. Standard delivery in 5-7 business days. Easy 7-day returns. No questions asked."}
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProductQuickView;
