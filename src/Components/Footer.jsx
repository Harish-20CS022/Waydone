import {
  FaLinkedin,
  FaInstagram,
  FaFacebook,
  FaYoutube,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-slate-700 text-white px-10 py-12">
      <div className="grid grid-cols-1 md:grid-cols-5 gap-10">

        <div>
          <h1 className="text-4xl font-bold mb-8"><span className="text-red-500">W</span>ayDone.Ai</h1>

          <div className="border border-gray-400 rounded-xl p-5">
            <h2 className="text-2xl font-semibold mb-4">For Support</h2>

            <div className="flex items-center gap-3 mb-4">
              <FaEnvelope />
              <p>waydone.ai@xylolite.com</p>
            </div>

            <div className="flex items-center gap-3">
              <FaPhoneAlt />
              <p>+91 78128 07079</p>
            </div>
          </div>

          <div className="mt-8">
            <img src="https://via.placeholder.com/80" alt="ISO" className="w-20" />
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-6">WayDone Ai</h2>
          <ul className="space-y-4 text-lg">
            <li>Home</li>
            <li>Features</li>
            <li>Use Case</li>
            <li>Benefits</li>
            <li>Integration</li>
            <li>Contact Us</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-6">Integration</h2>
          <ul className="space-y-4 text-lg">
            <li>Custom Chatbot</li>
            <li>E-commerce</li>
            <li>Booking</li>
            <li>Tracking</li>
            <li>ERP</li>
            <li>Analytics</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-6">Connect</h2>

          <div className="space-y-4 text-lg">
            <div className="flex items-center gap-3">
              <FaLinkedin className="text-blue-500 text-2xl" />
              <span>LinkedIn</span>
            </div>

            <div className="flex items-center gap-3">
              <FaInstagram className="text-pink-500 text-2xl" />
              <span>Instagram</span>
            </div>

            <div className="flex items-center gap-3">
              <FaFacebook className="text-blue-600 text-2xl" />
              <span>Facebook</span>
            </div>

            <div className="flex items-center gap-3">
              <FaYoutube className="text-red-500 text-2xl" />
              <span>Youtube</span>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-6">Location</h2>

          <div className="mb-8">
            <div className="text-4xl mb-3">🇮🇳</div>

            <p className="leading-8">
              No 15, Lakshmi Gardens,
              <br />
              Ramakrishna Puram,
              Ganapathi,
              <br />
              Coimbatore,
              Tamil Nadu - 641006
            </p>
          </div>
          <div>
            <div className="text-4xl mb-3">🇺🇸</div>

            <p className="leading-8">
              539 W Commerce St #4403
              <br />
              Dallas, TX 75208
              <br />
              USA (+1 313 444 7009)
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-600 mt-12 pt-8 text-center">
        <h3 className="text-xl mb-4">A product by <span className="font-bold">XYLOLITE TECHNOLOGIES</span></h3>

        <p className="text-gray-300">
          © 2025 Waydone. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;