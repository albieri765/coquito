"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";

const WHATSAPP_URL = "https://wa.me/51900000000?text=Hola%2C%20quisiera%20informacion";
const FACEBOOK_URL = "https://www.facebook.com/aqpjorge99?locale=es_LA";
const TIKTOK_URL = "https://www.tiktok.com/@coquitomunoz";

const SOCIALS = [
  {
    label: "Facebook",
    href: FACEBOOK_URL,
    path: "M24 12.07C24 5.44 18.63 0 12 0S0 5.44 0 12.07c0 5.99 4.39 10.95 10.13 11.85v-8.38H7.08v-3.47h3.05V9.43c0-3.01 1.79-4.67 4.53-4.67 1.31 0 2.69.24 2.69.24v2.95h-1.52c-1.49 0-1.95.93-1.95 1.87v2.25h3.32l-.53 3.47h-2.79v8.38C19.61 23.02 24 18.06 24 12.07z",
  },
  {
    label: "TikTok",
    href: TIKTOK_URL,
    path: "M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64c.3 0 .59.05.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z",
  },
];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const photoVariants: Variants = {
  hidden: { scale: 0.7, opacity: 0, rotate: -8 },
  show: { scale: 1, opacity: 1, rotate: 0, transition: { duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] } },
};

const contentVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.4, delay: 0.35, staggerChildren: 0.06 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
};

const HOUSE_PATH = "M12 2 2 9h3v11h5v-6h4v6h5V9h3L12 2z";

