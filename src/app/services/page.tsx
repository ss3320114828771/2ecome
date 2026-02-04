export default function Services() {
  const services = ["Web Design", "App Dev", "SEO", "Cloud"];
  return (
    <div className="py-10">
      <h2 className="text-3xl font-bold mb-8 text-center">Our Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {services.map((service) => (
          <div key={service} className="p-8 bg-white rounded-4xl shadow-sm border border-slate-100 hover:border-blue-400 transition-colors group">
            <div className="w-12 h-12 bg-blue-100 rounded-xl mb-4 group-hover:rotate-12 transition-transform"></div>
            <h3 className="text-xl font-bold mb-2">{service}</h3>
            <p className="text-slate-500 mb-4">High quality solutions for your business needs.</p>
            <button className="text-blue-600 font-semibold group-hover:underline">Learn More &rarr;</button>
          </div>
        ))}
      </div>
    </div>
  );
}