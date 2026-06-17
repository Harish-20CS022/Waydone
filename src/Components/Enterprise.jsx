import enterpriseData from "../data/enterpriseData";
import { motion } from "framer-motion";

function Enterprise() {
  return (
    <section className="bg-[#080820] py-16 sm:py-24 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16">
        <div className="lg:sticky lg:top-24 h-fit">

          <h2 className="text-white text-3xl sm:text-5xl font-bold leading-tight">Unified AI Excellence for Modern Enterprises</h2>
          <p className="mt-6 text-gray-400 text-base sm:text-lg leading-relaxed">
            Build, deploy, and scale intelligent systems across your organization.
            Designed for enterprise-grade performance, security, and flexibility.
          </p>

          <button className="mt-8 border border-white text-white px-6 py-3 rounded-full hover:bg-white hover:text-black transition duration-300">Explore More</button>
        </div>

        <div className="grid sm:grid-cols-2 gap-5 sm:gap-7">
          {enterpriseData.map((item, index) => (
            <motion.div key={index} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, delay: index * 0.1,}}
              className="bg-[#11112b] border border-gray-700 rounded-3xl p-6 sm:p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-pink-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.35)]">

              <div className="text-4xl mb-5">{item.icon}</div>
              <h3 className="text-white text-xl sm:text-2xl font-semibold mb-4">{item.title}</h3>
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-6">{item.description}</p>
              <button className="border border-white text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-white hover:text-black transition duration-300">BOOK NOW</button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Enterprise;