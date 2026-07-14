import { ArrowUpRight, Instagram, Facebook, Linkedin } from "lucide-react";

const cols = [
  {
    title: "Servicios",
    links: ["Reparación de impactos", "Sustitución de parabrisas", "Calibración ADAS", "Elevalunas"],
  },
  {
    title: "Empresa",
    links: ["Sobre nosotros", "Trabajos", "Prensa", "Contacto"],
  },
  {
    title: "Recursos",
    links: ["Blog", "Aseguradoras", "Preguntas frecuentes", "Aviso legal"],
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#020202] pt-24 md:pt-32 border-t border-white/5" data-testid="site-footer">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="font-display font-black tracking-[-0.03em] text-5xl md:text-6xl lg:text-7xl leading-[0.9]">
              Cristal
              <br />
              <span className="italic font-medium text-white/40">restaurado.</span>
            </div>
            <p className="text-white/50 mt-6 max-w-md">
              Glass Talleres — Ingeniería aplicada al cristal de tu vehículo. Cobertura nacional. Certificados en ADAS.
            </p>
            <a
              href="#contacto"
              className="mt-8 group inline-flex items-center gap-2 rounded-full bg-brand text-white px-6 py-3.5 text-sm font-semibold hover:bg-white hover:text-black transition-colors"
              data-testid="footer-cta"
            >
              Reservar cita <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform duration-300" />
            </a>
          </div>
          <div className="md:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
            {cols.map((c) => (
              <div key={c.title}>
                <div className="text-[11px] tracking-widest uppercase text-brand font-semibold mb-4">
                  {c.title}
                </div>
                <ul className="space-y-3">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="text-white/70 hover:text-white transition-colors text-sm"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 md:mt-28 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-10">
          <div className="text-xs text-white/40">
            © {new Date().getFullYear()} Glass Talleres. Todos los derechos reservados.
          </div>
          <div className="flex items-center gap-4">
            <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center hover:border-brand hover:text-brand transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center hover:border-brand hover:text-brand transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#" aria-label="Linkedin" className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center hover:border-brand hover:text-brand transition-colors">
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="w-full text-center overflow-hidden">
        <div className="font-display font-black tracking-tighter text-[26vw] leading-[0.8] text-white/[0.04] select-none pb-4">
          GLASS
        </div>
      </div>
    </footer>
  );
}
