import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_LINKS } from '../data/mockData';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#1A1410]/90 backdrop-blur-xl shadow-lg shadow-black/20 py-3'
          : 'bg-transparent py-5 md:py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <a href="#accueil" className="flex items-center gap-3 group">
          <motion.div
            whileHover={{ rotate: 15, scale: 1.05 }}
            className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C9A227] to-[#8B6914] flex items-center justify-center shadow-lg shadow-[#C9A227]/30"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#1A1410]" fill="currentColor">
              <path d="M12 2C8 6 4 8 4 12c0 3 2 5 5 6-1-2-1-4 1-5 2 2 4 3 7 3s5-1 7-3c2 1 2 3 1 5 3-1 5-3 5-6 0-4-4-6-8-10z" />
            </svg>
          </motion.div>
          <div>
            <span className="block text-[#F4EDE4] font-serif text-lg md:text-xl tracking-wide leading-none">
              Licol Atelier
            </span>
            <span className="block text-[#C9A227]/70 text-[10px] md:text-xs tracking-[0.25em] uppercase">
              Configurateur 3D
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative px-4 py-2 text-sm text-[#F4EDE4]/80 hover:text-[#F4EDE4] transition-colors group"
            >
              {link.label}
              <motion.span
                className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px bg-gradient-to-r from-transparent via-[#C9A227] to-transparent"
                initial={{ width: 0, opacity: 0 }}
                whileHover={{ width: '80%', opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <motion.a
            href="#configurateur"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="px-6 py-2.5 rounded-full border border-[#C9A227]/40 text-[#F4EDE4] text-sm hover:bg-[#C9A227]/10 transition-colors"
          >
            Connexion
          </motion.a>
          <motion.a
            href="#configurateur"
            whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(201,162,39,0.4)' }}
            whileTap={{ scale: 0.97 }}
            className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#C9A227] to-[#8B6914] text-[#1A1410] text-sm font-semibold shadow-lg shadow-[#C9A227]/25"
          >
            Creer mon licol
          </motion.a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
          aria-label="Menu"
        >
          <motion.span
            animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="block w-6 h-0.5 bg-[#F4EDE4]"
          />
          <motion.span
            animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
            className="block w-6 h-0.5 bg-[#F4EDE4]"
          />
          <motion.span
            animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="block w-6 h-0.5 bg-[#F4EDE4]"
          />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-[#1A1410]/95 backdrop-blur-xl border-t border-[#C9A227]/10"
          >
            <nav className="flex flex-col px-6 py-6 gap-1">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="py-3 text-[#F4EDE4]/90 text-lg border-b border-[#F4EDE4]/5"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#configurateur"
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-4 py-3 text-center rounded-full bg-gradient-to-r from-[#C9A227] to-[#8B6914] text-[#1A1410] font-semibold"
              >
                Creer mon licol
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
