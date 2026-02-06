import { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { Grid3X3, LayoutGrid, Heart, ShoppingBag } from "lucide-react";
import { useProducts } from "@/hooks/useProducts";
import { useWishlist } from "@/contexts/WishlistContext";
import { SyraProduct } from "./SyraProductCard";

interface InfiniteProductFeedProps {
    onProductClick: (product: SyraProduct) => void;
    onQuickAdd: (product: SyraProduct) => void;
}

const InfiniteProductFeed = ({ onProductClick, onQuickAdd }: InfiniteProductFeedProps) => {
    const [displayCount, setDisplayCount] = useState(8);
    const [gridCols, setGridCols] = useState<2 | 3 | 4>(4);
    const observerRef = useRef<HTMLDivElement>(null);

    const { data: products = [], isLoading } = useProducts();
    const { isInWishlist, toggleWishlist } = useWishlist();

    // Infinite scroll observer
    const handleObserver = useCallback((entries: IntersectionObserverEntry[]) => {
        const [target] = entries;
        if (target.isIntersecting && displayCount < products.length) {
            setDisplayCount((prev) => Math.min(prev + 4, products.length));
        }
    }, [displayCount, products.length]);

    useEffect(() => {
        const option = {
            root: null,
            rootMargin: "100px",
            threshold: 0,
        };
        const observer = new IntersectionObserver(handleObserver, option);
        if (observerRef.current) observer.observe(observerRef.current);

        return () => observer.disconnect();
    }, [handleObserver]);

    const displayedProducts = products.slice(0, displayCount);

    const gridClass = {
        2: "grid-cols-1 sm:grid-cols-2",
        3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
        4: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4",
    };

    return (
        <section className="bg-syra-black py-16 md:py-24">
            <div className="container mx-auto px-4">
                {/* Section Header with Controls */}
                <motion.div
                    className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-10"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <div>
                        <h2 className="text-syra-white text-2xl md:text-4xl font-bold uppercase tracking-wider">
                            All Products
                        </h2>
                        <p className="text-syra-gray text-sm mt-1">
                            {products.length} items
                        </p>
                    </div>

                    {/* Grid Toggle */}
                    <div className="flex items-center gap-2 bg-syra-white/5 border border-syra-white/10 p-1 rounded-lg">
                        <button
                            onClick={() => setGridCols(2)}
                            className={`p-2 rounded-md transition-colors ${gridCols === 2 ? "bg-syra-red text-syra-white" : "text-syra-white/50 hover:text-syra-white"
                                }`}
                        >
                            <LayoutGrid size={18} />
                        </button>
                        <button
                            onClick={() => setGridCols(3)}
                            className={`p-2 rounded-md transition-colors ${gridCols === 3 ? "bg-syra-red text-syra-white" : "text-syra-white/50 hover:text-syra-white"
                                }`}
                        >
                            <Grid3X3 size={18} />
                        </button>
                        <button
                            onClick={() => setGridCols(4)}
                            className={`p-2 rounded-md transition-colors ${gridCols === 4 ? "bg-syra-red text-syra-white" : "text-syra-white/50 hover:text-syra-white"
                                }`}
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                <rect x="2" y="2" width="4" height="4" rx="1" />
                                <rect x="8" y="2" width="4" height="4" rx="1" />
                                <rect x="14" y="2" width="4" height="4" rx="1" />
                                <rect x="20" y="2" width="2" height="4" rx="1" />
                                <rect x="2" y="8" width="4" height="4" rx="1" />
                                <rect x="8" y="8" width="4" height="4" rx="1" />
                                <rect x="14" y="8" width="4" height="4" rx="1" />
                                <rect x="20" y="8" width="2" height="4" rx="1" />
                            </svg>
                        </button>
                    </div>
                </motion.div>

                {/* Loading State */}
                {isLoading && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[...Array(8)].map((_, i) => (
                            <div key={i} className="animate-pulse">
                                <div className="aspect-[3/4] bg-syra-white/10 rounded-xl" />
                                <div className="mt-3 h-4 bg-syra-white/10 rounded w-3/4" />
                                <div className="mt-2 h-4 bg-syra-white/10 rounded w-1/2" />
                            </div>
                        ))}
                    </div>
                )}

                {/* Product Grid */}
                {!isLoading && (
                    <div className={`grid ${gridClass[gridCols]} gap-4 md:gap-6`}>
                        {displayedProducts.map((product: SyraProduct, index: number) => (
                            <motion.div
                                key={product.id}
                                className="group cursor-pointer"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ delay: (index % 4) * 0.05 }}
                                onClick={() => onProductClick(product)}
                            >
                                {/* Product Image */}
                                <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-syra-black-card border border-syra-white/10">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />

                                    {/* Badge - SYRA Red */}
                                    {product.badge && (
                                        <div className="absolute top-3 left-3 bg-syra-red px-3 py-1">
                                            <span className="text-xs font-bold text-syra-white uppercase tracking-wider">
                                                {product.badge}
                                            </span>
                                        </div>
                                    )}

                                    {/* Action Buttons */}
                                    <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                toggleWishlist(product);
                                            }}
                                            className={`p-2.5 rounded-full transition-all ${isInWishlist(product.id)
                                                    ? "bg-syra-red text-syra-white"
                                                    : "bg-syra-white/90 text-syra-black hover:bg-syra-red hover:text-syra-white"
                                                }`}
                                        >
                                            <Heart size={16} fill={isInWishlist(product.id) ? "currentColor" : "none"} />
                                        </button>
                                    </div>

                                    {/* Quick Add - Bottom */}
                                    <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                onQuickAdd(product);
                                            }}
                                            className="w-full bg-syra-red text-syra-white py-3 font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-syra-red-dark transition-colors"
                                        >
                                            <ShoppingBag size={16} />
                                            Quick Add
                                        </button>
                                    </div>
                                </div>

                                {/* Product Info */}
                                <div className="mt-4">
                                    <h3 className="text-syra-white font-semibold text-sm uppercase tracking-wide truncate">
                                        {product.name}
                                    </h3>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="text-syra-red font-bold">
                                            ₹{product.price.toLocaleString("en-IN")}
                                        </span>
                                        {product.originalPrice && (
                                            <span className="text-syra-gray text-sm line-through">
                                                ₹{product.originalPrice.toLocaleString("en-IN")}
                                            </span>
                                        )}
                                    </div>

                                    {/* Color indicator */}
                                    {product.color && (
                                        <p className="text-syra-gray text-xs mt-1 uppercase tracking-wider">
                                            {product.color}
                                        </p>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}

                {/* Infinite Scroll Trigger */}
                {displayCount < products.length && (
                    <div ref={observerRef} className="flex justify-center py-10">
                        <div className="w-8 h-8 border-2 border-syra-white/20 border-t-syra-red rounded-full animate-spin" />
                    </div>
                )}

                {/* End of Products */}
                {displayCount >= products.length && products.length > 0 && (
                    <motion.div
                        className="text-center py-12"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    >
                        <p className="text-syra-gray text-sm uppercase tracking-wider">
                            You've seen all {products.length} products
                        </p>
                    </motion.div>
                )}
            </div>
        </section>
    );
};

export default InfiniteProductFeed;
