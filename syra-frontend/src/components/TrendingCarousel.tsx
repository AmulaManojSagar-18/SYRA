import { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Flame } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import apiClient from "@/api/client";
import { SyraProduct } from "./SyraProductCard";

interface TrendingCarouselProps {
    onProductClick: (product: SyraProduct) => void;
    onQuickAdd: (product: SyraProduct) => void;
}

const TrendingCarousel = ({ onProductClick, onQuickAdd }: TrendingCarouselProps) => {
    const scrollRef = useRef<HTMLDivElement>(null);

    // Fetch trending products from API - 8 Men + 8 Women = 16 unique products alternating
    const { data: products = [], isLoading } = useQuery({
        queryKey: ["products", "trending", "alternating"],
        queryFn: async () => {
            // Fetch men's and women's trending products separately
            const [menResponse, womenResponse] = await Promise.all([
                apiClient.get("/products/trending?gender=Men&limit=8"),
                apiClient.get("/products/trending?gender=Women&limit=8")
            ]);

            const menProducts = (menResponse.data.data || []).slice(0, 8);
            const womenProducts = (womenResponse.data.data || []).slice(0, 8);

            // Interleave: Men1, Women1, Men2, Women2, ... Men8, Women8
            const alternatingProducts: SyraProduct[] = [];
            for (let i = 0; i < 8; i++) {
                if (menProducts[i]) alternatingProducts.push(menProducts[i]);
                if (womenProducts[i]) alternatingProducts.push(womenProducts[i]);
            }

            return alternatingProducts;
        },
    });

    const scroll = (direction: "left" | "right") => {
        if (scrollRef.current) {
            const scrollAmount = 320;
            scrollRef.current.scrollBy({
                left: direction === "left" ? -scrollAmount : scrollAmount,
                behavior: "smooth",
            });
        }
    };

    if (isLoading) {
        return (
            <section className="bg-syra-white py-12 md:py-20">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-center py-16">
                        <div className="text-syra-gray text-sm uppercase tracking-wider">Loading...</div>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="bg-syra-white py-12 md:py-20 overflow-hidden">
            <div className="container mx-auto px-4">
                {/* Section Header */}
                <motion.div
                    className="flex items-center justify-between mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <div className="flex items-center gap-3">
                        <Flame className="text-syra-red" size={24} />
                        <h2 className="text-syra-black text-2xl md:text-3xl font-bold uppercase tracking-wider">
                            Trending Now
                        </h2>
                    </div>

                    {/* Navigation Arrows */}
                    <div className="flex gap-2">
                        <button
                            onClick={() => scroll("left")}
                            className="p-3 bg-syra-white-soft hover:bg-syra-red/10 border border-syra-gray-light hover:border-syra-red/50 rounded-full transition-all"
                        >
                            <ChevronLeft className="text-syra-black" size={20} />
                        </button>
                        <button
                            onClick={() => scroll("right")}
                            className="p-3 bg-syra-white-soft hover:bg-syra-red/10 border border-syra-gray-light hover:border-syra-red/50 rounded-full transition-all"
                        >
                            <ChevronRight className="text-syra-black" size={20} />
                        </button>
                    </div>
                </motion.div>

                {/* Scrollable Container */}
                <div
                    ref={scrollRef}
                    className="flex gap-4 overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4"
                    style={{ scrollSnapType: "x mandatory" }}
                >
                    {products.map((product: SyraProduct, index: number) => (
                        <motion.div
                            key={product.id}
                            className="flex-shrink-0 w-[280px] md:w-[300px] group cursor-pointer"
                            style={{ scrollSnapAlign: "start" }}
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            onClick={() => onProductClick(product)}
                        >
                            {/* Product Image */}
                            <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-syra-white-soft border border-syra-gray-light/30">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />

                                {/* Badge - SYRA Red */}
                                {product.badge && (
                                    <div className="absolute top-3 left-3 bg-syra-red px-3 py-1">
                                        <span className="text-xs font-bold text-syra-white uppercase tracking-wider">
                                            {product.badge}
                                        </span>
                                    </div>
                                )}

                                {/* Quick Add Overlay */}
                                <div className="absolute inset-0 bg-syra-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onQuickAdd(product);
                                        }}
                                        className="bg-syra-red text-syra-white px-6 py-3 font-bold text-sm uppercase tracking-wider hover:bg-syra-red-dark transition-colors"
                                    >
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
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TrendingCarousel;
