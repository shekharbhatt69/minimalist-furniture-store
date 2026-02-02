import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ShoppingBag, User, LogOut, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'Collection' },
    { to: '/stores', label: 'Showrooms' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass py-3 shadow-sm' : 'bg-transparent py-5'
        }`}
    >
      <div className="container-custom flex justify-between items-center">
        {/* Brand Logo */}
        <Link to="/" className="relative z-10 group">
          <span className="font-display text-2xl font-bold tracking-wider text-[var(--color-primary)]">
            COURTS
          </span>
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--color-secondary)] transition-all group-hover:w-full"></span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm uppercase tracking-widest font-medium transition-colors hover:text-[var(--color-secondary)] ${location.pathname === link.to ? 'text-[var(--color-secondary)]' : 'text-[var(--color-primary)]/80'
                }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-5">
          <button className="relative group p-2 hover:bg-[var(--color-surface-hover)] rounded-full transition-colors">
            <ShoppingBag size={20} className="text-[var(--color-primary)] group-hover:text-[var(--color-secondary)] transition-colors" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-[var(--color-secondary)] rounded-full"></span>
          </button>

          {user ? (
            <div className="flex items-center gap-4 pl-4 border-l border-gray-200">
              {user.role === 'admin' ? (
                <Link
                  to="/admin"
                  className="btn-secondary text-xs px-4 py-2"
                >
                  Admin
                </Link>
              ) : (
                <Link to="/dashboard" className="flex items-center gap-2 text-sm font-medium hover:text-[var(--color-secondary)]">
                  <User size={18} />
                  <span>{user.name.split(' ')[0]}</span>
                </Link>
              )}
              <button onClick={handleLogout} className="text-[var(--color-primary)]/50 hover:text-red-500 transition-colors">
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link to="/login" className="text-sm font-medium hover:text-[var(--color-secondary)]">
                Log In
              </Link>
              <Link to="/register" className="btn-secondary text-xs px-5 py-2.5">
                Sign Up
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden p-2 text-[var(--color-primary)]"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-[var(--color-background)] z-40 lg:hidden transition-transform duration-300 ease-in-out pt-24 px-6 ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
        <nav className="flex flex-col gap-6 text-center">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-2xl font-display font-medium text-[var(--color-primary)] hover:text-[var(--color-secondary)]"
            >
              {link.label}
            </Link>
          ))}
          <div className="w-full h-px bg-gray-100 my-4"></div>
          {user ? (
            <>
              <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} className="text-lg font-medium">
                My Account
              </Link>
              <button onClick={handleLogout} className="text-lg font-medium text-red-500">
                Log Out
              </button>
            </>
          ) : (
            <div className="flex flex-col gap-4 mt-4">
              <Link to="/login" className="btn-outline w-full justify-center">Log In</Link>
              <Link to="/register" className="btn-primary w-full justify-center">Sign Up Now</Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;