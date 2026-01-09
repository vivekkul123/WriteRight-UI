export default function Hero() {
  return (
    <section
      className="relative h-[85vh] min-h-[520px] flex items-center bg-cover bg-center"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,.45),rgba(0,0,0,.45)), url('/images/hero-bg.jpg')",
      }}
    >
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12 w-full">
        <div className="max-w-xl text-white">
          
          <h3 className="text-[15px] mb-3 tracking-wide">
            Can Be Improved at Any Age!
          </h3>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            Transform Your Handwriting <br />
            in Just 7 Days
          </h1>

          <p className="mt-4 text-[15px] text-gray-200">
            At Write Right, we help students of all ages write better,
            learn better, and express better.
          </p>

          <button className="mt-7 px-9 py-3 bg-red-600 rounded-full text-sm font-semibold hover:bg-red-700 transition">
            Student Inquiry
          </button>

        </div>
      </div>
    </section>
  );
}
