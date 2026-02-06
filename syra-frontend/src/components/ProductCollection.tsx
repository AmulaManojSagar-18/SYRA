import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import SyraProductCard, { SyraProduct } from "./SyraProductCard";
import ProductQuickView from "./ProductQuickView";
import { useProducts } from "@/hooks/useProducts";

interface ProductCollectionProps {
  onAddToCart: (product: SyraProduct, size?: string) => void;
  onWishlist?: (product: SyraProduct) => void;
  wishlistItems?: SyraProduct[];
}

const categories = [
  { id: "all", label: "SHOP BY SEASON" },
  { id: "topwear", label: "TOP WEAR" },
  { id: "bottomwear", label: "BOTTOM WEAR" },
  { id: "accessories", label: "ACCESSORIES" },
];

const ProductCollection = ({ onAddToCart, onWishlist, wishlistItems = [] }: ProductCollectionProps) => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState<SyraProduct | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [loadMoreCount, setLoadMoreCount] = useState(8);

  // Fetch products from backend API
  const { data: apiProducts, isLoading, error } = useProducts();

  // Map backend products to include category based on collection
  const allProducts = useMemo(() => {
    if (!apiProducts) return [];

    return apiProducts.map((product: any) => ({
      ...product,
      category: getCategoryFromCollection(product.collection)
    }));
  }, [apiProducts]);

  // Helper function to map collection to category
  function getCategoryFromCollection(collection?: string): string {
    if (!collection) return "topwear";

    const collectionMap: Record<string, string> = {
      'basics': 'topwear',
      'hoodies': 'topwear',
      'graphics': 'topwear',
      'outerwear': 'topwear',
      'bottoms': 'bottomwear',
      'accessories': 'accessories'
    };

    return collectionMap[collection] || "topwear";
  }

  // Filter products by category
  const filteredProducts = useMemo(() => {
    if (activeCategory === "all") {
      return allProducts;
    }
    return allProducts.filter(p => p.category === activeCategory);
  }, [activeCategory, allProducts]);

  const displayedProducts = filteredProducts.slice(0, loadMoreCount);
  const hasMore = loadMoreCount < filteredProducts.length;

  const handleProductClick = (product: SyraProduct) => {
    setSelectedProduct(product);
    setIsQuickViewOpen(true);
  };

  const handleQuickAdd = (product: SyraProduct) => {
    onAddToCart(product, "M");
  };

  const handleAddToCartFromModal = (product: SyraProduct, size: string) => {
    onAddToCart(product, size);
  };

  const handleLoadMore = () => {
    setLoadMoreCount(prev => prev + 8);
  };

  const handleCategoryChange = (categoryId: string) => {
    setActiveCategory(categoryId);
    setLoadMoreCount(8); // Reset load more when changing category
  };

  return (
    <>
      <section className="bg-primary py-8 md:py-16">
        {/* Sub-Navigation Strip */}
        <motion.nav
          className="flex flex-wrap justify-center gap-6 md:gap-12 px-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleCategoryChange(category.id)}
              className={`text-black text-xs md:text-sm font-semibold uppercase tracking-[0.2em] 
                         transition-all duration-300 relative py-2
                         ${activeCategory === category.id ? "opacity-100" : "opacity-60 hover:opacity-100"}`}
            >
              {category.label}
              {activeCategory === category.id && (
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-black"
                  layoutId="activeCategory"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </motion.nav>

        {/* Product Grid */}
        <div className="container mx-auto px-4">
          {isLoading && (
            <div className="flex justify-center items-center py-20">
              <div className="text-black text-sm uppercase tracking-wider">Loading products...</div>
            </div>
          )}

          {error && (
            <div className="flex justify-center items-center py-20">
              <div className="text-red-600 text-sm">Failed to load products. Please check if the backend is running.</div>
            </div>
          )}

          {!isLoading && !error && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {displayedProducts.map((product, index) => (
                  <SyraProductCard
                    key={product.id}
                    product={product}
                    onClick={handleProductClick}
                    onQuickAdd={handleQuickAdd}
                    onWishlist={onWishlist}
                    index={index}
                  />
                ))}
              </div>

              {/* Load More Button */}
              {hasMore && (
                <div className="flex justify-center mt-12">
                  <button
                    onClick={handleLoadMore}
                    className="border border-black px-8 py-3 text-black text-sm font-semibold 
                               uppercase tracking-wider transition-colors hover:bg-black hover:text-white"
                  >
                    Load More
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Quick View Modal */}
      <ProductQuickView
        product={selectedProduct}
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
        onAddToCart={handleAddToCartFromModal}
      />
    </>
  );
};

export default ProductCollection;
