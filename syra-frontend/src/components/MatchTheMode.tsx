import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface ModeCard {
    id: string;
    slug: string;
    accentText: string;
    title: string;
    image: string;
    description: string;
}

const modes: ModeCard[] = [
    {
        id: "essentials",
        slug: "essentials",
        accentText: "Elevated",
        title: "ESSENTIALS",
        image: "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=800&h=1000&fit=crop",
        description: "Wardrobe staples that define your everyday style"
    },
    {
        id: "luxury",
        slug: "luxury",
        accentText: "Quiet",
        title: "LUXURY",
        image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=800&h=1000&fit=crop",
        description: "Premium pieces that speak for themselves"
    },
    {
        id: "layers",
        slug: "layers",
        accentText: "Smart",
        title: "LAYERS",
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&h=1000&fit=crop",
        description: "Master the art of layering"
    },
    {
        id: "workmode",
        slug: "workmode",
        accentText: "Work",
        title: "MODE",
        image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&h=1000&fit=crop",
        description: "Professional style that commands respect"
    },
];

const MatchTheMode = () => {
    const navigate = useNavigate();

    const handleModeClick = (slug: string) => {
        navigate(`/mode/${slug}`);
    };

    return (
        <section className="bg-syra-white py-16 md:py-24">
            <div className="container mx-auto px-4">
                {/* Section Header */}
                <motion.div
                    className="text-center mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-syra-black text-3xl md:text-5xl font-bold uppercase tracking-wider">
                        Match The Mode
                    </h2>
                    <p className="text-syra-gray mt-3 text-sm md:text-base uppercase tracking-wider">
                        Find your style for every occasion
                    </p>
                </motion.div>

                {/* Mode Cards Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                    {modes.map((mode, index) => (
                        <motion.div
                            key={mode.id}
                            className="group relative cursor-pointer overflow-hidden rounded-lg"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            onClick={() => handleModeClick(mode.slug)}
                        >
                            {/* Card Container with Aspect Ratio */}
                            <div className="relative aspect-[3/4] overflow-hidden">
                                {/* Background Image */}
                                <div className="absolute inset-0">
                                    <img
                                        src={mode.image}
                                        alt={mode.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    {/* Gradient Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                                </div>

                                {/* Brand Tag - Top Left */}
                                <motion.div
                                    className="absolute top-4 left-4 z-10"
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 + 0.3 }}
                                >
                                    <div className="bg-syra-white/90 backdrop-blur-sm px-3 py-1 rounded-sm">
                                        <span className="text-xs font-semibold text-syra-black uppercase tracking-wider">
                                            SYRA
                                        </span>
                                    </div>
                                </motion.div>

                                {/* Text Content - Bottom */}
                                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 z-10">
                                    {/* Accent Text - Script/Italic Style */}
                                    <motion.span
                                        className="block text-syra-red text-lg md:text-2xl italic font-light tracking-wide"
                                        style={{ fontFamily: "'Times New Roman', serif" }}
                                        initial={{ opacity: 0, y: 10 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 + 0.2 }}
                                    >
                                        {mode.accentText}
                                    </motion.span>

                                    {/* Main Title - Bold Uppercase */}
                                    <motion.h3
                                        className="text-syra-white text-2xl md:text-4xl font-bold uppercase tracking-tight leading-none mt-1"
                                        initial={{ opacity: 0, y: 10 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 + 0.3 }}
                                    >
                                        {mode.title}
                                    </motion.h3>
                                </div>

                                {/* Hover Overlay with CTA */}
                                <div className="absolute inset-0 bg-syra-red/0 group-hover:bg-syra-red/20 transition-colors duration-500 flex items-center justify-center">
                                    <motion.div
                                        className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500"
                                    >
                                        <div className="bg-syra-white rounded-full p-4 shadow-2xl">
                                            <ArrowRight className="text-syra-red" size={24} />
                                        </div>
                                    </motion.div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MatchTheMode;
