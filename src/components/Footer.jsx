"use client";

import Link from "next/link";
import React from "react";

function Footer() {
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "about" },
    { name: "Skills", href: "skills" },
    { name: "Projects", href: "projects" },
    { name: "Contact", href: "contact" },
  ];

  const socialIcons = [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/tamim-hossain-xxxxxx/",
      svg: (
        <svg className="w-6 h-6 transition-transform duration-200 hover:scale-110" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm-7.5 14.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93zM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68z"/>
        </svg>
      )
    },
    {
      name: "GitHub",
      href: "https://github.com/Sahidul-11",
      svg: (
        <svg className="w-6 h-6 transition-transform duration-200 hover:scale-110" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.263.82-.583 0-.288-.01-1.05-.015-2.06-3.338.727-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.744.083-.729.083-.729 1.205.084 1.84 1.237 1.84 1.237 1.07 1.835 2.807 1.305 3.492.998.108-.774.42-1.306.763-1.605-2.665-.3-5.466-1.334-5.466-5.933 0-1.31.468-2.38 1.236-3.22-.124-.303-.536-1.523.117-3.176 0 0 1.008-.323 3.3 1.23a11.49 11.49 0 0 1 3-.404c1.02.005 2.045.137 3 .404 2.288-1.553 3.294-1.23 3.294-1.23.655 1.653.243 2.873.12 3.176.77.84 1.236 1.91 1.236 3.22 0 4.61-2.804 5.63-5.475 5.923.431.372.815 1.102.815 2.222 0 1.606-.015 2.903-.015 3.293 0 .323.216.699.825.581C20.565 21.795 24 17.297 24 12c0-6.63-5.373-12-12-12z"/>
        </svg>
      )
    },
    {
      name: "Email",
      href: "mailto:thossain1034@gmail.com",
      svg: (
        <svg className="w-6 h-6 transition-transform duration-200 hover:scale-110" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12H8m8 0l-4 4m0-8l4 4M4 6h16v12H4z" />
        </svg>
      )
    }
  ];

  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center text-white">
         <Link href="/" className="flex items-center space-x-3 group py-4">
                    <div className="w-14 h-14 rounded-full bg-indigo-600/20 border border-indigo-400/30 
                      flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.4)]
                      group-hover:scale-110 transition">
                      <span className="text-indigo-300 font-bold text-3xl">T</span>
                    </div>
                    <span className="text-slate-100 font-semibold text-3xl tracking-wide">
                      Tamim
                    </span>
                  </Link>

        <nav className="mb-6">
          <ul className="flex flex-wrap justify-center gap-6 text-base font-medium">
            {navLinks.map(link => (
              <li key={link.name}>
                <a href={link.href} className="hover:text-yellow-400 transition-colors duration-300">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-wrap justify-center gap-6 mb-6 text-white">
          {socialIcons.map(icon => (
            <a key={icon.name} href={icon.href} target="_blank" rel="noopener noreferrer" aria-label={icon.name} className="hover:text-yellow-400 transition-colors duration-300">
              {icon.svg}
            </a>
          ))}
        </div>

        <p className="text-xs text-gray-300">
          &copy; {new Date().getFullYear()} Tamim Hossain. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
