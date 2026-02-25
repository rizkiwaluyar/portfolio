export default function Portfolio() {
  return (
    <section className="bg-slate-800 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div>
            <p className="text-blue-500 text-md font-bold mb-5">PORTFOLIO</p>
            <h2 className="text-white text-3xl font-bold mb-2 md:text-4xl">
              Selected Works
            </h2>
          </div>
          <p className="text-slate-400 max-w-md mb-4 md:max-w-lg">
            A curation of my best work across mobile apps, complex SaaS
            platforms, and brand identities.
          </p>
        </div>
        {/* parent card */}
        <div className="pt-4 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* cards */}
          <div>
            <div className="group overflow-hidden rounded-2xl">
              <img
                src="src/assets/1.jpg"
                className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
              ></img>
            </div>
            {/* CONTENT */}
            <div className="pt-4">
              <p className="text-blue-500 font-bold">UI/UX Design</p>
              <h3 className="text-white text-xl font-bold">
                Project Alpha: Analytics Pro
              </h3>
            </div>
          </div>

          <div>
            <div className="group overflow-hidden rounded-2xl">
              <img
                src="src/assets/2.jpg"
                className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
              ></img>
            </div>
            {/* CONTENT */}
            <div className="pt-4">
              <p className="text-blue-500 font-bold">UI/UX Design</p>
              <h3 className="text-white text-xl font-bold">
                Project Alpha: Analytics Pro
              </h3>
            </div>
          </div>

          <div>
            <div className="group overflow-hidden rounded-2xl">
              <img
                src="src/assets/3.jpg"
                className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
              ></img>
            </div>
            {/* CONTENT */}
            <div className="pt-4">
              <p className="text-blue-500 font-bold">UI/UX Design</p>
              <h3 className="text-white text-xl font-bold">
                Project Alpha: Analytics Pro
              </h3>
            </div>
          </div>
        </div>
        <div className="flex justify-center mt-8">
          <a
            href="#"
            className="font-semibold text-white hover:text-blue-400 transition mb-5"
          >
            View All Projects
          </a>
        </div>
      </div>
    </section>
  );
}
