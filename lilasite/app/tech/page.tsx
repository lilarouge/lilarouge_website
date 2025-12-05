'use client'

import Link from 'next/link'

export default function TechPage() {
  const techProjects = [
    {
      title: "Secret Encrypted Chat",
      subtitle: "Private messaging tool built with end-to-end encryption",
      href: "/tech/secret-encrypted-chat",
      image: "/tech/crypted_chat_HP.jpg",
    },
    {
      title: "MetaTitle Tool",
      subtitle: "Automated SEO optimization tool for webpages",
      href: "/tech/metatitle-tool",
      image: "/tech/metatitle_HP.jpg",
    },
    {
      title: "All GitHub Projects",
      subtitle: "Explore all my public code repositories",
      href: "https://github.com/lilarouge",
      image: "/tech/github_HP.jpg",
      external: true,
    },
  ]

  return (
    <div className="space-y-16 px-4 md:px-16">

      {/* HERO */}
      <section className="relative w-full flex flex-col justify-start md:justify-center items-center text-center pt-20 md:pt-32">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 sm:mb-6 text-white z-10">
          Technology
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl text-white max-w-2xl mb-6">
          Teaching, fullstack development, & optimization tool building
        </p>

        <div className="w-full max-w-3xl aspect-video relative mb-6">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover rounded-lg"
          >
            <source src="/tech/video_tech_HP.mp4" type="video/mp4" />
          </video>
        </div>
      </section>

      {/* DESCRIPTION / WHAT I DO */}
      <section className="max-w-4xl mx-auto text-white space-y-6">
        <p className="text-base md:text-lg leading-relaxed">
          As a Python instructor and full-stack developer, I turn complex challenges into elegant digital solutions, including this website, built entirely with React.js and Next.js. I develop original SEO tools powered by advanced technologies such as machine learning, vector embeddings, LLMs, and data science. My teaching focuses on hands-on, project-based learning, empowering students to apply coding and technical concepts in real-world scenarios. At Atera, an IT software company, I automate workflows with Python scripting, blending creativity and efficiency to deliver measurable results.
        </p>

        <p className="text-base md:text-lg leading-relaxed">
          My work focuses on research, experimentation, and applying software to solve creative challenges, combining full-stack development, interactive design, and innovative coding techniques to enhance the creative process.
        </p>

        <div className="mt-8 flex justify-start">
          <Link
            href="/contact"
            className="group inline-flex items-center space-x-2 cursor-pointer"
          >
            <span className="text-[#bb0000] text-lg md:text-xl font-semibold group-hover:text-red-600 transition">
              Ask about tech projects
            </span>
            <span className="text-3xl font-bold text-[#bb0000] group-hover:text-red-600 transition">
              →
            </span>
          </Link>
        </div>
      </section>

      {/* TECH PROJECTS CARDS */}
      <section className="mt-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 text-center place-items-center">
          {techProjects.map((project) => (
            <Link
              key={project.title}
              href={project.href}
              target={project.external ? "_blank" : "_self"}
              className="w-full max-w-xs p-4 rounded-xl shadow-lg transition duration-300 bg-black hover:bg-[#1a1a1a] cursor-pointer block"
            >
              <div className="w-full h-48 mb-4 overflow-hidden rounded-lg">
                {project.image && (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              <h3 className="text-xl font-bold mb-2 text-[#bb0000]">{project.title}</h3>
              <p className="text-sm italic mb-4 text-white">{project.subtitle}</p>

              <span className="text-3xl font-bold text-[#b00]">→</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
