import demo from "../assets/images/demo.png"

function Demo() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="bg-gradient-to-r from-blue-50 via-white to-green-50 rounded-3xl overflow-hidden">

        <div className="grid lg:grid-cols-2 items-center gap-10 p-10">
          <div>
            <h2 className="text-5xl font-bold text-slate-900 leading-tight">Turn Your Product into an AI-Powered Experience in Just 30 Days</h2>
            <p className="mt-8 text-xl text-gray-600 leading-relaxed">WayDone AI plugs into your existing database and APIs to add AI chat, automation, and insights without code rewrites or hiring an AI team.</p>
            <button className="mt-10 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full text-xl font-semibold flex items-center gap-4 shadow-lg">Book a Demo<span className="bg-white text-green-500 w-12 h-12 rounded-full flex items-center justify-center text-2xl">→</span></button>
          </div>

          <div className="flex justify-center">
            <img src={demo} alt="Demo" className="w-full max-w-2xl object-contain" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Demo;