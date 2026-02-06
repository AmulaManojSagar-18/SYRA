import { useState, useEffect, useCallback } from "react";
import apiClient from "@/api/client";
import { CartItem } from "@/components/CartDrawer";
import { getCurrentUserId, getAuthHeaders, AUTH_STATE_CHANGE_EVENT } from "@/contexts/AuthContext";

export const useCart = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Get current user ID (authenticated user or guest)
  const getUserId = useCallback(() => {
    return getCurrentUserId();
  }, []);

  // Fetch cart
  const fetchCart = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const userId = getUserId();
      const response = await apiClient.get(`/cart/${userId}`, {
        headers: getAuthHeaders()
      });
      setCartItems(response.data.data.items || []);
    } catch (err) {
      console.error("Error fetching cart:", err);
      setError("Failed to fetch cart");
      // On error, ensure cart is empty
      setCartItems([]);
    } finally {
      setLoading(false);
    }
  }, [getUserId]);

  // Clear cart locally (for logout)
  const clearCartLocally = useCallback(() => {
    setCartItems([]);
    setError(null);
  }, []);

  // Listen for auth state changes (login/logout/register)
  useEffect(() => {
    const handleAuthStateChange = (event: CustomEvent<{ type: string }>) => {
      const { type } = event.detail;

      if (type === 'logout') {
        // Clear cart immediately on logout
        clearCartLocally();
        // Fetch new guest cart (will be empty)
        setTimeout(() => fetchCart(), 100);
      } else if (type === 'login' || type === 'register') {
        // Fetch user's cart on login/register
        fetchCart();
      }
    };

    window.addEventListener(AUTH_STATE_CHANGE_EVENT, handleAuthStateChange as EventListener);

    return () => {
      window.removeEventListener(AUTH_STATE_CHANGE_EVENT, handleAuthStateChange as EventListener);
    };
  }, [fetchCart, clearCartLocally]);

  // Fetch cart on mount
  useEffect(() => {
    fetchCart();
  }, []);

  const addToCart = async (
    product: any,
    quantity: number,
    size?: string
  ): Promise<boolean> => {
    try {
      setError(null);
      const userId = getUserId();
      await apiClient.post(`/cart/${userId}/add`, {
        product,
        quantity,
        size: size || "M",
      }, {
        headers: getAuthHeaders()
      });
      await fetchCart();
      return true;
    } catch (err) {
      console.error("Error adding to cart:", err);
      setError("Failed to add to cart");
      return false;
    }
  };

  const removeFromCart = async (productId: number): Promise<boolean> => {
    try {
      setError(null);
      const userId = getUserId();
      await apiClient.delete(`/cart/${userId}/items/${productId}`, {
        headers: getAuthHeaders()
      });
      await fetchCart();
      return true;
    } catch (err) {
      console.error("Error removing from cart:", err);
      setError("Failed to remove from cart");
      return false;
    }
  };

  const updateQuantity = async (
    productId: number,
    quantity: number
  ): Promise<boolean> => {
    try {
      setError(null);
      if (quantity < 1) {
        return removeFromCart(productId);
      }
      const userId = getUserId();
      await apiClient.put(`/cart/${userId}/items/${productId}`, { quantity }, {
        headers: getAuthHeaders()
      });
      await fetchCart();
      return true;
    } catch (err) {
      console.error("Error updating quantity:", err);
      setError("Failed to update quantity");
      return false;
    }
  };

  const clearCart = async (): Promise<boolean> => {
    try {
      setError(null);
      const userId = getUserId();
      await apiClient.delete(`/cart/${userId}`, {
        headers: getAuthHeaders()
      });
      setCartItems([]);
      return true;
    } catch (err) {
      console.error("Error clearing cart:", err);
      setError("Failed to clear cart");
      return false;
    }
  };

  // Calculate totals
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shipping = subtotal > 500 ? 0 : 25;
  const total = subtotal + shipping;
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return {
    cartItems,
    cartCount,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    fetchCart,
    loading,
    error,
    subtotal,
    shipping,
    total,
  };
};
