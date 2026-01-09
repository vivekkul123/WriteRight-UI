export default function Navbar() {
  return (
   <></>
  );
}



import { FaInstagram, FaWhatsapp, FaFacebookF, FaTwitter, FaLinkedinIn, FaEnvelope } from "react-icons/fa";

export default function TopBar() {
  return (
    <div className="bg-gray-100 text-gray-700 px-4 py-2 flex justify-end items-center gap-4 text-sm">
      <a href="https://instagram.com" target="_blank" className="hover:text-pink-500"><FaInstagram /></a>
      <a href="https://wa.me/1234567890" target="_blank" className="hover:text-green-500"><FaWhatsapp /></a>
      <a href="https://facebook.com" target="_blank" className="hover:text-blue-600"><FaFacebookF /></a>
      <a href="https://twitter.com" target="_blank" className="hover:text-blue-400"><FaTwitter /></a>
      <a href="https://linkedin.com" target="_blank" className="hover:text-blue-700"><FaLinkedinIn /></a>
      <a href="mailto:info@writerightindia.com" className="hover:text-red-500"><FaEnvelope /></a>
    </div>
  );
}
