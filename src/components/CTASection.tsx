import React from 'react';
import { motion } from 'motion/react';

export const CTASection = () => {
  return (
    <section className="relative py-32 lg:py-48 px-6 overflow-hidden">
      {/* Background Image with Parallax-like effect */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop"
          alt="Bridal Background"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-ink/60 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl lg:text-7xl font-serif text-white mb-10 leading-tight"
        >
          Book Your Bridal <br />
          <span className="italic">Appointment Today</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-white/80 text-lg lg:text-xl font-light mb-12 max-w-2xl mx-auto"
        >
          Let us help you create the wedding look of your dreams. Limited slots available for the upcoming wedding season.
        </motion.p>
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="px-16 py-5 bg-accent text-white text-sm uppercase tracking-[0.3em] font-bold hover:bg-white hover:text-ink transition-all duration-500 rounded-sm shadow-2xl"
        >
          Contact Us Now
        </motion.button>
      </div>
    </section>
  );
};
