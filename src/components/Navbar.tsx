"use client";

import { useState, useEffect, useCallback, memo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavLink { label: string; href: string }
interface Social { id: string; href: string; path: string; label: string }

const NAV_LINKS: NavLink[] = [
  { label: "Inicio", href: "/inicio" },
  { label: "Propuestas", href: "/inicio#propuestas" },
  { label: "Conoce a Coquito", href: "/coquito" },
  { label: "Equipo", href: "/equipo" },
];

const SOCIALS: Social[] = [
  {
    id: "fb",
    label: "Facebook",
    href: "https://www.facebook.com/aqpjorge99?locale=es_LA",
    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  },
  {
    id: "tk",
    label: "TikTok",
    href: "https://www.tiktok.com/@coquitomunoz",
    path: "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z",
  },
];

const SocialIcon = memo(({ social, large = false }: { social: Social; large?: boolean }) => (
  <a
    href={social.href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={social.label}
    className={`rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors flex items-center justify-center ${
      large ? "w-12 h-12" : "p-2"
    }`}
  >
    <svg className={large ? "w-6 h-6" : "w-4 h-4"} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d={social.path} />
    </svg>
  </a>
));
SocialIcon.displayName = "SocialIcon";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > 60);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [pathname]);

  const closeMenu = useCallback(() => setIsOpen(false), []);
  const toggleMenu = useCallback(() => setIsOpen((v) => !v), []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#1A1712]/90 backdrop-blur-md shadow-lg shadow-black/20"
            : "bg-gradient-to-b from-black/50 to-transparent"
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="flex items-center justify-between gap-4 h-20 sm:h-24 lg:h-28">
            {/* Logo -> ahora lleva a la tarjeta de inicio ("/") */}
            <Link href="/" className="flex items-center gap-2 sm:gap-3 text-white shrink-0" aria-label="Fuerza Arequipeña — Inicio">
              <img src="/images/logo.png" alt="" className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 object-contain" />
              <span className="font-[var(--font-display)] font-extrabold tracking-wide uppercase text-sm sm:text-base lg:text-lg leading-tight">
                Fuerza<br className="hidden sm:block" /> Arequipeña
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-1" aria-label="Navegación principal">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-5 py-3 rounded-lg text-base font-semibold text-white/85 hover:text-white hover:bg-white/10 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Redes sociales (reemplaza al botón Súmate) */}
            <div className="hidden lg:flex items-center gap-2">
              {SOCIALS.map((s) => (
                <SocialIcon key={s.id} social={s} large />
              ))}
            </div>

            <button
              onClick={toggleMenu}
              className="lg:hidden p-2.5 rounded-lg text-white hover:bg-white/10 transition-colors"
              aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                {isOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" d="M4 8h16M4 16h16" />}
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div
        onClick={closeMenu}
        className={`lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden="true"
      />
      <nav
        id="mobile-menu"
        aria-label="Menú móvil"
        className={`lg:hidden fixed top-0 right-0 z-50 h-full w-72 max-w-[85vw] bg-[#1A1712] shadow-2xl flex flex-col transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <span className="text-white font-bold uppercase text-sm tracking-wide">Fuerza Arequipeña</span>
          <button onClick={closeMenu} className="p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors" aria-label="Cerrar menú">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex flex-col gap-1 px-3 py-4 flex-1 overflow-y-auto">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="flex items-center px-4 py-3.5 rounded-xl text-sm font-semibold text-white/80 hover:bg-white/10 hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Redes sociales al final del menú móvil */}
        <div className="px-4 py-5 border-t border-white/10">
          <div className="flex justify-center gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="p-3 rounded-xl bg-white/10 text-white/70 hover:text-white hover:bg-white/20 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}