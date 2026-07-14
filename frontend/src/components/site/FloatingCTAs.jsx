import { Phone, MessageCircle } from "lucide-react";

export default function FloatingCTAs() {
  return (
    <div className="fixed bottom-5 left-5 z-40 flex flex-col gap-3 md:bottom-8 md:left-8" data-testid="floating-ctas">
      <a
        href="https://wa.me/34900000000"
        target="_blank"
        rel="noreferrer"
        data-testid="floating-whatsapp"
        aria-label="WhatsApp"
        className="w-12 h-12 rounded-full bg-[#25D366] flex items-center justify-center shadow-2xl shadow-black/50 hover:scale-105 transition-transform"
      >
        <MessageCircle className="w-5 h-5 text-white" />
      </a>
      <a
        href="tel:+34900000000"
        data-testid="floating-call"
        aria-label="Llamar"
        className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center shadow-2xl shadow-black/50 hover:scale-105 transition-transform"
      >
        <Phone className="w-5 h-5" />
      </a>
    </div>
  );
}
