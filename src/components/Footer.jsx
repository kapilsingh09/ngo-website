import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaHeart,
} from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: "Facebook", icon: FaFacebookF, url: "#" },
    { name: "Twitter", icon: FaTwitter, url: "#" },
    { name: "Instagram", icon: FaInstagram, url: "#" },
    { name: "LinkedIn", icon: FaLinkedinIn, url: "#" },
  ];

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Our Causes", path: "/causes" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* About Section */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-11 h-11 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center shadow-lg">
                <FaHeart className="text-white text-xl" />
              </div>
              <h3 className="text-xl font-bold font-heading">
                Hope Foundation
              </h3>
            </div>

            <p className="text-gray-400 mb-5 leading-relaxed">
              Creating positive change through education, healthcare, and
              community development. Together, we can make a difference.
            </p>

            <div className="space-y-3 text-sm text-gray-400">
              <p className="flex items-center gap-2">
                <FaEnvelope className="text-primary-400" />
                {/* contact@hopefoundation.org */}
                still no contact email
              </p>
              <p className="flex items-center gap-2">
                <FaPhoneAlt className="text-primary-400" />
                +91 88600 12XXX
              </p>
              <p className="flex items-center gap-2">
                <FaMapMarkerAlt className="text-primary-400" />
                Haldwani, Uttarakhand, India
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 font-heading">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    className="text-gray-400 hover:text-primary-400 transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & NGO Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 font-heading">
              Connect With Us
            </h3>

            <div className="flex space-x-4 mb-6">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    aria-label={social.name}
                    title={social.name}
                    className="w-10 h-10 flex  items-center justify-center rounded-full bg-gray-800 text-gray-300 hover:bg-primary-500 hover:text-white transition-all duration-300"
                  >
                    <Icon className="text-lg" />
                  </a>
                );
              })}
            </div>

            <div className="bg-gray-800 p-4 rounded-lg text-xs text-gray-400">
              <h4 className="text-sm font-semibold mb-2 text-white">
                NGO Registration
              </h4>
              <p>Reg. No: NGO/2020/12345</p>
              <p>80G & 12A Certified</p>
              <p className="mt-2">
                All donations are tax-deductible under Section 80G of the
                Income Tax Act.
              </p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-10 pt-6 text-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} Mewo-Mewo Foundation. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Made with ❤️ for a better tomorrow.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
