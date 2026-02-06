import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User, Loader2, ShoppingBag, Package, HelpCircle, Sparkles } from 'lucide-react';
import { useLocation } from 'react-router-dom';

// ============================================================================
// SYRAS - AI CHATBOT COMPONENT
// Premium live chat support with SYRA branding
// ============================================================================

// Premium SYRA Logo Component for Chatbot integration
const SyraLogo = ({ className = "w-full h-full" }: { className?: string }) => (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="36" cy="32" r="26" fill="#FF0000" />
        <path d="M42 16H18L14 24H34L26 40H50L54 32H34L42 16Z" fill="black" />
        <path d="M30 48H10L14 40H34L30 48Z" fill="black" />
    </svg>
);

interface Message {
    id: string;
    text: string;
    sender: 'user' | 'bot';
    timestamp: Date;
    typing?: boolean;
}

interface QuickAction {
    label: string;
    icon: typeof ShoppingBag;
    action: string;
}

const QUICK_ACTIONS: QuickAction[] = [
    { label: 'Track Order', icon: Package, action: 'track_order' },
    { label: 'Size Guide', icon: HelpCircle, action: 'size_guide' },
    { label: 'New Arrivals', icon: Sparkles, action: 'new_arrivals' },
    { label: 'Shop Now', icon: ShoppingBag, action: 'shop_now' },
];

// Bot responses database
const BOT_RESPONSES: Record<string, string> = {
    greeting: "Hey Champion! 👋 I'm SYRAS, your personal SYRA assistant. How can I help you leap into greatness today?",

    // Order related
    track_order: "To track your order, please provide your order number (e.g., SYRA-XXXXX). You can find it in your order confirmation email or in your Orders page.",
    order_status: "I can help you track your order! Please share your order number and I'll get you the latest status.",

    // Product related
    size_guide: "📏 **SYRA Size Guide**\n\nFor the perfect fit:\n• **S**: Chest 36-38\"\n• **M**: Chest 38-40\"\n• **L**: Chest 40-42\"\n• **XL**: Chest 42-44\"\n• **XXL**: Chest 44-46\"\n\nAll measurements in inches. Need help finding your size? Just ask!",

    new_arrivals: "🔥 Check out our latest drops! We've got fresh gear in Gym Mode, Street Mode, and Chill Mode. Visit our homepage to see what's new.",

    shop_now: "Ready to elevate your style? Browse our collections:\n• **Gym Mode** - Performance wear\n• **Street Mode** - Urban essentials\n• **Chill Mode** - Comfort first\n\nWhat's your vibe today?",

    // Shipping & Returns
    shipping: "🚚 **Shipping Info**\n\n• Free shipping on orders ₹999+\n• Standard delivery: 5-7 business days\n• Express delivery: 2-3 business days\n\nWe ship across India!",

    returns: "↩️ **Easy Returns**\n\n• 7-day return window\n• Free return pickup\n• Full refund or exchange\n\nProduct must be unused with tags intact.",

    // Payment
    payment: "💳 We accept:\n• Credit/Debit Cards\n• UPI (GPay, PhonePe, Paytm)\n• Net Banking\n• Cash on Delivery\n\nAll payments are 100% secure!",

    // General
    contact: "📞 **Get in Touch**\n\n• Email: support@syra.com\n• Phone: +91 98765 43210\n• Hours: Mon-Sat, 10 AM - 7 PM IST\n\nWe're here to help!",

    default: "I'm here to help! You can ask me about:\n• Order tracking\n• Size guides\n• Shipping & returns\n• Product recommendations\n• Payment options\n\nWhat would you like to know?",
};

