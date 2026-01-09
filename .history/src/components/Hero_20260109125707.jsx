export default function Hero() {
  return (
    <section
      className="h-[85vh] flex items-center bg-cover bg-center relative"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,.45),rgba(0,0,0,.45)), url('/images/hero-bg.jpg')",
      }}
    >
      <div className="ml-24 text-white max-w-xl">
        <h3 className="text-lg mb-2">Can Be Improved at Any Age!</h3>
        <h1 className="text-5xl font-bold leading-tight">
          Transform Your Handwriting in Just 7 Days
        </h1>
        <p className="mt-4 text-base">
          Write Right helps students of all ages write better, learn better, and
          express better.
        </p>
        <button className="mt-6 px-8 py-3 bg-red-600 rounded-full font-semibold hover:bg-red-700">
          Student Inquiry
        </button>
      </div>
    </section>
  );
}
