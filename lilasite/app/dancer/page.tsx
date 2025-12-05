'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'

// ---------- Carousel Component ----------
interface MediaItem {
  type: 'image' | 'video' | 'youtube'
  src: string
}

function Carousel({ media }: { media: MediaItem[] }) {
  const [index, setIndex] = useState(0)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const intervalRef = useRef<number | null>(null)

  if (!media || media.length === 0) return null

  const current = media[index % media.length]
  const next = () => setIndex(i => (i + 1) % media.length)
  const prev = () => setIndex(i => (i - 1 + media.length) % media.length)

  useEffect(() => {
    if (intervalRef.current !== null) clearInterval(intervalRef.current)
    

    if (current.type === 'video') {
      const vid = videoRef.current
      if (vid) {
        vid.currentTime = 0
        vid.play().catch(() => {})

        const onEnd = () => next()
        vid.addEventListener('ended', onEnd)
        return () => vid.removeEventListener('ended', onEnd)
      }
      return
    }
   

    intervalRef.current = window.setInterval(next, 8000)
    return () => {
      if (intervalRef.current !== null) clearInterval(intervalRef.current)
    }
  }, [index, current.type])

  return (
    <div className="relative w-full h-80 md:h-[400px] overflow-hidden rounded-lg bg-black group">
      {/* IMAGE */}
      {current.type === 'image' && (
        <img src={current.src} className="w-full h-full object-contain bg-black" />
      )}

      {/* VIDEO */}
      {current.type === 'video' && (
        <video
          ref={videoRef}
          src={current.src}
          className="w-full h-full object-contain bg-black"
          muted
          playsInline
          controls
          autoPlay
        />
      )}
       {/* YOUTUBE VIDEO */}
{current.type === 'youtube' && (
  <iframe
    src={current.src}
    className="w-full h-full object-contain bg-black"
    allow="autoplay; encrypted-media"
    allowFullScreen
  />
)}

      {/* LEFT ARROW */}
      <div
        onClick={prev}
        className="absolute top-1/2 left-2 -translate-y-1/2 
        text-red-500 text-4xl font-bold cursor-pointer 
        opacity-0 group-hover:opacity-100 transition select-none"
      >
        ‹
      </div>

      {/* RIGHT ARROW */}
      <div
        onClick={next}
        className="absolute top-1/2 right-2 -translate-y-1/2 
        text-red-500 text-4xl font-bold cursor-pointer 
        opacity-0 group-hover:opacity-100 transition select-none"
      >
        ›
      </div>

      {/* DOTS */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
        {media.map((_, i) => (
          <div
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full cursor-pointer transition 
              ${i === index ? 'bg-white' : 'bg-white/40'}`}
          />
        ))}
      </div>
    </div>
  )
}

// ---------- PAGE ----------
export default function LilaDancerPage() {
  const media: MediaItem[] = [
    { type: 'image', src: '/dancer/dancer_1.jpg' },
    { type: 'image', src: '/dancer/dancer_2.jpg' },
    { type: 'image', src: '/dancer/dancer_3.jpg' },
    { type: 'image', src: '/dancer/dancer_4.jpg' },
    { type: 'image', src: '/dancer/dancer_5.jpg' },
    { type: 'image', src: '/dancer/dancer_6.jpg' },
    { type: 'image', src: '/dancer/dancer_7.jpg' },
  ]

  // SECOND CAROUSEL -----------------------------------------------------
  const modelMedia: MediaItem[] = [
    { type: 'image', src: '/model/model_1.jpg' },
    { type: 'image', src: '/model/model_2.jpg' },
    { type: 'image', src: '/model/model_3.jpg' },
    { type: 'image', src: '/model/model_4.jpg' },
    { type: 'image', src: '/model/model_5.jpg' },
    { type: 'image', src: '/model/model_6.jpg' },
    { type: 'image', src: '/model/model_7.jpg' },
    { type: 'image', src: '/model/model_8.jpg' },
    { type: 'image', src: '/model/model_9.jpg' },
    { type: 'youtube', src: "https://www.youtube.com/embed/fOO6YJE005s?si=M-56oOtSKma7epn6" },
    { type: 'youtube', src: "https://www.youtube.com/embed/SXMIUa2XGqU?si=LawF7NiahFEQ6uEx" },

  ]

  const companies = [
    "2025 – Jerusalem Opera: Choreographer and dancer for 'La princesse Jaune' by Saint-Saens, directed by Noemi Schlosser (Jerusalem Theater)",
    "2024 – Israeli Opera: Dancer in 'Orpheus ed Euridice', directed by Yehezkel Lazarov",
    "2023 – Israeli Opera: Soloist dancer in 'Aïda' by Verdi (Théâtre Royal de la Monnaie, Bruxelles)",
    "2022 – Batsheva Dance Company: Voiceover for '2019' by Ohad Naharin",
    "2022 – Israeli Opera: Soloist dancer in 'Ariodante' by Handel",
    "2022 – Batsheva Create: Rehearsal director for 'La Battaglia'",
    "2019–2021 – Idan Sharabi and Dancers: Soloist dancer + rehearsal director",
    "2018–2020 – Kolben Dance Company: Soloist dancer (international performances)",
    "2017 – Rehearsal assistant for Pascal Rambert",
    "2016 – Artistic event promoter for Le Flux (Tel Aviv)",
    "2014 – Leo Genevese’s Band: Dancer (New York, USA)",
    "2008 – Éthery Pagava Company: Dancer in 'La légende de Mélusine'",
  ]

  const modelList = [

  "2022 – Model for Shani Benhaim Collection",
  "2021 – Model for Natasha Denona",
  "2021 – Dancer for NectarSleep advertising",
  "2020 – Dancer for SodaStream advertising featuring Randi Zuckerberg",
  "2020 – Model for Yume Art",
  "2016–2020 – Model for BADASM (independent designer)"


  ]

  return (
    <div className="px-6 md:px-16 py-12 text-white max-w-5xl mx-auto">
      
      {/* HERO */}
      <section className="relative w-full flex flex-col justify-start md:justify-center items-center text-center pt-20 md:pt-32">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 sm:mb-6">
          Lilà Rouge
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl mb-6">Dancer, Performer</p>

        <p className="text-base sm:text-lg md:text-xl max-w-3xl">
          Lilà’s career began early, dancing with the Éthery Pagava Company at 16 in Paris. 
          Since then she has performed worldwide and developed her own choreographies. She graduated with a BFA and a National Superior Diploma of the Dancer from the Conservatory.
        </p>
      </section>

      {/* SPACING */}
      <div className="mt-12" />

      {/* FIRST CAROUSEL */}
      <div className="my-12">
        <Carousel media={media} />
      </div>

      {/* SPACING */}
      <div className="mt-12" />

      {/* PROJECTS LIST */}
      <section className="mb-14">
        <h2 className="text-xl font-semibold text-[#bb0000] mb-3">Contemporary Dance Companies</h2>
        <ul className="list-disc list-inside space-y-1 text-base md:text-lg">
          {companies.map((c, i) => (
            <li key={i}>{c}</li>
          ))}
        </ul>
      </section>

      {/* SECOND CAROUSEL SECTION */}
      <section className="mt-20 mb-10">
        <h2 className="text-xl font-semibold text-[#bb0000] mb-4">
          Model & Commercial
        </h2>

        <Carousel media={modelMedia} />
      </section>

{/* SPACING ABOVE MODEL LIST */}
<div className="mt-12"></div>

{/* MODEL LIST */}
<section className="mb-14">
  <ul className="list-disc list-inside space-y-1 text-base md:text-lg">
    {modelList.map((m, i) => (
      <li key={i}>{m}</li>
    ))}
  </ul>
</section>


      {/* NAVIGATION */}
      <div className="mt-8 flex justify-between items-center">
        <Link 
          href="/art" 
          className="text-[#bb0000] hover:text-red-600 text-xl md:text-2xl font-semibold"
        >
          ← Back to choreographies
        </Link>

        <Link href="/contact">
          <button className="px-6 py-3 bg-red-600 hover:bg-red-700 rounded-md font-semibold text-lg md:text-xl transition">
            Contact Lilà
          </button>
        </Link>
      </div>

    </div>
  )
}
