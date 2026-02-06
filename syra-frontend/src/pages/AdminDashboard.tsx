import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "@/api/client";
import { toast } from "sonner";
import {
    ImagePlus,
    Package,
    DollarSign,
    Tag,
    FileText,
    Palette,
    Sparkles,
    ChevronLeft,
    Plus,
    X
} from "lucide-react";

// Product state change event for real-time updates
export const PRODUCT_ADDED_EVENT = 'syra_product_added';

export const dispatchProductAdded = (product: any) => {
    const event = new CustomEvent(PRODUCT_ADDED_EVENT, {
        detail: { product, timestamp: Date.now() }
    });
    window.dispatchEvent(event);
    console.log('[Admin] Product added event dispatched:', product.name);
};

const AdminDashboard = () => {
    const navigate = useNavigate();
    const { user, isAuthenticated } = useAuth();
    const queryClient = useQueryClient();

    // Form state
    const [formData, setFormData] = useState({
        name: "",
        price: "",
        originalPrice: "",
        image: "",
        badge: "",
        color: "",
        sizes: ["S", "M", "L", "XL"] as string[],
        description: "",
        gender: "Men",
        category: "Hoodies",
        modeTag: "essentials",
        isNew: false,
        coins: "0"
    });

    // Redirect non-admin users
    if (!isAuthenticated || user?.role !== 'admin') {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center p-4">
                <motion.div
                    className="text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="w-20 h-20 bg-black/5 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Package size={32} className="text-black/30" />
                    </div>
                    <h1 className="text-2xl font-bold text-black mb-2">Access Denied</h1>
                    <p className="text-black/50 mb-6">You need admin privileges to access this page.</p>
                    <button
                        onClick={() => navigate("/")}
                        className="px-6 py-3 bg-black text-white rounded-xl font-medium hover:bg-black/90 transition-colors"
                    >
                        Return Home
                    </button>
                </motion.div>
            </div>
        );
    }

    // Add product mutation
    const addProductMutation = useMutation({
        mutationFn: async (productData: any) => {
            const response = await apiClient.post("/products/add", productData);
            return response.data;
        },
        onSuccess: (data) => {
            toast.success("Product added successfully!");
            // Invalidate all product queries to refresh data
            queryClient.invalidateQueries({ queryKey: ["products"] });
            // Dispatch event for real-time updates
            dispatchProductAdded(data.data);
            // Reset form
            setFormData({
                name: "",
                price: "",
                originalPrice: "",
                image: "",
                badge: "",
                color: "",
                sizes: ["S", "M", "L", "XL"],
                description: "",
                gender: "Men",
                category: "Hoodies",
                modeTag: "essentials",
                isNew: false,
                coins: "0"
            });
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.error || "Failed to add product");
        }
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.name || !formData.price || !formData.image) {
            toast.error("Please fill in all required fields");
            return;
        }

        addProductMutation.mutate({
            ...formData,
            price: parseFloat(formData.price),
            originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : undefined,
            coins: parseInt(formData.coins) || 0
        });
    };

    const toggleSize = (size: string) => {
        setFormData(prev => ({
            ...prev,
            sizes: prev.sizes.includes(size)
                ? prev.sizes.filter(s => s !== size)
                : [...prev.sizes, size]
        }));
    };

    const categories = ["Hoodies", "Tees", "Bottoms", "Outerwear", "Accessories"];
    const badges = ["", "BESTSELLER", "TRENDING", "NEW", "EXCLUSIVE", "LIMITED", "HOT"];
    const modes = ["essentials", "luxury", "layers", "workmode"];
    const allSizes = ["XS", "S", "M", "L", "XL", "XXL"];

    return (
        <div className="min-h-screen bg-white">
            {/* Header */}
            <header className="border-b border-black/10 sticky top-0 bg-white z-40">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => navigate("/")}
                            className="p-2 hover:bg-black/5 rounded-full transition-colors"
                        >
                            <ChevronLeft size={20} />
                        </button>
                        <div>
                            <h1 className="text-xl font-bold text-black tracking-tight">SYRA Admin</h1>
                            <p className="text-xs text-black/50">Product Management</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-black/50">Logged in as</span>
                        <span className="text-xs font-semibold text-red-500">{user?.firstName}</span>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-8 max-w-2xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    {/* Form Card */}
                    <div className="bg-white border border-black/10 rounded-xl shadow-sm overflow-hidden">
                        {/* Form Header */}
                        <div className="bg-black p-6">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
                                    <Plus size={20} className="text-white" />
                                </div>
                                <div>
                                    <h2 className="text-lg font-bold text-white">Add New Product</h2>
                                    <p className="text-white/60 text-sm">Fill in the details below</p>
                                </div>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-6">
                            {/* Image URL */}
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-sm font-medium text-black">
                                    <ImagePlus size={16} className="text-red-500" />
                                    Product Image URL *
                                </label>
                                <input
                                    type="url"
                                    value={formData.image}
                                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                    placeholder="https://images.unsplash.com/..."
                                    className="w-full px-4 py-3 border border-black/10 rounded-xl text-sm focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all"
                                    required
                                />
                                {formData.image && (
                                    <div className="relative w-32 h-40 rounded-lg overflow-hidden border border-black/10">
                                        <img
                                            src={formData.image}
                                            alt="Preview"
                                            className="w-full h-full object-cover"
                                            onError={(e) => (e.currentTarget.src = 'https://via.placeholder.com/128x160?text=Invalid+URL')}
                                        />
                                    </div>
                                )}
                            </div>

                            {/* Product Name */}
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-sm font-medium text-black">
                                    <Package size={16} className="text-red-500" />
                                    Product Name *
                                </label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="Men's Alpha Hoodie"
                                    className="w-full px-4 py-3 border border-black/10 rounded-xl text-sm font-medium focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all"
                                    required
                                />
                            </div>

                            {/* Price Row */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="flex items-center gap-2 text-sm font-medium text-black">
                                        <DollarSign size={16} className="text-red-500" />
                                        Price (₹) *
                                    </label>
                                    <input
                                        type="number"
                                        value={formData.price}
                                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                        placeholder="2999"
                                        className="w-full px-4 py-3 border border-black/10 rounded-xl text-sm focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all"
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="flex items-center gap-2 text-sm font-medium text-black">
                                        <DollarSign size={16} className="text-black/30" />
                                        Original Price (₹)
                                    </label>
                                    <input
                                        type="number"
                                        value={formData.originalPrice}
                                        onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })}
                                        placeholder="3499"
                                        className="w-full px-4 py-3 border border-black/10 rounded-xl text-sm focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all"
                                    />
                                </div>
                            </div>

                            {/* Gender & Category */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-black">Gender *</label>
                                    <div className="flex gap-2">
                                        {["Men", "Women"].map((g) => (
                                            <button
                                                key={g}
                                                type="button"
                                                onClick={() => setFormData({ ...formData, gender: g })}
                                                className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all ${formData.gender === g
                                                        ? "bg-black text-white"
                                                        : "bg-black/5 text-black hover:bg-black/10"
                                                    }`}
                                            >
                                                {g}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-black">Category *</label>
                                    <select
                                        value={formData.category}
                                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                        className="w-full px-4 py-3 border border-black/10 rounded-xl text-sm focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all bg-white"
                                    >
                                        {categories.map((cat) => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Size Toggles */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-black">Available Sizes</label>
                                <div className="flex flex-wrap gap-2">
                                    {allSizes.map((size) => (
                                        <button
                                            key={size}
                                            type="button"
                                            onClick={() => toggleSize(size)}
                                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${formData.sizes.includes(size)
                                                    ? "bg-red-500 text-white"
                                                    : "bg-black/5 text-black hover:bg-black/10"
                                                }`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Badge & Color Row */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="flex items-center gap-2 text-sm font-medium text-black">
                                        <Tag size={16} className="text-red-500" />
                                        Badge
                                    </label>
                                    <select
                                        value={formData.badge}
                                        onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                                        className="w-full px-4 py-3 border border-black/10 rounded-xl text-sm focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all bg-white"
                                    >
                                        {badges.map((badge) => (
                                            <option key={badge} value={badge}>{badge || "None"}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="flex items-center gap-2 text-sm font-medium text-black">
                                        <Palette size={16} className="text-red-500" />
                                        Color
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.color}
                                        onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                                        placeholder="Black"
                                        className="w-full px-4 py-3 border border-black/10 rounded-xl text-sm focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all"
                                    />
                                </div>
                            </div>

                            {/* Mode Tag */}
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-sm font-medium text-black">
                                    <Sparkles size={16} className="text-red-500" />
                                    Mode Tag
                                </label>
                                <div className="flex flex-wrap gap-2">
                                    {modes.map((mode) => (
                                        <button
                                            key={mode}
                                            type="button"
                                            onClick={() => setFormData({ ...formData, modeTag: mode })}
                                            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${formData.modeTag === mode
                                                    ? "bg-black text-white"
                                                    : "bg-black/5 text-black hover:bg-black/10"
                                                }`}
                                        >
                                            {mode}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Description */}
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-sm font-medium text-black">
                                    <FileText size={16} className="text-red-500" />
                                    Description
                                </label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    placeholder="Premium heavyweight hoodie with soft interior..."
                                    rows={3}
                                    className="w-full px-4 py-3 border border-black/10 rounded-xl text-sm focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all resize-none"
                                />
                            </div>

                            {/* New Arrival Toggle & Coins */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-black">New Arrival</label>
                                    <button
                                        type="button"
                                        onClick={() => setFormData({ ...formData, isNew: !formData.isNew })}
                                        className={`w-full py-3 rounded-xl text-sm font-medium transition-all ${formData.isNew
                                                ? "bg-red-500 text-white"
                                                : "bg-black/5 text-black hover:bg-black/10"
                                            }`}
                                    >
                                        {formData.isNew ? "✓ Yes" : "No"}
                                    </button>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-black">SYRA Coins</label>
                                    <input
                                        type="number"
                                        value={formData.coins}
                                        onChange={(e) => setFormData({ ...formData, coins: e.target.value })}
                                        placeholder="100"
                                        className="w-full px-4 py-3 border border-black/10 rounded-xl text-sm focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all"
                                    />
                                </div>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={addProductMutation.isPending}
                                className="w-full py-4 bg-red-500 text-white rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {addProductMutation.isPending ? (
                                    <>
                                        <motion.div
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                            className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                                        />
                                        Publishing...
                                    </>
                                ) : (
                                    <>
                                        <Plus size={18} />
                                        Publish Product
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </motion.div>
            </main>
        </div>
    );
};

export default AdminDashboard;
