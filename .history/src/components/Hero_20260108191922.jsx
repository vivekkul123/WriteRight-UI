export default function Hero() {
  return (
    <section className="pt-[160px] pb-[120px] bg-secondary">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-5xl md:text-[64px] font-bold leading-tight text-darkgray">
            Professional Writing <br />
            <span className="text-primary">Services for Success</span>
          </h1>
          <p className="mt-6 text-graytext text-lg">
            Academic writing, SOPs, resumes, research papers, and more.
          </p>
          <div className="mt-8 flex gap-4">
            <button className="bg-primary text-white px-8 py-3 rounded-xl hover:shadow-lg transition">
              Get a Quote
            </button>
            <button className="border border-primary text-primary px-8 py-3 rounded-xl hover:bg-primary hover:text-white transition">
              Learn More
            </button>
          </div>
        </div>
        <div className="hidden md:block">
          <img
            src="/assets/hero-image.png"
            alt="Hero"
            className="rounded-2xl shadow-xl"
          />
        </div>
      </div>
    </section>
  );
}
