/**
 * Hero Section Component
 * - Dark cybernetic background with digital currency network pattern
 * - Bold centered typography: "Digital Currency" + "The Future of Trading"
 * - High-contrast white text for maximum impact
 * - Mobile-responsive layout
 */

'use client';

import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="hero-background min-h-screen flex items-center justify-center relative px-4 sm:px-6 lg:px-8">
      {/* Content Container */}
      <div className="relative z-10 text-center max-w-4xl">
        {/* Main Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-white mb-4 md:mb-8 leading-tight">
          Digital<br className="hidden sm:block" /> Currency
        </h1>

        {/* Secondary Headline */}
        <p className="text-lg sm:text-2xl md:text-3xl lg:text-4xl text-blue-300 font-semibold mb-8 md:mb-12 animate-pulse-slow">
          The Future of Trading
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6">
          <button
            onClick={() => (window.location.href = '/sign-up')}
            className="w-full sm:w-auto px-8 md:px-10 py-3 md:py-4 bg-primary-yellow text-slate-900 font-bold text-lg md:text-xl rounded-lg hover:bg-yellow-300 shadow-lg transition-all hover:shadow-xl"
          >
            Get Started
          </button>
          <button
            onClick={() => (window.location.href = '#')}
            className="w-full sm:w-auto px-8 md:px-10 py-3 md:py-4 border-2 border-white text-white font-bold text-lg md:text-xl rounded-lg hover:bg-white hover:text-slate-900 transition-all"
          >
            Learn More
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:block animate-bounce">
          <svg
            className="w-6 h-6 text-blue-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;
