"use client";

import { useState } from "react";
import {
  FaPhoneAlt,
  FaWhatsapp,
  FaInstagram,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaPaperPlane,
} from "react-icons/fa";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // هنا بتكون وظيفة الإرسال
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We'll contact you soon.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  const contactInfo = [
    {
      icon: FaPhoneAlt,
      title: "Call Us",
      details: "+01111111111",
      link: "tel:+011111111111",
      color: "text-blue-400",
    },
    {
      icon: FaWhatsapp,
      title: "WhatsApp",
      details: "+011111111111",
      link: "https://wa.me/971501234567",
      color: "text-green-400",
    },
    {
      icon: FaEnvelope,
      title: "Email Us",
      details: "info@Rashid Yachts.com",
      link: "mailto:info@Rashid Yachts.com",
      color: "text-red-400",
    },
    {
      icon: FaMapMarkerAlt,
      title: "Visit Us",
      details: "Rashid Yachts",
      link: "https://maps.google.com/?q=Adsamy",
      color: "text-purple-400",
    },
    {
      icon: FaClock,
      title: "Working Hours",
      details: "24/7 Available",
      link: "#",
      color: "text-yellow-400",
    },
    {
      icon: FaInstagram,
      title: "Follow Us",
      details: "@Rashid Yachts",
      link: "https://www.instagram.com/adsamyeg?igsh=M21sMTZqa2wzcTFm",
      color: "text-pink-400",
    },
  ];

  return (
    <div className=" bg-[#151922]">
      {/* Hero Section with Background Image */}
      <div className="relative h-96 md:h-[500px] bg-cover bg-center bg-no-repeat">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/images/yachtphoto1.jpg')",
          }}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Content */}
        <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Contact Us
            </h1>
            <p className="text-xl md:text-2xl text-gray-300">
              Get in touch with Rashid Yachts. We're here to make your luxury
              yacht experience unforgettable.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative -top-20 md:-top-32 z-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <h2 className="text-3xl font-bold text-white mb-8">
                  Get In Touch
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {contactInfo.map((item, index) => {
                    const IconComponent = item.icon;
                    return (
                      <a
                        key={index}
                        href={item.link}
                        target={
                          item.link.startsWith("http") ? "_blank" : "_self"
                        }
                        rel={
                          item.link.startsWith("http")
                            ? "noopener noreferrer"
                            : ""
                        }
                        className="flex items-center gap-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300 group"
                      >
                        <div
                          className={`p-3 rounded-lg bg-white/10 group-hover:scale-110 transition-transform ${item.color}`}
                        >
                          <IconComponent className="text-2xl" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-white text-lg">
                            {item.title}
                          </h3>
                          <p className="text-gray-300">{item.details}</p>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Map Section */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <h3 className="text-2xl font-bold text-white mb-4">
                  Our Location
                </h3>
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

            {/* Contact Form */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h2 className="text-3xl font-bold text-white mb-2">
                Send Message
              </h2>
              <p className="text-gray-300 mb-8">
                We'll get back to you within 24 hours
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white mb-2 font-semibold">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 transition-colors"
                      placeholder="Your Name"
                    />
                  </div>

                  <div>
                    <label className="block text-white mb-2 font-semibold">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white mb-2 font-semibold">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 transition-colors"
                      placeholder="+971 50 123 4567"
                    />
                  </div>

                  <div>
                    <label className="block text-white mb-2 font-semibold">
                      Subject *
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-yellow-400 transition-colors"
                    >
                      <option className="bg-black" value="">
                        Select Subject
                      </option>
                      <option className="bg-black" value="yacht-booking">
                        Yacht Booking
                      </option>
                      <option className="bg-black" value="corporate-event">
                        Corporate Event
                      </option>
                      <option className="bg-black" value="private-party">
                        Private Party
                      </option>
                      <option className="bg-black" value="wedding-proposal">
                        Wedding Proposal
                      </option>
                      <option className="bg-black" value="general-inquiry">
                        General Inquiry
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-white mb-2 font-semibold">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 transition-colors resize-none"
                    placeholder="Tell us about your requirements..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold py-4 px-6 rounded-xl hover:from-yellow-500 hover:to-orange-600 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3"
                >
                  <FaPaperPlane className="text-lg" />
                  Send Message
                </button>
              </form>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mt-16 bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">
              Frequently Asked Questions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  question: "What is the cancellation policy?",
                  answer:
                    "You can cancel up to 48 hours before your scheduled trip for a full refund.",
                },
                {
                  question: "Do you provide catering services?",
                  answer:
                    "Yes, we offer premium catering options. Discuss your preferences during booking.",
                },
                {
                  question: "Is safety equipment provided?",
                  answer:
                    "Absolutely! All our yachts are equipped with modern safety equipment and life jackets.",
                },
                {
                  question: "Can I customize my yacht route?",
                  answer:
                    "Yes, we offer customizable routes to explore Dubai's beautiful coastline.",
                },
              ].map((faq, index) => (
                <div
                  key={index}
                  className="bg-white/5 rounded-xl p-6 hover:bg-white/10 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-gray-300">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
