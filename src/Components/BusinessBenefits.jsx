import icon1 from "../assets/images/icon1.png";
import icon2 from "../assets/images/icon2.png";
import icon3 from "../assets/images/icon3.png";
import icon4 from "../assets/images/icon4.png";
import icon5 from "../assets/images/icon5.png";

function BusinessBenefits() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <div className="grid lg:grid-cols-[420px_1fr] gap-14 items-start">

        <div className="sticky top-24">
          <h2 className="text-[70px] font-bold leading-none text-slate-900">Why Businesses</h2>
          <h2 className="text-[70px] font-bold leading-none text-slate-900 mb-4">Choose</h2>
          <h2 className="text-[70px] font-bold leading-none bg-gradient-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent">WayDone AI ?</h2>
          <p className="mt-12 text-[22px] leading-relaxed text-gray-600">
            Waydone AI automates tasks, boosts efficiency,
            and scales to give your business a competitive edge.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-[#DDEFD8] rounded-3xl p-6 hover:-translate-y-2 transition-all duration-300 shadow-sm">
            <div className="w-16 h-16 rounded-full bg-green-500 shadow-lg flex items-center justify-center mb-6">
              <img src={icon1} alt="Icon1" className="w-8 h-8 object-contain" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Domain-Specific Models</h3>
            <p className="text-gray-700 text-lg leading-relaxed">Train private AI on your data for relevant, secure insights.</p>
          </div>

          <div className="bg-[#F8D6D9] rounded-3xl p-6 sm:col-span-2 hover:-translate-y-2 transition-all duration-300 shadow-sm">
            <div className="w-16 h-16 rounded-full bg-red-500 shadow-lg flex items-center justify-center mb-6">
              <img src={icon2} alt="Icon2" className="w-8 h-8 object-contain" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Packaged Business Outcomes</h3>
            <p className="text-gray-700 text-lg leading-relaxed">Waydone AI delivers ready-to-use AI that cuts costs and boosts growth.</p>
          </div>

          <div className="bg-[#DCEFFC] rounded-3xl p-6 hover:-translate-y-2 transition-all duration-300 shadow-sm">
            <div className="w-16 h-16 rounded-full bg-sky-500 shadow-lg flex items-center justify-center mb-6">
              <img src={icon3} alt="Icon3" className="w-8 h-8 object-contain" />
            </div>
            <h3 className="text-2xl font-bold mb-4">No-Code AI Deployment</h3>
            <p className="text-gray-700 text-lg leading-relaxed">Build AI agents, dashboards, and automations—no coding needed.</p>
          </div>

          <div className="bg-[#FFF0B8] rounded-3xl p-6 hover:-translate-y-2 transition-all duration-300 shadow-sm">
            <div className="w-16 h-16 rounded-full bg-yellow-500 shadow-lg flex items-center justify-center mb-6">
              <img src={icon4} alt="Icon4" className="w-8 h-8 object-contain" />
            </div>
            <h3 className="text-2xl font-bold mb-4">30-Day AI Adoption</h3>
            <p className="text-gray-700 text-lg leading-relaxed">Launch your AI chatbot or dashboard in 30 days—fast, smart, scalable.</p>
          </div>

          <div className="bg-[#E6DFFB] rounded-3xl p-6 hover:-translate-y-2 transition-all duration-300 shadow-sm">
            <div className="w-16 h-16 rounded-full bg-purple-500 shadow-lg flex items-center justify-center mb-6">
              <img src={icon5} alt="Icon5" className="w-8 h-8 object-contain" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Full Data Ownership</h3>
            <p className="text-gray-700 text-lg leading-relaxed">Deploy on private cloud or on-prem for full data control.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BusinessBenefits;