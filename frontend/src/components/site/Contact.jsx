import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import axios from "axios";
import { ArrowUpRight, MapPin, Phone, Mail, Clock } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const services = [
  "Reparación de impacto",
  "Sustitución de parabrisas",
  "Calibración ADAS",
  "Reparación de elevalunas",
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    vehicle: "",
    service: services[0],
    insurance: "",
    message: "",
    preferred_date: "",
  });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.vehicle) {
      toast.error("Rellena los campos requeridos");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/bookings`, form);
      toast.success("Cita solicitada. Te llamaremos en menos de 30 min.");
      setForm({ ...form, name: "", phone: "", email: "", vehicle: "", message: "", preferred_date: "" });
    } catch (err) {
      toast.error("No se pudo enviar. Prueba por WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contacto"
      className="relative py-28 md:py-40 bg-[#050505] border-t border-white/5"
      data-testid="contact-section"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
        {/* Left column */}
        <div className="md:col-span-5">
          <span className="text-[11px] tracking-[0.25em] uppercase text-brand font-semibold">
            — 09 · Contacto
          </span>
          <h2 className="font-display font-black tracking-[-0.03em] text-5xl md:text-7xl mt-4 leading-[0.9]">
            Reserva
            <br />
            tu cita.
          </h2>
          <p className="text-white/60 mt-6 max-w-sm text-base md:text-lg">
            Rellena el formulario o llámanos. Confirmamos tu cita en menos de 30 minutos en horario laboral.
          </p>

          <div className="mt-10 space-y-5">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full glass flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] tracking-widest uppercase text-white/40">Teléfono</div>
                <a href="tel:+34900000000" data-testid="contact-phone" className="font-display font-bold text-lg hover:text-brand transition-colors">
                  900 000 000
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full glass flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] tracking-widest uppercase text-white/40">Email</div>
                <a href="mailto:hola@glasstalleres.es" data-testid="contact-email" className="font-display font-bold text-lg hover:text-brand transition-colors">
                  hola@glasstalleres.es
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full glass flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] tracking-widest uppercase text-white/40">Central</div>
                <div className="font-display font-bold text-lg">C/ Ejemplo 123 · Madrid</div>
                <div className="text-white/50 text-sm">Cobertura nacional</div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full glass flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] tracking-widest uppercase text-white/40">Horario</div>
                <div className="text-white/80">L-V 8:30 – 19:00 · S 9:00 – 14:00</div>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          onSubmit={submit}
          className="md:col-span-7 rounded-3xl border border-white/10 bg-white/[0.02] p-6 md:p-10"
          data-testid="booking-form"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Field label="Nombre*" value={form.name} onChange={(v) => setForm({ ...form, name: v })} testid="input-name" />
            <Field label="Teléfono*" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} testid="input-phone" />
            <Field label="Email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} testid="input-email" />
            <Field label="Vehículo (marca/modelo)*" value={form.vehicle} onChange={(v) => setForm({ ...form, vehicle: v })} testid="input-vehicle" />
            <div className="flex flex-col gap-1">
              <label className="text-[11px] tracking-widest uppercase text-white/50">Servicio</label>
              <select
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                data-testid="input-service"
                className="bg-transparent border-0 border-b border-white/15 py-3 focus:border-brand outline-none text-white"
              >
                {services.map((s) => (
                  <option key={s} value={s} className="bg-[#0a0a0a]">
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <Field label="Aseguradora" value={form.insurance} onChange={(v) => setForm({ ...form, insurance: v })} testid="input-insurance" />
            <Field label="Fecha preferida" type="date" value={form.preferred_date} onChange={(v) => setForm({ ...form, preferred_date: v })} testid="input-date" />
          </div>
          <div className="mt-5">
            <label className="text-[11px] tracking-widest uppercase text-white/50">Comentarios</label>
            <textarea
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              rows={3}
              data-testid="input-message"
              className="w-full bg-transparent border-0 border-b border-white/15 py-3 focus:border-brand outline-none resize-none text-white"
              placeholder="Cuéntanos el tipo de impacto o daño…"
            />
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-white/40 max-w-xs">
              Al enviar aceptas nuestra política de privacidad. Te contactaremos en menos de 30 minutos en horario laboral.
            </p>
            <button
              type="submit"
              disabled={loading}
              data-testid="submit-booking"
              className="group inline-flex items-center gap-2 rounded-full bg-brand text-white px-6 py-3.5 text-sm font-semibold hover:bg-white hover:text-black transition-colors disabled:opacity-60"
            >
              {loading ? "Enviando…" : "Reservar cita"}
              <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform duration-300" />
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}

function Field({ label, value, onChange, type = "text", testid }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-[11px] tracking-widest uppercase text-white/50">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        data-testid={testid}
        className="bg-transparent border-0 border-b border-white/15 py-3 focus:border-brand outline-none text-white placeholder-white/30"
      />
    </div>
  );
}
