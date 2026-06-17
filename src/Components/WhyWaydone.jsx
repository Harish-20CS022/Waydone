import whywaydone from "../assets/images/why-waydone.png";

const benefits = [
  "Reduce operational costs",
  "Improve decision-making with real-time data",
  "Deliver personalized customer experiences",
  "Increase productivity with AI-driven automation",
  "Stay ahead of competitors with fast AI adoption",
];

function WhyWaydone() {
  return (
    <section className="py-24 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-start">

        <div>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-10">
            Why <span className="text-indigo-600">Waydone</span>{" "}
            <span className="text-violet-500">AI</span> is the Future
            <br />
            of AI-Powered Business
          </h2>

          <div className="space-y-5">
            {benefits.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm hover:shadow-md transition"
              >
                <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center flex-shrink-0">
                  ✓
                </div>
                <p className="text-lg md:text-2xl font-medium text-gray-800">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex justify-center items-center">
          <div className="absolute w-[250px] md:w-[350px] h-[250px] md:h-[350px] bg-indigo-300 blur-[120px] opacity-30 rounded-full" />
          <div className="relative z-10 hover:scale-[1.02] transition">
            <img src={whywaydone} alt="Why Waydone AI" className="w-full rounded-3xl shadow-2xl" />
          </div>
        </div>

      </div>
    </section>
  );
}

export default WhyWaydone;