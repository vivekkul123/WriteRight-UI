// export default function Navbar() {
//   return (
//    <>
  
   
//     <nav className="fixed w-full z-50 bg-white shadow-sm">
//       <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
//         <h1 className="text-2xl font-bold text-indigo-600">
//           Writeright
//         </h1>

//         <ul className="hidden md:flex gap-8 font-medium">
//           <li className="hover:text-indigo-600 cursor-pointer">Services</li>
//           <li className="hover:text-indigo-600 cursor-pointer">Process</li>
//           <li className="hover:text-indigo-600 cursor-pointer">About</li>
//           <li className="hover:text-indigo-600 cursor-pointer">Contact</li>
//         </ul>

//         <button className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700">
//           Get Started
//         </button>
//       </div>
//     </nav>
    
//     </>
//   );
// }



"use client";
import { useState } from "react";
import Link from "next/link";
import { HiMenu, HiX } from "react-icons/hi";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Programs", href: "#programs" },
    { name: "Books", href: "#books" },
    { name: "Franchise", href: "#franchise" },
    { name: "Blog", href: "#blog" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-16">
        <div className="text-2xl font-bold text-indigo-600">WriteRight</div>

        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href} className="hover:text-indigo-600">{link.name}</Link>
          ))}
        </div>

        <div className="md:hidden">
          <button onClick={() => setOpen(!open)}>
            {open ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white shadow-md flex flex-col items-center gap-4 py-4">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href} onClick={() => setOpen(false)} className="hover:text-indigo-600">
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
