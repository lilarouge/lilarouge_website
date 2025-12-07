'use client'

import Link from 'next/link'

export default function AboutPage() {
  const videoSrc = '/about/about_HP.mov' // replace with your actual video path

  return (
    <div className="px-6 md:px-16 py-12 text-white max-w-5xl mx-auto">

      {/* HERO WITH TITLE */}
      <section className="relative w-full flex flex-col justify-center items-center text-center pt-20 md:pt-32 mb-12">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 text-white z-10">
          About Lilà Rouge
        </h1>
      </section>

      {/* VIDEO INSTEAD OF IMAGE */}
      <div className="mb-6 flex justify-center">
        <video
          src={videoSrc}
          className="w-[320px] md:w-[400px] lg:w-[450px] object-contain rounded-md"
          autoPlay
          muted
          loop
          playsInline
        />
      </div>

      {/* ABOUT TEXT */}
      <section className="mb-20">
        <p className="text-base md:text-lg leading-relaxed">
          Lilà Rouge is a choreographer, performer, and movement researcher working at the crossroads of dance, technology, and social engagement. Trained across classical and contemporary forms, she has performed with internationally recognized companies including the Israeli Opera, and toured her own choreographic works across France, Italy, Israel, Palestine, and the U.S.
        </p>

        <p className="mt-6 text-base md:text-lg leading-relaxed">
          For over a decade, she has taught in both institutional and independent settings, leading workshops that explore movement not just as technique, but as a way to listen, feel, and relate. Her practice blends somatic exploration, improvisation, and interdisciplinary collaboration, and often unfolds in politically charged or fragmented spaces. At the heart of her work is a belief in the body as both archive and bridge, a site of memory, resistance, and deep connection.
        </p>
      </section>

      {/* CREDITS LINK */}
      <section className="mb-12 ">
        <p className="text-base md:text-lg leading-relaxed">
          Because we don’t achieve alone, and it’s always a collaboration,{' '}
          <Link href="/credits" className="underline text-red-500 hover:text-red-600">
            discover all the people involved
          </Link>.
        </p>
      </section>

      {/* NAVIGATION */}
      <div className="mt-8 flex justify-between items-center">
        <Link 
          href="/" 
          className="text-[#bb0000] hover:text-red-600 text-xl md:text-2xl font-semibold"
        >
          ← Home
        </Link>

        <Link href="/contact">
          <button className="px-6 py-3 md:px-8 md:py-4 bg-red-600 hover:bg-red-700 rounded-md font-semibold text-lg md:text-xl transition">
            Contact Lilà
          </button>
        </Link>
      </div>

    </div>
  )
}
