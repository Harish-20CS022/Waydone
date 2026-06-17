import icon1 from "../assets/images/icon1.png";
import icon2 from "../assets/images/icon2.png";
import icon3 from "../assets/images/icon3.png";
import icon4 from "../assets/images/icon4.png";
import icon5 from "../assets/images/icon5.png";

function BusinessBenefits() {
  const benefits = [
    {
      icon: icon1,
      title: "Domain-Specific Models",
      description:
        "Train private AI on your data for relevant, secure insights.",
      bg: "bg-[#DDEFD8]",
      iconBg: "bg-green-500",
    },
    {
      icon: icon2,
      title: "Packaged Business Outcomes",
      description:
        "Waydone AI delivers ready-to-use AI that cuts costs and boosts growth.",
      bg: "bg-[#F8D6D9]",
      iconBg: "bg-red-500",
      span: "sm:col-span-2",
    },
    {
      icon: icon3,
      title: "No-Code AI Deployment",
      description:
        "Build AI agents, dashboards, and automations—no coding needed.",
      bg: "bg-[#DCEFFC]",
      iconBg: "bg-sky-500",
    },
    {
      icon: icon4,
      title: "30-Day AI Adoption",
      description:
        "Launch your AI chatbot or dashboard in 30 days—fast, smart, scalable.",
      bg: "bg-[#FFF0B8]",
      iconBg: "bg-yellow-500",
    },
    {
      icon: icon5,
      title: "Full Data Ownership",
      description:
        "Deploy on private cloud or on-prem for full data control.",
      bg: "bg-[#E6DFFB]",
      iconBg: "bg-purple-500",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-10 lg:gap-14 items-start">
        <div className="lg:sticky lg:top-24">
          <h2 className="text-4xl sm:text-5xl lg:text-[70px] font-bold leading-tight text-slate-900">Why Businesses</h2>
          <h2 className="text-4xl sm:text-5xl lg:text-[70px] font-bold leading-tight text-slate-900">Choose</h2>
          <h2 className="text-4xl sm:text-5xl lg:text-[70px] font-bold leading-tight bg-gradient-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent">WayDone AI?</h2>

          <p className="mt-6 lg:mt-12 text-base sm:text-lg lg:text-[22px] leading-relaxed text-gray-600">
            WayDone AI automates tasks, boosts efficiency, and scales to give
            your business a competitive edge.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div key={index} className={`${benefit.bg} ${benefit.span || ""} rounded-3xl p-6 shadow-sm hover:-translate-y-2 transition-all duration-300`}>
              <div className={`w-16 h-16 rounded-full ${benefit.iconBg} shadow-lg flex items-center justify-center mb-6`}>
                <img src={benefit.icon} alt={benefit.title} className="w-8 h-8 object-contain"/>
              </div>
              <h3 className="text-xl lg:text-2xl font-bold mb-4 text-slate-900">{benefit.title}</h3>
              <p className="text-gray-700 text-base lg:text-lg leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BusinessBenefits;