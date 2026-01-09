import Navbar from "@/components/Navbar.jsx";
import Hero from "@/components/Hero.jsx";
import Services from "@/components/Services.jsx";
import WhyChooseUs from "@/components/WhyChooseUs.jsx";
import Process from "@/components/Process.jsx";
import Testimonials from "@/components/Testimonials.jsx";
import CTA from "@/components/CTA.jsx";
import Footer from "@/components/Footer.jsx";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <WhyChooseUs />
      <Process />
      <Testimonials />
      <CTA />
      <Footer />
    </>
  );
}
