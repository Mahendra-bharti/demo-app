'use client';

import React, { useState } from 'react';
import Link from 'next/link';

/**
 * Navbar Component
 * - Global sticky navigation for Bull Titans platform
 * - Mobile-responsive with hamburger menu
 * - Contains brand logo, navigation links, and CTAs
 */
const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '#about' },
    { label: 'Legal & Compliance', href: '#compliance' },
    { label: 'Download', href: '#download', icon: '📱' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-green-500 rounded flex items-center justify-center">
              <span className="text-white font-bold text-xs md:text-sm">Bull</span>
            </div>
            <span className="font-bold text-lg md:text-xl text-slate-900">Titans</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-slate-700 hover:text-green-500 transition-colors"
              >
                {link.icon && <span className="mr-1">{link.icon}</span>}
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/login"
              className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-green-500 transition-colors"
            >
              Login
            </Link>
            <Link
              href="/sign-up"
              className="px-6 py-2 bg-primary-yellow text-slate-900 font-semibold rounded-lg hover:bg-yellow-300 transition-colors"
            >
              Sign Up
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={isMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 pt-4 pb-6 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="block px-4 py-2 text-sm font-medium text-slate-700 hover:bg-gray-100 rounded transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.icon && <span className="mr-2">{link.icon}</span>}
                {link.label}
              </Link>
            ))}

            {/* Mobile Search */}
            <button className="w-full px-4 py-2 text-sm font-medium text-slate-700 hover:bg-gray-100 rounded transition-colors text-left flex items-center gap-2">
              🔍 Search
            </button>

            {/* Mobile CTAs */}
            <div className="border-t border-gray-200 pt-4 space-y-2">
              <Link
                href="/login"
                className="block px-4 py-2 text-sm font-medium text-slate-700 hover:bg-gray-100 rounded transition-colors text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Login
              </Link>
              <Link
                href="/sign-up"
                className="block px-4 py-2 bg-primary-yellow text-slate-900 font-semibold rounded-lg hover:bg-yellow-300 transition-colors text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
