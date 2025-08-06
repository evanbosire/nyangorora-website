"use client";

import { useState, useEffect } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import logo from '@/assets/images/logo.jpg';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
      
      // Update active link based on scroll position
      const sections = ['home', 'about', 'products', 'team', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveLink(section);
            break;
          }
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setIsOpen(false);
    setActiveLink(id);
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }, 100); // Small delay to allow menu to close before scrolling
  };

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white'}`}
    >
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link 
          href="#home" 
          className="flex items-center group"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
        >
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mr-3"
          >
            <Image 
              src={logo}
              alt="Nyangorora Banana Logo"
              width={48}
              height={48}
              className="rounded-full border-2 border-primary p-1"
              priority
            />
          </motion.div>
          <motion.span 
            className="text-2xl font-bold text-gray-800"
            whileHover={{ scale: 1.02 }}
          >
            <span className="text-primary">Nyangorora</span> Banana
          </motion.span>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-2">
          {['home', 'about', 'products', 'team', 'contact'].map((item) => (
            <motion.div
              key={item}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href={`#${item}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item);
                }}
                className={`relative px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeLink === item 
                    ? 'text-primary' 
                    : 'text-gray-600 hover:text-primary'
                }`}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
                {activeLink === item && (
                  <motion.span 
                    layoutId="activeLink"
                    className="absolute left-0 bottom-0 w-full h-0.5 bg-primary"
                    initial={false}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
                <motion.span
                  className="absolute inset-0 bg-primary/10 rounded-lg"
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                />
              </Link>
            </motion.div>
          ))}
        </nav>
        
        {/* Mobile Menu Button */}
        <motion.button 
          className="md:hidden text-gray-700 focus:outline-none p-2"
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </motion.button>
      </div>
      
      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white/95 backdrop-blur-sm overflow-hidden shadow-lg"
          >
            <nav className="flex flex-col space-y-1 p-4">
              {['home', 'about', 'products', 'team', 'contact'].map((item) => (
                <motion.div
                  key={item}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ 
                    delay: 0.1 * ['home', 'about', 'products', 'team', 'contact'].indexOf(item),
                    type: 'spring',
                    stiffness: 300,
                    damping: 20
                  }}
                >
                  <button
                    onClick={() => handleNavClick(item)}
                    className={`relative block w-full text-left px-4 py-3 rounded-lg font-medium transition-colors ${
                      activeLink === item 
                        ? 'bg-primary/10 text-primary' 
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                    {activeLink === item && (
                      <motion.span 
                        layoutId="activeLinkMobile"
                        className="absolute left-4 right-4 bottom-2 h-0.5 bg-primary"
                        initial={false}
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      />
                    )}
                  </button>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}