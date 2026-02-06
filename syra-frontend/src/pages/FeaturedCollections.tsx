import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import SyraProductCard, { SyraProduct } from "@/components/SyraProductCard";
import ProductQuickView from "@/components/ProductQuickView";
import CartDrawer, { CartItem } from "@/components/CartDrawer";
import ProfileDrawer from "@/components/ProfileDrawer";
import WishlistDrawer from "@/components/WishlistDrawer";
import Footer from "@/components/Footer";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import { useWishlist } from "@/contexts/WishlistContext";

const featuredProducts: SyraProduct[] = [
  {
    id: 201,
    name: "SYRA PREMIUM BOMBER | MIDNIGHT",
    price: 5490,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80",
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
    ],
    badge: "Featured",
    color: "Midnight",
    coins: 54,
    details: {
      fabric: "Premium Nylon with Satin Lining",
      gsm: "350 GSM",
      fit: "Regular fit bomber silhouette",
    },
  },
  {
    id: 202,
    name: "SYRA CROPPED HOODIE | ROSE",
    price: 2790,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80",
      "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=600&q=80",
    ],
    badge: "New",
    color: "Rose",
    coins: 27,
    details: {
      fabric: "100% Cotton French Terry",
      gsm: "300 GSM",
      fit: "Cropped relaxed fit",
    },
  },
  {
    id: 203,
    name: "SYRA WIDE LEG PANTS | STONE",
    price: 2990,
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80",
    ],
    color: "Stone",
    coins: 29,
    details: {
      fabric: "Cotton Twill",
      gsm: "260 GSM",
      fit: "Wide leg with high waist",
    },
  },
  {
    id: 204,
    name: "SYRA DENIM JACKET | WASHED BLUE",
    price: 4290,
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&q=80",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80",
    ],
    badge: "Best Seller",
    color: "Washed Blue",
    coins: 42,
    details: {
      fabric: "100% Premium Denim",
      gsm: "380 GSM",
      fit: "Classic oversized fit",
    },
  },
  {
    id: 205,
    name: "SYRA GRAPHIC TEE | CREAM",
    price: 1490,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600&q=80",
    ],
    color: "Cream",
    coins: 14,
    details: {
      fabric: "100% Organic Cotton",
      gsm: "200 GSM",
      fit: "Boxy oversized fit",
    },
  },
  {
    id: 206,
    name: "SYRA TRACK PANTS | FOREST",
    price: 2290,
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80",
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
    ],
    color: "Forest",
    coins: 22,
    details: {
      fabric: "Cotton Blend with Stretch",
      gsm: "280 GSM",
      fit: "Relaxed tapered fit",
    },
  },
  {
    id: 207,
    name: "SYRA PUFFER VEST | OLIVE",
    price: 3490,
    image: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=600&q=80",
      "https://images.unsplash.com/photo-1565693413579-8a73b6e0a916?w=600&q=80",
    ],
    badge: "Limited",
    color: "Olive",
    coins: 34,
    details: {
      fabric: "Recycled Nylon with Down Fill",
      gsm: "N/A",
      fit: "Regular fit vest",
    },
  },
  {
    id: 208,
    name: "SYRA KNIT SWEATER | CAMEL",
    price: 3190,
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80",
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80",
    ],
    color: "Camel",
    coins: 31,
    details: {
      fabric: "Merino Wool Blend",
      gsm: "320 GSM",
      fit: "Relaxed oversized fit",
    },
  },
];

const FeaturedCollections = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<SyraProduct | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  const { wishlistItems, removeFromWishlist, wishlistCount } = useWishlist();

  const handleAddToCart = useCallback((product: SyraProduct, size?: string) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id && item.size === (size || "M"));
      if (existing) {
        return prev.map((item) =>
          item.id === product.id && item.size === (size || "M")
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { 
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1, 
        size: size || "M",
        brand: "SYRA"
      }];
    });
    
    toast.success(`${product.name} added to bag`, {
      description: "Click the bag icon to view your items",
      action: {
        label: "View Bag",
        onClick: () => setIsCartOpen(true),
      },
    });
  }, []);

  const handleProductClick = (product: SyraProduct) => {
    setSelectedProduct(product);
    setIsQuickViewOpen(true);
  };

  const handleQuickAdd = (product: SyraProduct) => {
    handleAddToCart(product, "M");
  };

  const handleUpdateQuantity = useCallback((id: number, quantity: number) => {
    if (quantity < 1) return;
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  }, []);

  const handleRemoveItem = useCallback((id: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
    toast.info("Item removed from bag");
  }, []);

  const handleAddToCartFromWishlist = useCallback((product: SyraProduct) => {
    handleAddToCart(product, "M");
  }, [handleAddToCart]);

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <Toaster 
        position="bottom-right"
        toastOptions={{
          style: {
            background: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.25)',
            color: 'white',
          },
        }}
      />

      {/* Navigation */}
      <Navigation 
        onCartOpen={() => setIsCartOpen(true)} 
        onProfileOpen={() => setIsProfileOpen(true)}
        onWishlistOpen={() => setIsWishlistOpen(true)}
        cartItemCount={cartItemCount}
        wishlistCount={wishlistCount}
      />

      {/* Hero Section */}
      <section className="min-h-[50vh] flex items-center justify-center pt-24">
        <motion.div 
          className="text-center px-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-foreground/60 hover:text-foreground mb-6 transition-colors"
          >
            <ArrowLeft size={16} />
            <span className="text-sm font-medium">Back to Home</span>
          </Link>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display text-foreground mb-4">
            Featured Collections
          </h1>
          <p className="text-foreground/60 text-lg max-w-xl mx-auto">
            Curated pieces from our latest seasonal drops
          </p>
        </motion.div>
      </section>

      {/* Product Grid */}
      <section className="bg-primary py-8 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredProducts.map((product, index) => (
              <SyraProductCard
                key={product.id}
                product={product}
                onClick={handleProductClick}
                onQuickAdd={handleQuickAdd}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Quick View Modal */}
      <ProductQuickView
        product={selectedProduct}
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
        onAddToCart={handleAddToCart}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />

      {/* Profile Drawer */}
      <ProfileDrawer
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
      />

      {/* Wishlist Drawer */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        items={wishlistItems}
        onRemoveItem={removeFromWishlist}
        onAddToCart={handleAddToCartFromWishlist}
      />
    </>
  );
};

export default FeaturedCollections;
