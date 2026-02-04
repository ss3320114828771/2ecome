export default function Home() {
  return (
    <div className="space-y-12">
      <section className="text-center py-10">
        <h2 className="text-4xl font-black mb-4">Advanced Animated Designs</h2>
        <p className="text-slate-500">Multifunctional UI elements with zero extra packages.</p>
      </section>

      {/* Advanced Button Showcase */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <button className="group relative px-8 py-4 bg-linear-to-r from-purple-600 to-blue-600 text-white rounded-2xl overflow-hidden shadow-lg transition-all hover:shadow-purple-200 active:scale-95">
          <span className="relative z-10 font-bold">Gradient Glow</span>
          <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
        </button>

        <button className="px-8 py-4 bg-rose-500 text-white rounded-full border-b-4 border-rose-800 active:border-b-0 active:translate-y-1 transition-all font-bold">
          public is our mission
        </button>

        <button className="px-8 py-4 border-2 border-slate-900 rounded-xl hover:bg-slate-900 hover:text-white transition-colors duration-500 ease-in-out font-bold">
          service with dignity
        </button>

        <button className="relative px-8 py-4 bg-emerald-500 text-white rounded-2xl font-bold hover:tracking-widest transition-all">
        satisfied costomers
        </button>
      </div>

      {/* Multi-Pic Boxed Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="group relative h-64 bg-slate-200 rounded-3xl overflow-hidden border-4 border-white shadow-xl">
            <div className="absolute inset-0 flex items-center justify-center text-slate-400">
              [Placeholder for Image {i}]
            </div>
            <div className="absolute inset-0 bg-black/40 translate-y-full group-hover:translate-y-0 transition-transform duration-500 flex items-center justify-center">
              <button className="bg-white text-black px-4 py-2 rounded-lg font-bold">View Detail</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}