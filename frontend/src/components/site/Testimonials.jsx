import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useState } from "react";

const reviews = [
  {
    name: "Marta Ruiz",
    role: "Propietaria · Audi Q5",
    text: "Impacto reparado en 40 minutos y sin coste para mí. Trato absolutamente profesional, y la calibración ADAS quedó perfecta. Volveré sin dudarlo.",
    stars: 5,
    city: "Madrid",
  },
  {
    name: "Javier Ortega",
    role: "Flota · Mercedes Sprinter",
    text: "Cambiaron dos parabrisas de la flota en el mismo día. Vinieron a recoger las furgonetas y las devolvieron limpias. Nivel premium.",
    stars: 5,
    city: "Barcelona",
  },
  {
    name: "Elena Serrano",
    role: "Propietaria · Tesla Model 3",
    text: "Los únicos que me inspiraron confianza para tocar la cámara frontal del Tesla. Recalibración impecable, certificado incluido.",
    stars: 5,
    city: "Valencia",
  },
  {
    name: "Carlos Menéndez",
    role: "Agricultor · John Deere",
    text: "Me arreglaron la luna del tractor sin desmontar todo el cristal. Ahorro de tiempo enorme. Recomiendo 100%.",
    stars: 5,
    city: "Sevilla",
  },
];

export default function Testimonials() {
  const [i, setI] = useState(0);
  const active = reviews[i];

  return (
    <section
      id="opiniones"
      className="relative py-28 md:py-40 bg-[#050505] border-t border-white/5"
      data-testid="testimonials-section"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-start">
          <div className="md:col-span-4">
            <span className="text-[11px] tracking-[0.25em] uppercase text-brand font-semibold">
              — 07 · Opiniones
            </span>
            <h2 className="font-display font-black tracking-[-0.03em] text-5xl md:text-6xl mt-4 leading-[0.9]">
              4,9 <span className="text-brand">/</span> 5
            </h2>
            <div className="flex items-center gap-1 mt-4">
              {Array.from({ length: 5 }).map((_, s) => (
                <Star key={s} className="w-4 h-4 fill-brand text-brand" />
              ))}
            </div>
            <p className="text-white/60 mt-4 max-w-xs text-sm">
              Basado en más de 2.400 reseñas verificadas en Google, Facebook y aseguradoras.
            </p>
          </div>

          <div className="md:col-span-8">
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-display font-medium text-3xl md:text-4xl lg:text-5xl tracking-tight leading-[1.1]"
              data-testid={`testimonial-${i}`}
            >
              <span className="text-brand">“</span>
              {active.text}
              <span className="text-brand">”</span>
            </motion.blockquote>

            <div className="flex items-center gap-4 mt-10">
              <div className="w-12 h-12 rounded-full bg-white/10 border border-white/10 flex items-center justify-center font-display font-bold text-white">
                {active.name[0]}
              </div>
              <div>
                <div className="font-semibold">{active.name}</div>
                <div className="text-xs text-white/50">{active.role} · {active.city}</div>
              </div>
            </div>

            <div className="mt-8 flex gap-2">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setI(idx)}
                  data-testid={`testimonial-dot-${idx}`}
                  aria-label={`Testimonio ${idx + 1}`}
                  className={`h-1 rounded-full transition-all duration-500 ${
                    idx === i ? "w-10 bg-brand" : "w-6 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
