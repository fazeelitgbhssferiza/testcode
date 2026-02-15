"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Header() {
  const router = useRouter();

  
  return (
    <header className=" bg-blue-900 border-b sticky top-0 z-50 shadow-sm">
      <div className="grid grid-cols-2 md:grid-cols-3 max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Logo / Home link */}
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="text-xl md:text-2xl font-extrabold tracking-tight text-gray-100"
          >
            Top Brands & Best Sellers
          </Link>
        </div>
        <div className="flex items-center gap-10">
        {/*Home*/}
          <div className="flex items-center gap-10">
          <button className="Text-gray-100">
            <Link
              href="/"
              className="text-sm font-bold text-gray-100 hover:text-orange-400 transition"
            >
              Home
            </Link>
          </button>
          
        {/* Navigation Links */}
       
          <Link
            href="/AboutUs"
            className="text-sm font-bold text-gray-100 hover:text-orange-400 transition"
          >
            About Us
          </Link>
         </div> 
        </div>
      </div>
    </header>
  );
}
