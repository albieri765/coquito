"use client";

import { useState, useEffect, useCallback } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion, AnimatePresence, type Variants } from "framer-motion";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const heroText: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const heroLine: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

const PROPUESTAS = [
  {
    tag: "Nuestro compromiso",
    title: "Educación con valores",
    subtitle: "Programas escolares con enfoque en valores y oportunidades reales.",
    image: "/images/educacion.jpg",
  },
  {
    tag: "Nuestro compromiso",
    title: "Seguridad ciudadana",
    subtitle: "Más presencia y coordinación vecinal en Hunter.",
    image: "/images/seguridad.jpg",
  },
  {
    tag: "Nuestro compromiso",
    title: "Desarrollo local",
    subtitle: "Impulso a emprendimientos y espacios públicos.",
    image: "/images/Desarrollo.jpg",
  },
];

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

/** Carrusel grande a pantalla completa: imagen izq + info der, con flechas y autoplay */
function PropuestasSlider() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = useCallback((newIndex: number, dir: number) => {
    setDirection(dir);
    setIndex((newIndex + PROPUESTAS.length) % PROPUESTAS.length);
  }, []);

  const next = useCallback(() => goTo(index + 1, 1), [index, goTo]);
  const prev = useCallback(() => goTo(index - 1, -1), [index, goTo]);

  // Autoplay
  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setIndex((i) => (i + 1) % PROPUESTAS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slideVariants: Variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -60 : 60 }),
  };

  const current = PROPUESTAS[index];

  return (
    <div className="relative w-screen left-1/2 right-1/2 -mx-[50vw] bg-[#1A1712] overflow-hidden">
      {/* Textura de puntos */}
      <div
        className="absolute inset-0 opacity-[0.15] pointer-events-none z-0"
        style={{
          backgroundImage: "radial-gradient(circle, #C9A24B 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative min-h-[85vh] sm:min-h-[75vh] lg:min-h-[80vh] grid lg:grid-cols-2">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={`img-${index}`}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-[40vh] sm:h-[45vh] lg:h-auto"
          >
            <img
              src={current.image}
              alt={current.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#1A1712]/50 to-transparent" />
          </motion.div>

          <motion.div
            key={`text-${index}`}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
            className="flex flex-col justify-center px-6 sm:px-14 lg:px-16 py-10 sm:py-14"
          >
            <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-[#C9A24B] font-semibold mb-3 sm:mb-4">
              {current.tag}
            </p>
            <h3
              className="text-2xl sm:text-4xl lg:text-5xl text-white italic leading-tight mb-3 sm:mb-4"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              {current.title}
            </h3>
            <p className="text-white/70 text-sm sm:text-base lg:text-lg leading-relaxed max-w-md">
              {current.subtitle}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Flecha izquierda — se ancla sobre la franja de imagen en mobile/tablet, y centrada en desktop */}
        <button
          onClick={prev}
          aria-label="Anterior"
          className="absolute left-3 sm:left-8 top-[20vh] sm:top-[22vh] lg:top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-[#C9A24B] hover:text-[#1A1712] hover:border-[#C9A24B] transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Flecha derecha */}
        <button
          onClick={next}
          aria-label="Siguiente"
          className="absolute right-3 sm:right-8 top-[20vh] sm:top-[22vh] lg:top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-[#C9A24B] hover:text-[#1A1712] hover:border-[#C9A24B] transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {PROPUESTAS.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i, i > index ? 1 : -1)}
              aria-label={`Ir a diapositiva ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "w-8 bg-[#C9A24B]" : "w-1.5 bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function InicioPage() {
  return (
    <main className="min-h-screen bg-[#EDE7DC] text-[#1A1712] overflow-x-hidden">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[100svh] sm:min-h-[92vh] flex items-end overflow-hidden">
        <motion.div
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src="/images/inicio.png"
            alt=""
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1712]/85 via-[#1A1712]/35 to-transparent" />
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
            Hunter · Arequipa
          </motion.p>

          <motion.h1
            variants={heroLine}
            className="leading-[0.95] mb-2"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            <span className="block text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal italic text-white">
              Jorge Muñoz V.
            </span>
            <span className="block text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight mt-1 text-white">
              &quot;Coquito&quot;
            </span>
          </motion.h1>

          <motion.p
            variants={heroLine}
            className="mt-5 sm:mt-6 text-base sm:text-xl md:text-2xl lg:text-3xl text-[#E8C874] max-w-xl leading-relaxed italic"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Juntos por una educación con valores y oportunidades para todos.
          </motion.p>
        </motion.div>
      </section>

      {/* Propuestas — slider grande a pantalla completa */}
      <motion.section
        id="propuestas"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        variants={fadeUp}
        className="relative pt-10 sm:pt-14 pb-4 bg-[#1A1712] overflow-hidden"
      >
        {/* Textura de puntos, continúa la del slider */}
        <div
          className="absolute inset-0 opacity-[0.15] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, #C9A24B 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="relative z-10 text-center mb-2 px-5 max-w-3xl mx-auto">
          <p className="text-xs sm:text-sm md:text-base uppercase tracking-[0.25em] sm:tracking-[0.35em] text-[#C9A24B] font-semibold mb-3 sm:mb-4">
            Nuestro compromiso
          </p>
          <h2
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl italic text-white"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Propuestas
          </h2>
        </div>

        <PropuestasSlider />
      </motion.section>

      <MarqueeDivider />
      <Footer />
    </main>
  );
}