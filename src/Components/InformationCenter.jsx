import informationImage from "../assets/images/information-center.png";

function InformationCenter() {

  const tabs = [
    "Information Center",
    "Insight Studio",
    "Report Craft",
    "Commercial Hub",
    "Smart Virtual Agent",
    "Appointment Booking",
  ];

  return (

    <section className="bg-[#F5F5F5] py-[90px] px-6">
      <div className="text-center mb-[55px]">
        <h1 className="text-[58px] leading-none font-[700] tracking-[-1.5px] text-black">Features Overview:{" "}<span className="bg-gradient-to-r from-[#5BA9E3] to-[#E25062] bg-clip-text text-transparent"> WayDone AI</span>{" "}at Work</h1>
      </div>

      <div className="max-w-[1680px] mx-auto mb-[55px]">
        <div className="bg-white border border-[#D7D7D7] rounded-full px-[12px] py-[10px] flex items-center justify-between gap-4 overflow-x-auto">
          <button className="whitespace-nowrap bg-[#6C5CE7] text-white text-[21px] font-[500] px-[34px] py-[16px] rounded-full leading-none cursor-default">Information Center</button>

          {tabs.slice(1).map((tab) => (
            <button key={tab} className="whitespace-nowrap text-[21px] font-[400] text-[#6B6B6B] px-[10px] py-[10px] rounded-full transition-all duration-300 hover:shadow-[0_4px_14px_rgba(0,0,0,0.10)] hover:text-black">{tab}</button>
          ))}
        </div>
      </div>

      <div className="max-w-[1680px] mx-auto bg-[#F1ECFF] rounded-[42px] px-[50px] py-[55px]">
        <div className="grid lg:grid-cols-2 gap-[40px] items-center">
          <div className="max-w-[760px]">
            <span className="inline-block border border-[#7B61FF] text-[#6F59E8] px-[18px] py-[9px] rounded-full font-[500] text-[16px] leading-none">Your Unified AI Knowledge Hub</span>
            <h2 className="text-[64px] leading-[1.05] font-[700] text-black mt-[34px] mb-[34px]">Information Center</h2>
            <p className="text-[22px] leading-[2.2] text-[#2D2D2D] max-w-[760px] font-[400]">WayDone.AI Information Center unifies{" "}
              <span className="font-[700]">documents, FAQs,</span>{" "}and{" "}
              <span className="font-[700]">live data</span>{" "}into one searchable intelligence hub. Instantly access{" "}
              <span className="font-[700]">verified answers, policies,</span>{" "}and{" "}
              <span className="font-[700]">real-time</span>{" "}insights all powered by{" "}
              <span className="font-[700]">contextual understanding.</span>
            </p>

            <button className="mt-[42px] bg-[#59C13B] hover:bg-[#4FAE34] text-white font-[600] text-[22px] px-[34px] py-[18px] rounded-full shadow-[0_10px_25px_rgba(89,193,59,0.30)] transition-all duration-300 flex items-center gap-[16px]">Book a Demo
              <span className="bg-white text-[#59C13B] w-[34px] h-[34px] rounded-full flex items-center justify-center text-[22px] font-bold">→</span>
            </button>
          </div>

          <div className="flex justify-center items-center">
            <img src={informationImage} alt="Information Center" className="w-full max-w-[720px] object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.10)]"/>
          </div>
        </div>
      </div>
    </section>
  );
}

export default InformationCenter;