import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Package, ArrowRight, ShoppingBag, Download, Loader2 } from 'lucide-react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { Toaster, toast } from '@/components/ui/sonner';
import Logo from '@/components/Logo';
import { useOrders, Order } from '@/hooks/useOrders';
import { useAuth } from '@/contexts/AuthContext';

// ============================================================================
// SYRA ORDER SUCCESS PAGE
// Premium order confirmation with SYRA aesthetic
// ============================================================================

const OrderSuccess = () => {
    const { orderId } = useParams<{ orderId: string }>();
    const navigate = useNavigate();
    const { getOrderById, loading } = useOrders();
    const { isAuthenticated, isLoading: authLoading } = useAuth();
    const [order, setOrder] = useState<Order | null>(null);
    const [fetchError, setFetchError] = useState(false);

    // Fetch order data on mount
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
                        toast.error('Could not load order details');
                    }
                } catch (error) {
                    console.error('Error fetching order:', error);
                    setFetchError(true);
                }
            };
            fetchOrder();
        }
    }, [orderId, isAuthenticated, authLoading, navigate, getOrderById]);

    // Calculate estimated delivery (5-7 days from now)
    const getEstimatedDelivery = () => {
        const start = new Date();
        start.setDate(start.getDate() + 5);
        const end = new Date();
        end.setDate(end.getDate() + 7);

        const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
        return `${start.toLocaleDateString('en-IN', options)} - ${end.toLocaleDateString('en-IN', options)}`;
    };

    // Loading State
    if (authLoading || loading) {
        return (
            <div className="min-h-screen bg-syra-white flex items-center justify-center">
                <div className="text-center">
                    <div className="mb-6">
                        <span className="text-4xl font-black tracking-tighter text-syra-black animate-pulse">SYRA</span>
                    </div>
                    <Loader2 size={40} className="animate-spin text-syra-red mx-auto mb-4" />
                    <p className="text-syra-gray text-sm font-medium">Loading your order...</p>
                </div>
            </div>
        );
    }

    // Error State
    if (fetchError && !order) {
        return (
            <div className="min-h-screen bg-syra-white flex items-center justify-center">
                <div className="text-center max-w-md mx-auto px-4">
                    <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-syra-gray-light/30 flex items-center justify-center">
                        <Package size={40} className="text-syra-gray" />
                    </div>
                    <h1 className="text-2xl font-bold text-syra-black mb-3">Order Not Found</h1>
                    <p className="text-syra-gray mb-8">
                        We couldn't find order details for <span className="font-mono text-syra-red">{orderId}</span>
                    </p>
                    <Link
                        to="/orders"
                        className="inline-flex items-center gap-2 bg-syra-red text-syra-white px-6 py-3 font-bold uppercase tracking-wider rounded-full hover:bg-syra-red-dark transition-colors"
                    >
                        View All Orders
                        <ArrowRight size={18} />
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <>
            <Toaster position="bottom-right" />

            <div className="min-h-screen bg-syra-white flex flex-col">
                {/* Minimal Header */}
                <header className="py-6 border-b border-syra-gray-light/30">
                    <div className="container mx-auto px-4">
                        <Link to="/" className="flex justify-center">
                            <Logo className="text-xl" />
                        </Link>
                    </div>
                </header>

                {/* Main Content */}
                <main className="flex-1 py-12 px-4">
                    <div className="max-w-2xl mx-auto">

                        {/* Success Animation - Red Check */}
                        <motion.div
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                            className="w-24 h-24 mx-auto mb-8 rounded-full bg-syra-red flex items-center justify-center shadow-lg"
                            style={{ boxShadow: '0 8px 32px rgba(255, 0, 0, 0.25)' }}
                        >
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.3, type: 'spring', stiffness: 300 }}
                            >
                                <Check size={48} className="text-syra-white" strokeWidth={3} />
                            </motion.div>
                        </motion.div>

                        {/* Hero Message */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-center mb-10"
                        >
                            <h1 className="text-3xl md:text-4xl font-black text-syra-black uppercase tracking-tight mb-3">
                                Thank You For Your Order
                            </h1>
                            <p className="text-syra-gray text-lg">
                                Your order has been confirmed and is being processed.
                            </p>
                        </motion.div>

                        {/* Order Number - Prominent Display */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-center mb-10"
                        >
                            <p className="text-sm text-syra-gray uppercase tracking-widest mb-2">
                                Order Number
                            </p>
                            <p className="text-2xl md:text-3xl font-black text-syra-red font-mono tracking-wider">
                                {order?.order_number || orderId}
                            </p>
                        </motion.div>

                        {/* Order Summary Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="bg-syra-white border border-syra-gray-light/50 rounded-2xl p-6 md:p-8 mb-8"
                        >
                            {/* Order Items Grid */}
                            {order?.items && order.items.length > 0 && (
                                <div className="mb-6">
                                    <h3 className="text-sm font-bold text-syra-black uppercase tracking-wider mb-4">
                                        Items Ordered
                                    </h3>
                                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                        {order.items.map((item, index) => (
                                            <motion.div
                                                key={item.id || index}
                                                initial={{ opacity: 0, scale: 0.9 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                transition={{ delay: 0.5 + index * 0.1 }}
                                                className="text-center"
                                            >
                                                <div className="aspect-square rounded-xl overflow-hidden bg-syra-white-soft mb-2 border border-syra-gray-light/30">
                                                    <img
                                                        src={item.product_image}
                                                        alt={item.product_name}
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                                <p className="text-xs font-semibold text-syra-black truncate">
                                                    {item.product_name}
                                                </p>
                                                <p className="text-xs text-syra-gray">
                                                    Qty: {item.quantity} | {item.size}
                                                </p>
                                                <p className="text-sm font-bold text-syra-red">
                                                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                                                </p>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Divider */}
                            <div className="border-t border-syra-gray-light/50 my-6" />

                            {/* Order Details Grid */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                <div>
                                    <p className="text-xs text-syra-gray uppercase tracking-wider mb-1">Total</p>
                                    <p className="text-xl font-black text-syra-red">
                                        ₹{order?.total?.toLocaleString('en-IN') || '0'}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-xs text-syra-gray uppercase tracking-wider mb-1">Payment</p>
                                    <p className="text-sm font-bold text-syra-black capitalize">
                                        {order?.payment_method === 'cod' ? 'Cash on Delivery' :
                                            order?.payment_method === 'upi' ? 'UPI' :
                                                order?.payment_method === 'online' ? 'Card' :
                                                    order?.payment_method || 'N/A'}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-xs text-syra-gray uppercase tracking-wider mb-1">Status</p>
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-yellow-100 text-yellow-700 text-xs font-bold uppercase">
                                        <span className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                                        {order?.status || 'Pending'}
                                    </span>
                                </div>
                                <div>
                                    <p className="text-xs text-syra-gray uppercase tracking-wider mb-1">Delivery</p>
                                    <p className="text-sm font-bold text-syra-black">
                                        {getEstimatedDelivery()}
                                    </p>
                                </div>
                            </div>

                            {/* Shipping Address */}
                            {order?.shipping_full_name && (
                                <>
                                    <div className="border-t border-syra-gray-light/50 my-6" />
                                    <div>
                                        <p className="text-xs text-syra-gray uppercase tracking-wider mb-2">Shipping To</p>
                                        <p className="text-sm font-semibold text-syra-black">{order.shipping_full_name}</p>
                                        <p className="text-sm text-syra-gray">
                                            {order.shipping_address_line1}
                                            {order.shipping_address_line2 && `, ${order.shipping_address_line2}`}
                                        </p>
                                        <p className="text-sm text-syra-gray">
                                            {order.shipping_city}, {order.shipping_state} {order.shipping_postal_code}
                                        </p>
                                    </div>
                                </>
                            )}
                        </motion.div>

                        {/* Action Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="flex flex-col sm:flex-row gap-4"
                        >
                            <Link
                                to="/"
                                className="flex-1 flex items-center justify-center gap-2 bg-syra-red text-syra-white py-4 px-6 rounded-full font-bold uppercase tracking-wider hover:bg-syra-red-dark transition-colors"
                            >
                                <ShoppingBag size={18} />
                                Continue Shopping
                            </Link>
                            <Link
                                to={`/orders/${order?.order_number || orderId}`}
                                className="flex-1 flex items-center justify-center gap-2 border-2 border-syra-black text-syra-black py-4 px-6 rounded-full font-bold uppercase tracking-wider hover:bg-syra-black hover:text-syra-white transition-colors"
                            >
                                View Order Details
                                <ArrowRight size={18} />
                            </Link>
                        </motion.div>

                        {/* Download Receipt Link */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                            className="text-center mt-6"
                        >
                            <button
                                onClick={() => toast.info('Receipt download coming soon!')}
                                className="inline-flex items-center gap-2 text-syra-gray hover:text-syra-red transition-colors text-sm font-medium"
                            >
                                <Download size={16} />
                                Download Receipt
                            </button>
                        </motion.div>

                        {/* Email Notice */}
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.7 }}
                            className="text-center text-sm text-syra-gray mt-8"
                        >
                            A confirmation email has been sent to{' '}
                            <strong className="text-syra-black">{order?.shipping_email || 'your email address'}</strong>
                        </motion.p>
                    </div>
                </main>

                {/* Minimal Footer */}
                <footer className="py-6 border-t border-syra-gray-light/30">
                    <div className="container mx-auto px-4 text-center">
                        <p className="text-xs text-syra-gray">
                            Need help? Contact us at{' '}
                            <a href="mailto:support@syra.com" className="text-syra-red hover:underline">
                                support@syra.com
                            </a>
                        </p>
                    </div>
                </footer>
            </div>
        </>
    );
};

export default OrderSuccess;
