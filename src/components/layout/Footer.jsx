import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter, ArrowRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#111111] text-white pt-20 pb-8 mt-auto rounded-t-[2.5rem]">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">

          {/* Brand Column */}
          <div className="space-y-6">
            <h3 className="font-display text-3xl font-bold tracking-wider">COURTS</h3>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Elevating homes with timeless furniture and exceptional craftsmanship since 1989.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:bg-[var(--color-secondary)] hover:text-white transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg mb-6">Explore</h4>
            <ul className="space-y-4">
              {[
                { label: 'Our Collection', to: '/products' },
                { label: 'Showrooms', to: '/stores' },
                { label: 'About Us', to: '#' },
                { label: 'Journal', to: '#' }
              ].map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-gray-400 hover:text-[var(--color-secondary)] transition-colors text-sm flex items-center gap-2 group">
                    <span className="w-0 group-hover:w-2 transition-all h-px bg-[var(--color-secondary)]"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-display text-lg mb-6">Collections</h4>
            <ul className="space-y-4">
              {['Living Room', 'Dining Area', 'Bedroom Suites', 'Workspace'].map((cat) => (
                <li key={cat}>
                  <Link to="/products" className="text-gray-400 hover:text-[var(--color-secondary)] transition-colors text-sm">
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact - Newsletter */}
          <div className="space-y-6">
            <h4 className="font-display text-lg">Stay in the loop</h4>
            <div className="space-y-4">
              <div className="flex bg-white/5 rounded-full p-1 pl-4 focus-within:ring-1 ring-[var(--color-secondary)] transition-all">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="bg-transparent border-none outline-none text-sm text-white w-full placeholder:text-gray-600"
                />
                <button className="bg-[var(--color-secondary)] hover:bg-[var(--color-secondary-dark)] text-white w-10 h-10 rounded-full flex items-center justify-center transition-colors">
                  <ArrowRight size={16} />
                </button>
              </div>
              <div className="space-y-2 pt-4">
                <p className="flex items-center gap-3 text-sm text-gray-400">
                  <MapPin size={16} className="text-[var(--color-secondary)]" />
                  New Road, Kathmandu, Nepal
                </p>
                <p className="flex items-center gap-3 text-sm text-gray-400">
                  <Phone size={16} className="text-[var(--color-secondary)]" />
                  +977 1-4223456
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">© 2026 COURTS Furniture. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;