import { useState, useCallback, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Heart, ShoppingBag, Grid3X3, LayoutGrid, Filter } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ProductQuickView from "@/components/ProductQuickView";
import CartDrawer, { CartItem } from "@/components/CartDrawer";
import ProfileDrawer from "@/components/ProfileDrawer";
import WishlistDrawer from "@/components/WishlistDrawer";
import { SyraProduct } from "@/components/SyraProductCard";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import { useWishlist } from "@/contexts/WishlistContext";
import { useCart } from "@/hooks/useCart";
import { useProductsByMode, ModeType, ModeInfo } from "@/hooks/useProducts";

// Mode background images
const modeBackgrounds: Record<string, string> = {
    essentials: "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=1920",
    luxury: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=1920",
    layers: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=1920",
    workmode: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1920",
};

// Default mode info in case API fails
const defaultModeInfo: Record<string, ModeInfo> = {
    essentials: {
        title: "Elevated Essentials",
        subtitle: "Wardrobe staples that define your everyday style",
        accentText: "Elevated"
    },
    luxury: {
        title: "Quiet Luxury",
        subtitle: "Premium pieces that speak for themselves",
        accentText: "Quiet"
    },
    layers: {
        title: "Smart Layers",
        subtitle: "Master the art of layering",
        accentText: "Smart"
    },
    workmode: {
        title: "Work Mode",
        subtitle: "Professional style that commands respect",
        accentText: "Work"
    }
};

