import { motion } from "framer-motion";
import { ArrowUpRight, Wrench, Sparkles, Radar, Cog } from "lucide-react";

const services = [
  {
    n: "01",
    title: "Reparación de impactos",
    desc: "Restauramos la integridad estructural del parabrisas en 30 min. Sin cambiar el cristal.",
    img: "https://images.unsplash.com/photo-1651084296894-105edab05b26?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTB8MHwxfHNlYXJjaHwxfHxhdXRvJTIwZ2xhc3MlMjB3aW5kc2hpZWxkJTIwcmVwYWlyJTIwdGVjaG5pY2lhbnxlbnwwfHx8fDE3ODQwMTY5NjJ8MA&ixlib=rb-4.1.0&q=85",
    icon: Sparkles,
    tags: ["30 min", "Garantía vida"],
  },
  {
    n: "02",
    title: "Sustitución de parabrisas",
    desc: "Cristal homologado, adhesivos aeronáuticos y proceso trazado. Seguridad OEM.",
    img: "https://images.unsplash.com/photo-1633080413399-9ef4f37d44ac?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTB8MHwxfHNlYXJjaHwzfHxhdXRvJTIwZ2xhc3MlMjB3aW5kc2hpZWxkJTIwcmVwYWlyJTIwdGVjaG5pY2lhbnxlbnwwfHx8fDE3ODQwMTY5NjJ8MA&ixlib=rb-4.1.0&q=85",
    icon: Wrench,
    tags: ["2-3 h", "OEM Certified"],
  },
  {
    n: "03",
    title: "Calibración ADAS",
    desc: "Estática y dinámica. Cámaras, LiDAR y radar recalibrados con precisión milimétrica.",
    img: "https://images.unsplash.com/photo-1625690180114-5530b1304127?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjYXIlMjBpbnRlcmlvciUyMGNhbWVyYXxlbnwwfHx8fDE3ODQwMTY5Nzl8MA&ixlib=rb-4.1.0&q=85",
    icon: Radar,
    tags: ["Auto pilot ready", "Multi-marca"],
  },
  {
    n: "04",
    title: "Reparación de elevalunas",
    desc: "Motores, guías y mecanismos. Recuperamos la fluidez original de tus ventanillas.",
    img: "https://images.unsplash.com/photo-1618418721668-0d1f72aa4bab?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2OTV8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBjYXIlMjBjaW5lbWF0aWMlMjBsaWdodGluZ3xlbnwwfHx8fDE3ODQwMTY5NjJ8MA&ixlib=rb-4.1.0&q=85",
    icon: Cog,
    tags: ["Diagnóstico free", "24-48 h"],
  },
];

export default function Services() {
  return (
    <section
      id="servicios"
      className="relative py-28 md:py-40 bg-[#050505]"
      data-testid="services-section"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-20">
          <div>
            <span className="text-[11px] tracking-[0.25em] uppercase text-brand font-semibold">
              — 02 · Servicios
            </span>
            <h2 className="font-display font-black tracking-[-0.03em] text-5xl md:text-7xl lg:text-8xl mt-4 leading-[0.9]">
              Todo el cristal
              <br />
              <span className="text-white/40 italic font-medium">bajo un mismo techo.</span>
            </h2>
          </div>
          <p className="max-w-md text-white/60 text-base md:text-lg leading-relaxed">
            Cuatro disciplinas. Un solo estándar: precisión de fábrica, entregado por técnicos certificados y trazado en cada paso.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {services.map((s, i) => (
            <motion.a
              key={s.n}
              href="#contacto"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative overflow-hidden rounded-3xl border border-white/5 bg-[#0a0a0a] hover-lift ${
                i % 3 === 0 ? "md:col-span-2 md:row-span-1" : ""
              }`}
              data-testid={`service-card-${i}`}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={s.img}
                  alt={s.title}
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-[1200ms] ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/40 to-transparent" />
                <div className="absolute top-5 left-5 text-white/60 font-display font-medium text-sm tracking-widest">{s.n}</div>
                <div className="absolute top-5 right-5 w-10 h-10 rounded-full glass inline-flex items-center justify-center">
                  <s.icon className="w-4 h-4 text-white" strokeWidth={1.5} />
                </div>
              </div>
              <div className="p-6 md:p-8 flex flex-col gap-4">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display font-bold tracking-tight text-2xl md:text-3xl leading-tight">{s.title}</h3>
                  <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center shrink-0 group-hover:border-brand group-hover:bg-brand transition-colors">
                    <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform duration-300" />
                  </div>
                </div>
                <p className="text-white/60 text-sm md:text-base max-w-md leading-relaxed">{s.desc}</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] font-medium tracking-wide px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-white/70"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
