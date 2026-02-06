import { motion, AnimatePresence } from "framer-motion";
import { X, User, Settings, Package, LogOut, Mail, Lock, Star, MessageSquare, Shield } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

interface ProfileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const ProfileDrawer = ({ isOpen, onClose }: ProfileDrawerProps) => {
  const navigate = useNavigate();
  const { user, isAuthenticated, login, register, logout, isLoading } = useAuth();
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [activeSection, setActiveSection] = useState<string>("menu"); // "menu", "reviews", "account", "settings"

  // Debug: Log user role
  console.log('[ProfileDrawer] User:', user?.email, 'Role:', user?.role);

  // Build menu items - Admin shown for admin users only
  const menuItems = [
    { icon: User, label: "My Account", action: "account" },
    { icon: Package, label: "Orders", action: "orders" },
    { icon: MessageSquare, label: "Reviews", action: "reviews" },
    // Admin option - only shown for admin users
    ...(user?.role === 'admin' ? [{ icon: Shield, label: "Admin Panel", action: "admin" }] : []),
    { icon: Settings, label: "Settings", action: "settings" },
  ];

  // Top customer reviews data
  const topReviews = [
    {
      id: 1,
      name: "Priya Sharma",
      rating: 5,
      comment: "Absolutely love the quality! The fabric is premium and fits perfectly.",
      product: "Oversized Hoodie",
      date: "2 days ago"
    },
    {
      id: 2,
      name: "Rahul Mehta",
      rating: 5,
      comment: "Best purchase ever! The attention to detail is incredible.",
      product: "Classic Tee",
      date: "5 days ago"
    },
    {
      id: 3,
      name: "Ananya Desai",
      rating: 4,
      comment: "Great style and comfort. Will definitely order again!",
      product: "Denim Jacket",
      date: "1 week ago"
    },
  ];

  const handleMenuClick = (action: string) => {
    if (action === "orders") {
      // Use React Router navigate for SPA navigation (no full page reload)
      onClose();
      // Small delay to allow drawer to close before navigation
      setTimeout(() => navigate("/orders"), 100);
    } else if (action === "admin") {
      // Navigate to admin dashboard
      onClose();
      setTimeout(() => navigate("/admin"), 100);
    } else {
      setActiveSection(action);
    }
  };

  const handleBackToMenu = () => {
    setActiveSection("menu");
  };

  // Reset to menu when drawer closes
  const handleClose = () => {
    setActiveSection("menu");
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please fill in all fields");
      return;
    }

    let success: boolean;
    if (isSignUp) {
      success = await register(email, password, firstName, lastName);
    } else {
      success = await login(email, password);
    }

