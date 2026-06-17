import image1 from "../assets/images/image1.png";
import image2 from "../assets/images/image2.png";
import image3 from "../assets/images/image3.png";

function HeroImages() {
  return (
    <section className="relative overflow-hidden bg-[#0B0B12] px-4 py-16 sm:py-24">
      <div className="relative max-w-7xl mx-auto h-[420px] sm:h-[650px] lg:h-[850px]">
        <img src={image1} alt="Dashboard" className="absolute top-0 left-0 w-[240px] sm:w-[380px] lg:w-[520px] rounded-2xl shadow-2xl cursor-pointer z-10 transition-all duration-500 ease-out hover:scale-105 hover:-translate-y-6 hover:z-50 hover:shadow-[0_25px_60px_rgba(0,0,0,0.5)] float-animation ring-1 ring-white/10"/>
        <img src={image2} alt="Information Center" className=" absolute top-[110px] sm:top-[180px] left-1/2 -translate-x-1/2 w-[240px] sm:w-[380px] lg:w-[520px] rounded-2xl shadow-2xl cursor-pointer z-20 transition-all duration-500 ease-out hover:scale-105 hover:-translate-y-6 hover:z-50 hover:shadow-[0_25px_60px_rgba(0,0,0,0.5)] float-animation-delay ring-1 ring-white/10"/>
        <img src={image3} alt="Report Craft" className=" absolute bottom-0 right-0 w-[240px] sm:w-[380px] lg:w-[520px] rounded-2xl shadow-2xl cursor-pointer z-30 transition-all duration-500 ease-out hover:scale-105 hover:-translate-y-6 hover:z-50 hover:shadow-[0_25px_60px_rgba(0,0,0,0.5)] float-animation-slow ring-1 ring-white/10"/>
      </div>
    </section>
  );
}

export default HeroImages;