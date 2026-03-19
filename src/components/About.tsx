import React from "react";
import { motion } from "motion/react";

export const About = () => {
  return (
    <section
      id="about"
      className="py-24 lg:py-40 px-6 lg:px-12 bg-primary overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Image Side */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="aspect-[4/5] relative z-10 overflow-hidden rounded-sm shadow-2xl">
            <img
              src="https://images.pexels.com/photos/15789263/pexels-photo-15789263.jpeg"
              alt="Bridal Beauty"
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative Elements */}
          <div className="absolute -top-10 -left-10 w-40 h-40 border border-accent/20 -z-0 hidden lg:block" />
          <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-secondary/50 -z-0 rounded-full blur-3xl" />
        </motion.div>

        {/* Text Side */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <span className="text-accent uppercase tracking-[0.3em] text-xs font-semibold mb-6 block">
            Our Story
          </span>
          <h2 className="text-4xl lg:text-6xl font-serif mb-8 leading-tight text-ink">
            Crafting Timeless <br />
            <span className="italic text-accent">Bridal Elegance</span>
          </h2>
          <p className="text-muted text-lg leading-relaxed mb-8 font-light">
            At Royal Bridal Beauty Parlour, we believe every bride deserves to
            feel like royalty on her most special day. With over a decade of
            experience in high-end bridal artistry, our team of specialists is
            dedicated to bringing your vision to life.
          </p>
          <p className="text-muted text-lg leading-relaxed mb-12 font-light">
            We combine premium products with expert techniques to ensure you
            look breathtaking from the first look to the last dance. Our
            sanctuary is designed to provide a serene and luxurious experience,
            tailored specifically to the needs of the modern bride.
          </p>

          <div className="grid grid-cols-2 gap-8 mb-12">
            <div>
              <span className="text-3xl font-serif text-ink block mb-1">
                15+
              </span>
              <span className="text-[10px] uppercase tracking-widest text-muted">
                Years of Excellence
              </span>
            </div>
            <div>
              <span className="text-3xl font-serif text-ink block mb-1">
                5000+
              </span>
              <span className="text-[10px] uppercase tracking-widest text-muted">
                Happy Brides
              </span>
            </div>
          </div>

          <button className="group flex items-center gap-4 text-sm uppercase tracking-[0.2em] font-semibold text-ink hover:text-accent transition-colors">
            Learn More About Us
            <div className="w-12 h-px bg-ink group-hover:bg-accent group-hover:w-20 transition-all duration-500" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};
