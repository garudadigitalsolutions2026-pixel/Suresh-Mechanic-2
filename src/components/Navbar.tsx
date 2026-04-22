import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'HOME', path: '/' },
  { name: 'SERVICES', path: '/services' },
  { name: 'GALLERY', path: '/gallery' },
  { name: 'CONTACT', path: '/contact' },
];

export default function Navbar() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const whatsappUrl = "https://wa.me/919885668758?text=Hello%20Suresh%20Mechanic%20Works,%20I'd%20like%20to%20inquire%20about%20a%20service%20for%20my%20bike.";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0A] border-[#2D2D2D] border-b-[1px] shadow-[0_4px_20px_rgba(255,107,0,0.1)]">
      <nav className="flex justify-between items-center w-full max-w-[1280px] mx-auto px-8 h-20">
        <Link to="/" className="text-xl md:text-2xl font-black text-primary-container italic tracking-tighter hover:opacity-80 transition-opacity">
          SURESH MECHANIC WORKS
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 font-bold text-sm tracking-widest uppercase">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "relative pb-1 transition-colors hover:text-white",
                location.pathname === link.path ? "text-primary-container" : "text-gray-400"
              )}
            >
              {link.name}
              {location.pathname === link.path && (
                <motion.div
                  layoutId="nav-underline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-container"
                />
              )}
            </Link>
          ))}
        </div>

        <div className="flex items-center space-x-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:block bg-primary-container text-white px-6 py-2 rounded-none font-bold tracking-widest uppercase text-xs scale-95 active:scale-90 transition-all hover:orange-glow"
          >
            WHATSAPP NOW
          </a>
          
          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-white p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0A0A0A] border-t border-[#2D2D2D] overflow-hidden"
          >
            <div className="p-8 flex flex-col space-y-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    "text-lg font-black tracking-widest uppercase",
                    location.pathname === link.path ? "text-primary-container" : "text-gray-400"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <a
                href={whatsappUrl}
                className="bg-primary-container text-white px-8 py-4 text-center font-black uppercase text-sm tracking-widest"
              >
                WHATSAPP NOW
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
