import { motion } from "framer-motion";


const Hero = () => {
  return <>
    {/* First Section - SYRA Logo */}
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-background">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-background/80" />

      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/3 rounded-full blur-3xl" />
      </div>

      {/* Scroll Indicator */}
      <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-10" initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} transition={{
        delay: 1.5,
        duration: 1
      }}>

      </motion.div>
    </section>

    {/* Second Section - Model Walking Video */}
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0">
        <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover" style={{
          objectPosition: 'center center'
        }}>
          <source src="/videos/model-walking.mp4" type="video/mp4" />
        </video>

        {/* Gradient overlays for seamless blend */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background/60" />
        <div className="absolute inset-0 bg-background/5" />

        {/* Vignette effect */}
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, hsl(var(--background) / 0.15) 100%)'
        }} />
      </div>

      {/* Content overlay */}
      <motion.div className="relative z-10 text-center px-6" initial={{
        opacity: 0,
        y: 30
      }} whileInView={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8,
        ease: "easeOut"
      }} viewport={{
        once: true,
        margin: "-100px"
      }}>
        <motion.p className="text-foreground/60 text-sm font-mono-accent tracking-[0.3em] mb-4" initial={{
          opacity: 0
        }} whileInView={{
          opacity: 1
        }} transition={{
          delay: 0.3,
          duration: 0.6
        }} viewport={{
          once: true
        }}>
          Projecting Fashion. Defining You
        </motion.p>

        <motion.h2 className="text-4xl md:text-6xl lg:text-7xl font-display font-light text-foreground mb-6" initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 0.4,
          duration: 0.8
        }} viewport={{
          once: true
        }}>
          The Showcase
        </motion.h2>

        <div className="flex items-center justify-center gap-4">
          <motion.button
            onClick={() => {
              const element = document.getElementById('featured-gallery');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
                // Dispatch custom event to set gender
                window.dispatchEvent(new CustomEvent('setGender', { detail: 'Men' }));
              }
            }}
            className="btn-glass rounded-full px-8 py-3 text-sm font-semibold uppercase tracking-wider"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            viewport={{ once: true }}
          >
            MEN
          </motion.button>

          <div className="w-px h-6 bg-foreground/30" />

          <motion.button
            onClick={() => {
              const element = document.getElementById('featured-gallery');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
                // Dispatch custom event to set gender
                window.dispatchEvent(new CustomEvent('setGender', { detail: 'Women' }));
              }
            }}
            className="btn-glass rounded-full px-8 py-3 text-sm font-semibold uppercase tracking-wider"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            viewport={{ once: true }}
          >
            WOMEN
          </motion.button>
        </div>
      </motion.div>

      {/* Bottom fade for next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  </>;
};
export default Hero;