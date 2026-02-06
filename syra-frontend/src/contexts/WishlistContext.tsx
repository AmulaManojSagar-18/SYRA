import React, { createContext, useContext, useState, useCallback, ReactNode, useEffect } from "react";
import { SyraProduct } from "@/components/SyraProductCard";
import { toast } from "sonner";
import apiClient from "@/api/client";
import { getCurrentUserId, getAuthHeaders, AUTH_STATE_CHANGE_EVENT } from "@/contexts/AuthContext";

interface WishlistContextType {
  wishlistItems: SyraProduct[];
  addToWishlist: (product: SyraProduct) => void;
  removeFromWishlist: (id: number) => void;
  toggleWishlist: (product: SyraProduct) => void;
  isInWishlist: (id: number) => boolean;
  wishlistCount: number;
  fetchWishlist: () => Promise<void>;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export const WishlistProvider = ({ children }: { children: ReactNode }) => {
  const [wishlistItems, setWishlistItems] = useState<SyraProduct[]>([]);

  // Get current user ID (uses authenticated user ID or guest ID)
  const getUserId = useCallback(() => {
    return getCurrentUserId();
  }, []);

  // Fetch wishlist
  const fetchWishlist = useCallback(async () => {
    try {
      const userId = getUserId();
      const response = await apiClient.get(`/wishlist/${userId}`, {
        headers: getAuthHeaders()
      });
      setWishlistItems(response.data.data.items || []);
    } catch (err) {
      console.error("Error fetching wishlist:", err);
      // On error, ensure wishlist is empty
      setWishlistItems([]);
    }
  }, [getUserId]);

  // Clear wishlist locally (for logout)
  const clearWishlistLocally = useCallback(() => {
    setWishlistItems([]);
  }, []);

  // Listen for auth state changes (login/logout/register)
  useEffect(() => {
    const handleAuthStateChange = (event: CustomEvent<{ type: string }>) => {
      const { type } = event.detail;

      if (type === 'logout') {
        // Clear wishlist immediately on logout
        clearWishlistLocally();
        // Fetch new guest wishlist (will be empty)
        setTimeout(() => fetchWishlist(), 100);
      } else if (type === 'login' || type === 'register') {
        // Fetch user's wishlist on login/register
        fetchWishlist();
      }
    };

    window.addEventListener(AUTH_STATE_CHANGE_EVENT, handleAuthStateChange as EventListener);

    return () => {
      window.removeEventListener(AUTH_STATE_CHANGE_EVENT, handleAuthStateChange as EventListener);
    };
  }, [fetchWishlist, clearWishlistLocally]);

  // Fetch wishlist on mount
  useEffect(() => {
    fetchWishlist();
  }, []);

  const addToWishlist = useCallback(async (product: SyraProduct) => {
    try {
      const userId = getUserId();
      await apiClient.post(`/wishlist/${userId}/add`, { product }, {
        headers: getAuthHeaders()
      });
      await fetchWishlist();
      toast.success(`${product.name} added to wishlist`, {
        description: "Click the heart icon to view your wishlist",
      });
    } catch (err) {
      console.error("Error adding to wishlist:", err);
      toast.error("Failed to add to wishlist");
    }
  }, [getUserId, fetchWishlist]);

  const removeFromWishlist = useCallback(async (id: number) => {
    try {
      const userId = getUserId();
      await apiClient.delete(`/wishlist/${userId}/items/${id}`, {
        headers: getAuthHeaders()
      });
      await fetchWishlist();
      toast.info("Removed from wishlist");
    } catch (err) {
      console.error("Error removing from wishlist:", err);
      toast.error("Failed to remove from wishlist");
    }
  }, [getUserId, fetchWishlist]);

  const toggleWishlist = useCallback(async (product: SyraProduct) => {
    if (wishlistItems.some((item) => item.id === product.id)) {
      await removeFromWishlist(product.id);
    } else {
      await addToWishlist(product);
    }
  }, [wishlistItems, addToWishlist, removeFromWishlist]);

  const isInWishlist = useCallback((id: number) => {
    return wishlistItems.some((item) => item.id === id);
  }, [wishlistItems]);

  const wishlistCount = wishlistItems.length;

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        isInWishlist,
        wishlistCount,
        fetchWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
};
