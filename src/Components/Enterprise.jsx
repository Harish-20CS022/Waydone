import enterpriseData from "../data/enterpriseData";

function Enterprise() {
  return (
    <section className="bg-[#080820] py-24 px-6">

      <h2 className="text-white text-center text-5xl mb-16">Unified AI Excellence for Modern Enterprises</h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
        {enterpriseData.map(function (item, index) {
          return <div key={index} className="bg-[#11112b] border border-gray-700 rounded-3xl p-8 hover:border-pink-500 transition duration-300">
            <div className="text-4xl mb-4">{item.icon}</div>
            <h3 className="text-white text-2xl font-semibold mb-4">{item.title}</h3>
            <p className="text-gray-400 mb-6">{item.description}</p>

            <button className="border border-white text-white px-5 py-2 rounded-full transition-all duration-300 hover:-translate-y-2">BOOK NOW</button>
          </div>
        })}
      </div>
    </section>
  );
}

export default Enterprise;