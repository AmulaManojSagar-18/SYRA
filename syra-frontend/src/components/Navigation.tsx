import { motion, useScroll, useTransform } from "framer-motion";
import { Search, User, Heart, ShoppingBag } from "lucide-react";
import Logo from "./Logo";

interface NavigationProps {
  onCartOpen: () => void;
  onProfileOpen?: () => void;
  onWishlistOpen?: () => void;
  onSearchOpen?: () => void;
  cartItemCount: number;
  wishlistCount?: number;
}

const Navigation = ({ onCartOpen, onProfileOpen, onWishlistOpen, onSearchOpen, cartItemCount, wishlistCount = 0 }: NavigationProps) => {
  const { scrollY } = useScroll();

  const headerOpacity = useTransform(scrollY, [200, 350], [0, 1]);
  const headerY = useTransform(scrollY, [200, 350], [-100, 0]);

  return (
    <>
      <motion.header
        className="fixed top-4 left-4 right-4 z-40"
        style={{ opacity: headerOpacity, y: headerY }}
      >
        <div className="container mx-auto px-6 md:px-8 bg-white/10 backdrop-blur-2xl backdrop-saturate-150 border border-white/30 rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.3)]">
          <div className="flex items-center justify-center h-16 md:h-20">
            {/* Left Actions */}
            <div className="absolute left-6 flex items-center gap-2 md:gap-4">
              {/* Search Button */}
              <button
                onClick={onSearchOpen}
                className="p-2 text-foreground/90 hover:text-foreground transition-colors"
              >
                <Search size={20} />
              </button>
            </div>

            {/* Centered Logo */}
            <Logo className="text-2xl md:text-3xl text-foreground" isInHeader />

            {/* Right Actions */}
            <div className="absolute right-6 flex items-center gap-1 md:gap-4">
              <button
                onClick={onWishlistOpen}
                className="relative p-2 text-foreground/90 hover:text-foreground transition-colors"
              >
                <Heart size={20} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-foreground text-[hsl(var(--background))] text-xs w-5 h-5 rounded-full flex items-center justify-center font-semibold">
                    {wishlistCount}
                  </span>
                )}
              </button>

              <button
                onClick={onCartOpen}
                className="relative p-2 text-foreground/90 hover:text-foreground transition-colors"
              >
                <ShoppingBag size={20} />
                {cartItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-foreground text-[hsl(var(--background))] text-xs w-5 h-5 rounded-full flex items-center justify-center font-semibold">
                    {cartItemCount}
                  </span>
                )}
              </button>

              <button
                onClick={onProfileOpen}
                className="p-2 text-foreground/90 hover:text-foreground transition-colors"
              >
                <User size={20} />
              </button>
            </div>
          </div>
        </div>
      </motion.header>
    </>
  );
};

export default Navigation;