const ModePage = () => {
    const { modeSlug } = useParams<{ modeSlug: string }>();
    const navigate = useNavigate();

    const [gender, setGender] = useState<'Men' | 'Women' | undefined>(undefined);
    const [gridCols, setGridCols] = useState<2 | 3>(3);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isWishlistOpen, setIsWishlistOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<SyraProduct | null>(null);
    const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

    const { cartItems, addToCart, removeFromCart, updateQuantity } = useCart();
    const { wishlistItems, removeFromWishlist, wishlistCount, isInWishlist, toggleWishlist } = useWishlist();

    // Validate mode slug
    const validModes: ModeType[] = ['essentials', 'luxury', 'layers', 'workmode'];
    const isValidMode = modeSlug && validModes.includes(modeSlug as ModeType);

    // Fetch products by mode
    const { data: modeData, isLoading, error } = useProductsByMode(
        isValidMode ? (modeSlug as ModeType) : 'essentials',
        gender
    );

    // Scroll to top on mount and mode change
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [modeSlug]);

    // Redirect if invalid mode
    useEffect(() => {
        if (!isValidMode && modeSlug) {
            navigate('/');
        }
    }, [isValidMode, modeSlug, navigate]);

    const products = modeData?.data || [];
    const modeInfo = modeData?.modeInfo || defaultModeInfo[modeSlug as string] || defaultModeInfo.essentials;

    const handleProductClick = useCallback((product: SyraProduct) => {
        setSelectedProduct(product);
        setIsQuickViewOpen(true);
    }, []);

    const handleQuickAdd = useCallback((product: SyraProduct, size?: string) => {
        addToCart({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            brand: "SYRA"
        }, 1, size || "M");

        toast.success(`${product.name} added to bag`, {
            description: "Click the bag icon to view your items",
            action: {
                label: "View Bag",
                onClick: () => setIsCartOpen(true),
            },
        });
    }, [addToCart]);

    const handleAddToCartFromModal = useCallback((product: SyraProduct, size: string) => {
        handleQuickAdd(product, size);
        setIsQuickViewOpen(false);
    }, [handleQuickAdd]);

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
        handleQuickAdd(product, "M");
    }, [handleQuickAdd]);

    const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    const gridClass = {
        2: "grid-cols-1 sm:grid-cols-2",
        3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    };

    if (!isValidMode) {
        return null;
    }

    return (
        <>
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

            {/* Navigation */}
            <Navigation
                onCartOpen={() => setIsCartOpen(true)}
                onProfileOpen={() => setIsProfileOpen(true)}
                onWishlistOpen={() => setIsWishlistOpen(true)}
                cartItemCount={cartItemCount}
                wishlistCount={wishlistCount}
            />

            <main className="min-h-screen bg-syra-white">
                {/* Hero Section with Mode Info */}
                <section className="relative h-[50vh] md:h-[60vh] overflow-hidden">
                    {/* Background Image */}
                    <div className="absolute inset-0">
                        <img
                            src={modeBackgrounds[modeSlug as string] || modeBackgrounds.essentials}
                            alt={modeInfo.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-syra-black via-syra-black/50 to-transparent" />
                    </div>

                    {/* Content */}
                    <div className="relative h-full flex flex-col justify-end container mx-auto px-4 pb-12">
                        {/* Back Button */}
                        <Link
                            to="/"
                            className="absolute top-24 left-4 flex items-center gap-2 text-syra-white/80 hover:text-syra-white transition-colors"
                        >
                            <ArrowLeft size={20} />
                            <span className="text-sm uppercase tracking-wider">Back to Home</span>
                        </Link>

                        {/* Mode Title */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <span
                                className="block text-syra-red text-2xl md:text-4xl italic font-light tracking-wide"
                                style={{ fontFamily: "'Times New Roman', serif" }}
                            >
                                {modeInfo.accentText}
                            </span>
                            <h1 className="text-syra-white text-5xl md:text-7xl font-bold uppercase tracking-tight leading-none mt-2">
                                {modeInfo.title.split(' ').pop()}
                            </h1>
                            <p className="text-syra-gray text-sm md:text-base mt-4 max-w-md">
                                {modeInfo.subtitle}
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Products Section */}
                <section className="py-12 md:py-16">
                    <div className="container mx-auto px-4">
                        {/* Controls Bar */}
                        <motion.div
                            className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-10"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            {/* Gender Filter */}
                            <div className="flex items-center gap-2">
                                <span className="text-syra-gray text-sm uppercase tracking-wider mr-2">
                                    <Filter size={16} className="inline mr-2" />
                                    Filter:
                                </span>
                                <button
                                    onClick={() => setGender(undefined)}
                                    className={`px-4 py-2 text-sm uppercase tracking-wider transition-all ${gender === undefined
                                        ? "bg-syra-red text-syra-white"
                                        : "bg-syra-white-soft text-syra-black border border-syra-gray-light hover:border-syra-red/50 hover:text-syra-red"
                                        }`}
                                >
                                    All
                                </button>
                                <button
                                    onClick={() => setGender("Men")}
                                    className={`px-4 py-2 text-sm uppercase tracking-wider transition-all ${gender === "Men"
                                        ? "bg-syra-red text-syra-white"
                                        : "bg-syra-white-soft text-syra-black border border-syra-gray-light hover:border-syra-red/50 hover:text-syra-red"
                                        }`}
                                >
                                    Men
                                </button>
                                <button
                                    onClick={() => setGender("Women")}
                                    className={`px-4 py-2 text-sm uppercase tracking-wider transition-all ${gender === "Women"
                                        ? "bg-syra-red text-syra-white"
                                        : "bg-syra-white-soft text-syra-black border border-syra-gray-light hover:border-syra-red/50 hover:text-syra-red"
                                        }`}
                                >
                                    Women
                                </button>
                            </div>

                            {/* Right Side - Count & Grid Toggle */}
                            <div className="flex items-center gap-4">
                                <span className="text-syra-gray text-sm">
                                    {products.length} items
                                </span>

                                {/* Grid Toggle */}
                                <div className="flex items-center gap-2 bg-syra-white-soft border border-syra-gray-light p-1 rounded-lg">
                                    <button
                                        onClick={() => setGridCols(2)}
                                        className={`p-2 rounded-md transition-colors ${gridCols === 2 ? "bg-syra-red text-syra-white" : "text-syra-gray hover:text-syra-black"
                                            }`}
                                    >
                                        <LayoutGrid size={18} />
                                    </button>
                                    <button
                                        onClick={() => setGridCols(3)}
                                        className={`p-2 rounded-md transition-colors ${gridCols === 3 ? "bg-syra-red text-syra-white" : "text-syra-gray hover:text-syra-black"
                                            }`}
                                    >
                                        <Grid3X3 size={18} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>

                        {/* Loading State */}
                        {isLoading && (
                            <div className={`grid ${gridClass[gridCols]} gap-4 md:gap-6`}>
                                {[...Array(6)].map((_, i) => (
                                    <div key={i} className="animate-pulse">
                                        <div className="aspect-[3/4] bg-syra-gray-light/30 rounded-xl" />
                                        <div className="mt-3 h-4 bg-syra-gray-light/30 rounded w-3/4" />
                                        <div className="mt-2 h-4 bg-syra-gray-light/30 rounded w-1/2" />
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Products Grid */}
                        <AnimatePresence mode="wait">
                            {!isLoading && (
                                <motion.div
                                    key={gender || 'all'}
                                    className={`grid ${gridClass[gridCols]} gap-4 md:gap-6`}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    {products.map((product: SyraProduct, index: number) => (
                                        <motion.div
                                            key={product.id}
                                            className="group cursor-pointer"
                                            initial={{ opacity: 0, y: 30 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.05 }}
                                            onClick={() => handleProductClick(product)}
                                        >
                                            {/* Product Image */}
                                            <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-syra-white-soft border border-syra-gray-light/30">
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
                                                            handleQuickAdd(product);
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
                                    No products found for this filter combination.
                                </p>
                                <button
                                    onClick={() => setGender(undefined)}
                                    className="mt-4 px-6 py-3 bg-syra-red text-syra-white uppercase tracking-wider text-sm font-bold hover:bg-syra-red-dark transition-colors"
                                >
                                    Clear Filters
                                </button>
                            </motion.div>
                        )}
                    </div>
                </section>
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
        </>
    );
};

export default ModePage;
