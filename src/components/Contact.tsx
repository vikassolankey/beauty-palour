import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

export const Contact = () => {
  return (
    <section id="contact" className="py-24 lg:py-40 px-6 lg:px-12 bg-primary">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-24">
          {/* Info Side */}
          <div>
            <span className="text-accent uppercase tracking-[0.3em] text-xs font-semibold mb-6 block">
              Get In Touch
            </span>
            <h2 className="text-4xl lg:text-6xl font-serif mb-12 leading-tight text-ink">
              Visit Our <br />
              <span className="italic">Sanctuary</span>
            </h2>
            
            <div className="space-y-10">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm shrink-0">
                  <Phone className="text-accent" size={20} />
                </div>
                <div>
                  <h4 className="text-lg font-serif text-ink mb-1">Call Us</h4>
                  <p className="text-muted font-light">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm shrink-0">
                  <Mail className="text-accent" size={20} />
                </div>
                <div>
                  <h4 className="text-lg font-serif text-ink mb-1">Email Us</h4>
                  <p className="text-muted font-light">info@royalbridal.com</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm shrink-0">
                  <MapPin className="text-accent" size={20} />
                </div>
                <div>
                  <h4 className="text-lg font-serif text-ink mb-1">Location</h4>
                  <p className="text-muted font-light">
                    123 Luxury Lane, Elegant Heights,<br />
                    Mumbai, Maharashtra, India
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-16 pt-16 border-t border-ink/5 flex gap-8">
              <a href="#" className="text-muted hover:text-accent transition-colors text-xs uppercase tracking-widest font-bold">Instagram</a>
              <a href="#" className="text-muted hover:text-accent transition-colors text-xs uppercase tracking-widest font-bold">Facebook</a>
              <a href="#" className="text-muted hover:text-accent transition-colors text-xs uppercase tracking-widest font-bold">YouTube</a>
            </div>
          </div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white p-10 lg:p-16 rounded-sm shadow-2xl"
          >
            <form className="space-y-8">
              <div className="grid sm:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-muted font-bold">Full Name</label>
                  <input
                    type="text"
                    placeholder="Jane Doe"
                    className="w-full bg-primary border-none p-4 text-sm focus:ring-1 focus:ring-accent outline-none transition-all rounded-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-muted font-bold">Email Address</label>
                  <input
                    type="email"
                    placeholder="jane@example.com"
                    className="w-full bg-primary border-none p-4 text-sm focus:ring-1 focus:ring-accent outline-none transition-all rounded-sm"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted font-bold">Service Interested In</label>
                <select className="w-full bg-primary border-none p-4 text-sm focus:ring-1 focus:ring-accent outline-none transition-all rounded-sm appearance-none">
                  <option>Bridal Makeup</option>
                  <option>Hair Extensions</option>
                  <option>Nail Extensions</option>
                  <option>Skin Care</option>
                  <option>Hair Care</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted font-bold">Your Message</label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your special day..."
                  className="w-full bg-primary border-none p-4 text-sm focus:ring-1 focus:ring-accent outline-none transition-all rounded-sm resize-none"
                />
              </div>
              <button className="w-full py-5 bg-ink text-white text-xs uppercase tracking-[0.3em] font-bold hover:bg-accent transition-all duration-500 rounded-sm flex items-center justify-center gap-4 group">
                Send Message
                <Send size={16} className="group-hover:translate-x-2 transition-transform duration-300" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
