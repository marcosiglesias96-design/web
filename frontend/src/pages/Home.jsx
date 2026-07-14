import Nav from "@/components/site/Nav";
import Hero from "@/components/site/Hero";
import Marquee from "@/components/site/Marquee";
import Services from "@/components/site/Services";
import Manifesto from "@/components/site/Manifesto";
import Process from "@/components/site/Process";
import Adas from "@/components/site/Adas";
import Vehicles from "@/components/site/Vehicles";
import BeforeAfter from "@/components/site/BeforeAfter";
import Testimonials from "@/components/site/Testimonials";
import Faq from "@/components/site/Faq";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import ChatWidget from "@/components/site/ChatWidget";
import FloatingCTAs from "@/components/site/FloatingCTAs";

export default function Home() {
  return (
    <main data-testid="home-page" className="relative min-h-screen bg-[#050505] text-white overflow-hidden">
      <div className="grain" aria-hidden="true" />
      <Nav />
      <Hero />
      <Marquee />
      <Services />
      <Manifesto />
      <Process />
      <Adas />
      <Vehicles />
      <BeforeAfter />
      <Testimonials />
      <Faq />
      <Contact />
      <Footer />
      <ChatWidget />
      <FloatingCTAs />
    </main>
  );
}
