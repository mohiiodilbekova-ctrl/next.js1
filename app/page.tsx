export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-black to-zinc-900 text-white">
      
      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-cyan-400">
          Mohida.dev
        </h1>

        <div className="flex gap-6">
          <a href="#about" className="hover:text-cyan-400">
            About
          </a>

          <a href="#projects" className="hover:text-cyan-400">
            Projects
          </a>

          <a href="#contact" className="hover:text-cyan-400">
            Contact
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center h-[80vh] px-6">
        
        <h2 className="text-6xl font-bold mb-5">
          Full Stack
          <span className="text-cyan-400">
            {" "}Developer
          </span>
        </h2>

        <p className="text-zinc-400 max-w-xl text-lg">
          Zamonaviy va tez ishlaydigan web saytlar yarataman.
          Next.js, React, Tailwind CSS va Node.js bilan
          professional loyihalar qilaman.
        </p>

        <button className="mt-8 bg-cyan-500 px-8 py-3 rounded-full hover:bg-cyan-600 duration-300">
          Boglanish
        </button>

      </section>

      {/* About */}
      <section
        id="about"
        className="max-w-5xl mx-auto py-24 px-6"
      >
        <h3 className="text-4xl font-bold mb-8 text-cyan-400">
          Men haqimda
        </h3>

        <p className="text-zinc-400 leading-8">
          Men zamonaviy frontend va backend texnologiyalar
          bilan ishlovchi dasturchiman.
          Responsive, tez va chiroyli web ilovalar yarataman.
        </p>
      </section>

      {/* Projects */}
      <section
        id="projects"
        className="max-w-6xl mx-auto py-24 px-6"
      >
        <h3 className="text-4xl font-bold mb-10 text-cyan-400">
          Loyihalar
        </h3>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-zinc-800 p-6 rounded-2xl">
            <h4 className="text-2xl font-bold">
              E-commerce
            </h4>

            <p className="text-zinc-400 mt-3">
              Online dokon web ilovasi.
            </p>
          </div>

          <div className="bg-zinc-800 p-6 rounded-2xl">
            <h4 className="text-2xl font-bold">
              Dashboard
            </h4>

            <p className="text-zinc-400 mt-3">
              Admin panel boshqaruv tizimi.
            </p>
          </div>

          <div className="bg-zinc-800 p-6 rounded-2xl">
            <h4 className="text-2xl font-bold">
              Blog Platform
            </h4>

            <p className="text-zinc-400 mt-3">
              Zamonaviy blog sayti.
            </p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer
        id="contact"
        className="border-t border-zinc-800 py-8 text-center text-zinc-500"
      >
        © 2026 Mahida.dev | Next.js + Tailwind CSS
      </footer>

    </main>
  );
}