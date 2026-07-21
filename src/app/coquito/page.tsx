"use client";

import { useState, useEffect, useCallback } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import { motion, AnimatePresence, type Variants } from "framer-motion";

const ROLES = [
  "Asesor Político",
  "Administrador",
  "Ing. Agrónomo",
  "Promotor Deportivo",
  "Promotor Educativo",
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const staggerContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const heroText: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const heroLine: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

const FORMACION = [
  {
    tag: "Educación escolar",
    title: "I.E. Juan Pablo Viscardo y Guzmán",
    subtitle: "Formación escolar en Arequipa, base de sus valores y disciplina.",
    image: "/images/juan.jpg",
    link: null as string | null,
  },
  {
    tag: "Educación superior",
    title: "Universidad Nacional de San Agustín de Arequipa",
    subtitle: "Ingeniería Agronómica",
    image: "/images/unsa.jpg",
    link: null as string | null,
  },
  {
    tag: "Emprendimiento educativo",
    title: "La PRE Feynman",
    subtitle: "Academia preuniversitaria · Ver página →",
    image: "/images/pre.jpg",
    link: "https://www.facebook.com/AcademiaLaPreFeynman",
  },
];

// 7 cards, se repiten infinito: 1234567 1234567 1234567...
const GALERIA = [1, 2, 3, 4, 5, 6, 7];

/** Hook simple: devuelve un cardWidth distinto según el ancho de pantalla actual */
function useResponsiveCardWidth() {
  const [width, setWidth] = useState(260);

  useEffect(() => {
    const compute = () => {
      const w = window.innerWidth;
      if (w < 400) setWidth(190);
      else if (w < 640) setWidth(220);
      else if (w < 1024) setWidth(240);
      else setWidth(280);
    };
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, []);

  return width;
}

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
            className="text-2xl sm:text-3xl font-bold uppercase tracking-widest text-[#C9A24B]/70 mx-4"
            style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic" }}
          >
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/**
 * Carrusel automático "por pasos": avanza un card, se detiene ~3s,
 * avanza el siguiente, y así infinito. Loop perfecto (1234567123...).
 * cardWidth ahora es responsive (se recalcula según el ancho de pantalla).
 */
function StepCarousel({
  items,
  cardWidth,
  gap = 20,
  intervalMs = 3000,
  renderItem,
}: {
  items: number[];
  cardWidth: number;
  gap?: number;
  intervalMs?: number;
  renderItem: (item: number) => React.ReactNode;
}) {
  const total = items.length;
  const displayItems = [...items, ...items, ...items];

  const [index, setIndex] = useState(0);
  const [instant, setInstant] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => i + 1);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [intervalMs]);

  useEffect(() => {
    if (index === total) {
      const t = setTimeout(() => {
        setInstant(true);
        setIndex(0);
      }, 550);
      return () => clearTimeout(t);
    }
  }, [index, total]);

  useEffect(() => {
    if (instant) {
      const t = requestAnimationFrame(() => {
        requestAnimationFrame(() => setInstant(false));
      });
      return () => cancelAnimationFrame(t);
    }
  }, [instant]);

  const step = cardWidth + gap;
  const offset = -(index * step);

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-r from-[#EDE7DC] to-transparent z-10" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-l from-[#EDE7DC] to-transparent z-10" />

      <div
        className="flex"
        style={{
          gap,
          transform: `translateX(${offset}px)`,
          transition: instant ? "none" : "transform 0.55s cubic-bezier(0.22,1,0.36,1)",
        }}
      >
        {displayItems.map((item, i) => (
          <div key={i} style={{ width: cardWidth, flexShrink: 0 }}>
            {renderItem(item)}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Carrusel grande a pantalla completa: imagen izq + info der, con flechas y autoplay */
function FormacionSlider() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = useCallback((newIndex: number, dir: number) => {
    setDirection(dir);
    setIndex((newIndex + FORMACION.length) % FORMACION.length);
  }, []);

  const next = useCallback(() => goTo(index + 1, 1), [index, goTo]);
  const prev = useCallback(() => goTo(index - 1, -1), [index, goTo]);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setIndex((i) => (i + 1) % FORMACION.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slideVariants: Variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -60 : 60 }),
  };

  const current = FORMACION[index];

  return (
    <div className="relative w-screen left-1/2 right-1/2 -mx-[50vw] bg-[#1A1712] overflow-hidden">
      <div className="relative min-h-[70vh] sm:min-h-[80vh] grid lg:grid-cols-2">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={`img-${index}`}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-[45vh] lg:h-auto"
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
            className="flex flex-col justify-center px-8 sm:px-14 lg:px-16 py-14"
          >
            <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-[#C9A24B] font-semibold mb-4">
              {current.tag}
            </p>
            <h3
              className="text-3xl sm:text-4xl lg:text-5xl text-white italic leading-tight mb-4"
              style={{ fontFamily: "'Fraunces', serif" }}
            >
              {current.title}
            </h3>
            <p className="text-white/70 text-base sm:text-lg leading-relaxed max-w-md">
              {current.subtitle}
            </p>

            {current.link && (
              <a
                href={current.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-[#C9A24B] text-sm font-bold uppercase tracking-widest hover:gap-3 transition-all w-fit"
              >
                Ver página →
              </a>
            )}
          </motion.div>
        </AnimatePresence>

        <button
          onClick={prev}
          aria-label="Anterior"
          className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-[#C9A24B] hover:text-[#1A1712] hover:border-[#C9A24B] transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <button
          onClick={next}
          aria-label="Siguiente"
          className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-[#C9A24B] hover:text-[#1A1712] hover:border-[#C9A24B] transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {FORMACION.map((_, i) => (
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

export default function CoquitoPage() {
  const galeriaCardWidth = useResponsiveCardWidth();

  return (
    <main className="min-h-screen bg-[#EDE7DC] text-[#1A1712]">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[92vh] flex items-end overflow-hidden">
        <motion.div
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src="/images/conocee.jpg"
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
          className="relative z-10 w-full px-6 sm:px-12 lg:px-20 pb-16 sm:pb-20 max-w-4xl"
        >
          <motion.p
            variants={heroLine}
            className="text-xs sm:text-sm uppercase tracking-[0.3em] text-[#C9A24B] font-semibold mb-4"
          >
            Hunter · Arequipa
          </motion.p>

          <motion.h1
            variants={heroLine}
            className="leading-[0.95] mb-2"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            <span className="block text-6xl sm:text-7xl lg:text-8xl font-normal italic text-white">
              Jorge Muñoz V.
            </span>
            <span className="block text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight mt-1 text-white">
              &quot;Coquito&quot;
            </span>
          </motion.h1>

          <motion.p
            variants={heroLine}
            className="mt-6 text-xl sm:text-2xl lg:text-3xl text-[#E8C874] max-w-xl leading-relaxed italic"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Juntos por una educación con valores y oportunidades para todos.
          </motion.p>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="mt-8 flex flex-wrap gap-2 max-w-xl"
          >
            {ROLES.map((role) => (
              <motion.span
                key={role}
                variants={fadeUp}
                whileHover={{ scale: 1.06, y: -2, backgroundColor: "rgba(201,162,75,0.25)" }}
                className="px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-xs font-semibold tracking-wide transition-colors"
              >
                {role}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Biografía */}
      <motion.section
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        variants={fadeUp}
        className="py-12 px-5 max-w-3xl mx-auto text-center"
      >
        <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-[#A31515] font-semibold mb-3">
          Conócelo
        </p>
        <h2
          className="text-3xl sm:text-4xl mb-6 italic"
          style={{ fontFamily: "'Fraunces', serif" }}
        >
          Su historia
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -4 }}
          className="relative bg-white rounded-2xl p-8 sm:p-10 shadow-lg text-left overflow-hidden"
        >
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#A31515] origin-top"
          />

          <span
            className="absolute -top-2 right-6 text-[110px] text-[#A31515]/10 leading-none select-none"
            style={{ fontFamily: "'Fraunces', serif" }}
            aria-hidden
          >
            &rdquo;
          </span>

          <p className="relative text-[#6b6459] leading-relaxed text-base sm:text-lg">
            Jorge Muñoz V., conocido como{" "}
            <strong className="text-[#A31515]">&quot;Coquito&quot;</strong>, es Ingeniero
            Agrónomo, administrador y asesor político con trayectoria en la promoción deportiva
            y educativa dentro del distrito de Hunter. Su compromiso combina experiencia técnica
            con un trabajo constante junto a la comunidad, impulsando iniciativas de desarrollo
            local, seguridad ciudadana y educación con valores.
          </p>
        </motion.div>
      </motion.section>

      {/* Formación académica — slider grande a pantalla completa */}
      <motion.section
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        variants={fadeUp}
        className="py-10"
      >
        <div className="text-center mb-6 px-5">
          <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-[#A31515] font-semibold mb-3">
            Su trayectoria
          </p>
          <h2
            className="text-3xl sm:text-4xl italic"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Formación académica
          </h2>
        </div>

        <FormacionSlider />
      </motion.section>

      {/* Galería — carrusel automático por pasos, infinito, 7 cards, ancho responsive */}
      <motion.section
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        variants={staggerContainer}
        className="py-14 px-5 sm:px-10"
      >
        <motion.div variants={fadeUp} className="text-center mb-8">
          <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-[#A31515] font-semibold mb-3">
            Momentos
          </p>
          <h2
            className="text-3xl sm:text-4xl italic"
            style={{ fontFamily: "'Fraunces', serif" }}
          >
            Galería
          </h2>
        </motion.div>

        <motion.div variants={fadeUp} className="max-w-5xl mx-auto">
          <StepCarousel
            items={GALERIA}
            cardWidth={galeriaCardWidth}
            gap={16}
            intervalMs={3000}
            renderItem={(i) => (
              <div className="relative aspect-[3/2] rounded-[2rem] overflow-hidden bg-white shadow-lg">
                <img
                  src={`/images/galeria-${i}.jpg`}
                  alt={`Momento ${i}`}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          />
        </motion.div>
      </motion.section>

      <MarqueeDivider />
      <Footer />
      <ChatWidget />
    </main>
  );
}