import informationImage from "../assets/images/information-center.png";

const tabs = [
  "Information Center",
  "Insight Studio",
  "Report Craft",
  "Commercial Hub",
  "Smart Virtual Agent",
  "Appointment Booking",
];

function InformationCenter() {
  return (
    <section className="bg-[#F5F5F5] py-14 sm:py-20 px-4 overflow-hidden">
      <div className="text-center mb-10 sm:mb-14">
        <h1 className="text-3xl sm:text-5xl font-bold leading-tight text-black max-w-4xl mx-auto">
          Features Overview: <span className="bg-gradient-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent">WayDone AI</span> at Work
        </h1>
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-[260px_1fr] gap-6">

        <div className="overflow-x-auto lg:overflow-visible">
          <div className="flex lg:flex-col gap-3 min-w-max lg:min-w-0">
            {tabs.map((tab, index) => (
              <button key={tab} className={`whitespace-nowrap px-5 py-3 rounded-2xl text-sm font-medium transition ${index === 0 ? "bg-indigo-500 text-white shadow-md" : "bg-white text-gray-500 hover:bg-gray-100 hover:text-black"}`}>{tab}</button>
            ))}
          </div>
        </div>

        <div className="bg-indigo-50 rounded-[28px] p-5 sm:p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="inline-block border border-indigo-400 text-indigo-600 px-4 py-2 rounded-full text-xs sm:text-sm font-medium">
                Your Unified AI Knowledge Hub
              </span>

              <h2 className="mt-5 text-3xl sm:text-5xl font-bold leading-tight text-black">
                Information Center
              </h2>

              <p className="mt-5 text-[15px] sm:text-lg leading-relaxed text-gray-700">
                WayDone.AI Information Center unifies <span className="font-semibold">documents, FAQs,</span> and{" "}
                <span className="font-semibold">live data</span> into one searchable intelligence hub. Instantly
                access <span className="font-semibold">verified answers and policies</span> with real-time
                contextual insights.
              </p>

              <button className="mt-7 w-full sm:w-auto bg-green-500 hover:bg-green-600 text-white px-7 py-4 rounded-full font-semibold text-sm sm:text-base shadow-lg flex items-center justify-center gap-3 transition">Book a Demo
                <span className="bg-white text-green-500 w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold">
                  →
                </span>
              </button>
            </div>

            <div className="flex justify-center lg:justify-end">
              <img src={informationImage} alt="Information Center" className="w-full max-w-[520px] object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.1)] hover:scale-105 transition duration-500"/>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default InformationCenter;