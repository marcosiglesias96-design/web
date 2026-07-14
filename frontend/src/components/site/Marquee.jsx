import Marquee from "react-fast-marquee";

const items = [
  "PREMIUM AUTO GLASS",
  "CERTIFIED ADAS CALIBRATION",
  "0€ FRANQUICIA",
  "COBERTURA NACIONAL",
  "GARANTÍA DE POR VIDA",
  "CRISTAL HOMOLOGADO",
];

export default function EditorialMarquee() {
  return (
    <section
      className="relative py-10 md:py-14 border-y border-white/5 bg-[#050505]"
      data-testid="marquee-section"
    >
      <Marquee gradient={false} speed={40} pauseOnHover>
        {items.concat(items).map((t, i) => (
          <span
            key={i}
            className="mx-10 md:mx-16 font-display font-black text-5xl md:text-7xl lg:text-8xl tracking-tighter leading-none inline-flex items-center gap-10"
          >
            <span className={i % 2 === 0 ? "text-white" : "text-white/20"}>{t}</span>
            <span className="w-2 h-2 rounded-full bg-brand" />
          </span>
        ))}
      </Marquee>
    </section>
  );
}
