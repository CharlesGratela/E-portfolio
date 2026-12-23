function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[radial-gradient(circle_at_top_right,_rgba(14,165,233,0.28),_transparent_28%),linear-gradient(135deg,_#0f172a_0%,_#111827_40%,_#0c4a6e_100%)] px-5 pb-16 pt-28 text-white"
    >
      <div className="absolute inset-0 opacity-60">
        <div className="absolute left-[8%] top-28 h-40 w-40 rounded-full bg-sky-400/20 blur-3xl" />
        <div className="absolute bottom-20 right-[10%] h-56 w-56 rounded-full bg-orange-400/15 blur-3xl" />
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 md:grid-cols-[1.2fr_0.8fr]">
        <div className="text-center md:text-left">
          <span className="inline-flex rounded-full bg-emerald-400/15 px-4 py-1.5 text-sm font-semibold text-emerald-300">
            Available for opportunities
          </span>
          <h1 className="mt-5 font-['Sora'] text-5xl font-extrabold leading-[1.05] tracking-tight lg:text-7xl">
            Charles Gratela
          </h1>
          <p className="mt-4 text-xl font-semibold text-sky-200 md:text-2xl">
            Full-Stack Web Developer in Manila, Philippines
          </p>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-slate-200 md:mx-0">
            I build and maintain web applications with Laravel, Vue.js, ASP.NET, and React. At Simplevia Technologies, I work on accounting and financial systems, and I have a background in data intelligence and web scraping.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
            <a href="#projects" className="btn btn-primary">
              Explore Projects
            </a>
            <a href="#contact" className="btn btn-secondary">
              Let&apos;s Connect
            </a>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="relative w-full max-w-sm">
            <div className="absolute inset-0 rounded-[32px] bg-gradient-to-br from-sky-400/30 via-transparent to-orange-300/20 blur-2xl" />
            <div className="relative rounded-[32px] border border-white/10 bg-white/8 p-3 shadow-2xl shadow-slate-950/30">
              <img
                src="/images/projects/image.jpg"
                alt="Charles Gratela"
                className="aspect-square w-full rounded-[22px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
