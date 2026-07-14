# Glass Talleres — PRD

## Original problem statement
Web premium tipo Apple/Tesla/Porsche para "Glass Talleres", empresa especializada en reparación y sustitución de lunas (impactos, parabrisas, ADAS, elevalunas). Debe transmitir profesionalidad, tecnología, seguridad, rapidez y servicio premium. Dispone de vehículos: turismos, furgonetas, agrícolas, industriales, especiales. Concertados con todas las aseguradoras. Cobertura nacional. Diseño minimalista, glassmorphism, animaciones suaves, tipografía tipo SF Pro / Inter / Helvetica, colores: negro, blanco, rojo corporativo.

Objetivo: Awwwards Site-of-the-Day. Kinetic hero + masked reveal + numbered manifesto chapters + editorial marquee + lenis smooth scroll + framer-motion + subtle parallax hero.

## Architecture
- Frontend: React 19 + Tailwind + framer-motion + lenis + react-fast-marquee + shadcn/ui (Accordion, Sonner)
- Backend: FastAPI + MongoDB (Motor) + emergentintegrations (OpenAI gpt-5.2 via Universal Key)
- Fonts: Cabinet Grotesk (headings) + Geist (body), via Fontshare CDN

## User personas
- Conductor particular (turismo/SUV) que sufre un impacto → reparación 30 min, sin franquicia
- Gestor de flota (furgonetas, camiones) → sustituciones múltiples ágiles
- Agricultor / industrial → cristales especiales, no cualquier taller
- Cliente de vehículo premium (Tesla, Audi, Mercedes) → confianza en ADAS

## Static requirements
- Cobertura nacional, 0€ franquicia, garantía de por vida
- Servicios: Reparación impactos, Sustitución parabrisas, Calibración ADAS, Elevalunas
- Vehículos: turismos, SUV, furgonetas, camiones, agrícolas, especiales
- Colores brand: #000 / #FFF / #E60000

## Implemented (2026-07-14 — v1 MVP)
- Home único con secciones: Hero (masked line reveal + parallax + 4 CTAs), Marquee editorial, Servicios (4 tarjetas bento), Manifesto (4 capítulos numerados), Proceso (5 pasos), ADAS (parallax + bullets), Vehículos (6 tarjetas), Antes/Después (comparador), Testimonios (carrusel), FAQ (accordion shadcn), Contacto (form con backend), Footer editorial, Chat IA flotante, Floating CTAs (WhatsApp + tel)
- Backend endpoints: `POST /api/bookings`, `GET /api/bookings`, `POST /api/quotes`, `GET /api/quotes`, `POST /api/chat` (SSE streaming gpt-5.2), `GET /api/chat/history/{session_id}`
- SEO meta tags + Open Graph
- Lenis smooth scroll global
- Toast (sonner) para feedback formulario

## Prioritized backlog
### P0
- Warning: Universal Key balance = 0 → chat IA responde error de presupuesto hasta recargar
### P1
- Página /blog + `/blog/[slug]` con posts (SEO local)
- Panel admin básico protegido (`/admin`) para ver bookings/quotes
- Schema.org (LocalBusiness, FAQPage, Service)
- Sitemap.xml + robots.txt
### P2
- Multiidioma (ES/EN)
- Integración Google Reviews real (Place ID)
- Recordatorios automáticos (email/WhatsApp) tras cita
- Envío de solicitud de reseña post-servicio

## Next tasks
1. Recargar saldo del Universal Key para activar Chat IA (Perfil → Universal Key → Add Balance)
2. Sustituir placeholders de contacto (900 000 000 / hola@glasstalleres.es / dirección) por datos reales
3. Añadir integración de emails (Resend) para notificaciones de reservas
