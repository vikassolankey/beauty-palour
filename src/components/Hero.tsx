import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export const Hero = () => {
  const images = [
    "https://images.pexels.com/photos/853427/pexels-photo-853427.jpeg",
    "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1974&auto=format&fit=crop",
    "https://images.pexels.com/photos/19613659/pexels-photo-19613659.jpeg",
    "https://images.pexels.com/photos/208052/pexels-photo-208052.jpeg",
    "https://images.pexels.com/photos/26622711/pexels-photo-26622711.jpeg",
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Slider */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence>
          <motion.img
            key={current}
            src={images[current]}
            alt="Bridal Makeup"
            className="absolute w-full h-full object-cover"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1.05 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-black/40" />{" "}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-accent uppercase tracking-[0.4em] text-xs lg:text-sm font-medium mb-6 block"
        >
          Exquisite Bridal Artistry
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl lg:text-8xl text-white font-serif mb-8 leading-tight"
        >
          Enhance Your <br />
          <span className="italic">Bridal Beauty</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-white/80 text-lg lg:text-xl font-light mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Luxury Makeup & Beauty Services for Your Special Day. We create
          timeless looks that celebrate your unique elegance.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <button className="px-12 py-4 bg-white text-ink text-sm uppercase tracking-widest hover:bg-accent hover:text-white transition-all duration-500 rounded-sm shadow-xl">
            Book Now
          </button>
          <button className="px-12 py-4 border border-white/30 text-white text-sm uppercase tracking-widest hover:bg-white/10 transition-all duration-500 rounded-sm backdrop-blur-sm">
            Our Services
          </button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent" />
      </motion.div>
    </section>
  );
};
