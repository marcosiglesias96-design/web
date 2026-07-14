import { motion } from "framer-motion";
import { Calendar, Search, Wrench, Radar, Key } from "lucide-react";

const steps = [
  { icon: Calendar, title: "Solicitas cita", body: "Web, WhatsApp o teléfono. Confirmación inmediata." },
  { icon: Search, title: "Revisamos", body: "Diagnóstico gratuito. Fotografías y protocolo con tu aseguradora." },
  { icon: Wrench, title: "Reparamos", body: "O sustituimos con cristal homologado y adhesivos OEM." },
  { icon: Radar, title: "Calibramos ADAS", body: "Estática + dinámica. Certificado incluido." },
  { icon: Key, title: "Entrega", body: "Vehículo listo, seguro y limpio. Tú al volante." },
];

export default function Process() {
  return (
    <section
      id="proceso"
      className="relative py-28 md:py-40 bg-[#050505] border-t border-white/5"
      data-testid="process-section"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <span className="text-[11px] tracking-[0.25em] uppercase text-brand font-semibold">
              — 03 · Cómo trabajamos
            </span>
            <h2 className="font-display font-black tracking-[-0.03em] text-5xl md:text-7xl lg:text-8xl mt-4 leading-[0.9]">
              Cinco pasos.
              <br />
              <span className="text-white/40 italic font-medium">Cero fricciones.</span>
            </h2>
          </div>
          <p className="max-w-md text-white/60 text-base md:text-lg leading-relaxed">
            Un flujo diseñado como una experiencia Apple Store — pero para el cristal de tu coche.
          </p>
        </div>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-8 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-4">
            {steps.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
                data-testid={`process-step-${i}`}
              >
                <div className="relative mb-6 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full glass border border-white/10 flex items-center justify-center">
                    <s.icon className="w-5 h-5 text-white" strokeWidth={1.5} />
                  </div>
                  <span className="absolute -top-2 -right-2 md:top-0 md:right-4 font-display font-black text-brand text-2xl">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl md:text-2xl tracking-tight text-center md:text-left mb-2">
                  {s.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed text-center md:text-left max-w-[200px] mx-auto md:mx-0">
                  {s.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
