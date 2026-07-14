import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqs = [
  {
    q: "¿Cuánto tarda una reparación de impacto?",
    a: "Entre 30 y 45 minutos si el impacto es menor a una moneda de 2€ y está fuera del campo de visión. Puedes esperarlo o dejarlo por la mañana y recogerlo al mediodía.",
  },
  {
    q: "¿Tengo que pagar franquicia con mi seguro?",
    a: "En la mayoría de pólizas de lunas, no. Trabajamos con Mapfre, Mutua, Línea Directa, Allianz, AXA, Reale, Zurich y muchas más. Franquicia habitual: 0 €.",
  },
  {
    q: "¿Es necesario calibrar el ADAS tras cambiar el parabrisas?",
    a: "En prácticamente todos los vehículos posteriores a 2018, sí. Un desvío de solo 4° en la cámara puede alterar el frenado automático o el mantenimiento de carril.",
  },
  {
    q: "¿Trabajáis con vehículos industriales o agrícolas?",
    a: "Sí. Turismos, SUV, furgonetas, camiones, tractores, ambulancias y vehículos especiales. Contamos con más de 40.000 referencias de cristal.",
  },
  {
    q: "¿Ofrecéis vehículo de sustitución?",
    a: "Sí, en función de tu aseguradora y del tiempo estimado de reparación. Consúltalo al reservar cita.",
  },
  {
    q: "¿Qué garantía tienen los trabajos?",
    a: "Garantía de por vida en reparaciones y sustituciones frente a defectos de material o mano de obra, mientras seas propietario del vehículo.",
  },
];

export default function Faq() {
  return (
    <section
      id="faq"
      className="relative py-28 md:py-40 bg-[#050505] border-t border-white/5"
      data-testid="faq-section"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <span className="text-[11px] tracking-[0.25em] uppercase text-brand font-semibold">
            — 08 · FAQ
          </span>
          <h2 className="font-display font-black tracking-[-0.03em] text-5xl md:text-6xl mt-4 leading-[0.9]">
            Preguntas
            <br />
            <span className="italic font-medium text-white/50">frecuentes.</span>
          </h2>
          <p className="text-white/60 mt-6 max-w-sm">
            Si no encuentras tu duda, escríbenos por WhatsApp o pregúntale a nuestro asistente IA en la esquina inferior derecha.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="md:col-span-7"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-b border-white/10 py-2"
                data-testid={`faq-item-${i}`}
              >
                <AccordionTrigger className="font-display font-bold text-lg md:text-2xl text-left tracking-tight hover:no-underline hover:text-brand">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-white/60 text-base leading-relaxed pt-2 pb-4 max-w-xl">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
