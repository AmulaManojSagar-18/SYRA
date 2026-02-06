import { motion, useScroll, useTransform } from "framer-motion";

interface LogoProps {
  scrollProgress?: number;
  className?: string;
  isInHeader?: boolean;
}

const Logo = ({ className = "", isInHeader = false }: LogoProps) => {
  return (
    <motion.div className={`font-display tracking-tighter ${className}`}>
      <span className="relative">
        <span className="relative z-10">SYRA</span>
        {!isInHeader && (
          <motion.span 
            className="absolute inset-0 blur-sm opacity-50"
            animate={{ 
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            SYRA
          </motion.span>
        )}
      </span>
    </motion.div>
  );
};

export const AnimatedLogo = () => {
  const { scrollY } = useScroll();
  
  // Transform values based on scroll position
  const logoScale = useTransform(scrollY, [0, 300], [1, 0.15]);
  const logoY = useTransform(scrollY, [0, 300], ["40vh", "0vh"]);
  const logoX = useTransform(scrollY, [0, 300], ["0%", "0%"]);
  const logoOpacity = useTransform(scrollY, [250, 300], [1, 0]);
  
  return (
    <motion.div
      className="fixed left-1/2 z-50 pointer-events-none"
      style={{
        x: "-50%",
        y: logoY,
        scale: logoScale,
        opacity: logoOpacity,
      }}
    >
      <h1 className="font-display text-[20vw] md:text-[18vw] text-foreground leading-none tracking-tighter whitespace-nowrap">
        <span className="relative inline-block">
          SYRA
          <motion.span 
            className="absolute inset-0 blur-lg opacity-40 text-foreground"
            animate={{ 
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{ 
              duration: 3, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            SYRA
          </motion.span>
        </span>
      </h1>
    </motion.div>
  );
};

export default Logo;
