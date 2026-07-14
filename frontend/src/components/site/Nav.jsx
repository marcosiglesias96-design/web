import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, ArrowUpRight } from "lucide-react";

const links = [
  { href: "#servicios", label: "Servicios" },
  { href: "#proceso", label: "Proceso" },
  { href: "#adas", label: "ADAS" },
  { href: "#vehiculos", label: "Vehículos" },
  { href: "#opiniones", label: "Opiniones" },
  { href: "#faq", label: "FAQ" },
  { href: "#contacto", label: "Contacto" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-500 ${
          scrolled ? "glass border-b border-white/5" : "bg-transparent"
        }`}
        data-testid="site-nav"
      >
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2 group" data-testid="nav-logo">
            <span className="relative inline-flex items-center justify-center w-8 h-8 rounded-md bg-white text-black font-display font-bold">
              G
              <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-brand" />
            </span>
            <span className="font-display font-bold tracking-tight text-[15px]">Glass Talleres</span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                data-testid={`nav-link-${l.label.toLowerCase()}`}
                className="text-[13px] text-white/70 hover:text-white transition-colors font-medium tracking-tight"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="tel:+34900000000"
              data-testid="nav-call-btn"
              className="hidden md:inline-flex items-center gap-2 text-[13px] font-medium text-white/80 hover:text-white transition-colors px-3 py-2"
            >
              <Phone className="w-3.5 h-3.5" /> 900 000 000
            </a>
            <a
              href="#contacto"
              data-testid="nav-book-btn"
              className="group inline-flex items-center gap-2 rounded-full bg-white text-black text-[13px] font-semibold px-4 md:px-5 py-2.5 hover:bg-brand hover:text-white transition-colors"
            >
              Reservar cita
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:rotate-45 transition-transform duration-300" />
            </a>
            <button
              className="md:hidden inline-flex w-10 h-10 items-center justify-center rounded-full border border-white/10"
              onClick={() => setOpen(true)}
              aria-label="Abrir menú"
              data-testid="nav-menu-open"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-2xl md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            data-testid="mobile-menu"
          >
            <div className="flex items-center justify-between px-6 h-16">
              <span className="font-display font-bold">Menú</span>
              <button
                onClick={() => setOpen(false)}
                className="w-10 h-10 rounded-full border border-white/10 inline-flex items-center justify-center"
                data-testid="nav-menu-close"
                aria-label="Cerrar menú"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="px-6 mt-8 flex flex-col gap-6">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className="font-display text-4xl font-bold tracking-tighter hover:text-brand transition-colors"
                >
                  {l.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
