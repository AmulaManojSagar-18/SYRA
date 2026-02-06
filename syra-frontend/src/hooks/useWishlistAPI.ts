import { useState, useEffect } from "react";
import apiClient from "@/api/client";

export const useWishlistAPI = () => {
  const [wishlistItems, setWishlistItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Get or create user ID
  const getUserId = () => {
    let userId = localStorage.getItem("userId");
    if (!userId) {
      userId = `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      localStorage.setItem("userId", userId);
    }
    return userId;
  };

  const userId = getUserId();

  // Fetch wishlist on mount
  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiClient.get(`/wishlist/${userId}`);
      setWishlistItems(response.data.data.items || []);
    } catch (err) {
      console.error("Error fetching wishlist:", err);
      setError("Failed to fetch wishlist");
    } finally {
      setLoading(false);
    }
  };

  const addToWishlist = async (product: any): Promise<boolean> => {
    try {
      setError(null);
      await apiClient.post(`/wishlist/${userId}/add`, { product });
      await fetchWishlist();
      return true;
    } catch (err) {
      console.error("Error adding to wishlist:", err);
      setError("Failed to add to wishlist");
      return false;
    }
  };

  const removeFromWishlist = async (productId: number): Promise<boolean> => {
    try {
      setError(null);
      await apiClient.delete(`/wishlist/${userId}/items/${productId}`);
      await fetchWishlist();
      return true;
    } catch (err) {
      console.error("Error removing from wishlist:", err);
      setError("Failed to remove from wishlist");
      return false;
    }
  };

  const isInWishlist = (productId: number): boolean => {
    return wishlistItems.some((item) => item.id === productId);
  };

  return {
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    loading,
    error,
    wishlistCount: wishlistItems.length,
  };
};
