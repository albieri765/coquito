"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion, AnimatePresence, type Variants } from "framer-motion";

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  photo?: string;
}

const TEAM: TeamMember[] = [
  { name: "Por definir", role: "Coordinador General de Campaña", bio: "Aquí va una breve descripción de su trayectoria y su rol dentro del equipo." },
  { name: "Por definir", role: "Secretaría de Comunicaciones", bio: "Aquí va una breve descripción de su trayectoria y su rol dentro del equipo." },
  { name: "Por definir", role: "Encargado de Juventudes", bio: "Aquí va una breve descripción de su trayectoria y su rol dentro del equipo." },
  { name: "Por definir", role: "Coordinadora de Base — Hunter", bio: "Aquí va una breve descripción de su trayectoria y su rol dentro del equipo." },
  { name: "Por definir", role: "Asesor Legal", bio: "Aquí va una breve descripción de su trayectoria y su rol dentro del equipo." },
  { name: "Por definir", role: "Encargado de Logística", bio: "Aquí va una breve descripción de su trayectoria y su rol dentro del equipo." },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const staggerContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const heroText: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const heroLine: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

function MarqueeDivider() {
  const text = "FUERZA AREQUIPEÑA · JUNTOS POR HUNTER · ";
  return (
    <div className="relative bg-[#1A1712] py-6 overflow-hidden border-t border-[#C9A24B]/20">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <span
            key={i}
            className="text-xl sm:text-2xl md:text-3xl font-bold uppercase tracking-widest text-[#C9A24B]/70 mx-4"
            style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic" }}
          >
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function EquipoPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-[#EDE7DC] text-[#1A1712] overflow-x-hidden">
      <Navbar />

      {/* Hero — mismo patrón grande que Inicio / Coquito */}
      <section className="relative min-h-[70vh] sm:min-h-[80vh] flex items-end overflow-hidden">
        <motion.div
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src="/images/equipo.jpg"
            alt=""
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1712]/90 via-[#1A1712]/45 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1712]/50 via-transparent to-transparent" />

        <motion.div
          variants={heroText}
          initial="hidden"
          animate="show"
          className="relative z-10 w-full px-5 sm:px-12 lg:px-20 pb-14 sm:pb-20 max-w-4xl"
        >
          <motion.p
            variants={heroLine}
            className="text-xs sm:text-sm uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[#C9A24B] font-semibold mb-3 sm:mb-4"
          >
            Fuerza Arequipeña · Hunter
          </motion.p>

          <motion.h1
            variants={heroLine}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl italic text-white leading-tight"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Equipo de Trabajo
          </motion.h1>

          <motion.p
            variants={heroLine}
            className="mt-5 sm:mt-6 text-base sm:text-lg md:text-xl lg:text-2xl text-[#E8C874] max-w-xl leading-relaxed italic"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Las personas que acompañan a Coquito en esta gestión.
          </motion.p>
        </motion.div>
      </section>

      {/* Equipo — retratos circulares estilo minimalista */}
      <motion.section
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        variants={fadeUp}
        className="py-14 sm:py-20 px-5 max-w-5xl mx-auto"
      >
        <div className="text-center mb-10 sm:mb-14">
          <p className="text-xs sm:text-sm uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[#A31515] font-semibold mb-3">
            Nuestro equipo
          </p>
          <h2
            className="text-2xl sm:text-3xl md:text-4xl italic"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Quiénes lo acompañan
          </h2>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 sm:gap-y-14"
        >
          {TEAM.map((member, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={member.role}
                variants={cardVariants}
                className="group flex flex-col items-center text-center"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex flex-col items-center cursor-pointer w-full"
                  aria-expanded={isOpen}
                >
                  {/* Retrato circular con anillos decorativos */}
                  <div className="relative w-28 h-28 sm:w-32 sm:h-32 lg:w-36 lg:h-36 mb-4 sm:mb-5">
                    <div className="absolute -inset-3 rounded-full border border-[#A31515]/15" />
                    <div className="absolute -inset-1 rounded-full border border-[#A31515]/25" />
                    <div className="relative w-full h-full rounded-full overflow-hidden bg-gradient-to-br from-[#e8dfcd] to-[#d8ccb2] flex items-center justify-center shadow-md">
                      {member.photo ? (
                        <img
                          src={member.photo}
                          alt={member.name}
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                        />
                      ) : (
                        <span className="text-[#A31515] font-extrabold text-2xl sm:text-3xl">?</span>
                      )}
                    </div>
                  </div>

                  <h3
                    className="text-base sm:text-lg lg:text-xl italic text-[#1A1712] px-2"
                    style={{ fontFamily: "'Fraunces', serif" }}
                  >
                    {member.name}
                  </h3>
                  <p className="text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.1em] sm:tracking-[0.15em] text-[#A31515] font-semibold mt-1.5 px-2">
                    {member.role}
                  </p>

                  <motion.svg
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-3 w-4 h-4 text-[#6b6459]"
                    viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
                  </motion.svg>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden w-full max-w-[260px] sm:max-w-[240px]"
                    >
                      <p className="pt-3 text-sm text-[#6b6459] leading-relaxed">
                        {member.bio}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.section>

      <MarqueeDivider />
      <Footer />
    </main>
  );
}