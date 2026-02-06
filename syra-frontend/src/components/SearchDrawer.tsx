import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Search, Loader2, Heart } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import apiClient from "@/api/client";
import { SyraProduct } from "./SyraProductCard";
import { useWishlist } from "@/contexts/WishlistContext";

interface SearchDrawerProps {
    isOpen: boolean;
    onClose: () => void;
    onProductClick: (product: SyraProduct) => void;
    onQuickAdd: (product: SyraProduct) => void;
}

const SearchDrawer = ({ isOpen, onClose, onProductClick, onQuickAdd }: SearchDrawerProps) => {
    const [searchQuery, setSearchQuery] = useState("");
    const [debouncedQuery, setDebouncedQuery] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);
    const { isInWishlist, toggleWishlist } = useWishlist();

    // Debounce search query
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedQuery(searchQuery);
        }, 300);
        return () => clearTimeout(timer);
    }, [searchQuery]);

    // Search API call
    const { data: searchResults = [], isLoading } = useQuery({
        queryKey: ["search", debouncedQuery],
        queryFn: async () => {
            if (!debouncedQuery.trim()) return [];
            const response = await apiClient.get(`/products/search?query=${encodeURIComponent(debouncedQuery)}`);
            return response.data.data;
        },
        enabled: debouncedQuery.length > 0,
    });

    // Handle product click
    const handleProductClick = useCallback((product: SyraProduct) => {
        onProductClick(product);
        onClose();
    }, [onProductClick, onClose]);

    // Handle quick add
    const handleQuickAdd = useCallback((product: SyraProduct, e: React.MouseEvent) => {
        e.stopPropagation();
        onQuickAdd(product);
    }, [onQuickAdd]);

    // Handle wishlist toggle
    const handleWishlistToggle = useCallback((product: SyraProduct, e: React.MouseEvent) => {
        e.stopPropagation();
        toggleWishlist(product);
    }, [toggleWishlist]);

    // Clear search on close
    useEffect(() => {
        if (!isOpen) {
            setSearchQuery("");
            setDebouncedQuery("");
        } else {
            // Focus input when opened
            setTimeout(() => inputRef.current?.focus(), 100);
        }
    }, [isOpen]);

    // Handle escape key
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === "Escape" && isOpen) {
                onClose();
            }
        };
        window.addEventListener("keydown", handleEscape);
        return () => window.removeEventListener("keydown", handleEscape);
    }, [isOpen, onClose]);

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

                    {/* Search Drawer - Right Side */}
                    <motion.div
                        className="fixed right-4 top-4 bottom-4 w-full max-w-md z-50 glass-elevated rounded-3xl flex flex-col overflow-hidden"
                        initial={{ x: "100%", opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: "100%", opacity: 0 }}
                        transition={{ type: "spring", damping: 30, stiffness: 300 }}
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between px-5 py-4 border-b border-foreground/10">
                            <div className="flex items-center gap-2">
                                <Search size={18} className="text-foreground" />
                                <h2 className="font-display text-base text-foreground">Search</h2>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-1.5 text-foreground/70 hover:text-foreground transition-colors"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* Search Input */}
                        <div className="px-4 pt-4 pb-3 border-b border-foreground/10">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/50" size={16} />
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search for products..."
                                    className="w-full pl-10 pr-10 py-3 bg-foreground/5 border border-foreground/10 rounded-2xl text-foreground placeholder:text-foreground/50 focus:outline-none focus:border-foreground/30 transition-colors text-sm"
                                />
                                {isLoading && (
                                    <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/50 animate-spin" size={16} />
                                )}
                            </div>
                        </div>

                        {/* Search Results */}
                        <div className="flex-1 overflow-y-auto px-4 py-3">
                            {/* Popular Searches - Show when empty */}
                            {!debouncedQuery && (
                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-foreground text-xs font-semibold uppercase tracking-wider mb-3">
                                            Popular Searches
                                        </h3>
                                        <div className="flex flex-wrap gap-2">
                                            {["Hoodie", "T-Shirt", "Jacket", "Pants", "Oversized", "Premium"].map((term) => (
                                                <button
                                                    key={term}
                                                    onClick={() => setSearchQuery(term)}
                                                    className="px-4 py-2 glass rounded-full text-foreground/80 hover:text-foreground text-xs font-medium transition-colors border border-foreground/10 hover:border-foreground/30"
                                                >
                                                    {term}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Quick Categories */}
                                    <div>
                                        <h3 className="text-foreground text-xs font-semibold uppercase tracking-wider mb-3">
                                            Browse Categories
                                        </h3>
                                        <div className="space-y-2">
                                            {[
                                                { name: "Men's Collection", query: "men" },
                                                { name: "Women's Collection", query: "women" },
                                                { name: "New Arrivals", query: "new" },
                                                { name: "Bestsellers", query: "bestseller" },
                                            ].map((cat) => (
                                                <button
                                                    key={cat.query}
                                                    onClick={() => setSearchQuery(cat.query)}
                                                    className="w-full p-3 glass rounded-2xl text-left hover:bg-foreground/5 transition-colors group border border-foreground/10"
                                                >
                                                    <span className="text-foreground text-sm font-medium group-hover:text-foreground transition-colors">
                                                        {cat.name}
                                                    </span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* No Results */}
                            {debouncedQuery && !isLoading && searchResults.length === 0 && (
                                <div className="flex flex-col items-center justify-center h-full text-center py-12">
                                    <div className="glass p-4 rounded-full mb-3">
                                        <Search size={32} className="text-foreground/30" />
                                    </div>
                                    <h3 className="text-foreground font-semibold text-sm mb-1">No results found</h3>
                                    <p className="text-foreground/50 text-xs">
                                        Try searching with different keywords
                                    </p>
                                </div>
                            )}

                            {/* Results List */}
                            {searchResults.length > 0 && (
                                <div className="space-y-3">
                                    <p className="text-foreground/70 text-xs uppercase tracking-wider font-semibold">
                                        {searchResults.length} result{searchResults.length !== 1 ? 's' : ''} found
                                    </p>
                                    <div className="space-y-2">
                                        {searchResults.slice(0, 12).map((product: SyraProduct) => (
                                            <motion.div
                                                key={product.id}
                                                className="group cursor-pointer"
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                onClick={() => handleProductClick(product)}
                                            >
                                                <div className="glass rounded-2xl p-3 flex gap-3 hover:bg-foreground/5 transition-colors border border-foreground/10">
                                                    {/* Product Image */}
                                                    <div className="relative w-20 h-24 shrink-0">
                                                        <img
                                                            src={product.image}
                                                            alt={product.name}
                                                            className="w-full h-full object-cover rounded-xl"
                                                        />
                                                        {/* Badge */}
                                                        {product.badge && (
                                                            <div className="absolute top-1 left-1 bg-foreground px-2 py-0.5">
                                                                <span className="text-[10px] font-bold text-background uppercase tracking-wider">
                                                                    {product.badge}
                                                                </span>
                                                            </div>
                                                        )}
                                                    </div>

                                                    {/* Product Info */}
                                                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                                                        <div>
                                                            <h3 className="text-foreground font-semibold text-sm truncate leading-tight">
                                                                {product.name}
                                                            </h3>
                                                            {product.color && (
                                                                <p className="text-foreground/50 text-xs mt-0.5 uppercase tracking-wider">
                                                                    {product.color}
                                                                </p>
                                                            )}
                                                        </div>
                                                        <div className="flex items-center justify-between mt-2">
                                                            <div className="flex items-center gap-2">
                                                                <span className="text-foreground font-bold text-sm">
                                                                    ₹{product.price.toLocaleString("en-IN")}
                                                                </span>
                                                                {product.originalPrice && (
                                                                    <span className="text-foreground/40 text-xs line-through">
                                                                        ₹{product.originalPrice.toLocaleString("en-IN")}
                                                                    </span>
                                                                )}
                                                            </div>
                                                            {/* Action Buttons */}
                                                            <div className="flex items-center gap-1">
                                                                <button
                                                                    onClick={(e) => handleWishlistToggle(product, e)}
                                                                    className={`p-1.5 rounded-full transition-all ${isInWishlist(product.id)
                                                                            ? "bg-foreground text-background"
                                                                            : "glass text-foreground/60 hover:text-foreground"
                                                                        }`}
                                                                >
                                                                    <Heart size={12} fill={isInWishlist(product.id) ? "currentColor" : "none"} />
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default SearchDrawer;
