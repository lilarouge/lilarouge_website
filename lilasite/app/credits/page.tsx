'use client'

import Image from 'next/image'
import Link from 'next/link'

export default function CreditsPage() {
  const creditImage = '/credits/credits_HP.jpg'

  return (
    <div className="px-6 md:px-16 py-12 text-white max-w-5xl mx-auto">

      {/* HERO */}
      <section className="relative w-full flex flex-col justify-center items-center text-center pt-20 md:pt-32 mb-12">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6">
          Credits
        </h1>

        <h2 className="text-lg sm:text-xl md:text-2xl max-w-3xl leading-relaxed text-white">
          Because we never create alone, here is a list of all the people 
          who appear on this website: collaborators, artistic partners, and 
          the wonderful community that holds and inspires this work.
        </h2>
      </section>

      {/* IMAGE */}
      <div className="w-full flex justify-center mb-12">
        <div className="relative w-full max-w-3xl rounded-lg overflow-hidden">
          <Image 
            src={creditImage}
            alt="Credits Community"
            width={1200}
            height={800}
            className="object-cover w-full h-auto"
          />
        </div>
      </div>

      {/* LIST OF COLLABORATORS */}
      <section className="mb-20 pt-16 space-y-10">

        {/* DANCERS */}
        <div>
          <h3 className="text-2xl font-semibold mb-3 text-red-500">Dancers</h3>
          <ul className="space-y-1 text-lg">
            <li>
              •{' '}
              <a 
                href="https://www.instagram.com/gianninot?igsh=MXZ1NG96YXEwdWZ1dw==" 
                target="_blank" 
                className="text-red-400 hover:text-red-300 underline"
              >
                Gianni Notarnicola
              </a>
            </li>
            <li>
              •{' '}
              <a 
                href="https://www.instagram.com/billybarry?igsh=cXNoa2xhNjNqMDho" 
                target="_blank" 
                className="text-red-400 hover:text-red-300 underline"
              >
                Billy Barry
              </a>
            </li>
            <li>
              •{' '}
              <a 
                href="https://www.instagram.com/__charlottebossu__?igsh=dTV3NjlqbjJiMnAx" 
                target="_blank" 
                className="text-red-400 hover:text-red-300 underline"
              >
                Charlotte Bossu
              </a>
            </li>
             <li>
              •{' '}
              <a 
                href="https://www.instagram.com/soniuchaaa?igsh=eWM3bGs0bWY0MnJ4" 
                target="_blank" 
                className="text-red-400 hover:text-red-300 underline"
              >
                Sonia Zvolska
              </a>
            </li>
                       <li>
              •{' '}
              <a 
                href="https://www.instagram.com/grish.__?igsh=cXNhNnB1emhzZHYz" 
                target="_blank" 
                className="text-red-400 hover:text-red-300 underline"
              >
                Grisha Lev
              </a>
            </li>
                       <li>
              •{' '}
              <a 
                href="https://www.instagram.com/yalla_b00tz?igsh=cTR4OXAzajU4dmY1" 
                target="_blank" 
                className="text-red-400 hover:text-red-300 underline"
              >
                Ori Isharar
              </a>
            </li>
                       <li>
              •{' '}
              <a 
                href="https://www.instagram.com/inbartanzer?igsh=MWZ6c3dneGY2b2I1cw==" 
                target="_blank" 
                className="text-red-400 hover:text-red-300 underline"
              >
                Inbar Tanzer
              </a>
            </li>
                                  <li>
              •{' '}
              <a 
                href="https://www.instagram.com/la_ive______?igsh=N2hldWpwcnN3ZTZn" 
                target="_blank" 
                className="text-red-400 hover:text-red-300 underline"
              >
                Ivelisse Gonzalez
              </a>
            </li>
       
                       <li>
              •{' '}
              <a 
                href="https://www.instagram.com/" 
                target="_blank" 
                className="text-red-400 hover:text-red-300 underline"
              >
                Yohan Zeitoun
              </a>
            </li>
                       <li>
              •{' '}
              <a 
                href="https://www.instagram.com/caro.loiseau5?igsh=MWZwZjV5eWVnbjNzaw==" 
                target="_blank" 
                className="text-red-400 hover:text-red-300 underline"
              >
                Caroline Loiseau
              </a>
            </li>
                       <li>
              •{' '}
              <a 
                href="https://www.instagram.com/stev_b?igsh=NGpoYzA2a3I4bnFo" 
                target="_blank" 
                className="text-red-400 hover:text-red-300 underline"
              >
                Steven Bruneau
              </a>
            </li>
          </ul>
        </div>

        {/* MUSICIANS */}
        <div>
          <h3 className="text-2xl font-semibold mb-3 text-red-500">Musicians</h3>
          <ul className="space-y-1 text-lg">
            <li>
              •{' '}
              <a 
                href="https://www.instagram.com/" 
                target="_blank" 
                className="text-red-400 hover:text-red-300 underline"
              >
                Stéphane Rougier
              </a>
            </li>
            <li>
              •{' '}
              <a 
                href="https://www.instagram.com/pablohitstuff?igsh=N2NzMnB0b3kzMDdv" 
                target="_blank" 
                className="text-red-400 hover:text-red-300 underline"
              >
                Pablo Odras
              </a>
            </li>
            <li>
              •{' '}
              <a 
                href="https://www.instagram.com/billybarry?igsh=cXNoa2xhNjNqMDho" 
                target="_blank" 
                className="text-red-400 hover:text-red-300 underline"
              >
                Nicolas Rugolino
              </a>
            </li>
            <li>
              •{' '}
              <a 
                href="https://www.instagram.com/__charlottebossu__?igsh=dTV3NjlqbjJiMnAx" 
                target="_blank" 
                className="text-red-400 hover:text-red-300 underline"
              >
                Alessando Raeli
              </a>
            </li>
          </ul>
        </div>

        {/* PHOTOGRAPHERS */}
        <div>
          <h3 className="text-2xl font-semibold mb-3 text-red-500">Photographers</h3>
          <ul className="space-y-1 text-lg">
            <li>
              •{' '}
              <a 
                href="https://www.instagram.com/anais__mann?igsh=MXMwZDJkcGV1MzVpdw==" 
                target="_blank" 
                className="text-red-400 hover:text-red-300 underline"
              >
                Anaïs Mann
              </a>
            </li>
                       <li>
              •{' '}
              <a 
                href="hhttps://www.instagram.com/omerfrydman?igsh=MWo3bDJsa2tyd3VueA==" 
                target="_blank" 
                className="text-red-400 hover:text-red-300 underline"
              >
                Omer Frydman
              </a>
            </li>
             <li>
              •{' '}
              <a 
                href="https://www.instagram.com/sandro.zef?igsh=MXI5ZG9jbDNnNHZlNQ==" 
                target="_blank" 
                className="text-red-400 hover:text-red-300 underline"
              >
                Sandro Zef
              </a>
            </li>
                         <li>
              •{' '}
              <a 
                href="https://www.instagram.com/nothingspersonall?igsh=NGQ1dmhzd2t4YnZp" 
                target="_blank" 
                className="text-red-400 hover:text-red-300 underline"
              >
                Matan Rafael
              </a>
            </li>
                       <li>
              •{' '}
              <a 
                href="https://www.instagram.com/dan_ben_ari_photographer?igsh=MnY5a2tzZHY2aGxx" 
                target="_blank" 
                className="text-red-400 hover:text-red-300 underline"
              >
                Dan Ben Ari
              </a>
            </li>
                                   <li>
              •{' '}
              <a 
                href="https://www.instagram.com/yochiblu?igsh=bjduanVxd3J4dG1u" 
                target="_blank" 
                className="text-red-400 hover:text-red-300 underline"
              >
                Yochi Bluestein
              </a>
            </li>
                                               <li>
              •{' '}
              <a 
                href="https://www.instagram.com/yair_salman?igsh=MTJsZHR1dzRxa2E4ZA==" 
                target="_blank" 
                className="text-red-400 hover:text-red-300 underline"
              >
                Yair Salman
              </a>
            </li>
          </ul>
        </div>

        {/* FILMMAKERS */}
        <div>
          <h3 className="text-2xl font-semibold mb-3 text-red-500">Filmmakers</h3>
          <ul className="space-y-1 text-lg">
            <li>
              •{' '}
              <a 
                href="https://www.instagram.com/anais__mann?igsh=MXMwZDJkcGV1MzVpdw==" 
                target="_blank" 
                className="text-red-400 hover:text-red-300 underline"
              >
                Anaïs Mann
              </a>
            </li>
                         <li>
              •{' '}
              <a 
                href="https://www.instagram.com/sandro.zef?igsh=MXI5ZG9jbDNnNHZlNQ==" 
                target="_blank" 
                className="text-red-400 hover:text-red-300 underline"
              >
                Sandro Zef
              </a>
            </li>
          </ul>
        </div>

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
