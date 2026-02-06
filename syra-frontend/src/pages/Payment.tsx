import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CreditCard, Smartphone, Building2, Lock, Loader2, Scan, QrCode, ShoppingBag, CheckCircle, Shield } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'sonner';
import { Toaster } from '@/components/ui/sonner';
import { useOrders, CheckoutItem } from '@/hooks/useOrders';
import { useCart } from '@/hooks/useCart';
import { useAuth } from '@/contexts/AuthContext';

interface PaymentFormData {
    cardNumber: string;
    cardName: string;
    expiryDate: string;
    cvv: string;
    upiId: string;
    bankName: string;
}

interface CheckoutState {
    items: CheckoutItem[];
    subtotal: number;
    shipping: number;
    total: number;
    shippingAddress: any;
    notes?: string;
}

// QR Scanner Component with Red L-Brackets
const QRScannerComponent = ({ total }: { total: number }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center py-6"
        >
            {/* Scan to Pay Header */}
            <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center">
                    <Scan size={16} className="text-white" />
                </div>
                <span className="text-lg font-bold text-black uppercase tracking-wide">Scan to Pay</span>
            </div>

            {/* QR Code Container with Red L-Brackets */}
            <div className="relative w-56 h-56 mb-6">
                {/* Top-Left L-Bracket */}
                <div className="absolute top-0 left-0 w-10 h-10 border-l-4 border-t-4 border-red-500 rounded-tl-xl" />
                {/* Top-Right L-Bracket */}
                <div className="absolute top-0 right-0 w-10 h-10 border-r-4 border-t-4 border-red-500 rounded-tr-xl" />
                {/* Bottom-Left L-Bracket */}
                <div className="absolute bottom-0 left-0 w-10 h-10 border-l-4 border-b-4 border-red-500 rounded-bl-xl" />
                {/* Bottom-Right L-Bracket */}
                <div className="absolute bottom-0 right-0 w-10 h-10 border-r-4 border-b-4 border-red-500 rounded-br-xl" />

                {/* QR Code Inner Box */}
                <div className="absolute inset-5 bg-white border-2 border-gray-200 rounded-xl flex items-center justify-center shadow-inner">
                    <div className="text-center">
                        <QrCode size={100} className="text-black mx-auto mb-2" strokeWidth={1.5} />
                        <p className="text-xs text-gray-500 font-medium">Demo QR Code</p>
                    </div>
                </div>

                {/* Animated Scanning Line */}
                <motion.div
                    className="absolute left-5 right-5 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent rounded-full"
                    initial={{ top: '20px' }}
                    animate={{ top: ['20px', 'calc(100% - 20px)', '20px'] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                />
            </div>

            {/* Amount Display Box */}
            <div className="bg-gray-100 border border-gray-200 rounded-2xl px-8 py-4 text-center mb-4">
                <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-1">Amount to Pay</p>
                <p className="text-3xl font-black text-red-500">₹{total.toLocaleString('en-IN')}</p>
            </div>

            {/* Supported UPI Apps */}
            <div className="flex flex-col items-center gap-2">
                <p className="text-xs text-gray-500 font-medium">Works with all UPI apps</p>
                <div className="flex gap-2">
                    {['GPay', 'PhonePe', 'Paytm', 'BHIM'].map(app => (
                        <span key={app} className="text-xs bg-white border border-gray-200 px-3 py-1.5 rounded-full text-gray-700 font-medium shadow-sm">
                            {app}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

const Payment = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { createOrder } = useOrders();
    const { fetchCart, cartItems, subtotal: cartSubtotal, shipping: cartShipping, total: cartTotal, loading: cartLoading } = useCart();
    const { isLoading: authLoading } = useAuth();

    // Get data from location state (passed from Checkout)
    const locationState = location.state as CheckoutState | null;

    const [orderData, setOrderData] = useState<CheckoutState | null>(null);
    const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'netbanking' | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [isDataReady, setIsDataReady] = useState(false);
    const [formData, setFormData] = useState<PaymentFormData>({
        cardNumber: '',
        cardName: '',
        expiryDate: '',
        cvv: '',
        upiId: '',
        bankName: ''
    });

    // Initialize Payment Data
    useEffect(() => {
        const initPayment = async () => {
            // Wait for auth to be ready
            if (authLoading) {
                console.log('[Payment] Waiting for auth...');
                return;
            }

            console.log('[Payment] Initializing...', { hasLocationState: !!locationState });

            // If we have location state from checkout, use it
            if (locationState && locationState.items && locationState.items.length > 0) {
                console.log('[Payment] Using location state:', locationState.items.length, 'items');
                setOrderData(locationState);
                setIsDataReady(true);
                return;
            }

            // Check localStorage for fallback address/notes
            const savedCheckout = localStorage.getItem('syra_pending_checkout');
            let fallbackAddress = {};
            let fallbackNotes = '';

            if (savedCheckout) {
                try {
                    const parsed = JSON.parse(savedCheckout);
                    fallbackAddress = parsed.shippingAddress || {};
                    fallbackNotes = parsed.notes || '';
                    console.log('[Payment] Recovered address from localStorage');
                } catch (e) {
                    console.error('Error parsing saved checkout:', e);
                }
            }

            // Otherwise, fetch cart data as fallback
            console.log('[Payment] No location state, fetching cart...');
            await fetchCart();
        };

        initPayment();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [authLoading]);

    // Handle cart data as fallback
    useEffect(() => {
        if (!isDataReady && !cartLoading && cartItems.length > 0 && !locationState) {
            console.log('[Payment] Using cart fallback:', cartItems.length, 'items');

            // Try to get address from localStorage
            const savedCheckout = localStorage.getItem('syra_pending_checkout');
            let recoveredAddress = {};
            let recoveredNotes = '';

            if (savedCheckout) {
                try {
                    const parsed = JSON.parse(savedCheckout);
                    recoveredAddress = parsed.shippingAddress || {};
                    recoveredNotes = parsed.notes || '';
                    console.log('[Payment] Recovered address from localStorage for fallback');
                } catch (e) {
                    console.error('Error parsing saved checkout from localStorage:', e);
                }
            }

            setOrderData({
                items: cartItems.map(item => ({
                    id: item.id,
                    product_id: item.id,
                    name: item.name,
                    price: item.price,
                    image: item.image,
                    quantity: item.quantity,
                    size: item.size || 'M'
                })),
                subtotal: cartSubtotal,
                shipping: cartShipping,
                total: cartTotal,
                shippingAddress: recoveredAddress,
                notes: recoveredNotes
            });
            setIsDataReady(true);
        }
    }, [cartLoading, cartItems, cartSubtotal, cartShipping, cartTotal, isDataReady, locationState]);

    // Redirect if no data after loading completes
    useEffect(() => {
        if (!authLoading && !cartLoading && !isDataReady && !locationState) {
            // Give a small delay to allow state to settle
            const timer = setTimeout(() => {
                if (!orderData && cartItems.length === 0) {
                    console.log('[Payment] No data available, redirecting...');
                    toast.error('No order data found. Please start from checkout.');
                    navigate('/checkout');
                }
            }, 500);
            return () => clearTimeout(timer);
        }
    }, [authLoading, cartLoading, isDataReady, locationState, orderData, cartItems, navigate]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;

        if (name === 'cardNumber') {
            const formatted = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim().substring(0, 19);
            setFormData(prev => ({ ...prev, [name]: formatted }));
        } else if (name === 'expiryDate') {
            const formatted = value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2').substring(0, 5);
            setFormData(prev => ({ ...prev, [name]: formatted }));
        } else if (name === 'cvv') {
            const formatted = value.replace(/\D/g, '').substring(0, 4);
            setFormData(prev => ({ ...prev, [name]: formatted }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handlePayment = async () => {
        if (!orderData || !orderData.items || orderData.items.length === 0) {
            toast.error('No items to pay for');
            return;
        }

        if (!paymentMethod) {
            toast.error('Please select a payment method');
            return;
        }

        // Validation based on payment method
        if (paymentMethod === 'card') {
            if (!formData.cardNumber || formData.cardNumber.replace(/\s/g, '').length < 16) {
                toast.error('Please enter a valid card number');
                return;
            }
            if (!formData.cardName.trim()) {
                toast.error('Please enter cardholder name');
                return;
            }
            if (!formData.expiryDate || formData.expiryDate.length < 5) {
                toast.error('Please enter valid expiry date');
                return;
            }
            if (!formData.cvv || formData.cvv.length < 3) {
                toast.error('Please enter valid CVV');
                return;
            }
        } else if (paymentMethod === 'netbanking') {
            if (!formData.bankName) {
                toast.error('Please select your bank');
                return;
            }
        }
        // UPI doesn't require validation for QR scan

        setIsProcessing(true);

        try {
            const result = await createOrder({
                shippingAddress: orderData.shippingAddress || {},
                paymentMethod: paymentMethod === 'card' ? 'online' : paymentMethod,
                notes: orderData.notes || ''
            });

            if (result.success && result.orderNumber) {
                // Clear pending checkout data from localStorage
                localStorage.removeItem('syra_pending_checkout');

                // Backend already cleared the cart in the transaction
                // Just refresh cart state to sync UI
                fetchCart();

                toast.success('Payment successful! Order placed.');
                navigate(`/order-success/${result.orderNumber}`);
            } else {
                toast.error('Payment failed. Please try again.');
            }
        } catch (error) {
            console.error('Payment error:', error);
            toast.error('Payment processing failed. Please try again.');
        } finally {
            setIsProcessing(false);
        }
    };

    // Loading State - Show until data is fully ready
    if (authLoading || cartLoading || !isDataReady) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="text-center">
                    <div className="mb-6">
                        <span className="text-4xl font-black tracking-tighter text-black animate-pulse">SYRA</span>
                    </div>
                    <Loader2 size={40} className="animate-spin text-red-500 mx-auto mb-4" />
                    <p className="text-gray-500 text-sm font-medium">Loading payment details...</p>
                </div>
            </div>
        );
    }

    // Ensure we have data to display
    if (!orderData || !orderData.items || orderData.items.length === 0) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="text-center">
                    <Loader2 size={40} className="animate-spin text-red-500 mx-auto mb-4" />
                    <p className="text-gray-500 text-sm">Preparing your order...</p>
                </div>
            </div>
        );
    }

    const canProceed = paymentMethod !== null;

    return (
        <>
            <Toaster position="bottom-right" />

            <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
                {/* Header */}
                <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
                    <div className="container mx-auto px-4 py-4">
                        <div className="flex items-center justify-between">
                            <button
                                onClick={() => navigate('/checkout')}
                                className="flex items-center gap-2 text-gray-600 hover:text-black transition-colors"
                            >
                                <ArrowLeft size={20} />
                                <span className="text-sm font-medium hidden sm:inline">Back</span>
                            </button>

                            <span className="text-2xl font-black tracking-tighter text-black">SYRA</span>

                            <div className="flex items-center gap-2 text-green-600">
                                <Lock size={16} />
                                <span className="text-xs font-semibold hidden sm:inline">Secure Payment</span>
                            </div>
                        </div>
                    </div>

                    {/* Progress Steps */}
                    <div className="bg-gray-50 border-t border-gray-100">
                        <div className="container mx-auto px-4 py-3">
                            <div className="flex items-center justify-center gap-4 md:gap-8">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center">
                                        <CheckCircle size={16} />
                                    </div>
                                    <span className="text-sm font-medium text-green-600 hidden sm:inline">Shipping</span>
                                </div>
                                <div className="h-px w-12 bg-green-500" />
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center text-sm font-bold">2</div>
                                    <span className="text-sm font-semibold text-black hidden sm:inline">Payment</span>
                                </div>
                                <div className="h-px w-12 bg-gray-300" />
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center text-sm font-bold">3</div>
                                    <span className="text-sm font-medium text-gray-400 hidden sm:inline">Confirmation</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Main Content */}
                <main className="container mx-auto px-4 py-8 md:py-12">
                    <div className="max-w-6xl mx-auto">
                        {/* Page Title */}
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center mb-10"
                        >
                            <h1 className="text-3xl md:text-4xl font-black text-black uppercase tracking-tight">
                                Complete Payment
                            </h1>
                            <p className="text-gray-500 mt-2">Choose your preferred payment method</p>
                        </motion.div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Left Column - Payment Methods */}
                            <div className="lg:col-span-2 space-y-6">
                                {/* Payment Method Selection */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 md:p-8"
                                >
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-12 h-12 rounded-xl bg-red-500 flex items-center justify-center shadow-lg shadow-red-500/30">
                                            <CreditCard size={24} className="text-white" />
                                        </div>
                                        <div>
                                            <h2 className="text-xl font-bold text-black">Payment Method</h2>
                                            <p className="text-sm text-gray-500">Select how you'd like to pay</p>
                                        </div>
                                    </div>

                                    {/* Method Selection Grid */}
                                    <div className="grid grid-cols-3 gap-4 mb-8">
                                        {/* UPI */}
                                        <button
                                            onClick={() => setPaymentMethod('upi')}
                                            className={`p-5 rounded-xl border-2 transition-all ${paymentMethod === 'upi'
                                                ? 'border-red-500 bg-red-50 shadow-lg shadow-red-500/20'
                                                : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
                                                }`}
                                        >
                                            <Smartphone size={28} className={`mx-auto mb-2 ${paymentMethod === 'upi' ? 'text-red-500' : 'text-gray-500'}`} />
                                            <p className={`text-sm font-bold ${paymentMethod === 'upi' ? 'text-red-500' : 'text-black'}`}>UPI</p>
                                            <p className="text-xs text-gray-400 mt-1">Scan & Pay</p>
                                        </button>

                                        {/* Card */}
                                        <button
                                            onClick={() => setPaymentMethod('card')}
                                            className={`p-5 rounded-xl border-2 transition-all ${paymentMethod === 'card'
                                                ? 'border-red-500 bg-red-50 shadow-lg shadow-red-500/20'
                                                : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
                                                }`}
                                        >
                                            <CreditCard size={28} className={`mx-auto mb-2 ${paymentMethod === 'card' ? 'text-red-500' : 'text-gray-500'}`} />
                                            <p className={`text-sm font-bold ${paymentMethod === 'card' ? 'text-red-500' : 'text-black'}`}>Card</p>
                                            <p className="text-xs text-gray-400 mt-1">Debit/Credit</p>
                                        </button>

                                        {/* Net Banking */}
                                        <button
                                            onClick={() => setPaymentMethod('netbanking')}
                                            className={`p-5 rounded-xl border-2 transition-all ${paymentMethod === 'netbanking'
                                                ? 'border-red-500 bg-red-50 shadow-lg shadow-red-500/20'
                                                : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
                                                }`}
                                        >
                                            <Building2 size={28} className={`mx-auto mb-2 ${paymentMethod === 'netbanking' ? 'text-red-500' : 'text-gray-500'}`} />
                                            <p className={`text-sm font-bold ${paymentMethod === 'netbanking' ? 'text-red-500' : 'text-black'}`}>Net Banking</p>
                                            <p className="text-xs text-gray-400 mt-1">All Banks</p>
                                        </button>
                                    </div>

                                    {/* Payment Forms */}
                                    {!paymentMethod && (
                                        <div className="text-center py-12 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
                                            <CreditCard size={48} className="mx-auto text-gray-300 mb-4" />
                                            <p className="text-gray-500 font-medium">Select a payment method above</p>
                                            <p className="text-gray-400 text-sm mt-1">Choose UPI, Card, or Net Banking to continue</p>
                                        </div>
                                    )}

                                    {/* UPI Payment - QR Scanner */}
                                    {paymentMethod === 'upi' && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="bg-gray-50 rounded-xl border border-gray-200 p-6"
                                        >
                                            <QRScannerComponent total={orderData.total} />

                                            <div className="text-center my-6">
                                                <div className="flex items-center gap-4">
                                                    <div className="flex-1 h-px bg-gray-300" />
                                                    <span className="text-xs text-gray-500 font-semibold uppercase">Or enter UPI ID</span>
                                                    <div className="flex-1 h-px bg-gray-300" />
                                                </div>
                                            </div>

                                            <div>
                                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                    UPI ID (Optional)
                                                </label>
                                                <input
                                                    type="text"
                                                    name="upiId"
                                                    value={formData.upiId}
                                                    onChange={handleInputChange}
                                                    placeholder="yourname@upi"
                                                    className="w-full bg-white border-2 border-gray-200 rounded-xl px-4 py-3.5 text-black placeholder:text-gray-400 focus:outline-none focus:border-red-500 transition-all"
                                                />
                                            </div>
                                        </motion.div>
                                    )}

                                    {/* Card Payment Form */}
                                    {paymentMethod === 'card' && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="bg-gray-50 rounded-xl border border-gray-200 p-6 space-y-5"
                                        >
                                            <div>
                                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                    Card Number *
                                                </label>
                                                <input
                                                    type="text"
                                                    name="cardNumber"
                                                    value={formData.cardNumber}
                                                    onChange={handleInputChange}
                                                    placeholder="1234 5678 9012 3456"
                                                    maxLength={19}
                                                    className="w-full bg-white border-2 border-gray-200 rounded-xl px-4 py-3.5 text-black placeholder:text-gray-400 focus:outline-none focus:border-red-500 transition-all font-mono"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                    Cardholder Name *
                                                </label>
                                                <input
                                                    type="text"
                                                    name="cardName"
                                                    value={formData.cardName}
                                                    onChange={handleInputChange}
                                                    placeholder="JOHN DOE"
                                                    className="w-full bg-white border-2 border-gray-200 rounded-xl px-4 py-3.5 text-black placeholder:text-gray-400 focus:outline-none focus:border-red-500 transition-all uppercase"
                                                />
                                            </div>

                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                        Expiry Date *
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="expiryDate"
                                                        value={formData.expiryDate}
                                                        onChange={handleInputChange}
                                                        placeholder="MM/YY"
                                                        maxLength={5}
                                                        className="w-full bg-white border-2 border-gray-200 rounded-xl px-4 py-3.5 text-black placeholder:text-gray-400 focus:outline-none focus:border-red-500 transition-all font-mono"
                                                    />
                                                </div>

                                                <div>
                                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                        CVV *
                                                    </label>
                                                    <input
                                                        type="password"
                                                        name="cvv"
                                                        value={formData.cvv}
                                                        onChange={handleInputChange}
                                                        placeholder="•••"
                                                        maxLength={4}
                                                        className="w-full bg-white border-2 border-gray-200 rounded-xl px-4 py-3.5 text-black placeholder:text-gray-400 focus:outline-none focus:border-red-500 transition-all font-mono"
                                                    />
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-2 pt-2">
                                                <Lock size={14} className="text-green-600" />
                                                <p className="text-xs text-gray-500">Your card details are encrypted and secure</p>
                                            </div>
                                        </motion.div>
                                    )}

                                    {/* Net Banking Form */}
                                    {paymentMethod === 'netbanking' && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="bg-gray-50 rounded-xl border border-gray-200 p-6 space-y-5"
                                        >
                                            <div>
                                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                    Select Your Bank *
                                                </label>
                                                <select
                                                    name="bankName"
                                                    value={formData.bankName}
                                                    onChange={handleInputChange}
                                                    className="w-full bg-white border-2 border-gray-200 rounded-xl px-4 py-3.5 text-black focus:outline-none focus:border-red-500 transition-all cursor-pointer"
                                                >
                                                    <option value="">Choose your bank</option>
                                                    <option value="sbi">State Bank of India</option>
                                                    <option value="hdfc">HDFC Bank</option>
                                                    <option value="icici">ICICI Bank</option>
                                                    <option value="axis">Axis Bank</option>
                                                    <option value="kotak">Kotak Mahindra Bank</option>
                                                    <option value="pnb">Punjab National Bank</option>
                                                    <option value="bob">Bank of Baroda</option>
                                                    <option value="idfc">IDFC First Bank</option>
                                                    <option value="yes">Yes Bank</option>
                                                    <option value="indusind">IndusInd Bank</option>
                                                </select>
                                            </div>

                                            <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
                                                <Building2 size={40} className="mx-auto text-gray-400 mb-3" />
                                                <p className="text-sm text-gray-600 font-medium">Secure Bank Login</p>
                                                <p className="text-xs text-gray-400 mt-1">
                                                    You will be redirected to your bank's secure login page
                                                </p>
                                            </div>
                                        </motion.div>
                                    )}
                                </motion.div>
                            </div>

                            {/* Right Column - Order Summary */}
                            <div className="lg:col-span-1">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 }}
                                    className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6 sticky top-48"
                                >
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center">
                                            <ShoppingBag size={20} className="text-white" />
                                        </div>
                                        <h2 className="text-xl font-bold text-black">Order Summary</h2>
                                    </div>

                                    {/* Items List - Scrollable */}
                                    <div className="space-y-3 max-h-80 overflow-y-auto mb-6 pr-2">
                                        {orderData.items.map((item, index) => (
                                            <div key={`${item.id}-${index}`} className="flex gap-3 p-2 rounded-lg bg-gray-50">
                                                <div className="w-14 h-14 rounded-lg overflow-hidden bg-gray-200 flex-shrink-0">
                                                    <img
                                                        src={item.image}
                                                        alt={item.name}
                                                        className="w-full h-full object-cover"
                                                        onError={(e) => {
                                                            (e.target as HTMLImageElement).src = 'https://via.placeholder.com/100?text=SYRA';
                                                        }}
                                                    />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-semibold text-black truncate">{item.name}</p>
                                                    <p className="text-xs text-gray-500">
                                                        Size: {item.size} × {item.quantity}
                                                    </p>
                                                </div>
                                                <p className="text-sm font-bold text-red-500 whitespace-nowrap">
                                                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                                                </p>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Item Count Badge */}
                                    <div className="text-center mb-4">
                                        <span className="inline-block bg-gray-100 text-gray-600 text-xs font-semibold px-3 py-1.5 rounded-full">
                                            {orderData.items.length} item{orderData.items.length > 1 ? 's' : ''} in order
                                        </span>
                                    </div>

                                    <div className="border-t border-gray-200 my-4" />

                                    {/* Price Breakdown */}
                                    <div className="space-y-3 text-sm">
                                        <div className="flex justify-between">
                                            <span className="text-gray-600">Subtotal</span>
                                            <span className="font-semibold text-black">₹{orderData.subtotal.toLocaleString('en-IN')}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-gray-600">Shipping</span>
                                            <span className={`font-semibold ${orderData.shipping === 0 ? 'text-green-600' : 'text-black'}`}>
                                                {orderData.shipping === 0 ? 'FREE' : `₹${orderData.shipping}`}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="border-t border-gray-200 my-4" />

                                    {/* Total */}
                                    <div className="flex justify-between items-center mb-6">
                                        <span className="text-lg font-bold text-black">Total</span>
                                        <span className="text-2xl font-black text-red-500">
                                            ₹{orderData.total.toLocaleString('en-IN')}
                                        </span>
                                    </div>

                                    {/* Pay Button */}
                                    <button
                                        onClick={handlePayment}
                                        disabled={isProcessing || !canProceed}
                                        className={`w-full rounded-xl py-4 text-base font-bold uppercase tracking-wide transition-all ${canProceed
                                            ? 'bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-500/30 hover:shadow-red-500/50 hover:scale-[1.02] active:scale-[0.98]'
                                            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                            }`}
                                    >
                                        {isProcessing ? (
                                            <span className="flex items-center justify-center gap-2">
                                                <Loader2 size={20} className="animate-spin" />
                                                Processing...
                                            </span>
                                        ) : canProceed ? (
                                            `Pay ₹${orderData.total.toLocaleString('en-IN')}`
                                        ) : (
                                            'Select Payment Method'
                                        )}
                                    </button>

                                    {/* Security Notice */}
                                    <div className="flex items-center justify-center gap-2 mt-4">
                                        <Shield size={14} className="text-green-600" />
                                        <p className="text-xs text-gray-500">
                                            256-bit SSL Encrypted Payment
                                        </p>
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
};

export default Payment;
