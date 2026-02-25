export default function Contact() {
  return (
    <section className="bg-slate-800 px-5 py-20">
      <div className="bg-linear-to-br from-slate-900 via-slate-800 to-slate-950 text-center rounded-2xl p-10 max-w-4xl mx-auto">
        <div>
          <h2 className="text-white text-3xl font-bold mb-4 md:text-4xl">
            Let's build something
            <span className="text-blue-500"> together</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto mb-6 md:text-lg md:max-w-4xl">
            I'm currently available for freelance opportunities and full-time
            roles. If you have an exciting project or just want to say hi, my
            inbox is always open.
          </p>
          {/* button */}
          <div className="flex flex-col md:flex-row gap-6 justify-center ">
            <button className="bg-blue-500 text-white px-8 py-6 rounded-2xl font-semibold hover:bg-blue-700 transition">
              Get In Touch
            </button>
            <button className="text-white px-8 py-6 bg-white/10 backdrop-blur border border-white/20 rounded-xl font-semibold hover:bg-white/20 transition">
              hello@rizkidesign
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
