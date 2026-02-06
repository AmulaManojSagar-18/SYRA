import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Heart, ShoppingBag } from "lucide-react";
import apiClient from "@/api/client";
import { SyraProduct } from "./SyraProductCard";
import { useWishlist } from "@/contexts/WishlistContext";

interface FeaturedGalleryProps {
    onProductClick: (product: SyraProduct) => void;
    onQuickAdd: (product: SyraProduct) => void;
}

type Gender = "Men" | "Women";
type Category = "Hoodies" | "Tees" | "Bottoms" | "Outerwear" | "Accessories";

const categories: Category[] = ["Hoodies", "Tees", "Bottoms", "Outerwear", "Accessories"];

const FeaturedGallery = ({ onProductClick, onQuickAdd }: FeaturedGalleryProps) => {
    const [selectedGender, setSelectedGender] = useState<Gender>("Men");
    const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
    const { isInWishlist, toggleWishlist } = useWishlist();

    // Listen for gender change events from Hero buttons
    useEffect(() => {
        const handleSetGender = (event: CustomEvent) => {
            setSelectedGender(event.detail as Gender);
        };
        window.addEventListener('setGender', handleSetGender as EventListener);
        return () => {
            window.removeEventListener('setGender', handleSetGender as EventListener);
        };
    }, []);

    // Fetch products based ON GENDER and category - Strict gender separation
    const { data: products = [], isLoading } = useQuery({
        queryKey: ["products", "gallery", selectedGender, selectedCategory],
        queryFn: async () => {
            const params = new URLSearchParams();
            params.append("gender", selectedGender);
            if (selectedCategory) {
                params.append("category", selectedCategory);
            }
            const response = await apiClient.get(`/products/gallery?${params.toString()}`);
            return response.data.data;
        },
    });

    return (
        <section id="featured-gallery" className="bg-syra-white py-16 md:py-24">
            <div className="container mx-auto px-4">
                {/* Gender Toggle - Defines the section scope */}
                <motion.div
                    className="flex items-center justify-center gap-8 mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <button
                        onClick={() => setSelectedGender("Men")}
                        className={`text-2xl md:text-5xl font-bold uppercase tracking-wider transition-all relative ${selectedGender === "Men"
                            ? "text-syra-black"
                            : "text-syra-gray hover:text-syra-black"
                            }`}
                    >
                        Men
                        {selectedGender === "Men" && (
                            <motion.div
                                className="absolute -bottom-2 left-0 right-0 h-1 bg-syra-red"
                                layoutId="genderUnderline"
                            />
                        )}
                    </button>

                    <div className="w-px h-8 bg-syra-gray-light" />

                    <button
                        onClick={() => setSelectedGender("Women")}
                        className={`text-2xl md:text-5xl font-bold uppercase tracking-wider transition-all relative ${selectedGender === "Women"
                            ? "text-syra-black"
                            : "text-syra-gray hover:text-syra-black"
                            }`}
                    >
                        Women
                        {selectedGender === "Women" && (
                            <motion.div
                                className="absolute -bottom-2 left-0 right-0 h-1 bg-syra-red"
                                layoutId="genderUnderline"
                            />
                        )}
                    </button>
                </motion.div>

                {/* Category Filter - Horizontal Scrollable */}
                <motion.div
                    className="flex items-center justify-center gap-3 mb-12 overflow-x-auto scrollbar-hide pb-2"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                >
                    <button
                        onClick={() => setSelectedCategory(null)}
                        className={`px-6 py-2.5 rounded-full text-sm uppercase tracking-wider font-medium transition-all whitespace-nowrap ${selectedCategory === null
                            ? "bg-syra-red text-syra-white"
                            : "border border-syra-gray-light text-syra-black hover:border-syra-red/50 hover:text-syra-red"
                            }`}
                    >
                        All
                    </button>
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`px-6 py-2.5 rounded-full text-sm uppercase tracking-wider font-medium transition-all whitespace-nowrap ${selectedCategory === category
                                ? "bg-syra-red text-syra-white"
                                : "border border-syra-gray-light text-syra-black hover:border-syra-red/50 hover:text-syra-red"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </motion.div>

                {/* Loading State */}
                {isLoading && (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                        {[...Array(8)].map((_, i) => (
                            <div key={i} className="animate-pulse">
                                <div className="aspect-[3/4] bg-syra-gray-light/30 rounded-xl" />
                                <div className="mt-3 h-4 bg-syra-gray-light/30 rounded w-3/4" />
                                <div className="mt-2 h-4 bg-syra-gray-light/30 rounded w-1/2" />
                            </div>
                        ))}
                    </div>
                )}

                {/* Product Grid with Fade Transition */}
                <AnimatePresence mode="wait">
                    {!isLoading && (
                        <motion.div
                            key={`${selectedGender}-${selectedCategory}`}
                            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                        >
                            {products.map((product: SyraProduct, index: number) => (
                                <motion.div
                                    key={product.id}
                                    className="group cursor-pointer"
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    onClick={() => onProductClick(product)}
                                >
                                    {/* Product Image */}
                                    <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-syra-white-soft border border-syra-gray-light/30">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />

                                        {/* Badge */}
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
                                        <h3 className="text-syra-black font-semibold text-sm uppercase tracking-wide truncate">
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
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Empty State */}
                {!isLoading && products.length === 0 && (
                    <motion.div
                        className="text-center py-20"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    >
                        <p className="text-syra-gray text-lg">
                            No products found in this category.
                        </p>
                        <p className="text-syra-gray/60 text-sm mt-2">
                            Try selecting a different category or check back soon!
                        </p>
                    </motion.div>
                )}
            </div>
        </section>
    );
};

export default FeaturedGallery;
