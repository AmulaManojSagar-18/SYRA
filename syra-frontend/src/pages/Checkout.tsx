import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, Phone, Mail, User, FileText, Loader2, ShoppingBag, CreditCard, Truck, Shield } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Toaster } from '@/components/ui/sonner';
import Logo from '@/components/Logo';
import { useCart } from '@/hooks/useCart';
import { ShippingAddress } from '@/hooks/useOrders';
import { useAuth } from '@/contexts/AuthContext';

const INDIAN_STATES = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
    'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
    'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
    'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
    'Delhi', 'Jammu and Kashmir', 'Ladakh'
];

interface FormErrors {
    [key: string]: string;
}

const Checkout = () => {
    const navigate = useNavigate();
    const { cartItems, subtotal, shipping, total, loading: cartLoading, fetchCart } = useCart();
    const { user, isLoading: authLoading } = useAuth();

    const [formData, setFormData] = useState<ShippingAddress>({
        fullName: '',
        phone: '',
        email: '',
        addressLine1: '',
        addressLine2: '',
        city: '',
        state: '',
        postalCode: '',
        country: 'India'
    });

    const [notes, setNotes] = useState('');
    const [errors, setErrors] = useState<FormErrors>({});
    const [isInitialized, setIsInitialized] = useState(false);
    const [cartFetched, setCartFetched] = useState(false);

    // Fetch cart data when auth is ready
    useEffect(() => {
        const loadCart = async () => {
            if (authLoading) return;
            console.log('[Checkout] Auth ready, fetching cart...');
            await fetchCart();
            setCartFetched(true);
        };
        loadCart();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [authLoading]);

    // Check cart after fetch completes
    useEffect(() => {
        if (cartFetched && !cartLoading) {
            console.log('[Checkout] Cart ready, items:', cartItems.length);
            if (cartItems.length === 0) {
                toast.error('Your cart is empty');
                navigate('/');
                return;
            }
            setIsInitialized(true);
        }
    }, [cartFetched, cartLoading, cartItems.length, navigate]);

    // Pre-fill user data
    useEffect(() => {
        if (user && !authLoading) {
            setFormData(prev => ({
                ...prev,
                fullName: `${user.firstName || ''} ${user.lastName || ''}`.trim(),
                email: user.email || ''
            }));
        }
    }, [user, authLoading]);

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {};

        if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        } else if (!/^[6-9]\d{9}$/.test(formData.phone.replace(/\s/g, ''))) {
            newErrors.phone = 'Enter valid 10-digit mobile number';
        }
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Enter valid email address';
        }
        if (!formData.addressLine1.trim()) newErrors.addressLine1 = 'Address is required';
        if (!formData.city.trim()) newErrors.city = 'City is required';
        if (!formData.state) newErrors.state = 'State is required';
        if (!formData.postalCode || !/^\d{6}$/.test(formData.postalCode)) {
            newErrors.postalCode = 'Valid 6-digit PIN code required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateForm()) {
            toast.error('Please fix the form errors');
            return;
        }
        navigate('/payment', {
            state: {
                items: cartItems.map(item => ({
                    id: item.id,
                    product_id: item.id,
                    name: item.name,
                    price: item.price,
                    image: item.image,
                    quantity: item.quantity,
                    size: item.size || 'M'
                })),
                subtotal,
                shipping,
                total,
                shippingAddress: formData,
                notes
            }
        });

        // Save to localStorage as fallback for refresh
        localStorage.setItem('syra_pending_checkout', JSON.stringify({
            shippingAddress: formData,
            notes
        }));
    };

    // Loading State
    if (authLoading || cartLoading || !isInitialized) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="text-center">
                    <div className="mb-6">
                        <span className="text-4xl font-black tracking-tighter text-black animate-pulse">SYRA</span>
                    </div>
                    <Loader2 size={32} className="animate-spin text-red-500 mx-auto mb-4" />
                    <p className="text-gray-500 text-sm">Loading checkout...</p>
                </div>
            </div>
        );
    }

    return (
        <>
            <Toaster position="bottom-right" />

            <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
                {/* Header */}
                <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
                    <div className="container mx-auto px-4 py-4">
                        <div className="flex items-center justify-between">
                            <Link to="/" className="flex items-center gap-2 text-gray-600 hover:text-black transition-colors">
                                <ArrowLeft size={20} />
                                <span className="text-sm font-medium hidden sm:inline">Back to Shop</span>
                            </Link>

                            <span className="text-2xl font-black tracking-tighter text-black">SYRA</span>

                            <div className="flex items-center gap-2 text-gray-500">
                                <Shield size={16} className="text-green-600" />
                                <span className="text-xs font-medium hidden sm:inline">Secure Checkout</span>
                            </div>
                        </div>
                    </div>

                    {/* Progress Steps */}
                    <div className="bg-gray-50 border-t border-gray-100">
                        <div className="container mx-auto px-4 py-3">
                            <div className="flex items-center justify-center gap-4 md:gap-8">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-red-500 text-white flex items-center justify-center text-sm font-bold">1</div>
                                    <span className="text-sm font-semibold text-black hidden sm:inline">Shipping</span>
                                </div>
                                <div className="h-px w-12 bg-gray-300" />
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center text-sm font-bold">2</div>
                                    <span className="text-sm font-medium text-gray-400 hidden sm:inline">Payment</span>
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
                    <form onSubmit={handleSubmit}>
                        <div className="max-w-6xl mx-auto">
                            {/* Page Title */}
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-center mb-10"
                            >
                                <h1 className="text-3xl md:text-4xl font-black text-black uppercase tracking-tight">
                                    Shipping Details
                                </h1>
                                <p className="text-gray-500 mt-2">Enter your delivery address</p>
                            </motion.div>

                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                {/* Left Column - Shipping Form */}
                                <div className="lg:col-span-2 space-y-6">
                                    {/* Shipping Address Card */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 md:p-8"
                                    >
                                        <div className="flex items-center gap-3 mb-6">
                                            <div className="w-12 h-12 rounded-xl bg-red-500 flex items-center justify-center shadow-lg shadow-red-500/30">
                                                <MapPin size={24} className="text-white" />
                                            </div>
                                            <div>
                                                <h2 className="text-xl font-bold text-black">Delivery Address</h2>
                                                <p className="text-sm text-gray-500">Where should we deliver?</p>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                            {/* Full Name */}
                                            <div className="md:col-span-2">
                                                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                                                    <User size={16} className="text-gray-400" />
                                                    Full Name *
                                                </label>
                                                <input
                                                    type="text"
                                                    name="fullName"
                                                    value={formData.fullName}
                                                    onChange={handleInputChange}
                                                    placeholder="John Doe"
                                                    className={`w-full bg-gray-50 border-2 ${errors.fullName ? 'border-red-500' : 'border-gray-200'} rounded-xl px-4 py-3.5 text-black placeholder:text-gray-400 focus:outline-none focus:border-red-500 focus:bg-white transition-all`}
                                                />
                                                {errors.fullName && <p className="text-red-500 text-xs mt-1 font-medium">{errors.fullName}</p>}
                                            </div>

                                            {/* Phone */}
                                            <div>
                                                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                                                    <Phone size={16} className="text-gray-400" />
                                                    Phone Number *
                                                </label>
                                                <input
                                                    type="tel"
                                                    name="phone"
                                                    value={formData.phone}
                                                    onChange={handleInputChange}
                                                    placeholder="9876543210"
                                                    className={`w-full bg-gray-50 border-2 ${errors.phone ? 'border-red-500' : 'border-gray-200'} rounded-xl px-4 py-3.5 text-black placeholder:text-gray-400 focus:outline-none focus:border-red-500 focus:bg-white transition-all`}
                                                />
                                                {errors.phone && <p className="text-red-500 text-xs mt-1 font-medium">{errors.phone}</p>}
                                            </div>

                                            {/* Email */}
                                            <div>
                                                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                                                    <Mail size={16} className="text-gray-400" />
                                                    Email Address *
                                                </label>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleInputChange}
                                                    placeholder="john@example.com"
                                                    className={`w-full bg-gray-50 border-2 ${errors.email ? 'border-red-500' : 'border-gray-200'} rounded-xl px-4 py-3.5 text-black placeholder:text-gray-400 focus:outline-none focus:border-red-500 focus:bg-white transition-all`}
                                                />
                                                {errors.email && <p className="text-red-500 text-xs mt-1 font-medium">{errors.email}</p>}
                                            </div>

                                            {/* Address Line 1 */}
                                            <div className="md:col-span-2">
                                                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                                                    <MapPin size={16} className="text-gray-400" />
                                                    Street Address *
                                                </label>
                                                <input
                                                    type="text"
                                                    name="addressLine1"
                                                    value={formData.addressLine1}
                                                    onChange={handleInputChange}
                                                    placeholder="House/Flat No., Building Name, Street"
                                                    className={`w-full bg-gray-50 border-2 ${errors.addressLine1 ? 'border-red-500' : 'border-gray-200'} rounded-xl px-4 py-3.5 text-black placeholder:text-gray-400 focus:outline-none focus:border-red-500 focus:bg-white transition-all`}
                                                />
                                                {errors.addressLine1 && <p className="text-red-500 text-xs mt-1 font-medium">{errors.addressLine1}</p>}
                                            </div>

                                            {/* Address Line 2 */}
                                            <div className="md:col-span-2">
                                                <label className="text-sm font-semibold text-gray-700 mb-2 block">
                                                    Landmark (Optional)
                                                </label>
                                                <input
                                                    type="text"
                                                    name="addressLine2"
                                                    value={formData.addressLine2}
                                                    onChange={handleInputChange}
                                                    placeholder="Near metro station, mall, etc."
                                                    className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3.5 text-black placeholder:text-gray-400 focus:outline-none focus:border-red-500 focus:bg-white transition-all"
                                                />
                                            </div>

                                            {/* City */}
                                            <div>
                                                <label className="text-sm font-semibold text-gray-700 mb-2 block">City *</label>
                                                <input
                                                    type="text"
                                                    name="city"
                                                    value={formData.city}
                                                    onChange={handleInputChange}
                                                    placeholder="Mumbai"
                                                    className={`w-full bg-gray-50 border-2 ${errors.city ? 'border-red-500' : 'border-gray-200'} rounded-xl px-4 py-3.5 text-black placeholder:text-gray-400 focus:outline-none focus:border-red-500 focus:bg-white transition-all`}
                                                />
                                                {errors.city && <p className="text-red-500 text-xs mt-1 font-medium">{errors.city}</p>}
                                            </div>

                                            {/* State */}
                                            <div>
                                                <label className="text-sm font-semibold text-gray-700 mb-2 block">State *</label>
                                                <select
                                                    name="state"
                                                    value={formData.state}
                                                    onChange={handleInputChange}
                                                    className={`w-full bg-gray-50 border-2 ${errors.state ? 'border-red-500' : 'border-gray-200'} rounded-xl px-4 py-3.5 text-black focus:outline-none focus:border-red-500 focus:bg-white transition-all cursor-pointer`}
                                                >
                                                    <option value="">Select State</option>
                                                    {INDIAN_STATES.map(state => (
                                                        <option key={state} value={state}>{state}</option>
                                                    ))}
                                                </select>
                                                {errors.state && <p className="text-red-500 text-xs mt-1 font-medium">{errors.state}</p>}
                                            </div>

                                            {/* Postal Code */}
                                            <div>
                                                <label className="text-sm font-semibold text-gray-700 mb-2 block">PIN Code *</label>
                                                <input
                                                    type="text"
                                                    name="postalCode"
                                                    value={formData.postalCode}
                                                    onChange={handleInputChange}
                                                    placeholder="400001"
                                                    maxLength={6}
                                                    className={`w-full bg-gray-50 border-2 ${errors.postalCode ? 'border-red-500' : 'border-gray-200'} rounded-xl px-4 py-3.5 text-black placeholder:text-gray-400 focus:outline-none focus:border-red-500 focus:bg-white transition-all`}
                                                />
                                                {errors.postalCode && <p className="text-red-500 text-xs mt-1 font-medium">{errors.postalCode}</p>}
                                            </div>

                                            {/* Country */}
                                            <div>
                                                <label className="text-sm font-semibold text-gray-700 mb-2 block">Country</label>
                                                <input
                                                    type="text"
                                                    name="country"
                                                    value={formData.country}
                                                    disabled
                                                    className="w-full bg-gray-100 border-2 border-gray-200 rounded-xl px-4 py-3.5 text-gray-500 cursor-not-allowed"
                                                />
                                            </div>
                                        </div>
                                    </motion.div>

                                    {/* Order Notes Card */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.1 }}
                                        className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 md:p-8"
                                    >
                                        <div className="flex items-center gap-3 mb-6">
                                            <div className="w-12 h-12 rounded-xl bg-gray-800 flex items-center justify-center">
                                                <FileText size={24} className="text-white" />
                                            </div>
                                            <div>
                                                <h2 className="text-xl font-bold text-black">Order Notes</h2>
                                                <p className="text-sm text-gray-500">Any special delivery instructions?</p>
                                            </div>
                                        </div>

                                        <textarea
                                            name="notes"
                                            value={notes}
                                            onChange={(e) => setNotes(e.target.value)}
                                            placeholder="E.g., Leave at the door, call before delivery..."
                                            rows={4}
                                            className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-4 py-3.5 text-black placeholder:text-gray-400 focus:outline-none focus:border-red-500 focus:bg-white transition-all resize-none"
                                        />
                                    </motion.div>

                                    {/* Features Strip */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.2 }}
                                        className="grid grid-cols-3 gap-4"
                                    >
                                        <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
                                            <Truck size={24} className="mx-auto text-red-500 mb-2" />
                                            <p className="text-xs font-semibold text-black">Free Shipping</p>
                                            <p className="text-xs text-gray-400">Over ₹500</p>
                                        </div>
                                        <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
                                            <Shield size={24} className="mx-auto text-green-500 mb-2" />
                                            <p className="text-xs font-semibold text-black">Secure Payment</p>
                                            <p className="text-xs text-gray-400">256-bit SSL</p>
                                        </div>
                                        <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
                                            <CreditCard size={24} className="mx-auto text-blue-500 mb-2" />
                                            <p className="text-xs font-semibold text-black">Multiple Options</p>
                                            <p className="text-xs text-gray-400">Cards, UPI, COD</p>
                                        </div>
                                    </motion.div>
                                </div>

                                {/* Right Column - Order Summary */}
                                <div className="lg:col-span-1">
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.2 }}
                                        className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6 sticky top-48"
                                    >
                                        <div className="flex items-center gap-3 mb-6">
                                            <div className="w-10 h-10 rounded-xl bg-black flex items-center justify-center">
                                                <ShoppingBag size={20} className="text-white" />
                                            </div>
                                            <h2 className="text-xl font-bold text-black">Order Summary</h2>
                                        </div>

                                        {/* Cart Items */}
                                        <div className="space-y-4 max-h-72 overflow-y-auto mb-6 pr-2">
                                            {cartItems.map((item, index) => (
                                                <div key={`${item.id}-${index}`} className="flex gap-3 p-2 rounded-lg bg-gray-50">
                                                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-200 flex-shrink-0">
                                                        <img
                                                            src={item.image}
                                                            alt={item.name}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-sm font-semibold text-black truncate">{item.name}</p>
                                                        <p className="text-xs text-gray-500">
                                                            Size: {item.size || 'M'} × {item.quantity}
                                                        </p>
                                                        <p className="text-sm font-bold text-red-500 mt-1">
                                                            ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                                                        </p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Items Count */}
                                        <div className="text-center mb-4">
                                            <p className="text-xs text-gray-500">{cartItems.length} item{cartItems.length > 1 ? 's' : ''} in your bag</p>
                                        </div>

                                        <div className="border-t border-gray-200 my-4" />

                                        {/* Price Breakdown */}
                                        <div className="space-y-3 text-sm">
                                            <div className="flex justify-between">
                                                <span className="text-gray-600">Subtotal</span>
                                                <span className="font-semibold text-black">₹{subtotal.toLocaleString('en-IN')}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-gray-600">Shipping</span>
                                                <span className={`font-semibold ${shipping === 0 ? 'text-green-600' : 'text-black'}`}>
                                                    {shipping === 0 ? 'FREE' : `₹${shipping}`}
                                                </span>
                                            </div>
                                            {shipping === 0 && (
                                                <p className="text-xs text-green-600 bg-green-50 px-3 py-1.5 rounded-full inline-block">
                                                    🎉 You saved ₹99 on shipping!
                                                </p>
                                            )}
                                        </div>

                                        <div className="border-t border-gray-200 my-4" />

                                        {/* Total */}
                                        <div className="flex justify-between items-center mb-6">
                                            <span className="text-lg font-bold text-black">Total</span>
                                            <span className="text-2xl font-black text-red-500">
                                                ₹{total.toLocaleString('en-IN')}
                                            </span>
                                        </div>

                                        {/* Continue Button */}
                                        <button
                                            type="submit"
                                            className="w-full bg-red-500 hover:bg-red-600 text-white rounded-xl py-4 text-base font-bold uppercase tracking-wide shadow-lg shadow-red-500/30 hover:shadow-red-500/50 hover:scale-[1.02] transition-all active:scale-[0.98]"
                                        >
                                            Continue to Payment
                                        </button>

                                        {/* Security Notice */}
                                        <div className="flex items-center justify-center gap-2 mt-4">
                                            <Shield size={14} className="text-green-600" />
                                            <p className="text-xs text-gray-500">
                                                Secure & Encrypted Checkout
                                            </p>
                                        </div>
                                    </motion.div>
                                </div>
                            </div>
                        </div>
                    </form>
                </main>
            </div>
        </>
    );
};

export default Checkout;
