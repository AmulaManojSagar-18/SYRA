import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";
import { SyraProduct } from "./SyraProductCard";

// Essentials collection products
const essentialsProducts: SyraProduct[] = [
  {
    id: 301,
    name: "SYRA CLASSIC TEE | WHITE",
    price: 990,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
    color: "White",
    coins: 9,
  },
  {
    id: 302,
    name: "SYRA BASIC HOODIE | GREY",
    price: 2490,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80",
    color: "Grey",
    coins: 24,
  },
  {
    id: 303,
    name: "SYRA ESSENTIAL JOGGERS | BLACK",
    price: 1790,
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
    color: "Black",
    coins: 17,
  },
  {
    id: 304,
    name: "SYRA CREW NECK | NAVY",
    price: 1290,
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80",
    color: "Navy",
    coins: 12,
  },
];

// Evening wear collection products
const eveningWearProducts: SyraProduct[] = [
  {
    id: 401,
    name: "SYRA SILK BLAZER | BLACK",
    price: 6990,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80",
    badge: "Premium",
    color: "Black",
    coins: 69,
  },
  {
    id: 402,
    name: "SYRA FORMAL PANTS | CHARCOAL",
    price: 3490,
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80",
    color: "Charcoal",
    coins: 34,
  },
  {
    id: 403,
    name: "SYRA DRESS SHIRT | WHITE",
    price: 2490,
    image: "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600&q=80",
    color: "White",
    coins: 24,
  },
  {
    id: 404,
    name: "SYRA VELVET JACKET | BURGUNDY",
    price: 7990,
    image: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=600&q=80",
    badge: "Limited",
    color: "Burgundy",
    coins: 79,
  },
];

const FeaturedSection = () => {
  const [expandedCollection, setExpandedCollection] = useState<string | null>(null);

  const collections = [
    {
      id: "essentials",
      title: "The Essentials",
      subtitle: "Timeless Basics",
      image: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=800&q=80",
      products: essentialsProducts,
    },
    {
      id: "evening",
      title: "Evening Wear",
      subtitle: "After Dark",
      image: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=800&q=80",
      products: eveningWearProducts,
    },
  ];

  const toggleCollection = (id: string) => {
    setExpandedCollection(expandedCollection === id ? null : id);
  };

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-foreground/50 text-sm font-mono-accent tracking-wider">
            EXPLORE MORE
          </span>
          <h2 className="font-display text-3xl md:text-5xl text-foreground mt-2">
            Featured Collections
          </h2>
        </motion.div>

        <div className="space-y-6">
          {collections.map((collection, index) => (
            <div key={collection.id}>
              {/* Collection Card */}
              <motion.div
                className="group relative aspect-[4/3] md:aspect-[21/9] overflow-hidden rounded-2xl cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <motion.img
                  src={collection.image}
                  alt={collection.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                  <span className="text-foreground/70 text-sm font-mono-accent tracking-wider mb-2">
                    {collection.subtitle}
                  </span>
                  <div className="flex items-end justify-between">
                    <h3 className="font-display text-2xl md:text-3xl text-foreground">
                      {collection.title}
                    </h3>
                    <motion.button
                      onClick={() => toggleCollection(collection.id)}
                      className="glass p-3 rounded-full flex items-center gap-2"
                      whileHover={{ x: 5 }}
                    >
                      <span className="text-foreground text-sm font-medium hidden sm:inline">
                        {expandedCollection === collection.id ? "Hide" : "View All"}
                      </span>
                      <ChevronRight 
                        size={20} 
                        className={`text-foreground transition-transform duration-300 ${
                          expandedCollection === collection.id ? "rotate-90" : ""
                        }`} 
                      />
                    </motion.button>
                  </div>
                </div>
              </motion.div>

              {/* Expanded Product Grid */}
              <AnimatePresence>
                {expandedCollection === collection.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6">
                      {collection.products.map((product, pIdx) => (
                        <motion.div
                          key={product.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: pIdx * 0.1 }}
                          className="group/card relative overflow-hidden rounded-xl"
                        >
                          <div className="aspect-[3/4] overflow-hidden">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-cover transition-transform duration-300 group-hover/card:scale-105"
                            />
                          </div>
                          {product.badge && (
                            <div className="absolute top-3 left-3 bg-black px-3 py-1 rounded-none">
                              <span className="text-xs font-semibold text-white tracking-wide uppercase">
                                {product.badge}
                              </span>
                            </div>
                          )}
                          <div className="pt-3">
                            <h4 className="text-foreground font-bold text-xs uppercase tracking-wide truncate">
                              {product.name}
                            </h4>
                            <span className="text-foreground/70 text-sm">
                              ₹ {product.price.toLocaleString('en-IN')}
                            </span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Brand Values */}
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {[
            { title: "Free Shipping", desc: "On orders over ₹999" },
            { title: "Easy Returns", desc: "30-day return policy" },
            { title: "Secure Payment", desc: "256-bit encryption" },
            { title: "Premium Quality", desc: "Crafted with care" },
          ].map((value, i) => (
            <div key={i} className="glass glass-hover rounded-xl p-4 md:p-6 text-center">
              <h4 className="font-semibold text-foreground mb-1">{value.title}</h4>
              <p className="text-foreground/50 text-sm">{value.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedSection;
