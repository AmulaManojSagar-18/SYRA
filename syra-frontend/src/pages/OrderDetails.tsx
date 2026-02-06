import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
    ArrowLeft, Package, MapPin, CreditCard, Truck, Check,
    Clock, X, AlertCircle, Phone, Mail, Loader2, Home
} from 'lucide-react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { toast, Toaster } from 'sonner';
import Logo from '@/components/Logo';
import { useOrders, Order } from '@/hooks/useOrders';
import { useAuth } from '@/contexts/AuthContext';

// ============================================================================
// SYRA ORDER DETAILS PAGE
// Premium order tracking with SYRA aesthetic
// ============================================================================

const STATUS_STEPS = ['pending', 'confirmed', 'processing', 'shipped', 'delivered'];

const STATUS_INFO: Record<string, { icon: typeof Clock; label: string; color: string }> = {
    pending: { icon: Clock, label: 'Order Placed', color: 'bg-yellow-500' },
    confirmed: { icon: Check, label: 'Confirmed', color: 'bg-blue-500' },
    processing: { icon: Package, label: 'Processing', color: 'bg-purple-500' },
    shipped: { icon: Truck, label: 'Shipped', color: 'bg-indigo-500' },
    delivered: { icon: Check, label: 'Delivered', color: 'bg-green-500' },
    cancelled: { icon: X, label: 'Cancelled', color: 'bg-red-500' },
};

