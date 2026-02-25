export default function Hero() {
  return (
    <section className="bg-slate-800 min-h-screen py-7">
      <div className="max-w-6xl mx-auto pt-28 pb-7 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div>
          <span className="mb-10 px-4 py-1 text-sm rounded-full bg-blue-700 border border-blue-400">
            Available for new projects
          </span>

          <h1 className="mb-5 mt-5 text-white font-bold text-3xl max-w-xl md:text-6xl">
            Hi, I am <span className="text-blue-500">Rizki,</span> a Fullstack
            Developer
          </h1>
          <p className="text-slate-400 max-w-md">
            Crafting immersive digital experiences through clean code and
            thoughtful design. I focus on building high-impact products that
            solve real-world problems.
          </p>

          {/* button */}
          <div className="mt-10 flex flex-col gap-4 w-full sm:flex-row">
            <button className="text-white w-full sm:w-auto px-6 py-3  bg-blue-500 rounded-xl font-semibold shadow-lg hover:scale-[1.02] transition">
              View My Work
            </button>

            <button className="text-white w-full sm:w-auto px-6 py-3 bg-white/10 backdrop-blur border border-white/20 rounded-xl font-semibold hover:bg-white/20 transition">
              Contact Me
            </button>
          </div>

          <div className="mt-5 gap-3 grid grid-cols-3 max-w-md text-center">
            <div>
              <h4 className="text-2xl text-white font-bold">50+</h4>
              <p className="text-slate-400 text-xs">Projects Done</p>
            </div>
            <div>
              <h4 className="text-2xl text-white font-bold">12</h4>
              <p className="text-slate-400 text-xs">Design Awards</p>
            </div>
            <div>
              <h4 className="text-2xl text-white font-bold">6</h4>
              <p className="text-slate-400 text-xs">Years Exp</p>
            </div>
          </div>
        </div>

        {/* right section */}
        <div className="relative overflow-hidden">
          <img
            src="src/assets/hero.jpg"
            className="w-full max-w-md lg:max-w-lg xl:max-w-xl mt-5 rounded-2xl"
          ></img>

          {/* CONTENT */}
          <div className="absolute bottom-6 left-6 ">
            <p className="text-white/80 text-md">Latest Creation</p>
            <h4 className="text-white font-bold">Nova Fintech Dashboard</h4>
          </div>
        </div>
      </div>
    </section>
  );
}
