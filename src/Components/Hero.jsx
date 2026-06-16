function Hero() {
  return (
    <section className="text-center px-6 py-20 bg-gradient-to-r from-pink-100 via-blue-100 to-green-10">

      <div>
        <span className="inline-block bg-orange-100 px-8 py-3 rounded-full text-lg font-medium">First AI Enablement-as-a-Service (AEaaS) Platform</span>
      </div>

      <h1 className="text-7xl font-bold mt-12">
        <span className="bg-gradient-to-r from-red-500 via-purple-500 to-sky-500 bg-clip-text text-transparent">WayDone AI</span>
        <span className="text-slate-900">{" "} - IntelliMesh</span>
      </h1>

      <h2 className="text-5xl font-semibold mt-8 text-slate-900">An Intelligent System Orchestration Layer</h2>

      <p className="text-2xl text-slate-600 mt-8">Transform your existing software into an AI-driven platform<strong> in days, not months</strong></p>

      <div className="flex justify-center gap-5 mt-12">
        <button className="border-2 border-sky-400 text-sky-500 px-10 py-4 rounded-full text-xl font-semibold hover:bg-sky-500 hover:text-white transition-all duration-300">Contact Us</button>
        <button className="bg-green-500 hover:bg-green-600 px-10 py-4 rounded-full text-white text-xl font-semibold transition-all duration-300">Book a Demo →</button>
      </div>
    </section>
  );
}

export default Hero;