    if (success) {
      setEmail("");
      setPassword("");
      setFirstName("");
      setLastName("");
    }
  };

  const handleLogout = () => {
    logout();
    handleClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-background/40 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          />

          {/* Drawer */}
          <motion.div
            className="fixed right-4 top-4 bottom-4 w-full max-w-sm z-50 glass-elevated rounded-3xl flex flex-col overflow-hidden"
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-foreground/10">
              <div className="flex items-center gap-3">
                <div className="glass p-2.5 rounded-full">
                  <User size={20} className="text-foreground" />
                </div>
                <div>
                  <h2 className="font-display text-lg text-foreground">
                    {isAuthenticated ? `Hi, ${user?.firstName || 'there'}!` : 'Profile'}
                  </h2>
                  <p className="text-foreground/50 text-xs">
                    {isAuthenticated ? user?.email : 'Welcome to SYRA'}
                  </p>
                </div>
              </div>
              <button
                onClick={handleClose}
                className="p-2 text-foreground/70 hover:text-foreground transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            {isAuthenticated ? (
              <>
                {/* Authenticated User View */}
                <div className="flex-1 overflow-y-auto">
                  {activeSection === "menu" && (
                    /* Menu Items */
                    <div className="p-5 space-y-1">
                      {menuItems.map((item) => (
                        <button
                          key={item.label}
                          onClick={() => handleMenuClick(item.action)}
                          className="w-full flex items-center gap-3 p-3 rounded-xl text-foreground/80 
                                   hover:bg-foreground/5 hover:text-foreground transition-all group"
                        >
                          <item.icon size={18} className="text-foreground/50 group-hover:text-foreground/70" />
                          <span className="text-sm font-medium">{item.label}</span>
                        </button>
                      ))}
                    </div>
                  )}

                  {activeSection === "reviews" && (
                    /* Reviews Section */
                    <div className="p-5">
                      <button
                        onClick={handleBackToMenu}
                        className="flex items-center gap-2 text-foreground/60 hover:text-foreground text-xs mb-4 transition-colors"
                      >
                        ← Back to Menu
                      </button>
                      <div className="flex items-center gap-2 mb-4">
                        <Star size={16} className="text-foreground/70" />
                        <h3 className="text-foreground text-xs font-semibold uppercase tracking-wider">
                          Top Customer Reviews
                        </h3>
                      </div>
                      <div className="space-y-2">
                        {topReviews.map((review) => (
                          <motion.div
                            key={review.id}
                            className="glass rounded-2xl p-3 border border-foreground/10"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: review.id * 0.1 }}
                          >
                            {/* Reviewer Info */}
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex-1">
                                <h4 className="text-foreground font-semibold text-xs">
                                  {review.name}
                                </h4>
                                <p className="text-foreground/50 text-[10px] mt-0.5">
                                  {review.product} • {review.date}
                                </p>
                              </div>
                              {/* Star Rating */}
                              <div className="flex gap-0.5">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    size={10}
                                    className={i < review.rating ? "text-foreground fill-foreground" : "text-foreground/20"}
                                  />
                                ))}
                              </div>
                            </div>
                            {/* Review Comment */}
                            <p className="text-foreground/70 text-xs leading-relaxed">
                              "{review.comment}"
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeSection === "account" && (
                    /* My Account Section */
                    <div className="p-5">
                      <button
                        onClick={handleBackToMenu}
                        className="flex items-center gap-2 text-foreground/60 hover:text-foreground text-xs mb-4 transition-colors"
                      >
                        ← Back to Menu
                      </button>
                      <div className="glass rounded-2xl p-5 text-center">
                        <User size={48} className="text-foreground/30 mx-auto mb-3" />
                        <h3 className="text-foreground font-semibold text-sm mb-2">Account Details</h3>
                        <div className="space-y-2 text-left">
                          <div className="glass rounded-xl p-3">
                            <p className="text-foreground/50 text-[10px] uppercase tracking-wider">Name</p>
                            <p className="text-foreground text-sm font-medium">{user?.firstName} {user?.lastName}</p>
                          </div>
                          <div className="glass rounded-xl p-3">
                            <p className="text-foreground/50 text-[10px] uppercase tracking-wider">Email</p>
                            <p className="text-foreground text-sm font-medium">{user?.email}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeSection === "settings" && (
                    /* Settings Section */
                    <div className="p-5">
                      <button
                        onClick={handleBackToMenu}
                        className="flex items-center gap-2 text-foreground/60 hover:text-foreground text-xs mb-4 transition-colors"
                      >
                        ← Back to Menu
                      </button>
                      <div className="glass rounded-2xl p-5 text-center">
                        <Settings size={48} className="text-foreground/30 mx-auto mb-3" />
                        <h3 className="text-foreground font-semibold text-sm mb-2">Settings</h3>
                        <p className="text-foreground/50 text-xs">Settings options coming soon...</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Logout Button */}
                <div className="p-5 border-t border-foreground/10">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-2 p-3 rounded-xl 
                               text-foreground/60 hover:bg-foreground/5 hover:text-foreground transition-all"
                  >
                    <LogOut size={16} />
                    <span className="text-sm">Sign Out</span>
                  </button>
                </div>
              </>
            ) : (
              <>
                {/* Guest State - Login/Register Form */}
                <div className="flex-1 p-5 overflow-y-auto">
                  <div className="glass rounded-2xl p-5">
                    <div className="glass p-4 rounded-full inline-block mb-3 mx-auto block text-center">
                      <User size={32} className="text-foreground/50 mx-auto" />
                    </div>
                    <h3 className="text-foreground font-semibold text-sm mb-1 text-center">
                      {isSignUp ? 'Create Account' : 'Welcome Back'}
                    </h3>
                    <p className="text-foreground/50 text-xs mb-4 text-center">
                      {isSignUp ? 'Join SYRA for exclusive access' : 'Sign in to your account'}
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-3">
                      {isSignUp && (
                        <div className="flex gap-2">
                          <div className="flex-1 relative">
                            <input
                              type="text"
                              placeholder="First name"
                              value={firstName}
                              onChange={(e) => setFirstName(e.target.value)}
                              className="w-full glass rounded-xl px-4 py-2.5 text-sm text-foreground 
                                       placeholder:text-foreground/40 focus:outline-none focus:ring-1 
                                       focus:ring-foreground/30"
                            />
                          </div>
                          <div className="flex-1 relative">
                            <input
                              type="text"
                              placeholder="Last name"
                              value={lastName}
                              onChange={(e) => setLastName(e.target.value)}
                              className="w-full glass rounded-xl px-4 py-2.5 text-sm text-foreground 
                                       placeholder:text-foreground/40 focus:outline-none focus:ring-1 
                                       focus:ring-foreground/30"
                            />
                          </div>
                        </div>
                      )}

                      <div className="relative">
                        <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40" />
                        <input
                          type="email"
                          placeholder="Email address"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full glass rounded-xl pl-10 pr-4 py-2.5 text-sm text-foreground 
                                   placeholder:text-foreground/40 focus:outline-none focus:ring-1 
                                   focus:ring-foreground/30"
                        />
                      </div>

                      <div className="relative">
                        <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40" />
                        <input
                          type="password"
                          placeholder="Password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full glass rounded-xl pl-10 pr-4 py-2.5 text-sm text-foreground 
                                   placeholder:text-foreground/40 focus:outline-none focus:ring-1 
                                   focus:ring-foreground/30"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full btn-solid rounded-xl py-2.5 text-sm font-semibold
                                 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isLoading ? 'Please wait...' : (isSignUp ? 'Create Account' : 'Sign In')}
                      </button>
                    </form>

                    <div className="mt-4 text-center">
                      <button
                        onClick={() => setIsSignUp(!isSignUp)}
                        className="text-xs text-foreground/60 hover:text-foreground transition-colors"
                      >
                        {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
                      </button>
                    </div>


                  </div>
                </div>

                {/* Quick Links */}
                <div className="p-5 border-t border-foreground/10">
                  <div className="flex gap-2">
                    <Link
                      to="/signin"
                      onClick={onClose}
                      className="flex-1 btn-solid rounded-full py-2.5 text-xs font-semibold text-center"
                    >
                      Full Sign In
                    </Link>
                    <Link
                      to="/signup"
                      onClick={onClose}
                      className="flex-1 btn-glass rounded-full py-2.5 text-xs font-semibold text-center"
                    >
                      Full Sign Up
                    </Link>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProfileDrawer;
