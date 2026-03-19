import React from "react";
import { motion } from "motion/react";
import { Sparkles, Scissors, Palette, Heart, Star } from "lucide-react";

const services = [
  {
    title: "Bridal Makeup",
    description:
      "Customized high-definition makeup looks tailored to your features and wedding theme.",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=2087&auto=format&fit=crop",
    icon: Sparkles,
  },
  {
    title: "Hair Extensions",
    description:
      "Premium quality extensions for volume and length, styled to perfection for your big day.",
    image:
      "https://images.unsplash.com/photo-1560869713-7d0a29430803?q=80&w=2052&auto=format&fit=crop",
    icon: Scissors,
  },
  {
    title: "Nail Extensions",
    description:
      "Elegant nail art and extensions using long-lasting, premium products.",
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=1974&auto=format&fit=crop",
    icon: Palette,
  },
  {
    title: "Skin Care",
    description:
      "Advanced facial treatments and pre-bridal glow packages for radiant skin.",
    image: "https://images.pexels.com/photos/5927811/pexels-photo-5927811.jpeg",
    icon: Heart,
  },
  {
    title: "Hair Care",
    description:
      "Nourishing treatments and spa sessions to ensure your hair is healthy and shiny.",
    image:
      "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=2070&auto=format&fit=crop",
    icon: Star,
  },
];

export const Services = () => {
  return (
    <section id="services" className="py-24 lg:py-40 px-6 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-accent uppercase tracking-[0.3em] text-xs font-semibold mb-4 block"
          >
            Our Expertise
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl lg:text-6xl font-serif text-ink"
          >
            Luxury <span className="italic">Services</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative bg-primary overflow-hidden rounded-sm shadow-sm hover:shadow-2xl transition-all duration-500"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 relative">
                <div className="absolute -top-8 right-8 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:bg-accent transition-colors duration-500">
                  <service.icon
                    className="text-accent group-hover:text-white transition-colors duration-500"
                    size={24}
                  />
                </div>
                <h3 className="text-2xl font-serif mb-4 text-ink group-hover:text-accent transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted font-light leading-relaxed mb-6">
                  {service.description}
                </p>
                <button className="text-[10px] uppercase tracking-[0.2em] font-bold text-ink border-b border-accent pb-1 hover:text-accent transition-colors">
                  Explore Service
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
