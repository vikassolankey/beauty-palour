import React from "react";
import { motion } from "motion/react";

const galleryImages = [
  "https://images.pexels.com/photos/11742213/pexels-photo-11742213.jpeg",
  "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1935&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=2087&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1560869713-7d0a29430803?q=80&w=2052&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=1974&auto=format&fit=crop",
  "https://images.pexels.com/photos/2218558/pexels-photo-2218558.jpeg",
];

export const Gallery = () => {
  return (
    <section id="gallery" className="py-24 lg:py-40 px-6 lg:px-12 bg-primary">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-accent uppercase tracking-[0.3em] text-xs font-semibold mb-6 block">
              Visual Journey
            </span>
            <h2 className="text-4xl lg:text-6xl font-serif leading-tight text-ink">
              Our Bridal <span className="italic">Portfolio</span>
            </h2>
          </div>
          <button className="px-10 py-4 border border-ink/20 text-ink text-xs uppercase tracking-widest hover:bg-ink hover:text-white transition-all duration-500 rounded-sm self-start">
            View All Work
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative aspect-square overflow-hidden rounded-sm cursor-pointer"
            >
              <img
                src={img}
                alt={`Gallery ${index}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-ink/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <span className="text-white text-xs uppercase tracking-[0.4em] font-light border-b border-white/50 pb-2">
                  View Detail
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
