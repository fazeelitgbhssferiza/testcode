// app/layout.js (Server Component by default)
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

export const metadata = {
  title: "Top Brands & Best Sellers",
  description: "Temu-style ecommerce clone built with Next.js",
  openGraph: {
    images: [
      "https://lzd-img-global.slatic.net/us/domino/3b870cb043c7f8a9741cbf66329e294e.png",
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className="min-h-screen flex flex-col antialiased bg-white text-gray-900"
              >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
