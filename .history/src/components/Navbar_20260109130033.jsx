export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        
        <img
          src="/images/logo.png"
          alt="Write Right"
          className="h-11"
        />

        <nav className="hidden md:flex gap-8 text-[15px] font-medium">
          {[
            "Home",
            "Programs",
            "Books",
            "Franchise",
            "Blog",
            "About",
            "Contact",
          ].map((item) => (
            <a
              key={item}
              href="#"
              className="text-gray-800 hover:text-red-600 transition"
            >
              {item}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
