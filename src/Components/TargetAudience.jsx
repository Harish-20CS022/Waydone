import audience1 from "../assets/images/audience1.png";
import audience2 from "../assets/images/audience2.png";
import audience3 from "../assets/images/audience3.png";
import audience4 from "../assets/images/audience4.png";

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

function TargetAudience() {
  return (
    <>
     <style>
        {`
          @keyframes scroll {
            from {
              transform: translateX(0);
            }
            to {
              transform: translateX(-50%);
            }
          }
        `}
      </style>

    <section className="py-16 lg:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-center text-3xl sm:text-4xl lg:text-5xl font-bold mb-12 lg:mb-16">
          <span className="text-indigo-600">WayDone</span>{" "}
          <span className="text-violet-500">AI</span> Target Audience
        </h2>

        <div className="overflow-hidden">
          <div className="flex w-max gap-6 md:gap-8" style={{animation: "scroll 25s linear infinite",}}>
            {[...cards, ...cards].map((card, index) => (
              <div key={index} className="w-[280px] sm:w-[340px] lg:w-[420px] flex-shrink-0 bg-white rounded-[32px] border border-gray-200 shadow-xl overflow-hidden hover:scale-105 transition-transform duration-300">
                <div className={`h-[220px] sm:h-[250px] lg:h-[280px] bg-gradient-to-br ${card.bg} flex items-center justify-center`}>
                  <img src={card.image} alt={card.title} className="w-full h-full object-contain p-4"/>
                </div>

                <div className="p-5 lg:p-7">
                  <h3 className="text-xl lg:text-2xl font-bold text-slate-900 mb-3">{card.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-5">{card.description}</p>
                  <button className="px-5 py-3 rounded-full border-2 border-indigo-500 text-indigo-600 font-semibold hover:bg-indigo-500 hover:text-white transition">Book a Demo →</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
    </>
  );
}

export default TargetAudience;