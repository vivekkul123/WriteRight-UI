import { FaYoutube, FaInstagram, FaWhatsapp, FaTwitter, FaLinkedin, FaFacebook } from "react-icons/fa";

export default function Topbar() {
  return (
    <div className="bg-gray-800 text-gray-200 text-sm px-16 py-2 flex justify-between">
      <span>info@mmtpl.com</span>
      <div className="flex gap-4">
        <FaYoutube />
        <FaInstagram />
        <FaWhatsapp />
        <FaTwitter />
        <FaLinkedin />
        <FaFacebook />
      </div>
    </div>
  );
}
