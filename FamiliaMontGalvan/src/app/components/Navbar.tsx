import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Actividades', path: '/actividades' },
    { name: 'Conócenos', path: '/conocenos' },
    { name: 'Contáctanos', path: '/contactanos' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/80 backdrop-blur-xl shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center space-x-2"
              >
                {/* PAN-style icon badge */}
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#0057B8] to-[#1E88E5] flex items-center justify-center shadow-md">
                  <span className="text-white font-black text-sm leading-none">M</span>
                </div>
                <div>
                  <div className={`text-xl font-bold transition-colors duration-300 ${isScrolled ? 'bg-gradient-to-r from-[#0057B8] to-[#1E88E5] bg-clip-text text-transparent' : 'text-white'}`}>
                    FamiliaMonGalvan
                  </div>
                  <div className={`text-xs font-medium transition-colors duration-300 ${isScrolled ? 'text-gray-400' : 'text-white/60'}`}>Partido Acción Nacional</div>
                </div>
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="relative px-4 py-2 group"
                >
                  <span
                    className={`relative z-10 transition-colors duration-300 ${
                      location.pathname === link.path
                        ? isScrolled ? 'text-[#0057B8]' : 'text-white'
                        : isScrolled ? 'text-gray-700 hover:text-[#0057B8]' : 'text-white/90 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </span>
                  
                  {/* Hover line animation */}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#0057B8] to-[#1E88E5]"
                    initial={{ scaleX: 0 }}
                    animate={{
                      scaleX: location.pathname === link.path ? 1 : 0,
                    }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                  
                  {/* Glow effect */}
                  {location.pathname === link.path && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute inset-0 bg-[#0057B8]/5 rounded-lg -z-10"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </Link>
              ))}
              
              {/* CTA Button */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/contactanos"
                  className={`ml-4 px-6 py-2.5 rounded-full font-medium transition-all duration-300 ${isScrolled ? 'bg-gradient-to-r from-[#0057B8] to-[#1E88E5] text-white shadow-lg hover:shadow-xl hover:shadow-[#0057B8]/30' : 'bg-white/15 backdrop-blur-sm text-white border border-white/40 hover:bg-white/25'}`}
                >
                  Únete
                </Link>
              </motion.div>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors ${isScrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'}`}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white/95 backdrop-blur-xl border-t border-gray-200"
            >
              <div className="px-4 py-6 space-y-2">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      to={link.path}
                      className={`block px-4 py-3 rounded-lg transition-colors ${
                        location.pathname === link.path
                          ? 'bg-gradient-to-r from-[#0057B8] to-[#1E88E5] text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navLinks.length * 0.1 }}
                >
                  <Link
                    to="/contactanos"
                    className="block mt-4 px-4 py-3 bg-gradient-to-r from-[#0057B8] to-[#1E88E5] text-white rounded-lg text-center font-medium shadow-lg"
                  >
                    Únete al Movimiento
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
