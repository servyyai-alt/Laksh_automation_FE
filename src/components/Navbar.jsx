import React, { useState, useEffect } from 'react';
import { Link as RouterLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, Droplet, LayoutDashboard, LogOut } from 'lucide-react';
import logo from '../assets/Logo.png';
import logo_name from '../assets/Logo_name.png';

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Listen to scroll to update background opacity
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId) => {
    setIsOpen(false);
    
    // If not on Home page, navigate to Home first
    if (location.pathname !== '/') {
      navigate('/');
      // Wait for navigation before scrolling
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 300);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const navLinks = [
    { name: 'Home', id: 'hero' },
    { name: 'About', id: 'about' },
    { name: 'Products', id: 'products' },
    { name: 'Applications', id: 'applications' },
    { name: 'Why Choose Us', id: 'why-choose-us' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'glass-panel py-3 shadow-[0_4px_20px_rgba(0,119,255,0.05)] border-b border-primary/10'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Section */}
          <RouterLink to="/" className="flex items-center group">
            <img src={logo} className="w-17 h-14 text-white fill-white" />
            <img src={logo_name} className="w-17 h-8 mt-2 text-white fill-white" />
          </RouterLink>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.id)}
                className="text-slate-600 hover:text-primary font-medium text-sm transition-colors duration-200"
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <RouterLink
                  to="/admin/dashboard"
                  className="flex items-center gap-1.5 text-slate-700 hover:text-primary font-medium text-sm"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </RouterLink>
                <button
                  onClick={logout}
                  className="flex items-center gap-1.5 text-rose-600 hover:text-rose-700 font-medium text-sm ml-2 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => handleNavClick('contact')}
                className="btn-aqua-glow text-sm font-semibold !py-2.5 !px-5"
              >
                Get a Quote
              </button>
            )}
          </div>

          {/* Hamburger Menu Toggle */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-primary p-2 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="md:hidden glass-panel border-b border-primary/10 animate-fade-in absolute top-full left-0 right-0 py-4 shadow-lg">
          <div className="flex flex-col gap-4 px-6">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.id)}
                className="text-slate-700 hover:text-primary font-medium text-left text-base py-1"
              >
                {link.name}
              </button>
            ))}
            <div className="border-t border-slate-200/50 pt-4 flex flex-col gap-3">
              {isAuthenticated ? (
                <>
                  <RouterLink
                    to="/admin/dashboard"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-2 text-slate-700 hover:text-primary font-medium"
                  >
                    <LayoutDashboard className="w-5 h-5" />
                    Dashboard
                  </RouterLink>
                  <button
                    onClick={() => {
                      logout();
                      setIsOpen(false);
                    }}
                    className="flex items-center gap-2 text-rose-600 hover:text-rose-700 font-medium text-left cursor-pointer"
                  >
                    <LogOut className="w-5 h-5" />
                    Logout
                  </button>
                </>
              ) : (
                <button
                  onClick={() => handleNavClick('contact')}
                  className="btn-aqua-glow w-full text-center"
                >
                  Get a Quote
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
