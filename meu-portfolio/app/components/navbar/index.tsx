"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiGithub, FiLinkedin, FiDownload } from "react-icons/fi";
import Link from "next/link";
import { is } from "zod/locales";

const navLinks = [
  { name: "Sobre", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experiência", href: "#experience" },
  { name: "Projetos", href: "#projects" },
  { name: "Contato", href: "#contact" },
];

type NavbarProps = {
  isHome?: boolean;
}

export default function Navbar({ isHome }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (

      <nav
      className={`fixed top-0 w-full z-[100] transition-all duration-500 ${
        scrolled 
        ? "bg-black/70 backdrop-blur-lg border-b border-white/5 py-3" 
        : "bg-transparent py-6"
        }`}
        >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link 
        href="/" 
        className="text-xl font-bold text-white tracking-widest hover:opacity-70 transition-opacity"
        >
        IGOR<span className="text-indigo-500 font-black">/</span>DEV
        </Link>
        <div className="hidden md:flex items-center gap-10">
       {
          isHome && (
         <ul className="flex gap-8">
        {navLinks.map((link) => (
          <li key={link.name}>
                <Link
                  href={link.href}
                  className="text-sm font-medium text-zinc-400 hover:text-white transition-colors relative group"
                  >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-indigo-500 transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
            ))}
            </ul>
         ) }
            
            <div className="h-5 w-[1px] bg-zinc-800" /> 

          <div className="flex items-center gap-5">
            <a 
              href="https://github.com/igorvv11" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white transition-all hover:scale-110"
            >
              <FiGithub size={20} />
            </a>
            <a 
            href="https://www.linkedin.com/in/igor-viana-viegas/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-zinc-400 hover:text-white transition-all hover:scale-110"
            >
              <FiLinkedin size={20} />
            </a>
            <Link 
              href="/Curriculo_IgorViana.pdf" 
              className="flex items-center gap-2 bg-white text-black px-5 py-2 rounded-full text-xs font-bold hover:bg-indigo-500 hover:text-white transition-all shadow-lg shadow-white/5"
            >
          
              <FiDownload size={14} />
              CURRÍCULO
            </Link>
          </div>
        </div>

        <button 
          className="md:hidden text-white p-2 hover:bg-white/5 rounded-lg transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <FiX size={26} /> : <FiMenu size={26} />}
        </button>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-zinc-950 border-b border-white/10 overflow-hidden md:hidden"
          >
            <div className="p-8 flex flex-col gap-6 text-center">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-2xl font-semibold text-zinc-300 hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex justify-center gap-8 py-4 border-t border-zinc-900 mt-2">
                 <FiGithub size={24} className="text-zinc-400" />
                 <FiLinkedin size={24} className="text-zinc-400" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}