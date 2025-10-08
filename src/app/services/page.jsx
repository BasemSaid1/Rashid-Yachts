"use client";

import { useState } from "react";
import Image from "next/image";
import {
  FaStar,
  FaUsers,
  FaClock,
  FaShip,
  FaUmbrellaBeach,
  FaCocktail,
  FaFish,
  FaCalendarAlt,
} from "react-icons/fa";

export default function ServicesPage() {
  const phoneNumber = "201095435168";
  const whatsappMessage = "Hello, I would like to book a yacht!";

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;
  const [activeCategory, setActiveCategory] = useState("all");

  const services = [
    {
      id: 1,
      title: "Private Yacht Charter",
      description:
        "Experience ultimate privacy and luxury with our exclusive private yacht charters. Perfect for intimate gatherings and personal celebrations.",
      image: "/images/yachtphoto1.jpg",
      price: "From AED 1,500/hour",
      duration: "2-8 hours",
      capacity: "Up to 25 guests",
      category: "private",
      features: [
        "Private Crew",
        "Custom Route",
        "Luxury Interior",
        "Gourmet Catering",
      ],
      popular: true,
    },
    {
      id: 2,
      title: "Corporate Events",
      description:
        "Impress your clients and team with sophisticated corporate events on board our luxury yachts. Perfect for meetings and celebrations.",
      image: "/images/yachtphoto2.jpg",
      price: "From AED 2,500/hour",
      duration: "4-12 hours",
      capacity: "Up to 50 guests",
      category: "corporate",
      features: [
        "AV Equipment",
        "Conference Setup",
        "Professional Staff",
        "Catering Service",
      ],
      popular: false,
    },
    {
      id: 3,
      title: "Wedding Celebrations",
      description:
        "Celebrate your special day with a breathtaking wedding ceremony and reception on the beautiful waters of Dubai.",
      image: "/images/yachtphoto3.jpg",
      price: "From AED 5,000/hour",
      duration: "6-12 hours",
      capacity: "Up to 100 guests",
      category: "wedding",
      features: [
        "Wedding Decor",
        "Professional Photography",
        "Live Music",
        "Gourmet Menu",
      ],
      popular: true,
    },
    {
      id: 4,
      title: "Birthday Parties",
      description:
        "Make your birthday unforgettable with a luxury yacht party surrounded by friends and stunning views.",
      image: "/images/yachtphoto4.jpg",
      price: "From AED 1,800/hour",
      duration: "3-6 hours",
      capacity: "Up to 30 guests",
      category: "celebration",
      features: ["Party Decor", "Sound System", "Catering", "Water Activities"],
      popular: false,
    },
    {
      id: 5,
      title: "Fishing Trips",
      description:
        "Enjoy deep sea fishing adventures with professional equipment and experienced crew in the rich waters of the Arabian Gulf.",
      image: "/images/yachtphoto5.jpg",
      price: "From AED 1,200/hour",
      duration: "4-8 hours",
      capacity: "Up to 8 guests",
      category: "fishing",
      features: [
        "Fishing Gear",
        "Expert Guide",
        "Refreshments",
        "Catch Cleaning",
      ],
      popular: false,
    },
    {
      id: 6,
      title: "Luxury Sightseeing",
      description:
        "Discover Dubai's iconic landmarks from the water with our luxury sightseeing tours. Perfect for tourists and special occasions.",
      image: "/images/yachtphoto1.jpg",
      price: "From AED 900/hour",
      duration: "2-4 hours",
      capacity: "Up to 15 guests",
      category: "sightseeing",
      features: ["Tour Guide", "Photo Stops", "Refreshments", "Sunset Views"],
      popular: true,
    },
  ];

  const categories = [
    { id: "all", name: "All Services", icon: FaShip, count: services.length },
    {
      id: "private",
      name: "Private Charter",
      icon: FaUsers,
      count: services.filter((s) => s.category === "private").length,
    },
    {
      id: "corporate",
      name: "Corporate Events",
      icon: FaCalendarAlt,
      count: services.filter((s) => s.category === "corporate").length,
    },
    {
      id: "wedding",
      name: "Weddings",
      icon: FaStar,
      count: services.filter((s) => s.category === "wedding").length,
    },
    {
      id: "celebration",
      name: "Celebrations",
      icon: FaCocktail,
      count: services.filter((s) => s.category === "celebration").length,
    },
    {
      id: "fishing",
      name: "Fishing Trips",
      icon: FaFish,
      count: services.filter((s) => s.category === "fishing").length,
    },
    {
      id: "sightseeing",
      name: "Sightseeing",
      icon: FaUmbrellaBeach,
      count: services.filter((s) => s.category === "sightseeing").length,
    },
  ];

  const filteredServices =
    activeCategory === "all"
      ? services
      : services.filter((service) => service.category === activeCategory);

  return (
    <div className=" bg-[#151922] min-h-screen">
      {/* Hero Section */}
      <div className="relative h-96 bg-cover bg-center bg-no-repeat">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/images/yachtphoto1.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Luxury Adsamy Yachts Services
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8">
              Experience Dubai's finest yacht charters for every occasion
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-2 text-white">
                <FaStar className="text-yellow-400" />
                <span>5-Star Rated</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <FaShip className="text-yellow-400" />
                <span>Premium Yachts</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <FaClock className="text-yellow-400" />
                <span>24/7 Service</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Categories Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center gap-3 px-6 py-4 rounded-2xl transition-all duration-300 ${
                  activeCategory === category.id
                    ? "bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold shadow-2xl transform scale-105"
                    : "bg-white/10 text-white border border-white/20 hover:bg-white/20"
                }`}
              >
                <IconComponent className="text-xl" />
                <span>{category.name}</span>
                <span
                  className={`px-2 py-1 text-xs rounded-full ${
                    activeCategory === category.id
                      ? "bg-black/20"
                      : "bg-white/10"
                  }`}
                >
                  {category.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 overflow-hidden hover:shadow-2xl transition-all duration-300 group"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {service.popular && (
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-yellow-400 text-black text-sm font-bold rounded-full flex items-center gap-1">
                      <FaStar className="text-sm" />
                      Popular
                    </span>
                  </div>
                )}
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-black/70 text-white text-sm font-semibold rounded-full">
                    {service.price}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-yellow-400 transition-colors">
                  {service.title}
                </h3>

                <p className="text-gray-300 mb-4 line-clamp-2">
                  {service.description}
                </p>

                {/* Service Details */}
                <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                  <div className="flex items-center gap-1">
                    <FaClock className="text-yellow-400" />
                    <span>{service.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FaUsers className="text-yellow-400" />
                    <span>{service.capacity}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="text-white font-semibold mb-2">Includes:</h4>
                  <div className="flex flex-wrap gap-2">
                    {service.features.map((feature, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-white/5 text-gray-300 text-sm rounded-full border border-white/10"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <button className="w-full cursor-pointer bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-semibold py-3 px-4 rounded-lg hover:from-yellow-500 hover:to-orange-600 transition-all duration-300 transform hover:scale-105">
                      Book Now
                    </button>
                  </a>
                  <button className="px-4 py-3 bg-white/10 text-white border border-white/20 rounded-lg hover:bg-white/20 transition-colors">
                    Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-8 md:p-12 text-center text-black">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Set Sail?
          </h2>
          <p className="text-black/80 text-lg mb-8 max-w-2xl mx-auto">
            Contact us now to customize your perfect yacht experience. Our team
            is available 24/7 to assist you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-black text-white px-8 py-4 rounded-lg font-bold hover:bg-gray-800 transition-colors">
              Call Now: +971 50 123 4567
            </button>
            <button className="bg-white text-black px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-colors">
              Get Custom Quote
            </button>
          </div>
        </div>

        {/* Additional Info Sections */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="text-center p-6 bg-white/10 rounded-2xl border border-white/20">
            <div className="text-4xl mb-4">🛥️</div>
            <h3 className="text-xl font-bold text-white mb-2">Premium Fleet</h3>
            <p className="text-gray-300">
              Modern, luxurious yachts maintained to the highest standards
            </p>
          </div>

          <div className="text-center p-6 bg-white/10 rounded-2xl border border-white/20">
            <div className="text-4xl mb-4">⭐</div>
            <h3 className="text-xl font-bold text-white mb-2">
              5-Star Service
            </h3>
            <p className="text-gray-300">
              Professional crew dedicated to your comfort and satisfaction
            </p>
          </div>

          <div className="text-center p-6 bg-white/10 rounded-2xl border border-white/20">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-bold text-white mb-2">
              Custom Packages
            </h3>
            <p className="text-gray-300">
              Tailored experiences for every occasion and budget
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
