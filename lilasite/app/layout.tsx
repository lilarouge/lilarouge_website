'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import './globals.css'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <html lang="fr">
      <body className="font-Pretendard">
        
        {/* HEADER */}
        <header className="bg-black text-white px-6 py-4 flex justify-between items-center relative">

          {/* LOGO */}
          <div className="flex items-center">
            <Image src="/logo.png" alt="Logo" width={160} height={160} />
          </div>

          {/* DESKTOP MENU */}
          <nav className="hidden md:flex space-x-6 text-lg">
            <Link href="/">HOME</Link>
            <Link href="/art">ART</Link>
            <Link href="/tech">TECHNOLOGY</Link>
            <Link href="/coexistence">COEXISTANCE</Link>
            <Link href="/about">ABOUT</Link>
            <Link href="/contact">CONTACT</Link>
          </nav>

          {/* MOBILE BURGER */}
<button
  onClick={() => setIsOpen(!isOpen)}
  aria-label="Toggle menu"
  className="md:hidden z-50 flex flex-col justify-center items-center 
             gap-1.5 py-2 px-2 bg-black rounded-md"
>
  {isOpen ? (
    // X ICON (smaller)
    <span className="text-2xl leading-none">✕</span>
  ) : (
    // SMALLER, CLEANER BURGER
    <>
      <span className="w-6 h-[3px] bg-white rounded"></span>
      <span className="w-6 h-[3px] bg-white rounded"></span>
      <span className="w-6 h-[3px] bg-white rounded"></span>
    </>
  )}
</button>

          {/* MOBILE MENU PANEL */}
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

        {/* MAIN CONTENT */}
        <main className="p-8 min-h-screen">
          {children}
        </main>

        {/* FOOTER */}
        <footer className="bg-black text-white p-4 text-center">
          © by Lilà Rouge
        </footer>

      </body>
    </html>
  )
}
