import { FaChevronDown } from "react-icons/fa";
import Waydone from "../assets/images/Waydone-logo.png";

function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-pink-50 via-blue-50 to-green-50 py-2 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">

        <div className="flex items-center gap-3">
          <img src={Waydone} alt="WayDone AI" className="h-12"/>
        </div>

        <ul className="hidden lg:flex items-center gap-16 text-2xl font-semibold">
          <li className="cursor-pointer transition-all duration-300 hover:text-blue-500">Features</li>
          <li className="cursor-pointer transition-all duration-300 hover:text-blue-500">Solution</li>
          <li className="flex items-center gap-2 cursor-pointer transition-all duration-300 hover:text-blue-500">Resources<FaChevronDown className="text-sm" /></li>
          <li className="flex items-center gap-2 cursor-pointer transition-all duration-300 hover:text-blue-500">About Us<FaChevronDown className="text-sm" /></li>
        </ul>

        <button className="border-2 border-sky-400 text-sky-500 px-8 py-3 rounded-full text-xl font-semibold hover:bg-sky-500 hover:text-white transition-all duration-300">Contact Us</button>
      </div>
    </nav>
  );
}

export default Navbar;