"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ExternalLink } from "lucide-react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  // Scroll effect runs ONLY on client
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", text: "Home" },
    { href: "/about", text: "About" },
    { href: "/experience", text: "Experience" },
    { href: "/achievements", text: "Achievements" },
    { href: "/contact", text: "Contact" },
  ];

  return (
    <header
      className={`w-full fixed top-0 z-50 transition-all duration-300 border-b border-white/10 
        ${isScrolled ? "bg-white/5 backdrop-blur-xl shadow-[0_4px_20px_rgba(0,0,0,0.35)]" : 
                       "bg-transparent backdrop-blur-md"}
      `}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-full bg-indigo-600/20 border border-indigo-400/30 
              flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.4)]
              group-hover:scale-110 transition">
              <span className="text-indigo-300 font-bold text-xl">T</span>
            </div>
            <span className="text-slate-100 font-semibold text-xl tracking-wide">
              Tamim
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <Link
                  key={link.text}
                  href={link.href}
                  className={`relative transition group text-sm 
                    ${isActive ? "text-indigo-400" : "text-slate-300"}
                    hover:text-indigo-300`}
                >
                  {link.text}
                  <span
                    className={`absolute left-0 -bottom-1 h-0.5 transition-all duration-300 
                    ${isActive ? "w-full bg-indigo-400" : "w-0 bg-indigo-400 group-hover:w-full"}`}
                  ></span>
                </Link>
              );
            })}
          </nav>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              href="/resume.pdf"
              className="flex items-center gap-2 px-4 py-2 text-sm rounded-md 
              border border-indigo-400/30 text-indigo-200 hover:bg-indigo-500/10 transition
              shadow-[0_0_12px_rgba(99,102,241,0.25)]"
            >
              Resume <ExternalLink className="w-4 h-4" />
            </Link>

            <button className="px-5 py-2 text-sm font-medium rounded-md
              bg-indigo-600 text-white hover:bg-indigo-500 transition
              shadow-[0_0_18px_rgba(99,102,241,0.5)] hover:scale-105">
              Hire Me
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-slate-200 p-2 rounded-md hover:bg-white/10 transition"
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 
            ${isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
        >
          <div className="py-4 border-t border-white/10">
            <div className="flex flex-col space-y-2">

              {navLinks.map((link) => {
                const isActive = pathname === link.href;

                return (
                  <Link
                    key={link.text}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`
                      px-3 py-3 rounded-md transition
                      ${isActive ? "bg-indigo-600/20 text-indigo-300" : "text-slate-200"}
                      hover:bg-white/10
                    `}
                  >
                    {link.text}
                  </Link>
                );
              })}

              <div className="border-t border-white/10 pt-4 mt-2 flex flex-col space-y-3">
                <Link
                  href="/resume.pdf"
                  className="flex items-center justify-center gap-2 px-3 py-3 
                  rounded-md border border-indigo-400/30 text-indigo-200
                  hover:bg-indigo-500/10 transition"
                >
                  Resume <ExternalLink className="w-4 h-4" />
                </Link>

                <button className="px-3 py-3 bg-indigo-600 text-white rounded-md hover:bg-indigo-500 transition">
                  Hire Me
                </button>
              </div>

            </div>
          </div>
        </div>

      </div>
    </header>
  );
};

export default Navbar;