const ChatBot = () => {
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [isVisible, setIsVisible] = useState(false); // Scroll-based visibility
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Check if we're on the homepage
    const isHomepage = location.pathname === '/';

    // Scroll detection - only applies to homepage
    useEffect(() => {
        // On non-homepage pages, always show the bot immediately
        if (!isHomepage) {
            setIsVisible(true);
            return;
        }

        // On homepage, use scroll detection
        const handleScroll = () => {
            const headerHeight = window.innerHeight;
            const scrollY = window.scrollY;

            if (scrollY > headerHeight * 0.7) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        // Initial check
        handleScroll();

        // Add scroll listener
        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [isHomepage]);

    // Auto-scroll to bottom
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // Focus input when chat opens
    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isOpen]);

    // Initialize with greeting
    useEffect(() => {
        if (isOpen && messages.length === 0) {
            setTimeout(() => {
                addBotMessage(BOT_RESPONSES.greeting);
            }, 500);
        }
    }, [isOpen]);

    const addBotMessage = (text: string) => {
        const newMessage: Message = {
            id: Date.now().toString(),
            text,
            sender: 'bot',
            timestamp: new Date(),
        };
        setMessages(prev => [...prev, newMessage]);
        setIsTyping(false);
    };

    const addUserMessage = (text: string) => {
        const newMessage: Message = {
            id: Date.now().toString(),
            text,
            sender: 'user',
            timestamp: new Date(),
        };
        setMessages(prev => [...prev, newMessage]);
    };

    const getBotResponse = (userMessage: string): string => {
        const lowerMessage = userMessage.toLowerCase();

        // Greetings
        if (lowerMessage.match(/^(hi|hello|hey|sup|yo)/)) {
            return BOT_RESPONSES.greeting;
        }

        // Order tracking
        if (lowerMessage.includes('track') || lowerMessage.includes('order') || lowerMessage.match(/syra-[a-z0-9]+/i)) {
            return BOT_RESPONSES.track_order;
        }

        // Size guide
        if (lowerMessage.includes('size') || lowerMessage.includes('fit') || lowerMessage.includes('measurement')) {
            return BOT_RESPONSES.size_guide;
        }

        // Shipping
        if (lowerMessage.includes('ship') || lowerMessage.includes('deliver') || lowerMessage.includes('when will')) {
            return BOT_RESPONSES.shipping;
        }

        // Returns
        if (lowerMessage.includes('return') || lowerMessage.includes('refund') || lowerMessage.includes('exchange')) {
            return BOT_RESPONSES.returns;
        }

        // Payment
        if (lowerMessage.includes('payment') || lowerMessage.includes('pay') || lowerMessage.includes('cod') || lowerMessage.includes('upi')) {
            return BOT_RESPONSES.payment;
        }

        // New arrivals
        if (lowerMessage.includes('new') || lowerMessage.includes('latest') || lowerMessage.includes('arrival')) {
            return BOT_RESPONSES.new_arrivals;
        }

        // Contact
        if (lowerMessage.includes('contact') || lowerMessage.includes('support') || lowerMessage.includes('help')) {
            return BOT_RESPONSES.contact;
        }

        // Shop
        if (lowerMessage.includes('shop') || lowerMessage.includes('buy') || lowerMessage.includes('browse')) {
            return BOT_RESPONSES.shop_now;
        }

        // Default
        return BOT_RESPONSES.default;
    };

    const handleSendMessage = () => {
        if (!inputValue.trim()) return;

        // Add user message
        addUserMessage(inputValue);
        setInputValue('');

        // Show typing indicator
        setIsTyping(true);

        // Simulate bot thinking time
        setTimeout(() => {
            const response = getBotResponse(inputValue);
            addBotMessage(response);
        }, 1000 + Math.random() * 1000); // 1-2 seconds
    };

    const handleQuickAction = (action: string) => {
        const response = BOT_RESPONSES[action] || BOT_RESPONSES.default;
        addUserMessage(QUICK_ACTIONS.find(a => a.action === action)?.label || action);

        setIsTyping(true);
        setTimeout(() => {
            addBotMessage(response);
        }, 800);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    return (
        <>
            {/* SYRA Shake Animation Styles */}
            <style>{`
                @keyframes syra-shake {
                    0%, 100% { transform: rotate(0deg) translateX(0); }
                    10% { transform: rotate(-5deg) translateX(-2px); }
                    20% { transform: rotate(5deg) translateX(2px); }
                    30% { transform: rotate(-5deg) translateX(-2px); }
                    40% { transform: rotate(5deg) translateX(2px); }
                    50% { transform: rotate(0deg) translateX(0); }
                }

                .syra-shake {
                    animation: syra-shake 4s ease-in-out infinite;
                }

                .syra-shake:hover {
                    animation: none;
                }
            `}</style>

            {/* Chat Toggle Button - Only visible after scrolling past header */}
            <AnimatePresence>
                {isVisible && (
                    <motion.button
                        onClick={() => setIsOpen(!isOpen)}
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                        className={`syra-shake fixed bottom-8 right-8 z-[999] w-16 h-16 bg-syra-red text-syra-white rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 ${isHovered || isOpen ? 'opacity-100 blur-none' : 'opacity-70 blur-[2px]'
                            }`}
                        initial={{ opacity: 0, scale: 0, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0, y: 20 }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    >
                        <AnimatePresence mode="wait">
                            {isOpen ? (
                                <motion.div
                                    key="close"
                                    initial={{ rotate: -90, opacity: 0 }}
                                    animate={{ rotate: 0, opacity: 1 }}
                                    exit={{ rotate: 90, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <X size={28} />
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="open"
                                    initial={{ rotate: 90, opacity: 0 }}
                                    animate={{ rotate: 0, opacity: 1 }}
                                    exit={{ rotate: -90, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="relative flex items-center justify-center w-full h-full p-2"
                                >
                                    <SyraLogo />
                                    {/* Notification dot */}
                                    <span className="absolute top-2 right-2 w-3 h-3 bg-green-500 rounded-full border-2 border-syra-white animate-pulse" />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.button>
                )}
            </AnimatePresence>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        className="fixed bottom-24 right-6 z-50 w-[400px] h-[600px] bg-syra-white rounded-3xl shadow-2xl flex flex-col overflow-hidden border-2 border-syra-gray-light/30"
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-r from-syra-black to-syra-gray-dark text-syra-white p-6 flex items-center gap-4">
                            <div className="w-12 h-12 bg-syra-white rounded-full flex items-center justify-center p-2.5 shadow-inner">
                                <SyraLogo />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-black text-lg tracking-wider">SYRAS</h3>
                                <p className="text-xs text-syra-white/70 flex items-center gap-1">
                                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                                    Online • Ready to help
                                </p>
                            </div>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-syra-white-soft">
                            {messages.map((message) => (
                                <motion.div
                                    key={message.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex gap-3 ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                                >
                                    {/* Avatar */}
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${message.sender === 'bot'
                                        ? 'bg-syra-white p-1.5'
                                        : 'bg-syra-black text-syra-white'
                                        }`}>
                                        {message.sender === 'bot' ? <SyraLogo /> : <User size={16} />}
                                    </div>

                                    {/* Message Bubble */}
                                    <div className={`max-w-[70%] rounded-2xl px-4 py-3 ${message.sender === 'bot'
                                        ? 'bg-syra-white border border-syra-gray-light/50 text-syra-black'
                                        : 'bg-syra-red text-syra-white'
                                        }`}>
                                        <p className="text-sm whitespace-pre-line leading-relaxed">{message.text}</p>
                                        <span className={`text-xs mt-1 block ${message.sender === 'bot' ? 'text-syra-gray' : 'text-syra-white/70'
                                            }`}>
                                            {message.timestamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                    </div>
                                </motion.div>
                            ))}

                            {/* Typing Indicator */}
                            {isTyping && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="flex gap-3"
                                >
                                    <div className="w-8 h-8 rounded-full bg-syra-red text-syra-white flex items-center justify-center">
                                        <Bot size={16} />
                                    </div>
                                    <div className="bg-syra-white border border-syra-gray-light/50 rounded-2xl px-4 py-3">
                                        <div className="flex gap-1">
                                            <span className="w-2 h-2 bg-syra-gray rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                            <span className="w-2 h-2 bg-syra-gray rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                            <span className="w-2 h-2 bg-syra-gray rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            <div ref={messagesEndRef} />
                        </div>

                        {/* Quick Actions */}
                        {messages.length <= 1 && (
                            <div className="px-4 py-3 bg-syra-white border-t border-syra-gray-light/30">
                                <p className="text-xs text-syra-gray mb-2 font-medium">Quick Actions:</p>
                                <div className="grid grid-cols-2 gap-2">
                                    {QUICK_ACTIONS.map((action) => {
                                        const Icon = action.icon;
                                        return (
                                            <button
                                                key={action.action}
                                                onClick={() => handleQuickAction(action.action)}
                                                className="flex items-center gap-2 px-3 py-2 bg-syra-white-soft hover:bg-syra-gray-light/30 rounded-xl transition-colors text-left border border-syra-gray-light/30"
                                            >
                                                <Icon size={14} className="text-syra-red" />
                                                <span className="text-xs font-medium text-syra-black">{action.label}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* Input Area */}
                        <div className="p-4 bg-syra-white border-t border-syra-gray-light/30">
                            <div className="flex gap-2">
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    onKeyPress={handleKeyPress}
                                    placeholder="Type your message..."
                                    className="flex-1 px-4 py-3 bg-syra-white-soft border border-syra-gray-light/50 rounded-full text-sm text-syra-black placeholder:text-syra-gray focus:outline-none focus:ring-2 focus:ring-syra-red/30"
                                />
                                <button
                                    onClick={handleSendMessage}
                                    disabled={!inputValue.trim()}
                                    className="w-12 h-12 bg-syra-red text-syra-white rounded-full flex items-center justify-center hover:bg-syra-red-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <Send size={18} />
                                </button>
                            </div>
                            <p className="text-xs text-syra-gray text-center mt-2">
                                Powered by SYRA • <span className="font-semibold">Strive for Greatness</span>
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default ChatBot;
