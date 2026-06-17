import { useState } from "react";
import { FaBars, FaTimes, FaChevronDown } from "react-icons/fa";
import Waydone from "../assets/images/Waydone-logo.png";

const navLinks = [
  "Platform",
  "AI Agents",
  "Integrations",
  "Solutions",
  "Company",
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 px-4 py-4 bg-transparent">
      <nav className="max-w-7xl mx-auto bg-white/90 backdrop-blur border border-indigo-100 rounded-full shadow-sm">
        <div className="flex items-center justify-between px-5 md:px-7 py-3">

          <img src={Waydone} alt="Waydone" className="h-8 md:h-9 object-contain" />

          <ul className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-600">
            {navLinks.map((item, index) => (
              <li key={index} className="flex items-center gap-1 cursor-pointer hover:text-indigo-600 transition-colors">
                {item}
                {(item === "Solutions" || item === "Company") && (
                  <FaChevronDown className="text-[10px]" />
                )}
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-3">
            <button className="text-sm font-medium text-slate-600 hover:text-black transition">Sign In</button>
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-5 py-2 rounded-full transition">Get Started</button>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-xl text-slate-700" aria-label="Menu">{isOpen ? <FaTimes /> : <FaBars />}</button>
        </div>

        {isOpen && (
          <div className="lg:hidden border-t border-indigo-100 px-5 py-5">
            <ul className="flex flex-col gap-5 text-sm font-medium text-slate-700">
              {navLinks.map((item, index) => (
                <li key={index} className="cursor-pointer hover:text-indigo-600 transition-colors">{item}</li>
              ))}
            </ul>

            <div className="flex flex-col gap-3 mt-6">
              <button className="text-left text-sm font-medium text-slate-700">Sign In</button>
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-full text-sm font-medium transition">Get Started</button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;