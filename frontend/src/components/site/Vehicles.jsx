import { motion } from "framer-motion";
import { Car, Truck, Tractor, Bus, Package, Sparkles } from "lucide-react";

const vehicles = [
  { icon: Car, name: "Turismos", note: "Compactos, sedanes y SUV premium." },
  { icon: Sparkles, name: "SUV", note: "Cristales grandes con sensores integrados." },
  { icon: Package, name: "Furgonetas", note: "Comerciales y de reparto." },
  { icon: Truck, name: "Camiones", note: "Industrial pesado y transporte." },
  { icon: Tractor, name: "Agrícolas", note: "Tractores y maquinaria de campo." },
  { icon: Bus, name: "Especiales", note: "Ambulancias, autocares, blindados." },
];

export default function Vehicles() {
  return (
    <section
      id="vehiculos"
      className="relative py-28 md:py-40 bg-[#050505] border-t border-white/5"
      data-testid="vehicles-section"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="mb-16 md:mb-24 grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-8">
            <span className="text-[11px] tracking-[0.25em] uppercase text-brand font-semibold">
              — 05 · Vehículos
            </span>
            <h2 className="font-display font-black tracking-[-0.03em] text-5xl md:text-7xl lg:text-8xl mt-4 leading-[0.9]">
              De un utilitario
              <br />
              <span className="text-white/40 italic font-medium">a un tractor de 40 t.</span>
            </h2>
          </div>
          <p className="md:col-span-4 md:pt-6 text-white/60 text-base md:text-lg leading-relaxed">
            Un catálogo de más de 40.000 referencias de cristal. Si rueda, tenemos su luna.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
          {vehicles.map((v, i) => (
            <motion.div
              key={v.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:bg-white/[0.05] hover:border-brand/40 transition-colors cursor-default"
              data-testid={`vehicle-card-${i}`}
            >
              <v.icon className="w-6 h-6 text-white group-hover:text-brand transition-colors" strokeWidth={1.4} />
              <div className="font-display font-bold text-xl md:text-2xl tracking-tight mt-6">{v.name}</div>
              <div className="text-white/50 text-xs md:text-sm mt-1 leading-relaxed">{v.note}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
