import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Package, ChevronRight, Filter, ShoppingBag, ArrowLeft,
    LogIn, Truck, Clock, Check, X, Loader2, Eye
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import Logo from '@/components/Logo';
import { useOrders, Order, ORDER_STATE_CHANGE_EVENT } from '@/hooks/useOrders';
import { useAuth } from '@/contexts/AuthContext';

// ============================================================================
// SYRA ORDERS PAGE
// Premium order management with SYRA theme and animations
// ============================================================================

const STATUS_FILTERS = [
    { value: 'all', label: 'All Orders' },
    { value: 'pending', label: 'Pending' },
    { value: 'confirmed', label: 'Confirmed' },
    { value: 'shipped', label: 'Shipped' },
    { value: 'delivered', label: 'Delivered' },
    { value: 'cancelled', label: 'Cancelled' },
];

const STATUS_CONFIG: Record<string, {
    color: string;
    bgColor: string;
    dotColor: string;
    icon: typeof Clock;
}> = {
    pending: { color: 'text-amber-700', bgColor: 'bg-amber-50', dotColor: 'bg-amber-500', icon: Clock },
    confirmed: { color: 'text-blue-700', bgColor: 'bg-blue-50', dotColor: 'bg-blue-500', icon: Check },
    processing: { color: 'text-purple-700', bgColor: 'bg-purple-50', dotColor: 'bg-purple-500', icon: Package },
    shipped: { color: 'text-indigo-700', bgColor: 'bg-indigo-50', dotColor: 'bg-indigo-500', icon: Truck },
    delivered: { color: 'text-green-700', bgColor: 'bg-green-50', dotColor: 'bg-green-500', icon: Check },
    cancelled: { color: 'text-red-700', bgColor: 'bg-red-50', dotColor: 'bg-red-500', icon: X },
};

// Animation variants
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.08 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const } }
};

