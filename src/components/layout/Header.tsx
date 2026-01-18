import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronRight, Sparkles } from 'lucide-react';
import { Button } from '../ui/Button';
import { AnimatePresence, motion } from 'framer-motion';
import logo from '../../assets/logo.png';
export function Header() {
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
  const navLinks = [{
    name: 'Home',
    path: '/'
  }, {
    name: 'About',
    path: '/about'
  }, {
    name: 'Features',
    path: '/features'
  }, {
    name: 'Pricing',
    path: '/pricing'
  }, {
    name: 'Contact',
    path: '/contact'
  }];
  return <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${isScrolled ? 'bg-white/90 backdrop-blur-2xl shadow-2xl shadow-gray-900/10 py-2' : 'bg-white/10 backdrop-blur-xl py-2 shadow-lg shadow-gray-900/5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group relative">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full group-hover:bg-primary/30 transition-all duration-500" />
              <img src={logo} alt="EduPreps" className="h-20 w-20 object-contain relative z-10 group-hover:scale-110 transition-all duration-700 drop-shadow-2xl" />
            </div>
            <div className="flex flex-col">
              <span className={`font-heading font-black tracking-tight transition-all duration-700 text-3xl ${isScrolled ? 'text-gray-900' : 'text-white'}`}>
                Ed<span className="bg-gradient-to-r from-red-400 via-red-500 to-red-600 bg-clip-text text-transparent">Preps</span>
              </span>
              <span className={`font-semibold tracking-wider uppercase transition-all duration-700 ${isScrolled ? 'text-gray-600 text-xs' : 'text-gray-200 text-xs'}`}>
                Excellence in Education
              </span>
            </div>
            
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(link => <Link key={link.name} to={link.path} className={`px-5 py-2.5 text-sm font-bold transition-all duration-300 relative group rounded-xl ${isScrolled ? (location.pathname === link.path ? 'text-gray-900' : 'text-gray-700 hover:text-primary') : (location.pathname === link.path ? 'text-white' : 'text-white hover:text-gray-200')}`}>
                {link.name}
              </Link>)}
          </nav>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost" size="sm" className={`font-bold transition-all duration-300 ${isScrolled ? 'text-gray-700 hover:text-primary hover:bg-primary/5' : 'text-white hover:text-gray-200 hover:bg-white/10'}`}>
                Log in
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button size="sm" className="shadow-2xl shadow-primary/40 hover:shadow-glow-lg font-bold relative overflow-hidden group">
                <span className="relative z-10 flex items-center gap-2">
                  Get Started Free
                  <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className={`md:hidden p-2.5 transition-colors rounded-xl ${isScrolled ? 'text-gray-700 hover:text-primary hover:bg-primary/5' : 'text-white hover:text-gray-200 hover:bg-white/10'}`} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label="Toggle menu">
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && <motion.div initial={{
        opacity: 0,
        height: 0
      }} animate={{
        opacity: 1,
        height: 'auto'
      }} exit={{
        opacity: 0,
        height: 0
      }} className="md:hidden bg-white border-t border-gray-100 overflow-hidden shadow-2xl">
            <div className="px-4 py-6 space-y-3">
              {navLinks.map((link, idx) => <motion.div key={link.name} initial={{
            opacity: 0,
            x: -20
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            delay: idx * 0.1
          }}>
                  <Link to={link.path} className={`block text-base font-bold py-3 px-4 rounded-xl transition-all ${location.pathname === link.path ? 'text-primary bg-primary/10' : 'text-gray-700 hover:bg-primary/5'}`}>
                    {link.name}
                  </Link>
                </motion.div>)}
              <div className="pt-4 flex flex-col gap-3 border-t border-gray-100">
                <Link to="/login" className="w-full">
                  <Button variant="outline" className="w-full justify-center font-bold">
                    Log in
                  </Button>
                </Link>
                <Link to="/dashboard" className="w-full">
                  <Button className="w-full justify-center shadow-lg shadow-primary/30 font-bold">
                    Get Started Free
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>}
      </AnimatePresence>
    </header>;
}