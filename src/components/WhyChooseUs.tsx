import React from 'react';
import { motion } from 'motion/react';
import { Award, ShieldCheck, Users, Droplets } from 'lucide-react';

const features = [
  {
    icon: Award,
    title: 'Certified Experts',
    desc: 'Our artists are internationally certified with years of bridal experience.'
  },
  {
    icon: Droplets,
    title: 'Premium Products',
    desc: 'We use only the world\'s finest luxury beauty brands for a flawless finish.'
  },
  {
    icon: Users,
    title: 'Bridal Specialists',
    desc: 'Dedicated teams focused exclusively on creating your perfect wedding look.'
  },
  {
    icon: ShieldCheck,
    title: 'Hygienic Environment',
    desc: 'Strict sanitization protocols to ensure your safety and comfort.'
  }
];

export const WhyChooseUs = () => {
  return (
    <section className="py-24 lg:py-40 px-6 lg:px-12 bg-secondary/30 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-accent uppercase tracking-[0.3em] text-xs font-semibold mb-6 block">
              The Royal Standard
            </span>
            <h2 className="text-4xl lg:text-6xl font-serif mb-12 leading-tight text-ink">
              Why Brides <br />
              <span className="italic">Trust Us</span>
            </h2>
            
            <div className="grid sm:grid-cols-2 gap-10">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="space-y-4"
                >
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <feature.icon className="text-accent" size={24} />
                  </div>
                  <h3 className="text-xl font-serif text-ink">{feature.title}</h3>
                  <p className="text-muted text-sm font-light leading-relaxed">
                    {feature.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative aspect-square"
          >
            <div className="w-full h-full rounded-full border border-accent/20 p-8">
              <div className="w-full h-full rounded-full overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1935&auto=format&fit=crop"
                  alt="Luxury Salon"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            {/* Floating Badge */}
            <div className="absolute top-1/2 -left-10 -translate-y-1/2 glass p-8 rounded-sm shadow-xl max-w-[200px] text-center">
              <span className="text-4xl font-serif text-accent block mb-2">100%</span>
              <span className="text-[10px] uppercase tracking-widest text-ink font-bold">Client Satisfaction</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
