'use client'

import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="space-y-16">

      {/* HERO SECTION */}
      <section className="relative w-full h-screen overflow-hidden flex flex-col items-center justify-center text-center">

        {/* Background video shifted down */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover object-top z-0"
        >
          <source src="/video_homepage.mp4" type="video/mp4" />
        </video>

        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/70 z-0"></div>

        {/* Content on top */}
        <div className="relative z-10 px-6 text-white pt-16 md:pt-24">
          {/* H1 */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
            Choreographer.<br className="hidden md:block" />
            Technologist. Peace-builder.
          </h1>

          {/* Paragraph */}
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 max-w-3xl mx-auto">
            Exploring movement — in bodies, in systems, in communities
          </p>

          {/* Button */}
          <Link href="/contact">
            <button className="px-8 py-4 text-base sm:text-lg md:text-xl font-semibold bg-black/50 rounded-md">
              Get in touch
            </button>
          </Link>
        </div>
      </section>

      {/* 3 BLOCS */}
      <section className="cards-section grid md:grid-cols-3 gap-6 md:gap-8 text-center px-4 md:px-0 -mt-16">
        {/* ART */}
        <div className="p-6 sm:p-8 rounded-xl shadow-lg transition duration-300 bg-[#121111] hover:bg-[#1a1a1a]">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2">ART</h2>
          <p className="text-sm sm:text-base md:text-lg mb-6 ">
            Choreographer • Dancer • Performer • Dramaturge
          </p>
          <Link href="/art">
            <span className="text-4xl sm:text-5xl font-bold cursor-pointer" style={{ color: '#b00' }}>
              →
            </span>
          </Link>
        </div>

        {/* TECH */}
        <div className="p-6 sm:p-8 rounded-xl shadow-lg transition duration-300 bg-[#121111] hover:bg-[#1a1a1a]">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2">TECHNOLOGY</h2>
          <p className="text-sm sm:text-base md:text-lg mb-6 ">
            Teacher • Fullstack • Tool Builder • Automation
          </p>
          <Link href="/tech">
            <span className="text-4xl sm:text-5xl font-bold cursor-pointer" style={{ color: '#b00' }}>
              →
            </span>
          </Link>
        </div>

        {/* COEXISTENCE */}
        <div className="p-6 sm:p-8 rounded-xl shadow-lg transition duration-300 bg-[#121111] hover:bg-[#1a1a1a]">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2">COEXISTENCE</h2>
          <p className="text-sm sm:text-base md:text-lg mb-6 ">
            Workshops • Peace • Dialogue • Growth
          </p>
          <Link href="/coexistence">
            <span className="text-4xl sm:text-5xl font-bold cursor-pointer" style={{ color: '#b00' }}>
              →
            </span>
          </Link>
        </div>
      </section>

{/* Extra links */}
<div className="flex flex-row justify-center items-center space-x-8 mt-12">
  <Link href="/cross-project">
    <span className="text-[#bb0000] text-lg sm:text-xl hover:text-white font-semibold cursor-pointer transition-colors">
      Cross Project
    </span>
  </Link>
  <Link href="/coming-soon">
    <span className="text-[#bb0000] text-lg sm:text-xl hover:text-white font-semibold cursor-pointer transition-colors">
      Coming Soon
    </span>
  </Link>
</div>



    </div>
  )
}
