function Solution() {

  const withoutWayDone = [
    "Enterprises spend months integrating AI into existing workflows.",
    "AI tools struggle to understand internal data and business logic.",
    "Legacy systems block digital transformation and AI adoption.",
    "Slow AI rollouts reduce agility and market competitiveness.",
    "Data security risks limit enterprise AI adoption."
  ];

  return (
    <section className="bg-[#F3F3F3] py-[70px]">
      <div className="bg-[#F5E7E8] py-[65px]">

        <div className="text-center mb-[60px]">
          <div className="text-[26px] leading-none mb-[2px]">
          </div>
              <h2 className="text-[56px] font-[700] leading-none tracking-[-1px]">
                <span className="bg-gradient-to-r from-[#4FA8DE] to-[#E24C63] bg-clip-text text-transparent">WayDone AI</span>{" "}<span className="text-black">Powered Solution</span>
          </h2>
        </div>

        <div className="max-w-[1600px] mx-auto grid md:grid-cols-2 gap-[24px] px-6">

          <div className="bg-[#D9D2D3] rounded-[22px] p-[16px] relative">
            <div className="absolute left-0 right-0 -top-[16px] flex justify-center">
              <div className="bg-[#D9D2D3] border border-white rounded-full px-[28px] py-[8px] shadow-md">
                <h3 className="text-[24px] font-[700] text-[#1F2A37]">Without WayDone</h3>
              </div>
            </div>

            <div className="bg-[#FAFAFA] rounded-[18px] px-[22px] py-[22px] mt-[36px]">
              <ul className="space-y-[14px]">
                {
                  withoutWayDone.map(function (item, index) {
                    return ( 
                    <li key={index} className="flex items-start gap-[14px]">
                        <div className="min-w-[24px] h-[24px] rounded-full border border-[#444] flex items-center justify-center text-[13px] text-[#444] mt-[2px]">✕</div>
                        <p className="text-[16px] leading-[1.35] text-black font-[400]">{item}</p>
                      </li>
                    );
                  })
                }
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#6D88C3] via-[#55A6D7] to-[#D94B63] rounded-[22px] p-[16px] relative">
            <div className="absolute left-0 right-0 -top-[16px] flex justify-center">
              <div className="bg-[#A7CCE7] border border-white rounded-full px-[28px] py-[8px] shadow-md">
                <h3 className="text-[24px] font-[700] text-white">With WayDone</h3>
              </div>
            </div>

            <div className="bg-[#FAFAFA] rounded-[18px] px-[22px] py-[22px] mt-[36px]">
              <ul className="space-y-[14px]">
                <li className="flex items-start gap-[14px]">
                  <div className="min-w-[24px] h-[24px] rounded-full bg-gradient-to-br from-[#5B8FD0] to-[#D84C63] flex items-center justify-center text-[13px] text-white mt-[2px]">✓</div>
                  <p className="text-[16px] leading-[1.35] text-black">Automates integration, reducing{" "}<span className="text-[#4A9ED7] font-[700]">AI deployment from months to days.</span></p>
                </li>

                <li className="flex items-start gap-[14px]">
                  <div className=" min-w-[24px] h-[24px] rounded-full bg-gradient-to-br from-[#5B8FD0] to-[#D84C63] flex items-center justify-center text-[13px] text-white mt-[2px]">✓</div>
                  <p className="text-[16px] leading-[1.35] text-black">Connects{" "}<span className="text-[#4A9ED7] font-[700]">APIs and databases</span>, giving AI full operational context.</p>
                </li>

                <li className="flex items-start gap-[14px]">
                  <div className="min-w-[24px] h-[24px] rounded-full bg-gradient-to-br from-[#5B8FD0] to-[#D84C63] flex items-center justify-center text-[13px] text-white mt-[2px]">✓</div>
                  <p className="text-[16px] leading-[1.35] text-black">Activates AI on legacy platforms{" "}<span className="text-[#4A9ED7] font-[700]">without code or rebuilds.</span></p>
                </li>

                <li className="flex items-start gap-[14px]">
                  <div className="min-w-[24px] h-[24px] rounded-full bg-gradient-to-br from-[#5B8FD0] to-[#D84C63] flex items-center justify-center text-[13px] text-white mt-[2px]">✓</div>
                  <p className="text-[16px] leading-[1.35] text-black"><span className="text-[#4A9ED7] font-[700]">No-code engine</span>{" "}accelerates AI delivery across teams.</p>
                </li>

                <li className="flex items-start gap-[14px]">
                  <div className="min-w-[24px] h-[24px] rounded-full bg-gradient-to-br from-[#5B8FD0] to-[#D84C63] flex items-center justify-center text-[13px] text-white mt-[2px]">✓</div>
                  <p className="text-[16px] leading-[1.35] text-black">Ensures secure, compliant, and{" "}
                    <span className="text-[#4A9ED7] font-[700]">unified AI data access.</span>
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Solution;