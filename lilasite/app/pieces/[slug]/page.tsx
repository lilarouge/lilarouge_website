'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'
import pieces from '@/data/piecesData'

export default function PiecePage() {
  const { slug } = useParams() as { slug: string }
  const piece = pieces.find(p => p.slug === slug)

  const [index, setIndex] = useState(0)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const intervalRef = useRef<number | null>(null)

  if (!piece) {
    return (
      <div className="text-white text-center py-20">
        Piece not found
      </div>
    )
  }

  const next = () => setIndex(i => (i + 1) % piece.media.length)
  const prev = () => setIndex(i => (i - 1 + piece.media.length) % piece.media.length)

  const current = piece.media[index]

  // ============================
  // AUTOPLAY + VIDEO CONTROL
  // ============================
  useEffect(() => {
    // Clear previous interval
    if (intervalRef.current !== null) clearInterval(intervalRef.current)

    // Handle video
    if (current.type === 'video') {
      const vid = videoRef.current
      if (vid) {
        // SPECIAL RULE:
        // "14-state-of-mind" starts at 0 sec
        // Everything else starts at 3 sec
        vid.currentTime = piece.slug === '14-state-of-mind' ? 0 : 3

        vid.play().catch(() => {})

        const onEnd = () => next()
        vid.addEventListener('ended', onEnd)

        return () => {
          vid.removeEventListener('ended', onEnd)
        }
      }
      return
    }

    // Handle images → auto-advance every 8 sec
    intervalRef.current = window.setInterval(next, 8000)

    return () => {
      if (intervalRef.current !== null) clearInterval(intervalRef.current)
    }
  }, [index, current.type])

  return (
    <div className="px-6 md:px-16 py-12 text-white max-w-5xl mx-auto">

      {/* TITLE */}
      <h1 className="text-4xl md:text-5xl font-bold mb-4 text-[#bb0000]">
        {piece.title}
      </h1>
      <p className="text-lg italic mb-6">{piece.subtitle}</p>

      {/* ===========================
          CAROUSEL
      ============================ */}
      <div className="relative w-full h-80 md:h-[400px] mb-6 overflow-hidden rounded-lg group">

        {/* IMAGE */}
        {current.type === 'image' && (
          <img
            src={current.src}
            alt={piece.title}
            className="w-full h-full object-contain bg-black"
          />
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
            onMouseEnter={() => {
              // Pause carousel when hovering
              if (intervalRef.current !== null) clearInterval(intervalRef.current)
            }}
            onMouseLeave={() => {
              const vid = videoRef.current
              if (!vid) return

              const remaining = vid.duration - vid.currentTime
              if (remaining > 0.3) {
                intervalRef.current = window.setInterval(() => {
                  if (vid.ended) next()
                }, 1000)
              }
            }}
          />
        )}

        {/* LEFT ARROW */}
        <div
          onClick={prev}
          className="absolute top-1/2 left-2 -translate-y-1/2 text-red-600 text-4xl font-bold cursor-pointer opacity-0 group-hover:opacity-100 transition select-none"
        >
          ‹
        </div>

        {/* RIGHT ARROW */}
        <div
          onClick={next}
          className="absolute top-1/2 right-2 -translate-y-1/2 text-red-600 text-4xl font-bold cursor-pointer opacity-0 group-hover:opacity-100 transition select-none"
        >
          ›
        </div>

        {/* DOTS */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
          {piece.media.map((_, i) => (
            <div
              key={i}
              onClick={() => setIndex(i)}
              className={`w-3 h-3 rounded-full cursor-pointer transition ${
                i === index ? 'bg-white' : 'bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>

      {/* ===========================
          TEXT
      ============================ */}
      <p className="text-base md:text-lg leading-relaxed whitespace-pre-line">
        {piece.text}
      </p>

      {/* ===========================
          PERFORMED AT
      ============================ */}
      {piece.performedAt && piece.performedAt.length > 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-[#bb0000] mb-2">
            Performed at
          </h2>
          <ul className="list-disc list-inside space-y-1 text-base md:text-lg">
            {piece.performedAt.map((place, i) => (
              <li key={i}>{place}</li>
            ))}
          </ul>
        </div>
      )}

      {/* ===========================
          CREATION SUPPORTED BY
      ============================ */}
      {piece.supportedBy && piece.supportedBy.length > 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-[#bb0000] mb-2">
            Creation supported by
          </h2>
          <ul className="list-disc list-inside space-y-1 text-base md:text-lg">
            {piece.supportedBy.map((place, i) => (
              <li key={i}>{place}</li>
            ))}
          </ul>
        </div>
      )}

      {/* ===========================
          OPTIONAL COMMENT
      ============================ */}
      {piece.comment && (
        <p className="text-sm md:text-base italic mt-4 opacity-80 whitespace-pre-line">
          {piece.comment}
        </p>
      )}

      {/* NAVIGATION */}
      <div className="mt-8 flex items-center justify-between">
        <Link
          href="/art"
          className="group inline-flex items-center space-x-2 cursor-pointer"
        >
          <span className="text-3xl font-bold text-[#bb0000] group-hover:text-red-600 transition">
            ←
          </span>
          <span className="text-[#bb0000] text-lg md:text-xl font-semibold group-hover:text-red-600 transition">
            All creations
          </span>
        </Link>

        <Link href="/contact">
          <button className="px-5 py-2.5 bg-red-600 hover:bg-red-700 rounded-md font-semibold text-base transition">
            Ask about
          </button>
        </Link>
      </div>

    </div>
  )
}
