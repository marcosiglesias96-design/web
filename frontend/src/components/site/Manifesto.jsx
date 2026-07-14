import { motion } from "framer-motion";

const chapters = [
  {
    n: "I.",
    title: "Cero franquicia.",
    body:
      "Trabajamos con todas las aseguradoras. En la mayoría de pólizas, cambiar tu luna cuesta 0€. Tú traes el vehículo, nosotros hacemos el resto.",
  },
  {
    n: "II.",
    title: "Tiempo, no promesas.",
    body:
      "Reparaciones en 30 minutos. Sustituciones en 2-3 horas. Coche de sustitución si lo necesitas. Sin plazos elásticos ni esperas eternas.",
  },
  {
    n: "III.",
    title: "Certificados en ADAS.",
    body:
      "Cada vehículo moderno necesita recalibración tras cambiar el parabrisas. Lo hacemos in-situ con equipos multi-marca y protocolos OEM.",
  },
  {
    n: "IV.",
    title: "Un solo estándar.",
    body:
      "Desde tu utilitario hasta un tractor de 40 toneladas: mismo material homologado, mismos técnicos, misma garantía de por vida.",
  },
];

export default function Manifesto() {
  return (
    <section className="relative py-28 md:py-40 bg-[#050505]" data-testid="manifesto-section">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 mb-16 md:mb-24">
          <div className="md:col-span-4">
            <span className="text-[11px] tracking-[0.25em] uppercase text-brand font-semibold">— Manifesto</span>
            <h2 className="font-display font-black tracking-[-0.03em] text-5xl md:text-6xl mt-4 leading-[0.9]">
              Cuatro
              <br />
              principios.
            </h2>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <p className="text-white/60 text-lg md:text-xl leading-relaxed max-w-xl">
              No somos un taller más. Somos ingeniería aplicada al cristal de tu coche. Estos son los cuatro compromisos que firmamos con cada cliente.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-16 md:gap-y-24">
          {chapters.map((c, i) => (
            <motion.div
              key={c.n}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative pt-8 border-t border-white/10"
              data-testid={`manifesto-chapter-${i}`}
            >
              <div className="flex items-baseline justify-between mb-6">
                <span className="font-display italic font-medium text-white/40 text-2xl md:text-3xl">{c.n}</span>
                <span className="text-[10px] tracking-[0.35em] uppercase text-white/40">Chapter</span>
              </div>
              <h3 className="font-display font-bold tracking-tight text-4xl md:text-5xl leading-[1] mb-6">{c.title}</h3>
              <p className="text-white/60 text-base md:text-lg leading-relaxed max-w-md">{c.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
