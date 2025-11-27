'use client'

import Link from 'next/link'

export default function ArtPage() {
  const choreographies = [
    { title: "Balade", subtitle: "Duet, 2016", href: "/pieces/balade", image: "/pieces/balade/balade_HP.jpg" },
    { title: "Aquilone", subtitle: "Duet, 2016", href: "/pieces/aquilone", image: "/pieces/aquilone/aquilone_HP.jpg" },
    { title: "Pagliaccio", subtitle: "Solo, 2017", href: "/pieces/pagliaccio", image: "/pieces/pagliaccio/pagliaccio_HP.jpg" },
    { title: "The Yellow Princess", subtitle: "Opera, 2025", href: "/pieces/yellow-princess", image: "/pieces/yellow-princess/yellow_princess_HP.jpg" },
  ]

  const digitalChoreography = [
    { title: "14 State of Mind", subtitle: "2020", href: "/pieces/14-state-of-mind", image: "/pieces/14state/14state_HP.jpg" },
    { title: "Off Screen", subtitle: "2021", href: "/pieces/off-screen", image: "/pieces/off-screen/off-screen_HP.jpg" },
    { title: "MAP-US", subtitle: "2026", href: "/pieces/map-us", image: "/pieces/MAP-US/MAP-US_HP.jpg" },
  ]

  const collaborations = [
    { title: "Tribus", subtitle: "With live musician, 2015", href: "/pieces/tribus", image: "/pieces/tribus/tribus_HP.jpg" },
    { title: "Yalda", subtitle: "With music & video immersion, 2016", href: "/pieces/yalda", image: "/pieces/yalda/yalda_HP.jpg" },
    { title: "À la recherche de l'essence", subtitle: "With live musician, 2018", href: "/pieces/essence", image: "/pieces/essence/essence_HP.jpg" },
    { title: "Kikayon", subtitle: "With a painter, 2022", href: "/pieces/kikayon", image: "/pieces/kikayon/kikayon_HP.jpg" },
    { title: "ALIVETIME", subtitle: "Co-choreographers, 2023", href: "/pieces/alivetime", image: "/pieces/alivetime/alivetime_HP.jpg" },
  ]

  const dramaturge = [
    { title: "Syncretismus", subtitle: "2023", href: "/pieces/syncretismus", image: "/pieces/syncretismus/syncretismus_HP.jpg" },
  ]

  // FIXED version: columns passed as a CLASS, not a number
  const renderCards = (pieces, gridClass: string) => (
    <div className={`grid ${gridClass} gap-6 md:gap-8 text-center place-items-center`}>
      {pieces.map((piece) => (
        <div
          key={piece.title}
          className="p-4 rounded-xl shadow-lg transition duration-300 bg-black hover:bg-[#1a1a1a] w-full max-w-xs"
        >
          <div className="w-full h-48 mb-4 overflow-hidden rounded-lg">
            <img
              src={piece.image}
              alt={piece.title}
              className="w-full h-full object-cover"
            />
          </div>

          <h3 className="text-xl font-bold mb-2 text-[#bb0000]">{piece.title}</h3>
          <p className="text-sm italic mb-4 text-white">{piece.subtitle}</p>

          <Link href={piece.href}>
            <span className="text-3xl font-bold cursor-pointer text-[#b00]">→</span>
          </Link>
        </div>
      ))}
    </div>
  )

  return (
    <div className="space-y-16 px-4 md:px-16">

      {/* HERO */}
      <section className="relative w-full flex flex-col justify-start md:justify-center items-center text-center pt-20 md:pt-32">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 sm:mb-6 text-white z-10">
          Lilà Rouge
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl text-white max-w-2xl mb-6">
          Dancer, Performer & Choreographer
        </p>

        <div className="w-full max-w-3xl aspect-video relative mb-6">
          <video
            autoPlay loop muted playsInline
            className="w-full h-full object-cover rounded-lg"
          >
            <source src="/video_art_HP.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="max-w-3xl text-white mb-8">
          <p className="text-base md:text-xl mb-4">
            Working at the intersection of artistic creation, technological research, and creative innovation.
          </p>

          <p className="text-sm md:text-base mb-6 leading-relaxed">
            Lilà began her artistic career in 2008, collaborating internationally with established companies and independent choreographers.
            Since 2015, she has developed her own choreographic work, commissioned by theaters, festivals, and opera houses. <br/>
            She won two Awards in 2017 and in 2022 from the 
            <Link 
            href="https://mfjc.org/grantees/fellowship/" 
            target="_blank" 
            className="underline text-red-500 hover:text-red-600 ml-1"
          >MFJC (New York)</Link> for her outstanding choreographical work.
          </p>

          <Link href="/dancer">
            <button className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-md transition">
              Discover Lilà as a Dancer
            </button>
          </Link>
        </div>
      </section>

      {/* PIECES */}
      <section className="space-y-12">

        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#bb0000]">Choreographic Works</h2>
          {renderCards(choreographies, "grid-cols-1 sm:grid-cols-2 md:grid-cols-4")}
        </div>

        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#bb0000]">Digital Choreography</h2>
          {renderCards(digitalChoreography, "grid-cols-1 sm:grid-cols-2 md:grid-cols-3")}
        </div>

        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#bb0000]">Collaborations</h2>
          {renderCards(collaborations, "grid-cols-1 sm:grid-cols-2 md:grid-cols-5")}
        </div>

        {/* FIXED DRAMATURGY — NOT STRETCHED */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#bb0000]">Dramaturgy</h2>
          {renderCards(dramaturge, "grid-cols-1 place-items-center")}
        </div>

      </section>
    </div>
  )
}
