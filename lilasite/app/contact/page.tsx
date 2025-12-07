'use client'

import { useRef, useEffect } from 'react'
import Link from 'next/link'

export default function ContactPage() {
  const videoSrc = '/contact/contact_HP.mov' // replace with your video path
  const videoRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    const vid = videoRef.current
    if (!vid) return

    const onTimeUpdate = () => {
      if (vid.currentTime >= 60) {  // 60 seconds
        vid.currentTime = 0
        vid.play()
      }
    }

    vid.addEventListener('timeupdate', onTimeUpdate)
    return () => {
      vid.removeEventListener('timeupdate', onTimeUpdate)
    }
  }, [])

  return (
    <div className="px-6 md:px-16 py-12 text-white max-w-5xl mx-auto">

      {/* HERO */}
      <section className="relative w-full flex flex-col justify-center items-center text-center pt-20 md:pt-32 mb-12">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 text-white">
          Get in touch
        </h1>

        <h2 className="text-lg sm:text-xl md:text-2xl text-white max-w-2xl mb-6">
          Wanna hear more about some projects? Or up for a collaboration?
        </h2>

        {/* VIDEO UNDER H2 */}
        <div className="relative w-full max-w-2xl h-60 md:h-80 mb-6 rounded-lg overflow-hidden">
          <video
            ref={videoRef}
            src={videoSrc}
            className="w-full h-full object-cover"
            muted
            autoPlay
            playsInline
          />
          <div className="absolute top-0 left-0 w-full h-full bg-black/40"></div>
        </div>

        <p className="text-base md:text-lg text-white max-w-2xl">
          Leave your details and message below, I’ll get back to you.
        </p>
      </section>

      {/* CONTACT FORM */}
      <section className="mb-20 w-full flex justify-center">
        <form
          action="https://formspree.io/f/mrbnlyqy"
          method="POST"
          className="flex flex-col gap-6 w-full max-w-xl 
                     
                     bg-black/30 backdrop-blur-sm"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            className="px-4 py-3 rounded-md bg-black border border-gray-700 
                       text-white placeholder-red-500 focus:outline-none 
                       focus:border-red-500"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            className="px-4 py-3 rounded-md bg-black border border-gray-700 
                       text-white placeholder-red-500 focus:outline-none 
                       focus:border-red-500"
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows={6}
            className="px-4 py-3 rounded-md bg-black border border-gray-700 
                       text-white placeholder-red-500 focus:outline-none 
                       focus:border-red-500"
            required
          ></textarea>

          <div className="flex justify-center">
            <button
              type="submit"
              className="px-6 py-3 bg-red-600 hover:bg-red-700 
                         rounded-md font-semibold text-base md:text-lg transition w-auto"
            >
              Send Message
            </button>
          </div>
        </form>
      </section>

      {/* NAVIGATION */}
      <div className="mt-8 flex justify-between items-center">
        <Link 
          href="/" 
          className="text-[#bb0000] hover:text-red-600 text-xl md:text-2xl font-semibold"
        >
          ← Home
        </Link>

        <Link 
          href="/about" 
          className="text-[#bb0000] hover:text-red-600 text-xl md:text-2xl font-semibold"
        >
          About Lilà →
        </Link>
      </div>

    </div>
  )
}
