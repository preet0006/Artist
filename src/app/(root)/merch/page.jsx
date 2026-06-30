'use client';

import { useState } from 'react';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Music', href: '/newRelease' },
 
];

const page = () => {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="relative min-h-screen bg-black text-white font-sans antialiased overflow-hidden selection:bg-[var(--red-500)] selection:text-white">
      <style>{`
        :root {
          --red-900: #3D0810;
          --red-800: #5C0C18;
          --red-700: #8A0C20;
          --red-500: #B0102A;
          --red-200: #E2475A;
        }
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.35; }
          50% { opacity: 0.6; }
        }
        .spin-slow { animation: spinSlow 50s linear infinite; }
        .pulse-glow { animation: pulseGlow 5s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .spin-slow, .pulse-glow { animation: none; }
        }
      `}</style>

      {/* Ambient backdrop — oversized faint vinyl ring, echoes the album page */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div
          className="spin-slow w-[140vw] h-[140vw] sm:w-[80vw] sm:h-[80vw] max-w-[820px] max-h-[820px] rounded-full opacity-[0.08]"
          style={{
            background:
              'repeating-radial-gradient(circle at center, var(--red-700) 0px, transparent 2px, transparent 10px, var(--red-700) 11px)',
          }}
        />
      </div>
      <div className="pulse-glow pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] max-w-[90vw] max-h-[90vw] rounded-full bg-[radial-gradient(circle,rgba(176,16,42,0.25),transparent_65%)]" />

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 sm:px-10 py-6 sm:py-8">
        <a href="/" className="font-serif text-sm sm:text-base tracking-[0.3em] uppercase text-white">
          Jashan Kalrra
        </a>

        <div className="hidden sm:flex items-center gap-8 text-xs tracking-[0.2em] uppercase text-gray-400">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-[var(--red-200)] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <span className="text-[var(--red-200)]">Merch</span>
        </div>

        <a
          href="/"
          className="sm:hidden text-xs tracking-[0.2em] uppercase text-gray-400 hover:text-[var(--red-200)] transition-colors"
        >
          ← Home
        </a>
      </nav>

      {/* Hero */}
      <main className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-20 sm:py-28 min-h-[78vh]">
        <p className="text-xs tracking-[0.4em] uppercase text-[var(--red-200)] font-semibold mb-6">
          Merch Store
        </p>

        <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl uppercase tracking-wide bg-clip-text text-transparent bg-gradient-to-b from-white via-[var(--red-200)] to-[var(--red-900)] pb-3">
          Coming Soon
        </h1>

        <p className="mt-6 text-gray-400 text-sm sm:text-base md:text-lg max-w-md leading-relaxed">
          We&apos;re stitching together something special. Be the first to know the moment it drops.
        </p>

        <form onSubmit={handleSubmit} className="mt-10 w-full max-w-md flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            required
            placeholder="Enter your email address"
            className="flex-1 bg-white/5 border border-white/10 text-white placeholder-gray-500 px-5 sm:px-6 py-3.5 sm:py-3 text-sm focus:outline-none focus:border-[var(--red-200)] focus:bg-white/10 focus:shadow-[0_0_0_3px_rgba(226,71,90,0.15)] transition-colors rounded-none"
          />
          <button
            type="submit"
            className="px-8 py-3.5 sm:py-3 text-xs bg-gradient-to-r from-[var(--red-500)] to-[var(--red-700)] hover:from-[var(--red-700)] hover:to-[var(--red-900)] text-white font-semibold sm:text-sm sm:tracking-[0.2em] uppercase transition-all duration-300 hover:scale-105 shadow-[0_8px_30px_rgba(176,16,42,0.35)]"
          >
            Notify Me
          </button>
        </form>

        {submitted && (
          <div className="mt-6 px-4 py-3 bg-[var(--red-500)]/10 border border-[var(--red-500)]/30 text-[var(--red-200)] text-sm tracking-wider uppercase">
            You&apos;re on the list.
          </div>
        )}
      </main>
    </div>
  );
};

export default page;