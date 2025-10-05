"use client";
import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

export default function PeopleAlsoAsk() {
  const [activeCategory, setActiveCategory] = useState("individuals");
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const individualsFAQs = [
    {
      question: "What is a yacht rental in Dubai?",
      answer:
        "Yacht rental in Dubai offers luxurious private boat experiences in the stunning waters of Dubai Marina, Palm Jumeirah, and Arabian Gulf. It's perfect for sightseeing, parties, corporate events, and special occasions with professional crew and premium amenities.",
    },
    {
      question: "Can I rent a yacht in Dubai for a day trip?",
      answer:
        "Yes, we offer flexible rental options including day trips, half-day rentals, and hourly charters. Our yachts are available for various durations to suit your schedule and preferences.",
    },
    {
      question: "Why are our prices premium?",
      answer:
        "Our premium pricing reflects the exceptional quality of our luxury yachts, professional crew services, premium amenities, safety standards, and exclusive locations. We maintain the highest standards for an unforgettable experience.",
    },
    {
      question: "What types of yachts are available for rental in Dubai?",
      answer:
        "We offer a diverse fleet including luxury motor yachts, sport yachts, catamarans, and super yachts ranging from 40ft to 150ft, equipped with modern amenities and professional crew.",
    },
    {
      question: "What is included in the yacht rental package in Dubai?",
      answer:
        "Our packages include professional captain and crew, fuel costs, safety equipment, basic refreshments, and access to yacht amenities. Additional services like catering and water sports can be arranged.",
    },
    {
      question: "Do I need a license to rent a yacht in Dubai?",
      answer:
        "No license is required for chartered yachts as we provide professional licensed captains and crew to operate the vessel throughout your journey.",
    },
    {
      question: "Is there a minimum age requirement for yacht rental in Dubai?",
      answer:
        "Guests of all ages are welcome. Children must be supervised by adults, and for private charters, the primary charterer must be at least 21 years old.",
    },
  ];

  const companiesFAQs = [
    {
      question: "What is the benefit of partnering with Elite Rentals Dubai?",
      answer:
        "Partnership with Elite Rentals Dubai provides access to premium yacht fleet, exclusive rates, marketing support, and opportunities to enhance your corporate offerings with luxury marine experiences.",
    },
    {
      question:
        "How does the partnership program work with Elite Rentals Dubai?",
      answer:
        "Our partnership program offers tiered benefits including commission structures, priority booking, dedicated account management, and collaborative marketing opportunities for mutual business growth.",
    },
    {
      question:
        "What are the financial incentives for partnering with Elite Rentals Dubai?",
      answer:
        "Partners enjoy competitive commission rates, volume-based discounts, exclusive promotional offers, and revenue-sharing opportunities for long-term collaborations.",
    },
    {
      question:
        "Does Elite Rentals Dubai offer training or resources for partners?",
      answer:
        "Yes, we provide comprehensive training materials, product knowledge sessions, sales support, and regular updates to ensure our partners are well-equipped to promote our services effectively.",
    },
    {
      question:
        "How can companies access Elite Rentals Dubai's branding and content resources?",
      answer:
        "Registered partners gain access to our digital asset library including high-quality images, brand guidelines, marketing collateral, and customizable content through our secure partner portal.",
    },
  ];

  const currentFAQs =
    activeCategory === "individuals" ? individualsFAQs : companiesFAQs;

  return (
    <section className="w-full max-w-6xl mx-auto py-12 px-4">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-8">People Also Ask</h1>

        {/* Category Tabs */}
        <div className="flex justify-center space-x-8 mb-8">
          <button
            onClick={() => {
              setActiveCategory("individuals");
              setOpenIndex(null);
            }}
            className={`px-6 py-3 text-lg font-semibold rounded-lg transition-all duration-300 ${
              activeCategory === "individuals"
                ? "bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-lg"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Individuals
          </button>
          <button
            onClick={() => {
              setActiveCategory("companies");
              setOpenIndex(null);
            }}
            className={`px-6 py-3 text-lg font-semibold rounded-lg transition-all duration-300 ${
              activeCategory === "companies"
                ? "bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-lg"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Companies
          </button>
        </div>
      </div>

      {/* FAQs Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Left Column */}
        <div className="space-y-6">
          {currentFAQs
            .slice(0, Math.ceil(currentFAQs.length / 2))
            .map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-lg"
              >
                <div
                  className="flex justify-between items-center p-6 cursor-pointer"
                  onClick={() => toggleFAQ(index)}
                >
                  <h3 className="text-lg font-semibold text-gray-800 pr-4">
                    {faq.question}
                  </h3>
                  <span className=" flex-shrink-0">
                    {openIndex === index ? (
                      <FaMinus size={18} />
                    ) : (
                      <FaPlus size={18} />
                    )}
                  </span>
                </div>

                {openIndex === index && (
                  <div className="px-6 pb-6">
                    <div className="w-12 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mb-4 rounded-full"></div>
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {currentFAQs
            .slice(Math.ceil(currentFAQs.length / 2))
            .map((faq, index) => {
              const actualIndex = index + Math.ceil(currentFAQs.length / 2);
              return (
                <div
                  key={actualIndex}
                  className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-lg"
                >
                  <div
                    className="flex justify-between items-center p-6 cursor-pointer"
                    onClick={() => toggleFAQ(actualIndex)}
                  >
                    <h3 className="text-lg font-semibold text-gray-800 pr-4">
                      {faq.question}
                    </h3>
                    <span className=" flex-shrink-0">
                      {openIndex === actualIndex ? (
                        <FaMinus size={18} />
                      ) : (
                        <FaPlus size={18} />
                      )}
                    </span>
                  </div>

                  {openIndex === actualIndex && (
                    <div className="px-6 pb-6">
                      <div className="w-12 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mb-4 rounded-full"></div>
                      <p className="text-gray-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
        </div>
      </div>
    </section>
  );
}
