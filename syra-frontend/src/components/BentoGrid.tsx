import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import apiClient from "@/api/client";
import { SyraProduct } from "./SyraProductCard";

interface BentoGridProps {
    onProductClick: (product: SyraProduct) => void;
    onQuickAdd: (product: SyraProduct) => void;
}

const BentoGrid = ({ onProductClick, onQuickAdd }: BentoGridProps) => {
    // Fetch featured products from API
    const { data, isLoading } = useQuery({
        queryKey: ["products", "featured"],
        queryFn: async () => {
            const response = await apiClient.get("/products/featured");
            return response.data;
        },
    });

    const featured = data?.data;

    if (isLoading || !featured) {
        return (
            <section className="bg-syra-black-soft py-16 md:py-24">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-center py-20">
                        <div className="text-syra-white/50 text-sm uppercase tracking-wider">Loading featured...</div>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="bg-syra-black-soft py-16 md:py-24">
            <div className="container mx-auto px-4">
                {/* Section Header */}
                <motion.div
                    className="flex items-center justify-between mb-10"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <div className="flex items-center gap-3">
                        <Sparkles className="text-syra-red" size={24} />
                        <h2 className="text-syra-white text-2xl md:text-4xl font-bold uppercase tracking-wider">
                            Featured
                        </h2>
                    </div>
                    <button className="flex items-center gap-2 text-syra-white/70 hover:text-syra-red transition-colors group">
                        <span className="text-sm uppercase tracking-wider font-medium">View All</span>
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </motion.div>

                {/* Bento Grid Layout */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                    {/* Hero Card - Large (spans 2 cols + 2 rows) */}
                    {featured.hero && (
                        <motion.div
                            className="col-span-2 row-span-2 relative overflow-hidden rounded-2xl cursor-pointer group border border-syra-white/10"
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            onClick={() => onProductClick(featured.hero)}
                        >
                            <div className="aspect-square md:aspect-auto md:h-full">
                                <img
                                    src={featured.hero.image}
                                    alt={featured.hero.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-syra-black via-syra-black/20 to-transparent" />

                            {/* Badge - SYRA Red */}
                            {featured.hero.categoryLabel && (
                                <div className="absolute top-4 left-4 bg-syra-red px-4 py-1.5">
                                    <span className="text-xs font-bold text-syra-white uppercase tracking-wider">
                                        {featured.hero.categoryLabel}
                                    </span>
                                </div>
                            )}

                            {/* Content */}
                            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                                <h3 className="text-syra-white text-xl md:text-2xl font-bold uppercase tracking-wide mb-2">
                                    {featured.hero.name}
                                </h3>
                                <div className="flex items-center justify-between">
                                    <span className="text-syra-red text-lg md:text-xl font-bold">
                                        ₹{featured.hero.price.toLocaleString("en-IN")}
                                    </span>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onQuickAdd(featured.hero);
                                        }}
                                        className="bg-syra-red text-syra-white px-6 py-2.5 font-bold text-sm uppercase tracking-wider hover:bg-syra-red-dark transition-colors"
                                    >
                                        Add to Bag
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* Secondary Cards */}
                    {featured.secondary?.map((product: SyraProduct, index: number) => (
                        <motion.div
                            key={product.id}
                            className="relative overflow-hidden rounded-2xl cursor-pointer group border border-syra-white/10"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 * (index + 1) }}
                            onClick={() => onProductClick(product)}
                        >
                            <div className="aspect-[4/5]">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-syra-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                            {/* Badge - SYRA Red */}
                            {product.categoryLabel && (
                                <div className="absolute top-3 left-3 bg-syra-red px-3 py-1">
                                    <span className="text-xs font-bold text-syra-white uppercase tracking-wider">
                                        {product.categoryLabel}
                                    </span>
                                </div>
                            )}

                            {/* Hover Content */}
                            <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                <h4 className="text-syra-white text-sm font-bold uppercase tracking-wide truncate mb-1">
                                    {product.name}
                                </h4>
                                <span className="text-syra-red font-bold">
                                    ₹{product.price.toLocaleString("en-IN")}
                                </span>
                            </div>
                        </motion.div>
                    ))}

                    {/* Grid Cards - Small */}
                    {featured.grid?.slice(0, 4).map((product: SyraProduct, index: number) => (
                        <motion.div
                            key={product.id}
                            className="relative overflow-hidden rounded-xl cursor-pointer group border border-syra-white/10"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 * (index + 3) }}
                            onClick={() => onProductClick(product)}
                        >
                            <div className="aspect-square">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>

                            {/* Quick View on Hover */}
                            <div className="absolute inset-0 bg-syra-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onQuickAdd(product);
                                    }}
                                    className="bg-syra-red text-syra-white px-4 py-2 font-bold text-xs uppercase tracking-wider hover:bg-syra-red-dark transition-colors"
                                >
                                    Quick Add
                                </button>
                            </div>

                            {/* Badge */}
                            {product.categoryLabel && (
                                <div className="absolute top-2 left-2 bg-syra-red/90 px-2 py-0.5">
                                    <span className="text-[10px] font-bold text-syra-white uppercase tracking-wider">
                                        {product.categoryLabel}
                                    </span>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>

                {/* Category Pills - Red accent on hover */}
                <motion.div
                    className="flex flex-wrap justify-center gap-3 mt-12"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    {["Hoodies", "Tees", "Bottoms", "Outerwear", "Accessories"].map((category) => (
                        <button
                            key={category}
                            className="px-6 py-2.5 border border-syra-white/20 rounded-full text-syra-white text-sm uppercase tracking-wider font-medium hover:bg-syra-red hover:border-syra-red hover:text-syra-white transition-all"
                        >
                            {category}
                        </button>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default BentoGrid;
