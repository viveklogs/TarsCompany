import { Link } from "react-router";
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-50 to-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold bg-gradient-to-r from-[#099ef4] to-[#0a0335] bg-clip-text text-transparent">
              TARS
            </h3>
            <p className="text-sm text-gray-600">
              Leading the digital transformation with innovative technology solutions and services.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-600 hover:text-[#099ef4] transition-colors duration-200"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-[#099ef4] transition-colors duration-200"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-[#099ef4] transition-colors duration-200"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-[#010c36] mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/company/about-us"
                  className="text-sm text-gray-600 hover:text-[#099ef4] transition-colors duration-200"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/company/careers"
                  className="text-sm text-gray-600 hover:text-[#099ef4] transition-colors duration-200"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  to="/company/contact"
                  className="text-sm text-gray-600 hover:text-[#099ef4] transition-colors duration-200"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-[#010c36] mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/technologies/cloud-modernization"
                  className="text-sm text-gray-600 hover:text-[#099ef4] transition-colors duration-200"
                >
                  Cloud Modernization
                </Link>
              </li>
              <li>
                <Link
                  to="/technologies/data-ai"
                  className="text-sm text-gray-600 hover:text-[#099ef4] transition-colors duration-200"
                >
                  Data and AI
                </Link>
              </li>
              <li>
                <Link
                  to="/technologies/cyber-security"
                  className="text-sm text-gray-600 hover:text-[#099ef4] transition-colors duration-200"
                >
                  Cyber Security
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-[#010c36] mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#099ef4] flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-600">
                  Survey No. 119 & 120, Kondapur Village,<br />
                  Hyderabad, Telangana 500084, India
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-[#099ef4] flex-shrink-0" />
                <span className="text-sm text-gray-600">+91 40 6810 4000</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-[#099ef4] flex-shrink-0" />
                <span className="text-sm text-gray-600">info@tarstechnologies.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200 text-center text-sm text-gray-600">
          <p>&copy; {new Date().getFullYear()} TARS Technologies. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}