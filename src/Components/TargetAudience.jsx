import audience1 from "../assets/images/audience1.png";
import audience2 from "../assets/images/audience2.png";
import audience3 from "../assets/images/audience3.png";
import audience4 from "../assets/images/audience4.png";

function TargetAudience() {
  const cards = [
    {
      image: audience1,
      title: "ERP & Legacy Systems",
      description:
        "Modernize operations without costly infrastructure changes.",
        bg: "from-sky-100 via-blue-100 to-cyan-200",
    },
    {
      image: audience2,
      title: "Secure Enterprises",
      description:
        "Requiring on-premise deployments and governance.",
        bg: "from-pink-100 via-rose-100 to-red-200",
    },
    {
      image: audience3,
      title: "Product Companies",
      description:
        "Turning roadmaps into reality with embedded AI features.",
        bg: "from-violet-100 via-purple-100 to-fuchsia-200",
    },
    {
      image: audience4,
      title: "SaaS Companies & Startups",
      description:
        "Looking for fast AI execution without large in-house AI teams.",
        bg: "from-emerald-100 via-green-100 to-teal-200",
    },
  ];

  return (
    <section className="py-20 overflow-hidden">
      <h2 className="text-center text-5xl font-bold mb-16"><span className="text-sky-500">WayDone</span>{" "}<span className="text-rose-500">AI</span> Target Audience</h2>

      <div className="overflow-hidden w-full">
        <div className="flex gap-8 w-max animate-scrollLeft">

          {[...cards, ...cards].map((card, index) => (
            <div key={index} className="w-[420px] flex-shrink-0 bg-white rounded-[32px] border border-gray-200 shadow-xl overflow-hidden">
 
              <div className={`h-[280px] bg-gradient-to-br ${card.bg} flex items-center justify-center`}>
                <img src={card.image} alt={card.title} className="w-full h-full object-contain p-4"/>
              </div>

              <div className="p-7">
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{card.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{card.description}</p>
                <button className="px-6 py-3 rounded-full border-2 border-sky-500 text-sky-500 font-semibold hover:bg-sky-500 hover:text-white transition-all duration-300">Book a Demo →</button>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default TargetAudience;