const OrderDetails = () => {
    const { orderId } = useParams<{ orderId: string }>();
    const navigate = useNavigate();
    const { getOrderById, cancelOrder, loading } = useOrders();
    const { isAuthenticated, isLoading: authLoading } = useAuth();
    const [order, setOrder] = useState<Order | null>(null);
    const [isCancelling, setIsCancelling] = useState(false);
    const [showCancelModal, setShowCancelModal] = useState(false);
    const [fetchError, setFetchError] = useState(false);

    useEffect(() => {
        // Wait for auth to be ready
        if (authLoading) return;

        if (!isAuthenticated) {
            navigate('/signin');
            return;
        }

        if (orderId) {
            const fetchOrder = async () => {
                try {
                    const orderData = await getOrderById(orderId);
                    if (orderData) {
                        setOrder(orderData);
                    } else {
                        setFetchError(true);
                    }
                } catch (error) {
                    console.error('Error fetching order:', error);
                    setFetchError(true);
                }
            };
            fetchOrder();
        }
    }, [orderId, isAuthenticated, authLoading, navigate, getOrderById]);

    const handleCancelOrder = async () => {
        if (!order) return;

        setIsCancelling(true);
        const success = await cancelOrder(order.id, 'Cancelled by customer');

        if (success) {
            toast.success('Order cancelled successfully');
            // Refresh order data
            const updatedOrder = await getOrderById(orderId!);
            if (updatedOrder) setOrder(updatedOrder);
        } else {
            toast.error('Failed to cancel order');
        }

        setIsCancelling(false);
        setShowCancelModal(false);
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getStatusIndex = (status: string) => {
        return STATUS_STEPS.indexOf(status);
    };

    const canCancel = order && ['pending', 'confirmed'].includes(order.status);

    // Loading State
    if (authLoading || (loading && !order)) {
        return (
            <div className="min-h-screen bg-syra-white flex items-center justify-center">
                <div className="text-center">
                    <div className="mb-6">
                        <span className="text-4xl font-black tracking-tighter text-syra-black animate-pulse">SYRA</span>
                    </div>
                    <Loader2 size={40} className="animate-spin text-syra-red mx-auto mb-4" />
                    <p className="text-syra-gray text-sm font-medium">Loading order details...</p>
                </div>
            </div>
        );
    }

    // Error State
    if (fetchError || !order) {
        return (
            <div className="min-h-screen bg-syra-white flex items-center justify-center">
                <div className="text-center max-w-md mx-auto px-4">
                    <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-syra-gray-light/30 flex items-center justify-center">
                        <AlertCircle size={40} className="text-syra-gray" />
                    </div>
                    <h1 className="text-2xl font-bold text-syra-black mb-3">Order Not Found</h1>
                    <p className="text-syra-gray mb-8">
                        We couldn't find order <span className="font-mono text-syra-red">{orderId}</span>
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            to="/orders"
                            className="inline-flex items-center justify-center gap-2 bg-syra-red text-syra-white px-6 py-3 font-bold uppercase tracking-wider rounded-full hover:bg-syra-red-dark transition-colors"
                        >
                            View All Orders
                        </Link>
                        <Link
                            to="/"
                            className="inline-flex items-center justify-center gap-2 border-2 border-syra-black text-syra-black px-6 py-3 font-bold uppercase tracking-wider rounded-full hover:bg-syra-black hover:text-syra-white transition-colors"
                        >
                            <Home size={18} />
                            Home
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <>
            <Toaster position="bottom-right" />

            {/* Cancel Confirmation Modal */}
            {showCancelModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-syra-white rounded-2xl p-8 max-w-md mx-4 shadow-xl"
                    >
                        <h3 className="text-xl font-bold text-syra-black mb-4">Cancel Order?</h3>
                        <p className="text-syra-gray mb-6">
                            Are you sure you want to cancel order <strong className="text-syra-red">{order.order_number}</strong>? This action cannot be undone.
                        </p>
                        <div className="flex gap-4">
                            <button
                                onClick={() => setShowCancelModal(false)}
                                className="flex-1 py-3 rounded-full border-2 border-syra-black text-syra-black font-semibold hover:bg-syra-black hover:text-syra-white transition-colors"
                            >
                                Keep Order
                            </button>
                            <button
                                onClick={handleCancelOrder}
                                disabled={isCancelling}
                                className="flex-1 py-3 rounded-full bg-syra-red text-syra-white font-semibold hover:bg-syra-red-dark transition-colors disabled:opacity-50"
                            >
                                {isCancelling ? 'Cancelling...' : 'Yes, Cancel'}
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}

            <div className="min-h-screen bg-syra-white">
                {/* Header */}
                <header className="sticky top-0 z-40 bg-syra-white border-b border-syra-gray-light/30">
                    <div className="container mx-auto px-4 py-4">
                        <div className="flex items-center justify-between">
                            <Link to="/orders" className="flex items-center gap-2 text-syra-gray hover:text-syra-black transition-colors">
                                <ArrowLeft size={20} />
                                <span className="text-sm font-medium uppercase tracking-wider hidden sm:inline">Back to Orders</span>
                            </Link>

                            <Link to="/">
                                <Logo className="text-xl" />
                            </Link>

                            <div className="w-24" />
                        </div>
                    </div>
                </header>

                {/* Main Content */}
                <main className="container mx-auto px-4 py-8 md:py-12">
                    <div className="max-w-4xl mx-auto">
                        {/* Order Header */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mb-8"
                        >
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div>
                                    <h1 className="text-2xl md:text-3xl font-black text-syra-red font-mono tracking-wider">
                                        {order.order_number}
                                    </h1>
                                    <p className="text-syra-gray mt-1">{formatDate(order.created_at)}</p>
                                </div>
                                <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold uppercase ${order.status === 'cancelled'
                                    ? 'bg-red-100 text-red-700'
                                    : order.status === 'delivered'
                                        ? 'bg-green-100 text-green-700'
                                        : 'bg-yellow-100 text-yellow-700'
                                    }`}>
                                    {(() => {
                                        const IconComponent = STATUS_INFO[order.status]?.icon;
                                        return IconComponent ? <IconComponent size={16} /> : null;
                                    })()}
                                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                </span>
                            </div>
                        </motion.div>

                        {/* Status Timeline */}
                        {order.status !== 'cancelled' && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="bg-syra-white border border-syra-gray-light/50 rounded-2xl p-6 md:p-8 mb-6"
                            >
                                <h2 className="text-lg font-bold text-syra-black mb-6 uppercase tracking-wider">Order Status</h2>

                                <div className="relative">
                                    {/* Progress Line */}
                                    <div className="absolute top-4 left-0 right-0 h-1 bg-syra-gray-light rounded-full" />
                                    <div
                                        className="absolute top-4 left-0 h-1 bg-syra-red rounded-full transition-all duration-500"
                                        style={{
                                            width: `${(getStatusIndex(order.status) / (STATUS_STEPS.length - 1)) * 100}%`
                                        }}
                                    />

                                    {/* Steps */}
                                    <div className="relative flex justify-between">
                                        {STATUS_STEPS.map((step, index) => {
                                            const isCompleted = getStatusIndex(order.status) >= index;
                                            const isCurrent = order.status === step;
                                            const StepIcon = STATUS_INFO[step].icon;

                                            return (
                                                <div key={step} className="flex flex-col items-center">
                                                    <div
                                                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${isCompleted
                                                            ? 'bg-syra-red text-syra-white'
                                                            : 'bg-syra-gray-light text-syra-gray'
                                                            } ${isCurrent ? 'ring-4 ring-syra-red/30' : ''}`}
                                                    >
                                                        <StepIcon size={16} />
                                                    </div>
                                                    <span className={`text-xs mt-2 text-center hidden sm:block font-medium ${isCompleted ? 'text-syra-black' : 'text-syra-gray'
                                                        }`}>
                                                        {STATUS_INFO[step].label}
                                                    </span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {/* Cancelled Notice */}
                        {order.status === 'cancelled' && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="bg-red-50 border border-red-200 rounded-2xl p-6 mb-6"
                            >
                                <div className="flex items-center gap-3">
                                    <X size={24} className="text-red-500" />
                                    <div>
                                        <p className="font-bold text-red-700">Order Cancelled</p>
                                        <p className="text-sm text-red-600">This order has been cancelled</p>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Order Items */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="bg-syra-white border border-syra-gray-light/50 rounded-2xl p-6 md:p-8"
                            >
                                <h2 className="text-lg font-bold text-syra-black mb-4 flex items-center gap-2 uppercase tracking-wider">
                                    <Package size={20} />
                                    Order Items
                                </h2>

                                <div className="space-y-4">
                                    {order.items?.map((item) => (
                                        <div key={item.id} className="flex gap-4">
                                            <div className="w-20 h-20 rounded-xl overflow-hidden bg-syra-white-soft flex-shrink-0 border border-syra-gray-light/30">
                                                <img
                                                    src={item.product_image}
                                                    alt={item.product_name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="font-semibold text-syra-black truncate">{item.product_name}</p>
                                                <p className="text-sm text-syra-gray">
                                                    Size: {item.size} · Qty: {item.quantity}
                                                </p>
                                                <p className="font-bold text-syra-red mt-1">
                                                    ₹{item.subtotal.toLocaleString('en-IN')}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Divider */}
                                <div className="border-t border-syra-gray-light/50 my-6" />

                                {/* Price Breakdown */}
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-syra-gray">Subtotal</span>
                                        <span className="text-syra-black">₹{order.subtotal.toLocaleString('en-IN')}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-syra-gray">Shipping</span>
                                        <span className={order.shipping_cost === 0 ? 'text-green-600 font-medium' : 'text-syra-black'}>
                                            {order.shipping_cost === 0 ? 'FREE' : `₹${order.shipping_cost}`}
                                        </span>
                                    </div>
                                    {order.discount > 0 && (
                                        <div className="flex justify-between text-green-600">
                                            <span>Discount</span>
                                            <span>-₹{order.discount.toLocaleString('en-IN')}</span>
                                        </div>
                                    )}
                                </div>

                                <div className="border-t border-syra-gray-light/50 mt-4 pt-4">
                                    <div className="flex justify-between items-center">
                                        <span className="font-bold text-syra-black uppercase text-sm">Total</span>
                                        <span className="text-2xl font-black text-syra-red">
                                            ₹{order.total.toLocaleString('en-IN')}
                                        </span>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Shipping & Payment Info */}
                            <div className="space-y-6">
                                {/* Shipping Address */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="bg-syra-white border border-syra-gray-light/50 rounded-2xl p-6"
                                >
                                    <h2 className="text-lg font-bold text-syra-black mb-4 flex items-center gap-2 uppercase tracking-wider">
                                        <MapPin size={20} />
                                        Shipping Address
                                    </h2>

                                    <div className="space-y-2 text-sm">
                                        <p className="font-semibold text-syra-black">{order.shipping_full_name}</p>
                                        <p className="text-syra-gray">{order.shipping_address_line1}</p>
                                        {order.shipping_address_line2 && (
                                            <p className="text-syra-gray">{order.shipping_address_line2}</p>
                                        )}
                                        <p className="text-syra-gray">
                                            {order.shipping_city}, {order.shipping_state} - {order.shipping_postal_code}
                                        </p>
                                        <p className="text-syra-gray">{order.shipping_country}</p>

                                        <div className="border-t border-syra-gray-light/50 mt-4 pt-4 space-y-2">
                                            <div className="flex items-center gap-2 text-syra-gray">
                                                <Phone size={14} />
                                                {order.shipping_phone}
                                            </div>
                                            <div className="flex items-center gap-2 text-syra-gray">
                                                <Mail size={14} />
                                                {order.shipping_email}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>

                                {/* Payment Info */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 }}
                                    className="bg-syra-white border border-syra-gray-light/50 rounded-2xl p-6"
                                >
                                    <h2 className="text-lg font-bold text-syra-black mb-4 flex items-center gap-2 uppercase tracking-wider">
                                        <CreditCard size={20} />
                                        Payment Info
                                    </h2>

                                    <div className="space-y-3 text-sm">
                                        <div className="flex justify-between">
                                            <span className="text-syra-gray">Method</span>
                                            <span className="font-semibold text-syra-black">
                                                {order.payment_method === 'cod' ? 'Cash on Delivery' :
                                                    order.payment_method === 'upi' ? 'UPI' :
                                                        order.payment_method === 'online' ? 'Card' :
                                                            order.payment_method?.toUpperCase()}
                                            </span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-syra-gray">Status</span>
                                            <span className={`font-semibold capitalize ${order.payment_status === 'completed' ? 'text-green-600' :
                                                order.payment_status === 'failed' ? 'text-red-600' :
                                                    'text-yellow-600'
                                                }`}>
                                                {order.payment_status}
                                            </span>
                                        </div>
                                    </div>
                                </motion.div>

                                {/* Cancel Button */}
                                {canCancel && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.5 }}
                                    >
                                        <button
                                            onClick={() => setShowCancelModal(true)}
                                            className="w-full py-3 rounded-full border-2 border-syra-red text-syra-red font-bold uppercase tracking-wider hover:bg-syra-red hover:text-syra-white transition-colors"
                                        >
                                            Cancel Order
                                        </button>
                                    </motion.div>
                                )}

                                {/* Continue Shopping */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.6 }}
                                >
                                    <Link
                                        to="/"
                                        className="w-full py-3 rounded-full bg-syra-black text-syra-white font-bold uppercase tracking-wider hover:bg-syra-gray-dark transition-colors flex items-center justify-center gap-2"
                                    >
                                        Continue Shopping
                                    </Link>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
};

export default OrderDetails;
