import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#0B1F3A] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/assets/cd-019d5e30-ec31-76ac-a315-093618a05e52.png"
                alt="Consulting and Designs Logo"
                className="h-10 w-auto object-contain"
              />
              <div className="leading-tight">
                <div className="text-xs font-bold tracking-wider">
                  CONSULTING & DESIGNS
                </div>
                <div className="text-xs font-bold text-[#C49A2C] tracking-wider">
                  GLOBAL BUSINESS PORTAL
                </div>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Connecting global business opportunity providers and seekers
              worldwide. AI Technology Driven.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-sm mb-3 text-[#C49A2C]">
              Platform
            </h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link
                  to="/opportunities"
                  className="hover:text-white transition-colors"
                >
                  Browse Opportunities
                </Link>
              </li>
              <li>
                <Link
                  to="/register"
                  className="hover:text-white transition-colors"
                >
                  Register as Provider
                </Link>
              </li>
              <li>
                <Link
                  to="/register"
                  className="hover:text-white transition-colors"
                >
                  Register as Seeker
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-3 text-[#C49A2C]">
              Contact
            </h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a
                  href="mailto:consultinganddesigns@gmail.com"
                  className="hover:text-white transition-colors"
                >
                  consultinganddesigns@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+917389853694"
                  className="hover:text-white transition-colors"
                >
                  +91 73898 53694
                </a>
              </li>
              <li>Narmadapuram, MP, India</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-500">
          © 2026 Consulting and Designs Global Business Portal. AI Technology
          Driven. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
