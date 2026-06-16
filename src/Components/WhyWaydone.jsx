import whywaydone from "../assets/images/why-waydone.png"

function WhyWaydone() {
  const benefits = [
    "Reduce operational costs",
    "Improve decision-making with real-time data",
    "Deliver personalized customer experiences",
    "Increase productivity with AI-driven automation",
    "Stay ahead of competitors with fast AI adoption",
  ];

  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        <div>
          <h2 className="text-5xl font-bold leading-tight mb-10">Why <span className="text-sky-500">Waydone</span>{" "}<span className="text-rose-500">AI</span> is the Future
            <br />of AI-Powered Business
          </h2>

          <div className="space-y-6">
            {benefits.map(function(item, index){
            
            return (
              <div key={index} className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-sky-500 text-white flex items-center justify-center">
                  ✓
                </div>
                <p className="text-2xl font-medium">{item}</p>
              </div>
            )})}
          </div>
        </div>

        <div>
          <img src={whywaydone} alt="Why Waydone AI" className="w-full rounded-3xl"/>
        </div>
      </div>
    </section>
  );
}

export default WhyWaydone;