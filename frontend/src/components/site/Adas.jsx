import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ShieldCheck, Radar, Eye, Zap } from "lucide-react";

const bullets = [
  { icon: Eye, title: "Cámaras frontales", body: "Reconocimiento de carril, señales y peatones." },
  { icon: Radar, title: "Radar & LiDAR", body: "Control de crucero adaptativo y frenada de emergencia." },
  { icon: ShieldCheck, title: "Certificado OEM", body: "Protocolos por marca. Marcas premium incluidas." },
  { icon: Zap, title: "Recalibración in-situ", body: "Estática y dinámica en el mismo día." },
];

export default function Adas() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "10%"]);
  const rot = useTransform(scrollYProgress, [0, 1], [-2, 2]);

  return (
    <section
      id="adas"
      ref={ref}
      className="relative py-28 md:py-40 bg-[#050505] border-t border-white/5 overflow-hidden"
      data-testid="adas-section"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-center">
        <motion.div
          style={{ y, rotate: rot }}
          className="md:col-span-6 relative"
        >
          <div className="relative overflow-hidden rounded-3xl border border-white/10">
            <img
              src="https://images.unsplash.com/photo-1625690180114-5530b1304127?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NjZ8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjYXIlMjBpbnRlcmlvciUyMGNhbWVyYXxlbnwwfHx8fDE3ODQwMTY5Nzl8MA&ixlib=rb-4.1.0&q=85"
              alt="Calibración ADAS"
              className="w-full h-full object-cover aspect-[4/5]"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-transparent to-black/20" />
            <div className="absolute inset-x-0 top-1/3 h-px bg-brand/70 shadow-[0_0_30px_rgba(230,0,0,0.6)]" />
            <div className="absolute top-4 left-4 glass rounded-full px-3 py-1.5 text-[11px] tracking-widest uppercase font-semibold">
              · Scanning
            </div>
            <div className="absolute bottom-4 right-4 glass rounded-2xl p-4 min-w-[160px]">
              <div className="text-[10px] tracking-widest uppercase text-white/60">ADAS status</div>
              <div className="font-display font-bold text-xl mt-1">
                Certified <span className="text-brand">·</span>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-6"
        >
          <span className="text-[11px] tracking-[0.25em] uppercase text-brand font-semibold">
            — 04 · ADAS · Advanced Driver Assistance
          </span>
          <h2 className="font-display font-black tracking-[-0.03em] text-5xl md:text-6xl lg:text-7xl mt-4 leading-[0.9]">
            Tu coche
            <br />
            <span className="italic font-medium text-white/50">no ve</span> igual
            <br />
            tras el cambio.
          </h2>
          <p className="text-white/60 text-base md:text-lg leading-relaxed mt-6 max-w-lg">
            Cambiar un parabrisas moderno sin recalibrar los sistemas ADAS puede desviar la lectura de sensores hasta 4°. Nosotros lo devolvemos a fábrica.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10">
            {bullets.map((b, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover-lift"
                data-testid={`adas-bullet-${i}`}
              >
                <b.icon className="w-4 h-4 text-brand mb-3" strokeWidth={1.5} />
                <div className="font-display font-bold text-lg mb-1">{b.title}</div>
                <div className="text-white/60 text-sm">{b.body}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
