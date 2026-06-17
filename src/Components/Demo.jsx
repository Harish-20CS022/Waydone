import demo from "../assets/images/demo.png";

function Demo() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <div className="relative bg-gradient-to-r from-indigo-50 via-white to-violet-50 rounded-[40px] overflow-hidden shadow-lg">
        <div className="grid lg:grid-cols-2 items-center gap-10 p-12">
          <div>
            <h2 className="text-5xl font-bold text-slate-900 leading-tight">Turn Your Product into an AI-Powered Experience in Just 30 Days</h2>
            <p className="mt-8 text-xl text-gray-600 leading-relaxed">
              WayDone AI plugs into your existing database and APIs to add AI chat,
              automation, and insights without code rewrites or hiring an AI team.
            </p>
            <button className="mt-10 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full text-xl font-semibold flex items-center gap-4 shadow-lg transition hover:-translate-y-1">Book a Demo
              <span className="bg-white text-green-500 w-12 h-12 rounded-full flex items-center justify-center text-2xl">
                →
              </span>
            </button>
          </div>

          <div className="flex justify-center relative">
            <div className="relative z-10 hover:scale-[1.02] transition">
              <img src={demo} alt="Demo" className="w-full max-w-2xl object-contain drop-shadow-2xl" />
            </div>
            <div className="absolute w-[300px] h-[300px] bg-green-300 blur-[120px] opacity-30 rounded-full top-10 right-10" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Demo;