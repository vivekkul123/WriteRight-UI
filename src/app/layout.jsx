import "./globals.css";

export const metadata = {
  title: "Write Right India",
  description: "Handwriting Improvement Institute",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="text-gray-900 bg-white">{children}</body>
    </html>
  );
}
