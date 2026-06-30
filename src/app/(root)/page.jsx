"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

const socialLinks = [
  {
    label: "Spotify",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.84.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.84.241 1.2zM20.16 9.6C15.84 7.08 9.12 6.9 5.28 8.04c-.6.18-1.2-.12-1.38-.72-.18-.6.12-1.2.72-1.38 4.56-1.32 12-1.08 17.04 1.92.539.3.719 1.02.419 1.56-.299.42-1.02.599-1.919.18z" />
      </svg>
    ),
  },
  {
    label: "Apple Music",
    href: "#",
    icon: (
      <svg viewBox="0 0 384 512" fill="currentColor" className="w-5 h-5">
        <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "#",
    icon: (
      <svg viewBox="0 0 576 512" fill="currentColor" className="w-5 h-5">
        <path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg viewBox="0 0 448 512" fill="currentColor" className="w-5 h-5">
        <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "#",
    icon: (
      <svg viewBox="0 0 448 512" fill="currentColor" className="w-5 h-5">
        <path d="M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a121.43,121.43,0,0,0,67,20.14Z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "#",
    icon: (
      <svg viewBox="0 0 320 512" fill="currentColor" className="w-5 h-5">
        <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z" />
      </svg>
    ),
  },
];

export default function Page() {
  const [submitted, setSubmitted] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const stageRef = useRef(null);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  function handleStageMove(e) {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 .. 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -16, y: px * 18 });
  }

  function handleStageLeave() {
    setTilt({ x: 0, y: 0 });
  }

  return (
    <main className="bg-black text-white min-h-screen font-sans antialiased selection:bg-[var(--red-500)] selection:text-white">
      <style>{`
        :root {
          --red-900: #3D0810;
          --red-800: #5C0C18;
          --red-700: #8A0C20;
          --red-500: #B0102A;
          --red-200: #E2475A;
        }
        @keyframes float3d {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-14px); }
        }
        @keyframes spinVinyl {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes sheenSweep {
          0% { transform: translateX(-130%) skewX(-18deg); opacity: 0; }
          15% { opacity: 0.5; }
          50% { opacity: 0.5; }
          70% { opacity: 0; }
          100% { transform: translateX(220%) skewX(-18deg); opacity: 0; }
        }
        .float-stage { animation: float3d 6s ease-in-out infinite; }
        .vinyl-spin { animation: spinVinyl 9s linear infinite; }
        .sheen-sweep { animation: sheenSweep 6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .float-stage, .vinyl-spin, .sheen-sweep { animation: none; }
        }
      `}</style>

      <section className="flex flex-col items-center justify-center text-center px-6 py-10">
        <h1 className="hero-heading bg-clip-text text-transparent bg-gradient-to-b from-white via-[var(--red-200)] to-[var(--red-900)] pb-4">
          Forever
          <br />
          Mine
        </h1>
        <Link href='/merch' className="mt-3 px-10 py-4 text-xs bg-gradient-to-r from-[var(--red-500)] to-[var(--red-700)] hover:from-[var(--red-700)] hover:to-[var(--red-900)] text-white font-semibold sm:text-sm sm:tracking-[0.2em] uppercase transition-all duration-300 hover:scale-105 shadow-[0_8px_30px_rgba(176,16,42,0.35)]">
          Shop Music &amp; Merch
        </Link>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-6 sm:py-16 md:py-16 grid md:grid-cols-2 gap-8 sm:gap-12 md:gap-20 items-center">
        {/* Album Info (right on desktop) */}
       <div className="order-2 md:order-2 flex flex-col items-center md:items-start text-center md:text-left">
          <p className="text-xs tracking-[0.3em] uppercase text-[var(--red-200)] font-semibold">
            New Release
          </p>

          <h2 className="mt-4 font-serif font-semibold text-xl md:text-3xl lg:text-4xl tracking-wide">
          Forever Mine
          </h2>
          <p className="mt-4 sm:mt-6 text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed max-w-md">
            Four tracks recorded over one long winter. Out now everywhere you
            listen.
          </p>
          <Link href='/newRelease' className="mt-6 sm:mt-8 w-full max-w-[230px] sm:max-w-xl sm:w-auto justify-center px-6 sm:px-8 py-3.5 border border-white/25 text-[var(--red-200)] font-semibold text-xs sm:text-sm tracking-[0.15em] uppercase hover:border-white hover:bg-white hover:text-black transition-all duration-300 flex items-center gap-3 group">
            <span className="text-[10px] group-hover:animate-pulse">▶</span>{" "}
            Album Out Now
          </Link>
        </div>

        {/* 3D Album — sleeve tilts with the cursor, vinyl spins and peeks out from behind. Sits on the left on desktop. */}
        <div
          ref={stageRef}
          onMouseMove={handleStageMove}
          onMouseLeave={handleStageLeave}
         className="order-1 md:order-1 relative aspect-square w-full max-w-[200px] sm:max-w-[400px] md:max-w-[450px] mt-12 md:mt-0 mx-auto [perspective:1400px]"

        >
          <div className="float-stage relative w-full h-full">
        
            <div
              className="vinyl-spin absolute top-1/2 right-[55%] -translate-y-1/2 w-[86%] h-[86%] rounded-full"
              style={{
                background: `
    radial-gradient(circle at 35% 30%, rgba(255,255,255,0.12), transparent 28%),
    repeating-radial-gradient(
      circle at center,
      var(--red-900) 0px,
      var(--red-800) 2px,
      var(--red-700) 3.5px
    )
  `,
                boxShadow:
                  "0 0 20px rgba(138,12,32,0.22), inset 0 0 18px rgba(255,255,255,0.05)",
              }}
            >
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle at 35% 32%, rgba(255,255,255,0.14), transparent 60%)",
                }}
              />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[32%] h-[32%] rounded-full bg-gradient-to-br from-[var(--red-500)] to-[var(--red-900)] flex items-center justify-center shadow-inner">
                <div className="w-[20%] h-[20%] rounded-full bg-black" />
              </div>
            </div>

            {/* Sleeve, tilts in 3D toward the cursor */}
            <div
              className="absolute inset-0 rounded-sm overflow-hidden shadow-2xl shadow-black/60 border border-white/10 transition-transform duration-150 ease-out"
              style={{
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transformStyle: "preserve-3d",
                zIndex: 2,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-black via-[#120506] to-[#1a1a1a]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(176,16,42,0.22),transparent_55%)]" />

              {/* light sheen sweeping across the cover */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="sheen-sweep absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              </div>

              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 sm:p-8">
                <Image
                  src="/jashan.webp"
                  alt="Jashan Kalrra"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* left edge, gives the sleeve a sense of thickness */}
              <div
                className="absolute top-0 left-0 h-full w-[8px]"
                style={{
                  background: "linear-gradient(to bottom, #1a1a1a, #050505)",
                  transform: "rotateY(-90deg) translateZ(4px)",
                  transformOrigin: "left center",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Signup Section */}
      <section className="w-full max-w-[370px] sm:max-w-2xl mx-auto text-center px-6 py-10 sm:py-16 border-t border-white/5">
        <h3 className="font-serif text-[19px] font-bold sm:text-2xl md:text-3xl tracking-wide">
          Sign Up For Exclusive Updates
        </h3>

        <form
          onSubmit={handleSubmit}
          className="mt-4 sm:mt-6 flex flex-col sm:flex-row gap-3"
        >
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
            Sign Up
          </button>
        </form>

        <label className="mt-6 flex gap-3 items-start text-left cursor-pointer group">
          <input
            type="checkbox"
            required
            className="mt-1 w-4 h-4 shrink-0 accent-[var(--red-200)] cursor-pointer"
          />
          <p className="text-xs leading-relaxed text-gray-400 group-hover:text-gray-300 transition-colors">
            I want River Wolf to send me marketing messages, including news and
            offers. Unsubscribe at any time. Read our{" "}
            <a
              href="#"
              className="underline text-[var(--red-200)] hover:text-white transition-colors"
            >
              Privacy Policy
            </a>{" "}
            for more on how we handle your information.
          </p>
        </label>

        {submitted && (
          <div className="mt-6 p-4 bg-[var(--red-500)]/10 border border-[var(--red-500)]/30 text-[var(--red-200)] text-sm tracking-wider uppercase animate-fade-in">
            Thanks — you&apos;re on the list.
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="px-6 py-10 sm:py-12 text-center border-t border-white/5 bg-black/50">
        {/* Social Icons Section */}
        <div className="flex justify-center gap-4 sm:gap-6 flex-wrap mb-8 sm:mb-10">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              className="flex items-center justify-center text-white/55 hover:text-[var(--red-200)] hover:scale-110 transition-all duration-300"
            >
              {social.icon}
            </a>
          ))}
        </div>

        <p className="text-xs text-gray-500 tracking-widest uppercase">
          © 2026 River Wolf. All rights reserved.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-x-4 sm:gap-x-6 gap-y-2 text-xs text-gray-500">
          <a href="#" className="hover:text-[var(--red-200)] transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-[var(--red-200)] transition-colors">
            Terms of Use
          </a>
          <a href="#" className="hover:text-[var(--red-200)] transition-colors">
            Cookies Policy
          </a>
          <a href="#" className="hover:text-[var(--red-200)] transition-colors">
            Cookie Settings
          </a>
        </div>
      </footer>
    </main>
  );
}
