import "./globals.css";

export const metadata = {
  title: "Writeright Clone",
  description: "UI clone for learning",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}




// import "./globals.css";


// export default function RootLayout({ children }) {
//   return (
//     <html lang="en">
//       <body className={`${poppins.className} bg-white text-gray-900`}>
//         {children}
//       </body>
//     </html>
//   );
// }
