export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="flex items-center justify-between px-16 h-20">
        <img src="/images/logo.png" className="h-12" />

        <nav className="flex gap-8 text-sm font-medium">
          {["Home","Programs","Books","Franchise","Blog","About","Contact"].map(
            (item) => (
              <a
                key={item}
                href="#"
                className="hover:text-red-600 transition"
              >
                {item}
              </a>
            )
          )}
        </nav>
      </div>
    </header>
  );
}
