import Topbar from "@/components/Topbar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhyHandwriting from "@/components/WhyHandwriting";
import Programs from "@/components/Programs";
import Books from "@/components/Books";
import Franchise from "@/components/Franchise";
import Blogs from "@/components/Blogs";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Topbar />
      <Navbar />
      <Hero />
      <WhyHandwriting />
      <Programs />
      <Books />
      <Franchise />
      <Blogs />
      <Footer />
    </>
  );
}
