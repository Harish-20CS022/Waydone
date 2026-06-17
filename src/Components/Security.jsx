import security1 from "../assets/images/security1.png";
import security2 from "../assets/images/security2.png";
import security3 from "../assets/images/security3.png";
import security4 from "../assets/images/security4.png";

const cardStyle =
  "bg-white rounded-3xl border border-indigo-100 overflow-hidden shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-indigo-200";

const securityCards = [
  {
    image: security1,
    title: "On-Premise & Cloud",
    description: "On-Premise or Private Cloud deployment for full control of data and models.",
  },
  {
    image: security2,
    title: "Industry Standards",
    description: "Compliance with GDPR, SOC 2 and ISO standards.",
  },
];

function Security() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 overflow-hidden">
      <div className="text-center mb-12 sm:mb-16">
        <h2 className="text-3xl sm:text-5xl font-bold leading-tight">
          <span className="bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text text-transparent">WayDone AI</span>{" "}
          <span className="text-slate-900">Trusted AI Security</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {securityCards.map((card, index) => (
          <div key={index} className={cardStyle}>
            <img src={card.image} alt={card.title} className="w-full h-52 sm:h-60 object-cover" />
            <div className="p-5 sm:p-6">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">{card.title}</h3>
              <p className="text-sm sm:text-base text-slate-500 leading-relaxed">{card.description}</p>
            </div>
          </div>
        ))}

        <div className={`${cardStyle} md:row-span-2`}>
          <img src={security3} alt="Role-Based Permissions" className="w-full h-64 sm:h-[420px] md:h-[500px] object-cover"/>
          <div className="p-5 sm:p-6">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">Role-Based Permissions</h3>
            <p className="text-sm sm:text-base text-slate-500 leading-relaxed">Role-based access control with audit logs for full transparency.</p>
          </div>
        </div>

        <div className={`${cardStyle} md:col-span-2 flex flex-col md:flex-row`}>
          <img src={security4} alt="Secure LLMs" className="w-full md:w-1/2 h-56 sm:h-64 md:h-auto object-cover"/>
          <div className="p-6 sm:p-8 flex flex-col justify-center md:w-1/2">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">Secure LLMs</h3>
            <p className="text-sm sm:text-lg text-slate-500 leading-relaxed"> Custom LLMs trained securely on your domain-specific enterprise data.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Security;