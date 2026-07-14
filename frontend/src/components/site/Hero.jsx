import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";

const HERO_IMG =
  "https://images.unsplash.com/photo-1580679568899-be51739ba2df?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2OTV8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBjYXIlMjBjaW5lbWF0aWMlMjBsaWdodGluZ3xlbnwwfHx8fDE3ODQwMTY5NjJ8MA&ixlib=rb-4.1.0&q=85";

const LINES = ["Especialistas", "en reparación", "de lunas."];

const lineParent = {
  hidden: { opacity: 1 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.14, delayChildren: 0.35 },
  },
};

const lineChild = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] } },
};

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yImg = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const scaleImg = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const opacityText = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative h-[100svh] min-h-[720px] w-full overflow-hidden bg-black"
      data-testid="hero-section"
    >
      {/* Background image */}
      <motion.div
        style={{ y: yImg, scale: scaleImg }}
        className="absolute inset-0"
        aria-hidden="true"
      >
        <img
          src={HERO_IMG}
          alt="Vehículo premium en taller Glass Talleres"
          className="w-full h-full object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-[#050505]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_40%,rgba(230,0,0,0.15),transparent_60%)]" />
      </motion.div>

      {/* Top badge row */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute top-24 md:top-28 left-0 right-0 z-10 mx-auto max-w-[1400px] px-6 md:px-10 flex items-center justify-between text-[11px] tracking-[0.25em] uppercase text-white/60 font-medium"
      >
        <span data-testid="hero-badge-left">·  Est. Cobertura Nacional</span>
        <span className="hidden md:inline">Certified ADAS · Cristal Homologado</span>
        <span data-testid="hero-badge-right">Chapter 01 / 07</span>
      </motion.div>

      {/* Center content */}
      <motion.div
        style={{ opacity: opacityText }}
        className="relative z-10 h-full max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col justify-end pb-24 md:pb-32"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-6 flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase text-brand font-semibold"
        >
          <span className="w-8 h-px bg-brand" />
          Auto Glass · Since 2008
        </motion.div>

        <motion.h1
          variants={lineParent}
          initial="hidden"
          animate="show"
          className="font-display font-black tracking-[-0.045em] leading-[0.9] text-[16vw] md:text-[10.5vw] lg:text-[9vw] max-w-[1400px]"
          data-testid="hero-title"
        >
          {LINES.map((line, i) => (
            <span key={i} className="line-mask">
              <motion.span variants={lineChild} className="block">
                {i === 2 ? (
                  <>
                    <span className="italic font-medium text-white/50">de </span>
                    <span className="text-white">lunas.</span>
                  </>
                ) : (
                  line
                )}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <div className="mt-8 md:mt-10 grid md:grid-cols-12 gap-6 md:gap-10 items-end">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-6 text-lg md:text-xl text-white/70 max-w-lg leading-relaxed"
            data-testid="hero-subtitle"
          >
            Recuperamos la seguridad de tu vehículo en tiempo récord. Reparación, sustitución y calibración ADAS certificada — sin franquicia con tu seguro.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.7, duration: 0.9 }}
            className="md:col-span-6 flex flex-wrap gap-3 md:justify-end"
          >
            <a
              href="#contacto"
              data-testid="hero-book-btn"
              className="group inline-flex items-center gap-2 rounded-full bg-brand text-white px-6 py-3.5 text-sm font-semibold hover:bg-white hover:text-black transition-colors"
            >
              Reservar cita
              <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform duration-300" />
            </a>
            <a
              href="#contacto"
              data-testid="hero-quote-btn"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 text-white px-6 py-3.5 text-sm font-semibold hover:bg-white hover:text-black transition-colors"
            >
              Solicitar presupuesto
            </a>
            <a
              href="tel:+34900000000"
              data-testid="hero-call-btn"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 text-white px-6 py-3.5 text-sm font-semibold hover:bg-white hover:text-black transition-colors"
            >
              <Phone className="w-4 h-4" /> Llamar
            </a>
            <a
              href="https://wa.me/34900000000"
              target="_blank"
              rel="noreferrer"
              data-testid="hero-whatsapp-btn"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 text-white px-6 py-3.5 text-sm font-semibold hover:bg-white hover:text-black transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.9 }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[10px] tracking-[0.35em] uppercase text-white/50"
      >
        <span>Scroll</span>
        <span className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent" />
      </motion.div>
    </section>
  );
}
