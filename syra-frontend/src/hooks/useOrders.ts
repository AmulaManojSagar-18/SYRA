import { useState, useCallback } from 'react';
import apiClient from '@/api/client';
import { getAuthHeaders } from '@/contexts/AuthContext';

// Custom event for order state changes - enables real-time UI updates
export const ORDER_STATE_CHANGE_EVENT = 'syra_order_state_change';

// Dispatch order state change event
export const dispatchOrderStateChange = (type: 'created' | 'updated' | 'cancelled', orderNumber?: string) => {
    const event = new CustomEvent(ORDER_STATE_CHANGE_EVENT, {
        detail: { type, orderNumber, timestamp: Date.now() }
    });
    window.dispatchEvent(event);
    console.log('[Orders] State change event dispatched:', type, orderNumber);
};

export interface OrderItem {
    id: number;
    product_id: number;
    product_name: string;
    product_image: string;
    quantity: number;
    size: string;
    price: number;
    subtotal: number;
}

export interface OrderStatusHistory {
    id: number;
    status: string;
    message: string;
    created_at: string;
}

export interface Order {
    id: number;
    order_number: string;
    status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
    subtotal: number;
    shipping_cost: number;
    tax: number;
    discount: number;
    total: number;
    shipping_full_name: string;
    shipping_phone: string;
    shipping_email: string;
    shipping_address_line1: string;
    shipping_address_line2?: string;
    shipping_city: string;
    shipping_state: string;
    shipping_postal_code: string;
    shipping_country: string;
    payment_method: 'cod' | 'online' | 'upi';
    payment_status: 'pending' | 'completed' | 'failed' | 'refunded';
    notes?: string;
    created_at: string;
    updated_at: string;
    item_count?: number;
    items?: OrderItem[];
    statusHistory?: OrderStatusHistory[];
}

export interface ShippingAddress {
    fullName: string;
    phone: string;
    email: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    postalCode: string;
    country?: string;
}

export interface CreateOrderData {
    shippingAddress: ShippingAddress;
    paymentMethod: 'cod' | 'online' | 'upi' | 'netbanking';
    notes?: string;
}

export interface CheckoutItem {
    id: number;
    product_id: number;
    name: string;
    price: number;
    image: string;
    quantity: number;
    size: string;
}

export interface CheckoutSummary {
    itemCount: number;
    subtotal: number;
    shippingCost: number;
    tax: number;
    total: number;
}

export interface CheckoutData {
    items: CheckoutItem[];
    summary: CheckoutSummary;
}

export const useOrders = () => {
    const [orders, setOrders] = useState<Order[]>([]);
    const [currentOrder, setCurrentOrder] = useState<Order | null>(null);
    const [checkoutData, setCheckoutData] = useState<CheckoutData | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Initialize checkout - fetch cart from server for authenticated user
    const initializeCheckout = useCallback(async (): Promise<CheckoutData | null> => {
        try {
            setLoading(true);
            setError(null);

            const response = await apiClient.get('/orders/initialize', {
                headers: getAuthHeaders()
            });

            if (response.data.success) {
                setCheckoutData(response.data.data);
                return response.data.data;
            }

            setError(response.data.error || 'Failed to initialize checkout');
            return null;
        } catch (err: any) {
            const errorMessage = err.response?.data?.error || 'Failed to initialize checkout';
            setError(errorMessage);
            return null;
        } finally {
            setLoading(false);
        }
    }, []);

    const createOrder = useCallback(async (orderData: CreateOrderData): Promise<{ success: boolean; orderNumber?: string; orderId?: number }> => {
        try {
            setLoading(true);
            setError(null);

            const response = await apiClient.post('/orders', orderData, {
                headers: getAuthHeaders()
            });

            if (response.data.success) {
                const orderNumber = response.data.data.orderNumber;

                // Dispatch event to notify other components of new order
                dispatchOrderStateChange('created', orderNumber);

                return {
                    success: true,
                    orderNumber: orderNumber,
                    orderId: response.data.data.orderId
                };
            }

            setError(response.data.error || 'Failed to create order');
            return { success: false };
        } catch (err: any) {
            const errorMessage = err.response?.data?.error || 'Failed to create order';
            setError(errorMessage);
            return { success: false };
        } finally {
            setLoading(false);
        }
    }, []);

    const fetchOrders = useCallback(async (status?: string, page: number = 1) => {
        try {
            setLoading(true);
            setError(null);

            const params = new URLSearchParams();
            if (status && status !== 'all') params.append('status', status);
            params.append('page', page.toString());

            const response = await apiClient.get(`/orders?${params.toString()}`, {
                headers: getAuthHeaders()
            });

            if (response.data.success) {
                setOrders(response.data.data.orders);
                return response.data.data;
            }
        } catch (err: any) {
            setError(err.response?.data?.error || 'Failed to fetch orders');
        } finally {
            setLoading(false);
        }
    }, []);

    const getOrderById = useCallback(async (id: string | number): Promise<Order | null> => {
        try {
            setLoading(true);
            setError(null);

            const response = await apiClient.get(`/orders/${id}`, {
                headers: getAuthHeaders()
            });

            if (response.data.success) {
                setCurrentOrder(response.data.data);
                return response.data.data;
            }
            return null;
        } catch (err: any) {
            setError(err.response?.data?.error || 'Failed to fetch order');
            return null;
        } finally {
            setLoading(false);
        }
    }, []);

    const cancelOrder = useCallback(async (id: number, reason?: string): Promise<boolean> => {
        try {
            setLoading(true);
            setError(null);

            const response = await apiClient.put(`/orders/${id}/cancel`, { reason }, {
                headers: getAuthHeaders()
            });

            if (response.data.success) {
                // Refresh orders list
                await fetchOrders();
                return true;
            }

            setError(response.data.error || 'Failed to cancel order');
            return false;
        } catch (err: any) {
            setError(err.response?.data?.error || 'Failed to cancel order');
            return false;
        } finally {
            setLoading(false);
        }
    }, [fetchOrders]);

    return {
        orders,
        currentOrder,
        checkoutData,
        loading,
        error,
        initializeCheckout,
        createOrder,
        fetchOrders,
        getOrderById,
        cancelOrder
    };
};
