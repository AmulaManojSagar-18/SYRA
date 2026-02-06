import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, ChevronDown, X } from "lucide-react";
import ProductCard, { Product } from "./ProductCard";

interface ProductGridProps {
  onAddToCart: (product: Product) => void;
}

const products: Product[] = [
  {
    id: 1,
    name: "Tailored Wool Blazer",
    brand: "SYRA",
    price: 495,
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
    badge: "New Season",
    isNew: true,
  },
  {
    id: 2,
    name: "Premium Cotton Shirt",
    brand: "SYRA",
    price: 185,
    originalPrice: 220,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80",
  },
  {
    id: 3,
    name: "Slim Fit Trousers",
    brand: "SYRA",
    price: 265,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80",
    badge: "Limited",
  },
  {
    id: 4,
    name: "Cashmere Sweater",
    brand: "SYRA",
    price: 445,
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80",
    isNew: true,
  },
  {
    id: 5,
    name: "Leather Jacket",
    brand: "SYRA",
    price: 895,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80",
    badge: "Best Seller",
  },
  {
    id: 6,
    name: "Oxford Button-Down",
    brand: "SYRA",
    price: 165,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80",
  },
  {
    id: 7,
    name: "Merino Polo",
    brand: "SYRA",
    price: 195,
    image: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=600&q=80",
    isNew: true,
  },
  {
    id: 8,
    name: "Linen Summer Blazer",
    brand: "SYRA",
    price: 385,
    originalPrice: 450,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
  },
];

const filterOptions = {
  size: ["XS", "S", "M", "L", "XL", "XXL"],
  color: ["Black", "White", "Navy", "Grey", "Brown"],
  fabric: ["Cotton", "Wool", "Linen", "Cashmere", "Leather"],
  priceRange: ["Under $200", "$200-$400", "$400-$600", "Over $600"],
};

const sortOptions = [
  { label: "Newest", value: "newest" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Best Sellers", value: "popular" },
];

const ProductGrid = ({ onAddToCart }: ProductGridProps) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState<Record<string, string[]>>({});
  const [sortBy, setSortBy] = useState("newest");
  const [isSortOpen, setIsSortOpen] = useState(false);

  const toggleFilter = (category: string, value: string) => {
    setActiveFilters((prev) => {
      const current = prev[category] || [];
      const updated = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      return { ...prev, [category]: updated };
    });
  };

  const clearFilters = () => setActiveFilters({});

  const activeFilterCount = Object.values(activeFilters).flat().length;

  return (
    <section id="apparel" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <motion.span 
              className="text-foreground/50 text-sm font-mono-accent tracking-wider"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              CURATED SELECTION
            </motion.span>
            <motion.h2 
              className="font-display text-3xl md:text-5xl text-foreground mt-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              The Collection
            </motion.h2>
          </div>

          <div className="flex items-center gap-4">
            {/* Filter Button */}
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="btn-glass rounded-full flex items-center gap-2 text-sm"
            >
              <SlidersHorizontal size={16} />
              Filters
              {activeFilterCount > 0 && (
                <span className="bg-foreground text-[hsl(var(--background))] text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {/* Sort Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsSortOpen(!isSortOpen)}
                className="btn-glass rounded-full flex items-center gap-2 text-sm"
              >
                Sort by
                <ChevronDown size={16} className={`transition-transform ${isSortOpen ? "rotate-180" : ""}`} />
              </button>
              
              <AnimatePresence>
                {isSortOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 top-full mt-2 glass rounded-xl py-2 min-w-[180px] z-20"
                  >
                    {sortOptions.map((option) => (
                      <button
                        key={option.value}
                        onClick={() => {
                          setSortBy(option.value);
                          setIsSortOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                          sortBy === option.value
                            ? "text-foreground bg-foreground/10"
                            : "text-foreground/70 hover:text-foreground hover:bg-foreground/5"
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Filter Panel */}
        <AnimatePresence>
          {isFilterOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mb-10"
            >
              <div className="glass rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-semibold text-foreground">Filters</h3>
                  {activeFilterCount > 0 && (
                    <button
                      onClick={clearFilters}
                      className="text-sm text-foreground/60 hover:text-foreground flex items-center gap-1"
                    >
                      <X size={14} />
                      Clear all
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {Object.entries(filterOptions).map(([category, options]) => (
                    <div key={category}>
                      <h4 className="text-sm font-semibold text-foreground mb-3 capitalize">
                        {category.replace(/([A-Z])/g, " $1").trim()}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {options.map((option) => {
                          const isActive = activeFilters[category]?.includes(option);
                          return (
                            <button
                              key={option}
                              onClick={() => toggleFilter(category, option)}
                              className={`px-3 py-1.5 text-xs rounded-full transition-all ${
                                isActive
                                  ? "bg-foreground text-[hsl(var(--background))]"
                                  : "glass hover:bg-foreground/10"
                              }`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickAdd={onAddToCart}
              index={index}
            />
          ))}
        </div>

        {/* Load More */}
        <div className="flex justify-center mt-12">
          <button className="btn-glass rounded-full">
            Load More Products
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
