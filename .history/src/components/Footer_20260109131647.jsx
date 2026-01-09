import { FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-gray-300 pt-16">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-10 px-8">
        <div>
          <img src="/images/logo.png" className="w-36 mb-4" />
          <p className="text-sm">
            India’s leading handwriting improvement institute.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-white">Quick Links</h4>
          <ul className="text-sm space-y-2">
            <li>Programs</li>
            <li>Books</li>
            <li>Franchise</li>
            <li>Blog</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-white">Programs</h4>
          <ul className="text-sm space-y-2">
            <li>Print Writing</li>
            <li>Cursive Writing</li>
            <li>Speed Writing</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-white">Social links</h4>
          <p className="text-sm">info@mmtpl.com</p>
          <p className="text-sm"><FaWhatsapp /></p>
          <p className="text-sm"><FaWhatsapp /></p>
          <p className="text-sm"><FaWhatsapp /></p>
          <p className="text-sm"><FaWhatsapp /></p>
          <p className="text-sm"><FaWhatsapp /></p>
          <p className="text-sm"><FaWhatsapp /></p>
        </div>
      </div>

      <div className="mt-10 py-4 text-center text-xs bg-black">
        © 2025 Master Mind Tutorials Pvt Ltd.
      </div>
    </footer>
  );
}
