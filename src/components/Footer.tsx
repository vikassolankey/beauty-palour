import React from 'react';

export const Footer = () => {
  return (
    <footer className="bg-ink text-white py-20 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand */}
          <div className="space-y-8">
            <a href="#" className="flex flex-col">
              <span className="text-2xl font-serif tracking-widest uppercase text-white">
                Royal Bridal
              </span>
              <span className="text-[10px] tracking-[0.3em] uppercase text-accent ml-1">
                Beauty Parlour
              </span>
            </a>
            <p className="text-white/50 text-sm font-light leading-relaxed max-w-xs">
              Providing world-class bridal beauty services with a touch of royalty. Your elegance is our passion.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-serif mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'Services', 'About Us', 'Gallery', 'Contact'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-white/50 hover:text-accent transition-colors font-light uppercase tracking-widest">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-serif mb-8">Services</h4>
            <ul className="space-y-4">
              {['Bridal Makeup', 'Hair Extensions', 'Nail Art', 'Skin Care', 'Hair Spa'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-white/50 hover:text-accent transition-colors font-light uppercase tracking-widest">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-serif mb-8">Newsletter</h4>
            <p className="text-sm text-white/50 mb-6 font-light">Subscribe to get beauty tips and exclusive offers.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your Email"
                className="bg-white/5 border-none p-4 text-sm w-full focus:ring-1 focus:ring-accent outline-none"
              />
              <button className="bg-accent px-6 hover:bg-white hover:text-ink transition-all">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:row-reverse md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/30">
            © 2026 Royal Bridal Beauty Parlour. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-[10px] uppercase tracking-[0.2em] text-white/30 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-[10px] uppercase tracking-[0.2em] text-white/30 hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
