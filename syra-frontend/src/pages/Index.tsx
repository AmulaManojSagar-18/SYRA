import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import FeaturedGallery from "@/components/FeaturedGallery";
import MatchTheMode from "@/components/MatchTheMode";
import TrendingCarousel from "@/components/TrendingCarousel";
import Footer from "@/components/Footer";
import ProductQuickView from "@/components/ProductQuickView";
import CartDrawer from "@/components/CartDrawer";
import ProfileDrawer from "@/components/ProfileDrawer";
import WishlistDrawer from "@/components/WishlistDrawer";
import SearchDrawer from "@/components/SearchDrawer";
import { AnimatedLogo } from "@/components/Logo";
import { SyraProduct } from "@/components/SyraProductCard";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import { useWishlist } from "@/contexts/WishlistContext";
import { useCart } from "@/hooks/useCart";

const Index = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<SyraProduct | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  const { cartItems, addToCart, removeFromCart, updateQuantity } = useCart();
  const { wishlistItems, removeFromWishlist, wishlistCount } = useWishlist();

  const handleProductClick = useCallback((product: SyraProduct) => {
    setSelectedProduct(product);
    setIsQuickViewOpen(true);
  }, []);

  const handleQuickAdd = useCallback((product: SyraProduct) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      brand: "SYRA"
    }, 1, "M");

    toast.success(`${product.name} added to bag`, {
      description: "Click the bag icon to view your items",
      action: {
        label: "View Bag",
        onClick: () => setIsCartOpen(true),
      },
    });
  }, [addToCart]);

  const handleAddToCartFromModal = useCallback((product: SyraProduct, size: string) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      brand: "SYRA"
    }, 1, size);
    setIsQuickViewOpen(false);
    toast.success(`${product.name} added to bag`);
  }, [addToCart]);

  const handleUpdateQuantity = useCallback((id: number, quantity: number) => {
    if (quantity < 1) {
      removeFromCart(id);
    } else {
      updateQuantity(id, quantity);
    }
  }, [updateQuantity, removeFromCart]);

  const handleRemoveItem = useCallback((id: number) => {
    removeFromCart(id);
    toast.info("Item removed from bag");
  }, [removeFromCart]);

  const handleAddToCartFromWishlist = useCallback((product: SyraProduct) => {
    handleQuickAdd(product);
  }, [handleQuickAdd]);

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-background">
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: 'rgba(0, 0, 0, 0.9)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            color: 'white',
          },
        }}
      />

      {/* Animated SYRA Logo - Shrinks from hero to navbar on scroll */}
      <AnimatedLogo />

      {/* Navigation */}
      <Navigation
        onCartOpen={() => setIsCartOpen(true)}
        onProfileOpen={() => setIsProfileOpen(true)}
        onWishlistOpen={() => setIsWishlistOpen(true)}
        onSearchOpen={() => setIsSearchOpen(true)}
        cartItemCount={cartItemCount}
        wishlistCount={wishlistCount}
      />

      {/* ===== PROTECTED: Hero Section ===== */}
      <main>
        <Hero />

        {/* ===== Content Sections ===== */}

        {/* Section A: Trending Carousel - Dark Mode */}
        <TrendingCarousel
          onProductClick={handleProductClick}
          onQuickAdd={handleQuickAdd}
        />

        {/* Section B: Featured Gallery - Men/Women Dynamic */}
        <FeaturedGallery
          onProductClick={handleProductClick}
          onQuickAdd={handleQuickAdd}
        />

        {/* Section C: Match The Mode - Mood-Based Navigation (Before Footer) */}
        <MatchTheMode />
      </main>

      {/* Footer */}
      <Footer />

      {/* Product Quick View Modal */}
      <ProductQuickView
        product={selectedProduct}
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
        onAddToCart={handleAddToCartFromModal}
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

      {/* Search Drawer */}
      <SearchDrawer
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onProductClick={handleProductClick}
        onQuickAdd={handleQuickAdd}
      />
    </div>
  );
};

export default Index;
