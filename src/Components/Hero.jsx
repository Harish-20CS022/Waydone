function Hero() {
  return (
    <section className="relative overflow-hidden px-4 sm:px-6 py-20 md:py-28 bg-[#0B0B12]">
      <div className="absolute inset-0">
        <div className="absolute top-[-120px] left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-indigo-700/20 blur-3xl rounded-full animate-floatSlow" />
        <div className="absolute top-[20%] left-[-120px] w-[400px] h-[400px] bg-violet-700/20 blur-3xl rounded-full animate-floatSlow [animation-delay:2s]" />
        <div className="absolute bottom-0 right-[-100px] w-[450px] h-[450px] bg-fuchsia-700/15 blur-3xl rounded-full animate-floatSlow [animation-delay:4s]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="relative max-w-4xl mx-auto text-center">
        <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 backdrop-blur-md px-4 py-2 text-xs sm:text-sm font-medium text-indigo-300 shadow-sm animate-popUp">
          First AI Enablement-as-a-Service Platform
        </span>

        <h1 className="mt-8 text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-white animate-popUp [animation-delay:150ms]">
          WayDone AI{" "}
          <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
            IntelliMesh
          </span>
        </h1>

        <p className="mt-6 text-lg sm:text-xl md:text-2xl font-medium text-slate-200 animate-popUp [animation-delay:300ms]">
          Intelligent System Orchestration Layer
        </p>

        <p className="mt-5 max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-slate-400 leading-relaxed animate-popUp [animation-delay:450ms]">
          Transform your existing software into an AI-driven platform in{" "}
          <span className="font-semibold text-slate-200">days, not months.</span>
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-popUp [animation-delay:600ms]">
          <button className="w-full sm:w-auto bg-indigo-500 hover:bg-indigo-400 text-white px-7 py-3 rounded-full font-medium shadow-lg transition-all duration-300 hover:scale-105 hover:-translate-y-1 active:scale-95">Book a Demo</button>
          <button className="w-full sm:w-auto border border-white/15 hover:border-indigo-300/50 hover:text-indigo-300 text-slate-200 px-7 py-3 rounded-full font-medium bg-white/5 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:-translate-y-1 active:scale-95">Contact Us</button>
        </div>
      </div>
    </section>
  );
}

export default Hero;