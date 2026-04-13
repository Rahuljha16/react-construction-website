import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HardHat, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' }
  ];

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="bg-dark text-white sticky top-0 z-50 shadow-lg border-b border-gray-800">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo Area */}
        <Link to="/" className="flex items-center space-x-2 text-2xl font-bold transition transform hover:scale-105" onClick={closeMenu}>
          <HardHat className="text-primary h-8 w-8" />
          <span>NEXTHAUS <span className="text-primary">BUILDERS</span></span>
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 items-center">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              className={`font-semibold tracking-wide transition-colors duration-300 hover:text-primary ${
                location.pathname === link.path ? 'text-primary border-b-2 border-primary pb-1' : 'text-gray-300'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/contact" className="bg-primary hover:bg-yellow-500 text-dark font-bold px-6 py-2 rounded-full transition shadow-md">
            Get Quote
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="md:hidden">
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="text-gray-300 hover:text-white focus:outline-none p-2"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-dark border-b border-gray-800 absolute w-full left-0 animate-fade-in-up">
          <div className="px-4 pt-2 pb-6 space-y-2 shadow-xl flex flex-col">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                onClick={closeMenu}
                className={`block px-4 py-3 rounded-md text-base font-semibold ${
                  location.pathname === link.path ? 'bg-primary/10 text-primary' : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/contact" 
              onClick={closeMenu}
              className="block text-center mt-4 bg-primary text-dark font-bold px-4 py-3 rounded-md shadow-md"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
