import { Mail, MapPin, Phone } from "lucide-react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      {/* Hero */}
      <div className="bg-[#0B1F3A] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-3">Contact Us</h1>
          <p className="text-gray-300 text-lg">
            We'd love to hear from you. Reach out via any of the channels below.
          </p>
        </div>
      </div>

      {/* Contact Cards */}
      <div className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Phone */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-full bg-[#1E5AA8]/10 flex items-center justify-center mb-4">
              <Phone className="w-7 h-7 text-[#1E5AA8]" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Phone</h3>
            <a
              href="tel:+917389853694"
              className="text-[#1E5AA8] hover:underline text-sm"
            >
              +91 73898 53694
            </a>
          </div>

          {/* Email */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-full bg-[#C49A2C]/10 flex items-center justify-center mb-4">
              <Mail className="w-7 h-7 text-[#C49A2C]" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
            <a
              href="mailto:consultinganddesigns@gmail.com"
              className="text-[#1E5AA8] hover:underline text-sm break-all"
            >
              consultinganddesigns@gmail.com
            </a>
          </div>

          {/* Address */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center mb-4">
              <MapPin className="w-7 h-7 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Address</h3>
            <address className="not-italic text-sm text-gray-600 leading-relaxed">
              Sai Heaven City
              <br />
              Pahadiya Rd, Narmadapuram
              <br />
              Madhya Pradesh 461001
              <br />
              India
            </address>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
