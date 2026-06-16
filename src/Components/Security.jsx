import security1 from "../assets/images/security1.png"
import security2 from "../assets/images/security2.png"
import security3 from "../assets/images/security3.png"
import security4 from "../assets/images/security4.png"

function Security() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">

      <h2 className="text-center text-5xl font-bold mb-16">
        <span className="text-blue-500">WayDone AI</span>{" "}Trusted AI Security</h2>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-white rounded-3xl border border-gray-300 overflow-hidden shadow-sm hover:shadow-lg transition">
          <img src={security1} alt="On Premise & Cloud" className="w-full h-60" />
          <div className="p-6">
            <h3 className="text-2xl font-bold mb-3">On-Premise & Cloud</h3>
            <p className="text-gray-600 text-lg">On-Premise or Private Cloud deployment for full control of data & models.</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-gray-300 overflow-hidden shadow-sm hover:shadow-lg transition">
          <img src={security2} alt="Industry Standards" className="w-full h-60 object-cover" />
          <div className="p-6">
            <h3 className="text-2xl font-bold mb-3">Industry Standards</h3>
            <p className="text-gray-600 text-lg">Compliance with GDPR, SOC 2 and ISO standards.</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-gray-300 overflow-hidden shadow-sm hover:shadow-lg transition md:row-span-2">
          <img src={security3} alt="Role Based Permissions" className="w-full h-[500px] object-cover" />
          <div className="p-6">
            <h3 className="text-2xl font-bold mb-3"> Role-Based Permissions</h3>
            <p className="text-gray-600 text-lg">Role-based access control with audit logs for transparency.</p>
          </div>
        </div>


        <div className="bg-white rounded-3xl border border-gray-300 overflow-hidden shadow-sm hover:shadow-lg transition md:col-span-2 flex flex-col md:flex-row items-center">
          <img src={security4} alt="Secure LLMs" className="w-full md:w-1/2 h-64" />
          <div className="p-8 md:w-1/2">
            <h3 className="text-3xl font-bold mb-4">Secure LLMs</h3>
            <p className="text-gray-600 text-lg">Custom LLMs trained securely on your domain-specific data.</p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Security;