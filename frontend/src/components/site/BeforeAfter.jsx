import { useRef, useState } from "react";
import { motion } from "framer-motion";

const BEFORE =
  "https://images.unsplash.com/photo-1651084296894-105edab05b26?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTB8MHwxfHNlYXJjaHwxfHxhdXRvJTIwZ2xhc3MlMjB3aW5kc2hpZWxkJTIwcmVwYWlyJTIwdGVjaG5pY2lhbnxlbnwwfHx8fDE3ODQwMTY5NjJ8MA&ixlib=rb-4.1.0&q=85";
const AFTER =
  "https://images.unsplash.com/photo-1618418721668-0d1f72aa4bab?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2OTV8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBjYXIlMjBjaW5lbWF0aWMlMjBsaWdodGluZ3xlbnwwfHx8fDE3ODQwMTY5NjJ8MA&ixlib=rb-4.1.0&q=85";

export default function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const ref = useRef(null);

  const onMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const x = ("touches" in e ? e.touches[0].clientX : e.clientX) - rect.left;
    setPos(Math.max(0, Math.min(100, (x / rect.width) * 100)));
  };

  return (
    <section
      className="relative py-28 md:py-40 bg-[#050505] border-t border-white/5"
      data-testid="beforeafter-section"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <span className="text-[11px] tracking-[0.25em] uppercase text-brand font-semibold">
              — 06 · Antes / Después
            </span>
            <h2 className="font-display font-black tracking-[-0.03em] text-5xl md:text-6xl lg:text-7xl mt-4 leading-[0.9]">
              La diferencia
              <br />
              <span className="italic font-medium text-white/50">a un desliz.</span>
            </h2>
          </div>
          <p className="max-w-md text-white/60 text-base md:text-lg leading-relaxed">
            Arrastra para comparar el estado del parabrisas antes y después de una intervención Glass Talleres.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          ref={ref}
          onMouseMove={onMove}
          onTouchMove={onMove}
          className="relative aspect-[16/9] rounded-3xl overflow-hidden border border-white/10 cursor-ew-resize select-none"
          data-testid="beforeafter-slider"
        >
          <img src={AFTER} alt="Después" className="absolute inset-0 w-full h-full object-cover" />
          <div
            className="absolute inset-y-0 left-0 overflow-hidden"
            style={{ width: `${pos}%` }}
          >
            <img src={BEFORE} alt="Antes" className="absolute inset-0 w-[100vw] max-w-none h-full object-cover" style={{ width: `${100 / (pos / 100 || 1)}%` }} />
            <div className="absolute top-4 left-4 px-3 py-1 rounded-full glass text-[11px] tracking-widest uppercase">Antes</div>
          </div>
          <div className="absolute top-4 right-4 px-3 py-1 rounded-full glass text-[11px] tracking-widest uppercase">Después</div>
          <div
            className="absolute top-0 bottom-0"
            style={{ left: `calc(${pos}% - 1px)` }}
          >
            <div className="w-0.5 h-full bg-white/90 shadow-[0_0_20px_rgba(255,255,255,0.6)]" />
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-white text-black flex items-center justify-center font-display font-bold shadow-2xl">
              ↔
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
