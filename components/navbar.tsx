"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    router.push("/login");
  };

  return (
    <nav className="bg-[#EAF2EF] shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-[#1F4037]">
          StayNest
        </Link>

        {/* Menu Links */}
        <div className="hidden md:flex space-x-6 text-[#1F4037] font-medium">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact Us</Link>
          <Link href="/blogs">Blogs</Link>
          <Link href="my-bookings">My bookings</Link>
          <Link href="dashboard">Dashboard</Link>
        </div>

        {/* Auth Buttons */}
        <div className="flex items-center space-x-3">
          {!isLoggedIn ? (
            <>
              <Link
                href="/login"
                className="px-4 py-2 bg-[#1F4037] text-white rounded-lg hover:bg-[#16302A] transition"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="px-4 py-2 border border-[#1F4037] text-[#1F4037] rounded-lg hover:bg-[#D4A373] hover:text-white transition"
              >
                Register
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-[#D9534F] text-white rounded-lg hover:bg-[#B02A25] transition"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}