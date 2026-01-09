export default function Hero() {
  return (
    <section className="pt-32 pb-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Professional Writing <br />
            <span className="text-indigo-600">Services for Success</span>
          </h1>

          <p className="mt-6 text-gray-600 text-lg">
            Academic writing, SOPs, resumes, research papers, and more.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg">
              Get a Quote
            </button>
            <button className="border border-indigo-600 text-indigo-600 px-6 py-3 rounded-lg">
              Learn More
            </button>
          </div>
        </div>

        <div className="hidden md:block">
          <div className="w-full h-80 bg-indigo-100 rounded-2xl"></div>
        </div>

      </div>
    </section>
  );
}
