'use client'

import Link from "next/link"

export default function MetaTitleToolPage() {
  return (
    <div className="space-y-16 px-4 md:px-16 pt-20 md:pt-32 text-white">
      
      {/* TITLE + SUBTITLE */}
      <section className="space-y-4">
        <h1 className="text-4xl md:text-5xl font-extrabold">
          MetaTitle Tool
        </h1>

        <p className="text-lg md:text-xl text-gray-300">
          Built with: <span className="text-red-500 font-semibold">Python | Google Search Console API | OpenAI API | LLM | Vector Embeddings | Cosine similarity</span>
        </p>
      </section>

{/* VIDEO */}
<div className="w-full max-w-6xl h-auto bg-black rounded-lg">
  <video
    autoPlay
    loop
    muted
    playsInline
    className="w-full h-full object-contain rounded-lg bg-black"
  >
    <source src="/tech/metatitle_demo.mp4" type="video/mp4" />
  </video>
</div>


     {/* DESCRIPTION */}
<section className="max-w-3xl space-y-6 text-base md:text-lg leading-relaxed text-center">
  <p className="whitespace-pre-line">
    {`The MetaTitle Tool is a high-throughput meta title optimization system that operates entirely in vector space. For each URL, the pipeline:

• Scrapes the page content and retrieves the URL’s highest-impact query from the Google Search Console API, using multi-parameter filtering (CTR, impressions, position, and relevance).

• Generates semantic embeddings for:
  – the page content
  – the existing <title> tag
  – the top GSC query

These embeddings are used to compute the semantic centroid and evaluate alignment between content and metadata.

Because modern search engines rank pages using vector similarity rather than keyword matching, the system effectively interfaces with Google’s ranking logic by “speaking” in vectors.

The tool then executes a generative candidate-selection loop:
  – OpenAI produces a batch of candidate meta titles
  – Each candidate is embedded
  – Cosine similarity is computed between each candidate vector and the content vector
  – The candidate with the highest semantic alignment is selected as the optimized meta title

The workflow is built to run at scale, enabling bulk optimization of large URL sets with deterministic vector-based scoring rather than heuristic keyword methods.

The result is a fully automated, semantically grounded meta title generator that maximizes alignment with search intent and search-engine vector semantics.`}
  </p>

  <p>
    This project was built to help content creators and developers save time while
    improving website visibility. The engine uses vector embeddings to identify
    core themes from raw text, rewrite titles based on search intent, and ensure
    proper length, clarity, and keyword balance.
  </p>
</section>


 {/* BUTTONS */}
<div className="flex flex-col items-start space-y-4 pt-4">

  <Link
    href="https://github.com/lilarouge/SEO-optimization-meta-title"
    target="_blank"
  >
    <button className="px-7 py-3.5 bg-red-600 hover:bg-red-700 rounded-md font-semibold text-lg transition">
      View Code on GitHub
    </button>
  </Link>

  <Link
    href="/tech"
    className="group inline-flex items-center space-x-2 cursor-pointer"
  >
    <span className="text-3xl font-bold text-[#bb0000] group-hover:text-red-600 transition">
      ←
    </span>
    <span className="text-[#bb0000] text-lg md:text-xl font-semibold group-hover:text-red-600 transition">
      Back to projects
    </span>
  </Link>

</div>



    </div>
  )
}
