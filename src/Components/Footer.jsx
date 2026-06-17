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
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-8 py-16">

        <div className="mb-12">
          <h1 className="text-5xl font-bold">
            <span className="text-indigo-500">W</span>ayDone.AI
          </h1>
          <p className="text-gray-400 mt-4 max-w-xl">
            Transform your existing software into an AI-driven platform
            in days, not months.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

          <div>
            <h2 className="text-xl font-semibold mb-5">Platform</h2>
            <ul className="space-y-3 text-gray-300">
              <li>Home</li>
              <li>Features</li>
              <li>Use Case</li>
              <li>Benefits</li>
              <li>Integration</li>
              <li>Contact Us</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-5">Integrations</h2>
            <ul className="space-y-3 text-gray-300">
              <li>Custom Chatbot</li>
              <li>E-commerce</li>
              <li>Booking</li>
              <li>Tracking</li>
              <li>ERP</li>
              <li>Analytics</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-5">Company</h2>
            <ul className="space-y-3 text-gray-300">
              <li>About Us</li>
              <li>Careers</li>
              <li>Blog</li>
              <li>Resources</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-5">Connect</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <FaLinkedin className="text-2xl" />
                <span>LinkedIn</span>
              </div>
              <div className="flex items-center gap-3">
                <FaInstagram className="text-2xl" />
                <span>Instagram</span>
              </div>
              <div className="flex items-center gap-3">
                <FaFacebook className="text-2xl" />
                <span>Facebook</span>
              </div>
              <div className="flex items-center gap-3">
                <FaYoutube className="text-2xl" />
                <span>YouTube</span>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-5">Locations</h2>
            <div className="space-y-6 text-gray-300">
              <div>
                <p className="text-2xl mb-2">🇮🇳</p>
                <p>
                  Coimbatore,
                  <br />
                  Tamil Nadu,
                  <br />
                  India
                </p>
              </div>
              <div>
                <p className="text-2xl mb-2">🇺🇸</p>
                <p>
                  Dallas,
                  <br />
                  Texas,
                  <br />
                  USA
                </p>
              </div>
            </div>
          </div>

        </div>

        <div className="mt-16 bg-slate-800 rounded-3xl p-8 flex flex-col lg:flex-row justify-between items-center gap-8">
          <div>
            <h2 className="text-3xl font-bold">Need Support?</h2>
            <p className="text-gray-400 mt-2">
              Our team is here to help you with AI integration and setup.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <FaEnvelope />
              <span>waydone.ai@xylolite.com</span>
            </div>
            <div className="flex items-center gap-3">
              <FaPhoneAlt />
              <span>+91 78128 07079</span>
            </div>
          </div>
        </div>

      </div>

      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-8 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-center md:text-left">
            © 2025 WayDone. All rights reserved.
          </p>
          <div className="flex gap-6 text-gray-400">
            <p>Terms</p>
            <p>Privacy</p>
            <p>Cookies</p>
            <p>Accessibility</p>
          </div>
        </div>
      </div>

    </footer>
  );
}

export default Footer;