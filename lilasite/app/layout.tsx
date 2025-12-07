"use client";

import { useState, useEffect } from "react";
import { Instagram } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import "./globals.css";
import MediaProtection from "@/components/MediaProtection";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);

  // 🔥 SCROLL-UP STICKY HEADER
  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;

      if (current < lastScroll) {
        setShowHeader(true); // scrolling up
      } else {
        setShowHeader(false); // scrolling down
      }

      setLastScroll(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScroll]);

  return (
    <html lang="fr">
      <body className="font-Pretendard">

        {/* GLOBAL MEDIA PROTECTION */}
        <MediaProtection />

        {/* HEADER */}
        <header
          className={`bg-black text-white px-6 py-4 flex justify-between items-center 
                      w-full fixed top-0 left-0 z-50 transition-transform duration-300
                      ${showHeader ? "translate-y-0" : "-translate-y-full"}`}
        >
          {/* LOGO */}
          <Image src="/logo.png" alt="Logo" width={160} height={160} />

          {/* DESKTOP NAV */}
          <nav className="hidden md:flex space-x-6 text-lg">
            <Link href="/">HOME</Link>
            <Link href="/art">ART</Link>
            <Link href="/tech">TECHNOLOGY</Link>
            <Link href="/coexistence">COEXISTENCE</Link>
            <Link href="/about">ABOUT</Link>
            <Link href="/contact">CONTACT</Link>
          </nav>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            className="md:hidden z-50 flex flex-col justify-center items-center 
                       gap-1.5 py-2 px-2 bg-black rounded-md"
          >
            {isOpen ? (
              <span className="text-2xl leading-none">✕</span>
            ) : (
              <>
                <span className="w-6 h-[3px] bg-white rounded"></span>
                <span className="w-6 h-[3px] bg-white rounded"></span>
                <span className="w-6 h-[3px] bg-white rounded"></span>
              </>
            )}
          </button>

          {/* MOBILE MENU */}
          {isOpen && (
            <div className="absolute top-full left-0 w-full bg-black text-white py-8 flex flex-col 
                            items-center space-y-6 text-xl md:hidden shadow-lg z-40">
              <Link href="/" onClick={() => setIsOpen(false)}>HOME</Link>
              <Link href="/art" onClick={() => setIsOpen(false)}>ART</Link>
              <Link href="/tech" onClick={() => setIsOpen(false)}>TECHNOLOGY</Link>
              <Link href="/coexistence" onClick={() => setIsOpen(false)}>COEXISTANCE</Link>
              <Link href="/about" onClick={() => setIsOpen(false)}>ABOUT</Link>
              <Link href="/contact" onClick={() => setIsOpen(false)}>CONTACT</Link>
            </div>
          )}
        </header>

        {/* PAGE CONTENT */}
        <main className="p-8 pt-28 min-h-screen">
          {children}
        </main>

        {/* FOOTER */}
        <footer className="bg-black text-white py-10 mt-8 md:mt-10 text-center flex flex-col items-center gap-4">

          <div className="flex gap-6 md:gap-8">
            <Link 
              href="https://www.instagram.com/lilarougedancecompany"
              target="_blank"
              className="flex items-center gap-2 hover:text-red-500 transition"
            >
              <Instagram className="w-6 h-6" />
              <span className="text-lg md:text-xl font-medium">Company</span>
            </Link>

            <Link 
              href="https://www.instagram.com/lila.rouge"
              target="_blank"
              className="flex items-center gap-2 hover:text-red-500 transition"
            >
              <Instagram className="w-6 h-6" />
              <span className="text-lg md:text-xl font-medium">Lilà Rouge</span>
            </Link>
          </div>

          <p className="text-sm opacity-80">
            By Lilà Rouge / React.js – Next.js
          </p>

        </footer>
      </body>
    </html>
  );
}
