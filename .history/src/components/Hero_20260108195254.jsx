import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-indigo-50 relative">
      <div className="max-w-7xl mx-auto px-4 py-24 flex flex-col md:flex-row items-center gap-8">
        <div className="md:w-1/2">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Transform Your Handwriting with WriteRight
          </h1>
          <p className="text-gray-700 mb-6">
            Join thousands of students mastering beautiful handwriting through our expert programs.
          </p>
          <div className="flex gap-4">
            <a href="#programs" className="bg-indigo-600 text-white px-6 py-3 rounded hover:bg-indigo-700 transition">
              Explore Programs
            </a>
            <a href="#contact" className="bg-gray-200 text-gray-800 px-6 py-3 rounded hover:bg-gray-300 transition">
              Contact Us
            </a>
          </div>
        </div>
        <div className="md:w-1/2 relative w-full h-80 md:h-96">
          {/* <Image
            src="/images/hero-handwriting.png" // You can replace with real hero image
            alt="Handwriting Hero"
            fill
            className="object-contain"
          /> */}
        </div>
      </div>
    </section>
  );
}

