import Link from "next/link";

const WHATSAPP_URL = "https://wa.me/51900000000?text=Hola%2C%20quisiera%20informacion";
const FACEBOOK_URL = "https://www.facebook.com/aqpjorge99?locale=es_LA";
const TIKTOK_URL = "https://www.tiktok.com/@coquitomunoz";

const QUICK_LINKS = [
  { label: "Inicio", href: "/inicio" },
  { label: "Propuestas", href: "/inicio#propuestas" },
  { label: "Conoce a Coquito", href: "/coquito" },
  { label: "Equipo", href: "/equipo" },
];

export default function Footer() {
  return (
    <footer id="contacto" className="bg-[#1A1712] text-white/70">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {/* Logo + tagline */}
        <div>
          <div className="flex items-center gap-2 text-white">
            <img src="/images/logo-fa.webp" alt="" className="w-8 h-8 object-contain" />
            <span className="font-extrabold uppercase text-sm tracking-wide">
              Fuerza Arequipeña
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed">
            Juntos por una educación con valores y oportunidades para todos en Hunter.
          </p>
        </div>

        {/* Links rápidos */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wide mb-4">
            Navegación
          </h4>
          <ul className="space-y-2 text-sm">
            {QUICK_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contacto */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wide mb-4">
            Contacto
          </h4>
          <ul className="space-y-2 text-sm">
            <li>Distrito de Hunter, Arequipa</li>
            <li>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                +51 900 000 000
              </a>
            </li>
            <li>
              <a href="mailto:contacto@fuerzaarequipena.pe" className="hover:text-white transition-colors">
                contacto@fuerzaarequipena.pe
              </a>
            </li>
          </ul>
        </div>

        {/* Redes */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wide mb-4">
            Síguenos
          </h4>
          <div className="flex gap-3">
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D62828] hover:text-white transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a
              href={TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D62828] hover:text-white transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 px-5 text-center text-xs text-white/40">
        © {new Date().getFullYear()} Fuerza Arequipeña · Jorge Muñoz V. &quot;Coquito&quot; — Alcalde de Hunter
      </div>
    </footer>
  );
}