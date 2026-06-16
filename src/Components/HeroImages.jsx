import image1 from "../assets/images/image1.png";
import image2 from "../assets/images/image2.png";
import image3 from "../assets/images/image3.png";

function HeroImages() {
  return (
    <section className="bg-gradient-to-r from-pink-100 via-blue-100 to-green-10 flex justify-center py-10 sm:py-20 overflow-hidden relative z-0">
      <div className="relative w-full sm:w-[1300px] h-[400px] sm:h-[850px] flex justify-center z-0">
        <img src={image1} alt="Dashboard" className="absolute w-[220px] sm:w-[550px] rounded-2xl shadow-xl left-0 sm:left-[120px] top-0 hover:scale-105 duration-300 z-[1]"/>
        <img src={image2} alt="Information Center" className="absolute w-[220px] sm:w-[550px] rounded-2xl shadow-xl left-[60px] sm:left-[380px] top-[80px] sm:top-[170px] hover:scale-105 duration-300 z-[2]"/>
        <img src={image3} alt="Report Craft" className="absolute w-[220px] sm:w-[550px] rounded-2xl shadow-xl left-[120px] sm:left-[640px] top-[160px] sm:top-[320px] hover:scale-105 duration-300 z-[3]"/>
      </div>
    </section>
  );
}

export default HeroImages;