const Orders = () => {
    const navigate = useNavigate();
    const { orders, fetchOrders, loading } = useOrders();
    const { isAuthenticated, isLoading: authLoading } = useAuth();
    const [activeFilter, setActiveFilter] = useState('all');
    const [isInitialLoad, setIsInitialLoad] = useState(true);

    // Refetch handler - memoized to prevent unnecessary re-renders
    const handleRefetch = useCallback(() => {
        console.log('[Orders] Refetching orders due to state change event');
        fetchOrders(activeFilter);
    }, [activeFilter, fetchOrders]);

    // Listen for ORDER_STATE_CHANGE events to refresh orders in real-time
    useEffect(() => {
        const handleOrderStateChange = (event: Event) => {
            const customEvent = event as CustomEvent;
            console.log('[Orders] Received order state change:', customEvent.detail);
            handleRefetch();
        };

        window.addEventListener(ORDER_STATE_CHANGE_EVENT, handleOrderStateChange);

        return () => {
            window.removeEventListener(ORDER_STATE_CHANGE_EVENT, handleOrderStateChange);
        };
    }, [handleRefetch]);

    // Initial fetch on mount and when filter changes
    useEffect(() => {
        if (authLoading) return;

        if (isAuthenticated) {
            fetchOrders(activeFilter).finally(() => setIsInitialLoad(false));
        } else {
            setIsInitialLoad(false);
        }
    }, [isAuthenticated, authLoading, activeFilter, fetchOrders]);

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    const formatTime = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleTimeString('en-IN', {
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    // Loading State
    if (authLoading || isInitialLoad) {
        return (
            <div className="min-h-screen bg-syra-white flex items-center justify-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center"
                >
                    <motion.div
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="mb-6"
                    >
                        <span className="text-4xl font-black tracking-tighter text-syra-black">SYRA</span>
                    </motion.div>
                    <Loader2 size={32} className="animate-spin text-syra-red mx-auto mb-4" />
                    <p className="text-syra-gray text-sm font-medium uppercase tracking-wider">Loading your orders...</p>
                </motion.div>
            </div>
        );
    }

    // Not Logged In State
    if (!isAuthenticated) {
        return (
            <>
                <Toaster position="bottom-right" />
                <div className="min-h-screen bg-syra-white">
                    {/* Header */}
                    <header className="sticky top-0 z-50 bg-syra-white/80 backdrop-blur-xl border-b border-syra-gray-light/30">
                        <div className="container mx-auto px-4 py-4">
                            <div className="flex items-center justify-between">
                                <Link to="/" className="flex items-center gap-2 text-syra-gray hover:text-syra-black transition-colors">
                                    <ArrowLeft size={20} />
                                    <span className="text-sm font-medium uppercase tracking-wider hidden sm:inline">Back to Shop</span>
                                </Link>
                                <Link to="/"><Logo className="text-xl" /></Link>
                                <div className="w-24" />
                            </div>
                        </div>
                    </header>

                    {/* Login Required Content */}
                    <main className="container mx-auto px-4 py-16 md:py-24">
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="max-w-md mx-auto text-center"
                        >
                            {/* Animated Icon */}
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                                className="w-24 h-24 mx-auto mb-8 rounded-full bg-gradient-to-br from-syra-red/10 to-syra-red/5 flex items-center justify-center"
                            >
                                <motion.div
                                    animate={{ y: [0, -5, 0] }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                >
                                    <LogIn size={40} className="text-syra-red" />
                                </motion.div>
                            </motion.div>

                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="text-3xl md:text-4xl font-black text-syra-black uppercase tracking-tight mb-4"
                            >
                                Login Required
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                                className="text-syra-gray mb-8 text-lg"
                            >
                                Sign in to view your orders and track your deliveries
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                                className="flex flex-col gap-4"
                            >
                                <Link
                                    to="/signin"
                                    className="w-full py-4 bg-syra-red text-syra-white font-bold uppercase tracking-wider rounded-full hover:bg-syra-red-dark transition-all hover:scale-[1.02] flex items-center justify-center gap-2 shadow-lg shadow-syra-red/20"
                                >
                                    <LogIn size={20} />
                                    Sign In to Continue
                                </Link>

                                <Link
                                    to="/"
                                    className="w-full py-4 border-2 border-syra-black text-syra-black font-bold uppercase tracking-wider rounded-full hover:bg-syra-black hover:text-syra-white transition-all flex items-center justify-center gap-2"
                                >
                                    <ShoppingBag size={20} />
                                    Continue Shopping
                                </Link>
                            </motion.div>

                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.7 }}
                                className="text-syra-gray/60 text-sm mt-8"
                            >
                                Don't have an account?{' '}
                                <Link to="/signup" className="text-syra-red font-semibold hover:underline">
                                    Create one
                                </Link>
                            </motion.p>
                        </motion.div>
                    </main>
                </div>
            </>
        );
    }

    return (
        <>
            <Toaster position="bottom-right" />

            <div className="min-h-screen bg-syra-white">
                {/* Header */}
                <header className="sticky top-0 z-50 bg-syra-white/80 backdrop-blur-xl border-b border-syra-gray-light/30">
                    <div className="container mx-auto px-4 py-4">
                        <div className="flex items-center justify-between">
                            <Link to="/" className="flex items-center gap-2 text-syra-gray hover:text-syra-black transition-colors">
                                <ArrowLeft size={20} />
                                <span className="text-sm font-medium uppercase tracking-wider hidden sm:inline">Back to Shop</span>
                            </Link>
                            <Link to="/"><Logo className="text-xl" /></Link>
                            <div className="w-24" />
                        </div>
                    </div>
                </header>

                {/* Main Content */}
                <main className="container mx-auto px-4 py-8 md:py-12">
                    <div className="max-w-4xl mx-auto">
                        {/* Page Title */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center mb-10"
                        >
                            <h1 className="text-3xl md:text-5xl font-black text-syra-black uppercase tracking-tighter">
                                My Orders
                            </h1>
                            <p className="text-syra-gray mt-3 text-sm uppercase tracking-wider">
                                Track and manage your orders
                            </p>
                        </motion.div>

                        {/* Filter Tabs */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="flex items-center gap-2 mb-10 overflow-x-auto pb-2 scrollbar-hide"
                        >
                            <Filter size={18} className="text-syra-gray flex-shrink-0" />
                            {STATUS_FILTERS.map((filter) => (
                                <motion.button
                                    key={filter.value}
                                    onClick={() => setActiveFilter(filter.value)}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className={`px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all uppercase tracking-wider ${activeFilter === filter.value
                                        ? 'bg-syra-red text-syra-white shadow-lg shadow-syra-red/20'
                                        : 'bg-syra-white border border-syra-gray-light text-syra-gray hover:text-syra-black hover:border-syra-black'
                                        }`}
                                >
                                    {filter.label}
                                </motion.button>
                            ))}
                        </motion.div>

                        {/* Orders List */}
                        <AnimatePresence mode="wait">
                            {loading ? (
                                <motion.div
                                    key="loading"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="space-y-4"
                                >
                                    {[1, 2, 3].map((i) => (
                                        <div key={i} className="bg-syra-white border border-syra-gray-light/30 rounded-2xl p-6 animate-pulse">
                                            <div className="flex items-center justify-between">
                                                <div className="space-y-3">
                                                    <div className="h-5 bg-syra-gray-light/40 rounded-full w-40" />
                                                    <div className="h-4 bg-syra-gray-light/30 rounded-full w-28" />
                                                </div>
                                                <div className="h-8 bg-syra-gray-light/40 rounded-full w-24" />
                                            </div>
                                        </div>
                                    ))}
                                </motion.div>
                            ) : orders.length === 0 ? (
                                <motion.div
                                    key="empty"
                                    initial={{ opacity: 0, y: 40 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    className="text-center py-16"
                                >
                                    {/* Empty State Animation */}
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ type: "spring", stiffness: 200 }}
                                        className="w-28 h-28 mx-auto mb-8 rounded-full bg-gradient-to-br from-syra-gray-light/30 to-syra-gray-light/10 flex items-center justify-center"
                                    >
                                        <motion.div
                                            animate={{ rotate: [0, 10, -10, 0] }}
                                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                        >
                                            <Package size={48} className="text-syra-gray/40" />
                                        </motion.div>
                                    </motion.div>

                                    <motion.h2
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.2 }}
                                        className="text-2xl font-bold text-syra-black mb-3"
                                    >
                                        No Orders Yet
                                    </motion.h2>

                                    <motion.p
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.3 }}
                                        className="text-syra-gray mb-8 max-w-sm mx-auto"
                                    >
                                        Start exploring our collection and add products to your cart to place your first order
                                    </motion.p>

                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.4 }}
                                    >
                                        <Link
                                            to="/"
                                            className="inline-flex items-center gap-3 bg-syra-red text-syra-white py-4 px-8 rounded-full font-bold uppercase tracking-wider hover:bg-syra-red-dark hover:scale-[1.02] transition-all shadow-lg shadow-syra-red/20"
                                        >
                                            <ShoppingBag size={20} />
                                            Start Shopping
                                        </Link>
                                    </motion.div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="orders"
                                    variants={containerVariants}
                                    initial="hidden"
                                    animate="visible"
                                    className="space-y-4"
                                >
                                    {orders.map((order: Order) => {
                                        const statusConfig = STATUS_CONFIG[order.status] || STATUS_CONFIG.pending;
                                        const StatusIcon = statusConfig.icon;

                                        return (
                                            <motion.div
                                                key={order.id}
                                                variants={itemVariants}
                                                whileHover={{ scale: 1.01, y: -2 }}
                                                className="group"
                                            >
                                                <Link
                                                    to={`/orders/${order.order_number}`}
                                                    className="block bg-syra-white border border-syra-gray-light/30 rounded-2xl p-6 hover:border-syra-red/30 hover:shadow-xl hover:shadow-syra-red/5 transition-all duration-300"
                                                >
                                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                                        {/* Order Info */}
                                                        <div className="space-y-2">
                                                            <div className="flex items-center gap-3 flex-wrap">
                                                                <span className="font-black text-syra-black font-mono text-lg tracking-wider">
                                                                    {order.order_number}
                                                                </span>
                                                                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase ${statusConfig.bgColor} ${statusConfig.color}`}>
                                                                    <span className={`w-2 h-2 rounded-full ${statusConfig.dotColor} animate-pulse`} />
                                                                    {order.status}
                                                                </span>
                                                            </div>
                                                            <div className="flex items-center gap-4 text-sm text-syra-gray">
                                                                <span>{formatDate(order.created_at)}</span>
                                                                <span className="w-1 h-1 rounded-full bg-syra-gray-light" />
                                                                <span>{formatTime(order.created_at)}</span>
                                                                <span className="w-1 h-1 rounded-full bg-syra-gray-light" />
                                                                <span>{order.item_count || 0} items</span>
                                                            </div>
                                                        </div>

                                                        {/* Price & Arrow */}
                                                        <div className="flex items-center gap-4">
                                                            <div className="text-right">
                                                                <span className="text-2xl font-black text-syra-red">
                                                                    ₹{order.total.toLocaleString('en-IN')}
                                                                </span>
                                                            </div>
                                                            <div className="flex items-center gap-2">
                                                                <span className="text-xs text-syra-gray uppercase tracking-wider hidden sm:inline opacity-0 group-hover:opacity-100 transition-opacity">
                                                                    Track
                                                                </span>
                                                                <motion.div
                                                                    className="w-10 h-10 rounded-full bg-syra-white-soft border border-syra-gray-light/30 flex items-center justify-center group-hover:bg-syra-red group-hover:border-syra-red transition-all"
                                                                >
                                                                    <ChevronRight
                                                                        size={20}
                                                                        className="text-syra-gray group-hover:text-syra-white transition-colors"
                                                                    />
                                                                </motion.div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Progress Bar for non-delivered/cancelled orders */}
                                                    {['pending', 'confirmed', 'processing', 'shipped'].includes(order.status) && (
                                                        <motion.div
                                                            initial={{ opacity: 0, height: 0 }}
                                                            animate={{ opacity: 1, height: 'auto' }}
                                                            className="mt-4 pt-4 border-t border-dashed border-syra-gray-light/50"
                                                        >
                                                            <div className="flex items-center gap-2">
                                                                <StatusIcon size={16} className="text-syra-red" />
                                                                <span className="text-xs text-syra-gray uppercase tracking-wider">
                                                                    {order.status === 'pending' && 'Order placed, awaiting confirmation'}
                                                                    {order.status === 'confirmed' && 'Order confirmed, preparing for shipment'}
                                                                    {order.status === 'processing' && 'Your order is being processed'}
                                                                    {order.status === 'shipped' && 'Order shipped, on the way to you'}
                                                                </span>
                                                            </div>
                                                            {/* Mini Progress */}
                                                            <div className="h-1 bg-syra-gray-light/30 rounded-full mt-3 overflow-hidden">
                                                                <motion.div
                                                                    className="h-full bg-gradient-to-r from-syra-red to-syra-red/70 rounded-full"
                                                                    initial={{ width: 0 }}
                                                                    animate={{
                                                                        width: order.status === 'pending' ? '25%' :
                                                                            order.status === 'confirmed' ? '50%' :
                                                                                order.status === 'processing' ? '65%' :
                                                                                    order.status === 'shipped' ? '85%' : '100%'
                                                                    }}
                                                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                                                />
                                                            </div>
                                                        </motion.div>
                                                    )}
                                                </Link>
                                            </motion.div>
                                        );
                                    })}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </main>
            </div>
        </>
    );
};

export default Orders;
