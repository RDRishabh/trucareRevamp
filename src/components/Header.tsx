'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useCart } from '../context/CartContext';
import { Search, ShoppingCart, Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Header: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { cartCount, setIsCartOpen } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Handle scroll trigger to compress header
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on page transition
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
    }
  };

  const navLinks = [
    { name: 'Shop All', href: '/shop' },
    { name: 'Wellness Wisdom', href: '/journal' },
    { name: 'Contact Us', href: '/contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 flex justify-between items-center px-6 md:px-margin-desktop transition-all duration-300 ${
          isScrolled
            ? 'h-16 bg-background/95 backdrop-blur-nav shadow-md border-b border-medical-gray-dark'
            : 'h-20 bg-background/90 backdrop-blur-sm border-b border-medical-gray-dark/50'
        }`}
      >
        {/* Brand Logo */}
        <div className="flex items-center gap-12">
          <Link
            href="/"
            className="font-headline-md text-2xl tracking-tighter text-primary font-bold hover:opacity-90 active:scale-95 transition-all"
          >
            TRUCARE
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8 items-center">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`font-cta-label text-xs uppercase tracking-widest transition-colors pb-1 ${
                    isActive
                      ? 'text-primary border-b-2 border-primary'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right Side Icons */}
        <div className="flex items-center gap-6">
          {/* Desktop Search Bar */}
          <form onSubmit={handleSearchSubmit} className="hidden lg:flex items-center bg-medical-gray border border-medical-gray-dark px-4 py-1.5 rounded-lg focus-within:border-primary transition-colors">
            <Search className="text-outline w-4 h-4 mr-2" />
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent border-none outline-none focus:ring-0 text-body-md p-0 w-32 xl:w-48 text-on-surface"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>

          {/* Search Trigger for smaller screens */}
          <button
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="lg:hidden text-on-surface-variant hover:text-primary transition-colors p-2 cursor-pointer"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Cart Icon & Badge */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="text-on-surface-variant hover:text-primary transition-all p-2 relative active:scale-90 cursor-pointer"
          >
            <ShoppingCart className="w-5 h-5 text-secondary" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full animate-pulse">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile hamburger menu toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden text-on-surface-variant p-2 hover:text-primary cursor-pointer"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Slide-out Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Modal Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black z-50"
            />

            {/* Menu Container */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 h-screen w-4/5 max-w-sm bg-background border-r border-medical-gray-dark shadow-2xl z-55 flex flex-col p-6 space-y-8"
            >
              <div className="flex justify-between items-center">
                <span className="font-headline-md text-xl tracking-tighter text-primary font-bold">TRUCARE</span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 hover:bg-medical-gray rounded-full cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Search input */}
              <form onSubmit={handleSearchSubmit} className="flex items-center bg-medical-gray border border-medical-gray-dark px-4 py-3 rounded-lg">
                <Search className="text-outline w-4 h-4 mr-2" />
                <input
                  type="text"
                  placeholder="Search wellness..."
                  className="bg-transparent border-none outline-none focus:ring-0 text-body-md w-full text-on-surface"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </form>

              {/* Navigation Links */}
              <nav className="flex flex-col gap-6">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      className={`font-cta-label text-sm uppercase tracking-widest transition-colors py-2 flex items-center justify-between border-b border-medical-gray-dark/50 ${
                        isActive ? 'text-primary font-bold' : 'text-on-surface-variant'
                      }`}
                    >
                      {link.name}
                      <ArrowRight className="w-4 h-4 opacity-50" />
                    </Link>
                  );
                })}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Floating Mobile Search Bar */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-16 left-0 w-full bg-background border-b border-medical-gray-dark p-4 z-35 flex items-center shadow-lg md:hidden"
          >
            <form onSubmit={handleSearchSubmit} className="flex items-center bg-medical-gray border border-medical-gray-dark px-4 py-2.5 rounded-lg w-full">
              <Search className="text-outline w-4 h-4 mr-2" />
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent border-none outline-none focus:ring-0 text-body-md w-full text-on-surface"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button type="button" onClick={() => setSearchQuery('')} className="p-1 hover:bg-medical-gray-dark rounded-full cursor-pointer">
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
