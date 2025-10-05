"use client";
import { FaInstagram, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import Link from "next/link";

export default function Footer() {
  // تعريف الروابط لكل عنصر في القائمة
  const menuLinks = [
    { name: "Home", path: "/" },
    { name: "Blogs", path: "/blogs" },
    { name: "Become a Partner", path: "#" },
    { name: "About us", path: "/about" },
    { name: "Contact us", path: "/contact" },
    { name: "FAQs", path: "#" },
    { name: "Why Rashid Yachts?", path: "#" },
    { name: "Terms And Conditions", path: "#" },
  ];

  // روابط الخدمات
  const servicesLinks = [
    { name: "VIP Yacht Rental Dubai", path: "#" },
    { name: "Special Events", path: "#" },
    {
      name: "Luxury Yacht Rentals with Private Chef in Dubai",
      path: "#",
    },
    {
      name: "Lamborghini Yacht Rental Dubai",
      path: "#",
    },
    { name: "New Year's Eve", path: "#" },
    { name: "F1 VIP Tickets Abu Dhabi 2025", path: "#" },
    { name: "Brand New Yachts", path: "#" },
    { name: "Guides *", path: "#" },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold mb-4">Rashid Yachts</h2>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Join our community of discerning seafarers and yacht enthusiasts.
              Follow us on Instagram, @Rashid Yachts and witness the Rashid
              Yachts difference for yourself.
            </p>
            <div className="flex items-center space-x-4">
              <a
                href="https://www.instagram.com/adsamyeg?igsh=M21sMTZqa2wzcTFm"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-full hover:scale-110 transition-transform"
              >
                <FaInstagram size={20} />
              </a>
              <span className="text-gray-300">@Rashid Yachts</span>
            </div>
          </div>

          {/* Menu Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2">
              Menu
            </h3>
            <ul className="space-y-2">
              {menuLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.path}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2">
              Our Services
            </h3>
            <ul className="space-y-2">
              {servicesLinks.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.path}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Office Location Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2">
              Our Office Location
            </h3>

            <div className="mb-4">
              <h4 className="font-medium mb-2 text-gray-200">
                Locate Rashid Yachts with ease!
              </h4>

              {/* Map Placeholder */}
              <div className="aspect-video bg-gray-700 rounded-xl overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3434.848923047441!2d31.4935788848721!3d30.581809981689954!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzDCsDM0JzU0LjUiTiAzMcKwMjknMjkuMCJF!5e0!3m2!1sar!2seg!4v1759568347152!5m2!1sar!2seg"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                ></iframe>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2025 Adsamy. All rights reserved.
            </div>

            {/* Contact Methods */}
            <div className="flex space-x-6">
              <a
                href="tel:+971XXXXXXXXX"
                className="flex items-center text-gray-300 hover:text-white transition-colors"
              >
                <FaPhoneAlt className="mr-2" />
                <span className="text-sm">+971 XX XXX XXXX</span>
              </a>
              <a
                href="mailto:info@eliterentalsdubai.com"
                className="flex items-center text-gray-300 hover:text-white transition-colors"
              >
                <FaEnvelope className="mr-2" />
                <span className="text-sm">info@Adsamy.com</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
