import React from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar({ darkMode, onToggleTheme }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Team', href: '#team' },
    { label: 'Contact', href: '#contact' }
  ];

  return (
    <header className="w-full bg-bg-surface-hero text-text-inverse border-b border-white/10 sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Brand Wordmark */}
        <a href="#home" className="flex items-center gap-2.5">
          <span className="font-heading text-2xl font-extrabold tracking-tight text-text-inverse">
            Sandless
          </span>
          <span className="h-5 w-0.5 bg-brand-primary" />
          <span className="text-xs font-semibold uppercase tracking-widest text-neutral-gray-200">
            Construction
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-neutral-gray-200 hover:text-brand-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="w-9 h-9 rounded-pill bg-white/10 hover:bg-white/20 flex items-center justify-center text-text-inverse cursor-pointer transition-colors"
          >
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex px-5 py-2.5 rounded-pill bg-brand-primary hover:bg-brand-primary-hover text-text-inverse text-xs font-bold uppercase tracking-wider transition-all"
          >
            Get A Quote
          </a>

          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="md:hidden p-2 text-text-inverse cursor-pointer"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-bg-surface-hero border-t border-white/10 px-6 py-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1.5 text-sm font-medium text-neutral-gray-200 hover:text-brand-primary"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
