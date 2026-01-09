import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyHandwriting";
import Process from "@/components/Programms";
import Testimonial from "@/components/Testimonial";
import CTA from "@/components/Books";
import Footer from "@/components/Footer";


export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <WhyChooseUs />
      <Process />
      <Testimonial />
      <CTA />
      <Footer />
    </>
  );
}
