import React, { useState, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  const toggleMenu = () => setIsOpen(!isOpen);

  useGSAP(() => {
    if (isOpen) {
      gsap.to(menuRef.current, { x: 0, duration: 0.6, ease: 'power3.out' });
    } else {
      gsap.to(menuRef.current, { x: '100%', duration: 0.6, ease: 'power3.in' });
    }
  }, [isOpen]);

  const links = [
    { title: 'Work', href: '#work' },
    { title: 'About', href: '#about' },
    { title: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 md:px-12 mix-blend-difference text-white">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        <a href="/" className="text-2xl font-serif font-bold tracking-tighter hover:opacity-80 transition-opacity">
          lxppyter.
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          {links.map((link) => (
            <a
              key={link.title}
              href={link.href}
              className="text-sm font-medium uppercase tracking-widest hover:text-accent transition-colors relative group"
            >
              {link.title}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-accent transition-all group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button onClick={toggleMenu} className="md:hidden z-50 relative text-light focus:outline-none">
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Menu Overlay */}
        <div 
          ref={menuRef}
          className="fixed top-0 right-0 w-full h-screen bg-dark flex flex-col justify-center items-center gap-8 translate-x-full md:hidden"
        >
            {links.map((link) => (
            <a
              key={link.title}
              href={link.href}
              onClick={toggleMenu}
              className="text-5xl font-serif font-bold text-light hover:text-accent transition-colors"
            >
              {link.title}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
