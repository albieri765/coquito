"use client";

import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { useRef } from "react";

const WHATSAPP_URL = "https://wa.me/51900000000?text=Hola%2C%20quisiera%20informacion";

const TICKER_ITEMS = [
  "EDUCACIÓN CON VALORES",
  "SEGURIDAD CIUDADANA",
  "DESARROLLO LOCAL",
  "OPORTUNIDADES PARA TODOS",
];

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const blobY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const photoY = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const fadeOut = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-[#FAF7F2] pt-40">
      <motion.div
        style={{ opacity: fadeOut }}
        className="max-w-[1320px] mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-10 items-center pb-16 lg:pb-24"
      >
        {/* Columna de texto */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="text-center lg:text-left order-2 lg:order-1"
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#A31515] border border-[#A31515]/30 rounded-full px-4 py-1.5"
          >
            <motion.span
              animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="w-1.5 h-1.5 rounded-full bg-[#D62828]"
            />
            Hunter · Arequipa
          </motion.div>

          <motion.h1 variants={itemVariants} className="mt-5 leading-[0.95]">
            <span
              className="block text-3xl sm:text-4xl italic font-medium text-[#6b6459]"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              Juntos por
            </span>
            <span className="block text-5xl sm:text-6xl font-extrabold uppercase text-[#1A1712]">
              Una Educación
            </span>
            <span className="block text-5xl sm:text-6xl font-extrabold uppercase text-[#D62828]">
              Con Valores
            </span>
          </motion.h1>

          <motion.p variants={itemVariants} className="mt-5 text-[#6b6459] max-w-md mx-auto lg:mx-0">
            Jorge Muñoz V. &quot;Coquito&quot; — Alcalde de Hunter. Oportunidades reales para todos, con fe, amor y perseverancia.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-7 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
          >
            <MagneticButton href={WHATSAPP_URL} primary>
              Escríbeme por WhatsApp
            </MagneticButton>
            <MagneticButton href="#propuestas">Ver propuestas</MagneticButton>
          </motion.div>
        </motion.div>

        {/* Columna de imagen con parallax */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-1 lg:order-2"
        >
          <div className="relative aspect-square max-w-[420px] mx-auto">
            <motion.div
              style={{ y: blobY }}
              animate={{
                borderRadius: [
                  "40% 60% 55% 45% / 45% 40% 60% 55%",
                  "55% 45% 40% 60% / 40% 55% 45% 60%",
                  "40% 60% 55% 45% / 45% 40% 60% 55%",
                ],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 bg-[#A31515]"
            />
            <motion.div
              style={{ y: photoY }}
              className="absolute inset-[8%] rounded-[32%_68%_60%_40%/50%_35%_65%_50%] bg-white shadow-2xl overflow-hidden flex items-end justify-center"
            >
              <img
                src="/images/coquito-cartoon.png"
                alt="Coquito - Jorge Muñoz V."
                className="w-[85%] h-[92%] object-contain object-bottom"
              />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            whileHover={{ scale: 1.05 }}
            className="absolute bottom-2 right-2 sm:right-6 bg-white rounded-2xl shadow-xl px-5 py-3.5"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.4 }}
              className="text-2xl font-extrabold text-[#A31515] leading-none"
            >
              3
            </motion.p>
            <p className="text-[11px] text-[#6b6459] uppercase tracking-wide mt-0.5">
              Ejes de
              <br />
              propuesta
            </p>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Ticker con hover pausa */}
      <div className="group border-y border-[#e4dcc9] bg-[#1A1712] py-3 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee group-hover:[animation-play-state:paused]">
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span
              key={i}
              className="flex items-center text-white/70 text-xs font-bold tracking-widest uppercase mx-6"
            >
              {item}
              <span className="ml-6 text-[#D62828]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function MagneticButton({
  href,
  children,
  primary = false,
}: {
  href: string;
  children: React.ReactNode;
  primary?: boolean;
}) {
  return (
    <motion.a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      whileHover={{ y: -3, scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
      className={
        primary
          ? "px-6 py-3.5 rounded-full bg-[#D62828] text-white font-bold text-sm shadow-lg shadow-red-900/20 hover:brightness-110 transition-[filter]"
          : "px-6 py-3.5 rounded-full border-2 border-[#1A1712] text-[#1A1712] font-bold text-sm hover:bg-[#1A1712] hover:text-white transition-colors"
      }
    >
      {children}
    </motion.a>
  );
}