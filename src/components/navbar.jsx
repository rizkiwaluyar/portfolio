export default function Navbar() {
  return (
    <header className="bg-slate-800 fixed top-0 left-0 w-full z-50 transition-all duration-300">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4 text-white">
        <h1 className="font-bold text-lg">RIZKI W.</h1>

        {/* links */}
        <div className="flex items-center gap-6">
          <a className="text-bold">Works</a>
          <a className="text-bold">About</a>
          <a className="text-bold">Contact</a>

          <button className="px-3 py-2 rounded-3xl bg-blue-500">
            View My Work
          </button>
        </div>
      </nav>
      <div className="h-px bg-linear-to-r from-transparent via-blue-500/30 to-transparent"></div>
    </header>
  );
}