function FallingHouses() {
  const houses = [
    { left: "8%", size: 44, duration: 9, delay: 0 },
    { left: "82%", size: 34, duration: 7, delay: 1.5 },
    { left: "38%", size: 40, duration: 10, delay: 3 },
    { left: "55%", size: 30, duration: 8, delay: 0.8 },
    { left: "70%", size: 48, duration: 11, delay: 2.2 },
    { left: "85%", size: 36, duration: 7.5, delay: 4 },
    { left: "45%", size: 54, duration: 12, delay: 5 },
    { left: "98%", size: 44, duration: 9, delay: 0 },
    { left: "32%", size: 34, duration: 7, delay: 1.5 },
    { left: "48%", size: 40, duration: 10, delay: 3 },
    { left: "65%", size: 30, duration: 8, delay: 0.8 },
    { left: "60%", size: 48, duration: 11, delay: 2.2 },
    { left: "95%", size: 36, duration: 7.5, delay: 4 },
    { left: "10%", size: 54, duration: 12, delay: 5 },
    { left: "45%", size: 54, duration: 12, delay: 5 },
    { left: "18%", size: 44, duration: 9, delay: 0 },
    { left: "10%", size: 54, duration: 12, delay: 5 },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {houses.map((h, i) => (
        <motion.svg
          key={i}
          viewBox="0 0 24 24"
          fill="currentColor"
          style={{ left: h.left, width: h.size, height: h.size }}
          className="absolute text-black/10"
          initial={{ top: "-10%", opacity: 0, rotate: -10 }}
          animate={{ top: "110%", opacity: [0, 1, 1, 0], rotate: 10 }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <path d={HOUSE_PATH} />
        </motion.svg>
      ))}
    </div>
  );
}

export default function PresentationCard() {
  return (
    <div className="min-h-[100svh] bg-[#EDE7DC] flex items-center justify-center p-4">
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="show"
        className="w-full max-w-[380px] bg-[#FAF7F2] rounded-3xl overflow-hidden shadow-2xl shadow-black/20 relative"
      >
        {/* Barra superior */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="bg-[#A31515] text-white flex items-center gap-2 px-5 py-2.5 text-xs font-bold tracking-widest uppercase"
        >
          <img src="/images/logo-fa.webp" alt="" className="w-5 h-5 object-contain" />
          Fuerza Arequipeña
        </motion.div>

        {/* Hero con foto */}
        <div className="relative bg-[#A31515] px-6 pt-7 pb-[100px]">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.img
              src="/images/logo-fa.webp"
              alt=""
              initial={{ opacity: 0, rotate: -15 }}
              animate={{ opacity: 0.1, rotate: 0 }}
              transition={{ duration: 0.8 }}
              className="absolute -top-8 -right-10 w-56 h-56 object-contain"
            />
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15 }}
            className="relative text-white/70 text-xs uppercase tracking-widest"
          >
            Hunter · Arequipa
          </motion.p>

          <motion.div
            variants={photoVariants}
            initial="hidden"
            animate="show"
            whileHover={{ scale: 1.05 }}
            className="absolute left-1/2 -bottom-[76px] -translate-x-1/2 w-[164px] h-[164px] rounded-full bg-[#FAF7F2] p-[5px] shadow-xl shadow-black/25 z-10"
          >
            <img
              src="/images/coki.png"
              alt="Jorge Muñoz V. Coquito"
              className="w-full h-full rounded-full object-cover"
            />
          </motion.div>
        </div>

        {/* Contenido */}
        <motion.div
          variants={contentVariants}
          initial="hidden"
          animate="show"
          className="pt-[92px] pb-6 px-6 text-center relative z-0 overflow-hidden"
        >
          <FallingHouses />

          <motion.h1 variants={fadeUp} className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#1A1712] leading-tight relative z-10">
            Jorge Muñoz V.
          </motion.h1>
          <motion.p variants={fadeUp} className="text-[#D62828] font-semibold text-sm tracking-wide mt-0.5 relative z-10">
            &quot;Coquito&quot;
          </motion.p>

          <motion.span
            variants={fadeUp}
            className="inline-block mt-3 px-4 py-1.5 rounded-full border border-[#C9A24B] text-[#8a6a1f] text-xs font-semibold uppercase tracking-wide relative z-10"
          >
            Alcalde de Hunter
          </motion.span>

          {/* Botones */}
          <motion.div variants={fadeUp} className="mt-6 flex flex-col gap-2.5 relative z-10">
            <motion.div whileTap={{ scale: 0.97 }} whileHover={{ y: -2 }} transition={{ type: "spring", stiffness: 400, damping: 15 }}>
              <Link
                href="/inicio"
                className="flex items-center justify-center py-3.5 rounded-xl bg-[#D62828] text-white text-sm font-bold shadow-lg shadow-red-900/30 hover:brightness-110 transition-[filter]"
              >
                Ver plan de gobierno
              </Link>
            </motion.div>

            <motion.a
              whileTap={{ scale: 0.97 }}
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3.5 rounded-xl border-[1.5px] border-[#A31515] text-[#A31515] text-sm font-bold hover:bg-[#A31515]/5 transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.87 1.22 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.34" />
                <path d="M12.05 22h-.01a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 01-1.51-5.26C2.16 6.66 6.6 2.23 12.05 2.23c2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 012.89 6.99c0 5.45-4.44 9.88-9.88 9.88z" />
              </svg>
              Escríbeme por WhatsApp
            </motion.a>
          </motion.div>

          {/* Redes */}
          <motion.div variants={fadeUp} className="flex justify-center gap-3 mt-5 relative z-10">
            {SOCIALS.map((s) => (
              <motion.a
                key={s.label}
                whileHover={{ scale: 1.15, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 12 }}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-12 h-12 rounded-full bg-white border border-[#e4dcc9] flex items-center justify-center text-[#A31515] hover:bg-[#A31515] hover:text-white transition-colors"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d={s.path} />
                </svg>
              </motion.a>
            ))}
          </motion.div>

          <motion.div variants={fadeUp} className="mt-5 pt-4 border-t border-[#e4dcc9] text-[11px] text-[#6b6459] tracking-wide relative z-10">
            <span className="text-[#A31515] font-semibold">Coquito</span> — Alcalde de Hunter · Fuerza Arequipeña
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}