'use client'

import Link from 'next/link'

export default function CoexistencePage() {
  const videoSrc = '/coexistence/coexistence_HP.mp4' // main video

  return (
    <div className="px-6 md:px-16 py-12 text-white max-w-5xl mx-auto">

      {/* HERO */}
      <section className="relative w-full flex flex-col justify-start md:justify-center items-center text-center pt-20 md:pt-32">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 sm:mb-6 text-white z-10">
          Coexistence - Peace Building
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl text-white max-w-2xl mb-6">
          Using dance as a tool for dialogue and social cohesion
        </p>

        <p className="text-base sm:text-lg md:text-xl text-white max-w-3xl">
          Lilà collaborates with <Link href="https://www.tech2peace.org" target="_blank" className="underline text-red-500 hover:text-red-600">Tech2Peace</Link> to explore pedagogy through dance-based dialogue, connecting communities and fostering mutual understanding.
        </p>
      </section>

{/* SPACING BEFORE VIDEO */}
<div className="mt-12"></div>

{/* VIDEO AS BACKGROUND */}
<div className="my-12 w-full h-80 md:h-[400px] relative overflow-hidden rounded-lg bg-black flex justify-center items-center">
  <video
    src={videoSrc}
    className="w-full h-full object-contain"
    muted
    autoPlay
    loop
    playsInline
  />
</div>



{/* ADDITIONAL EXPLANATION */}
<section className="mt-12 mb-20">
  <p className="text-base md:text-lg leading-relaxed">
    This work blends performance, workshops, and interactive movement exercises to foster empathy, trust, and conflict resolution. Participants take part in structured movement activities that reflect dialogue, attentive listening, and collaborative problem-solving, creating a shared space where communication transcends words. Through this embodied practice, dance becomes a tool for exploring complex social dynamics, building mutual understanding, and connecting across cultural and political divides.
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
            Ask about the workshop
          </button>
        </Link>
      </div>

    </div>
  )
}
