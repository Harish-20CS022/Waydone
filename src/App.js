import Navbar from "./Components/Navbar"
import Hero from "./Components/Hero"
import HeroImages from "./Components/HeroImages"
import Solution from "./Components/Solution"
import InformationCenter from "./Components/InformationCenter"
import Enterprise from "./Components/Enterprise"
import BusinessBenefits from "./Components/BusinessBenefits"
import Security from "./Components/Security"
import FAQ from "./Components/FAQ"
import Footer from "./Components/Footer"
import Demo from "./Components/Demo"
import WhyWaydone from "./Components/WhyWaydone"
import TargetAudience from "./Components/TargetAudience"

function App(){
    return(
        <div className="bg-[#F6F8FC] text-slate-900">
            <Navbar/>
            <Hero/>
            <HeroImages/>
            <Solution/>
            <InformationCenter/>
            <Enterprise/>
            <BusinessBenefits/>
            <TargetAudience/>
            <Security/>
            <Demo/>
            <WhyWaydone/>
            <FAQ/>
            <Footer/>
        </div>
    )
}

export default App
