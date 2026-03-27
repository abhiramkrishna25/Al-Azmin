import React, { useState, useEffect } from 'react';
import { Search, ShoppingBag, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ease-in-out ${
        scrolled ? 'bg-black/90 backdrop-blur-md border-b border-gold/15' : 'bg-transparent'
      }`}
    >
      <div className="flex items-center justify-between px-6 md:px-12 py-5 max-w-[1400px] mx-auto">
        {/* Logo */}
        <div className="flex flex-col gap-0.5 cursor-pointer">
          <span className="font-serif text-2xl font-semibold tracking-wider text-white">Al Azmin</span>
          <span className="text-[0.55rem] tracking-[0.3em] text-gold uppercase">Perfume</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-9">
          {['Collection', 'Our Story', 'Shop', 'Notes', 'Journal'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(' ', '-')}`}
              className="text-[0.72rem] font-medium uppercase tracking-[0.12em] text-gray-300 hover:text-white relative group pb-1 transition-colors duration-300"
            >
              {item}
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-5">
          <button className="text-gray-300 hover:text-white transition-colors" aria-label="Search">
            <Search size={18} strokeWidth={1.5} />
          </button>
          <button className="text-gray-300 hover:text-white transition-colors relative" aria-label="Cart">
            <ShoppingBag size={18} strokeWidth={1.5} />
            <span className="absolute -top-1.5 -right-2 flex items-center justify-center w-4 h-4 rounded-full bg-gold text-black text-[0.55rem] font-semibold">
              0
            </span>
          </button>
          
          <button 
            className="md:hidden text-gray-300 hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/95 z-40 flex flex-col items-center justify-center">
          <ul className="flex flex-col gap-6 text-center">
            {['Collection', 'Our Story', 'Shop', 'Notes', 'Journal'].map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase().replace(' ', '-')}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif text-4xl text-white hover:text-gold transition-colors"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
