"use client";
import Image from "next/image";
import SliderHome from "./_components/sliderHome/page";
import {
  FaAnchor,
  FaWater,
  FaStar,
  FaUmbrellaBeach,
  FaCocktail,
  FaFish,
  FaSnowflake,
  FaBed,
  FaToilet,
  FaCouch,
  FaUtensils,
  FaSun,
  FaChair,
  FaBlender,
  FaWind,
} from "react-icons/fa";
import { TbToolsKitchen2 } from "react-icons/tb";
import { MdTableBar } from "react-icons/md";
import Reviews from "./_components/reviews/reviews";
import Stats from "./_components/stats/page";
import PeopleAlsoAsk from "./_components/ask/page";
import Link from "next/link";

export default function Home() {
  const phoneNumber = "201095435168";
  const whatsappMessage = "Hello, I would like to book a yacht!";

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const yachts = [
    {
      id: 1,
      name: "44 FT Yacht - Rashid Majesty",
      oldPrice: "Dh 900",
      price: "Dh 599",
      length: "44 FT",
      cabin: "3",
      capacity: "10",
      build: "Majesty",
      image: "/images/yachtphoto1.jpg",
    },
    {
      id: 2,
      name: "40 FT Yacht - Rashid VanDutch",
      oldPrice: "Dh 2,499",
      price: "Dh 1,999",
      length: "40 FT",
      cabin: "1",
      capacity: "6",
      build: "VanDutch",
      image: "/images/yachtphoto2.jpg",
    },
    {
      id: 3,
      name: "54 FT Yacht - Rashid Pershing (White)",
      oldPrice: "Dh 4,500",
      price: "Dh 3,500",
      length: "54 FT",
      cabin: "2",
      capacity: "8",
      build: "Pershing",
      image: "/images/yachtphoto3.jpg",
    },
    {
      id: 4,
      name: "54 FT Yacht - Rashid Pershing",
      oldPrice: "Dh 2,499",
      price: "Dh 1,999",
      length: "54 FT",
      cabin: "2",
      capacity: "8",
      build: "Pershing",
      image: "/images/yachtphoto4.jpg",
    },
    {
      id: 5,
      name: "40 FT Yacht - Rashid VanDutch",
      oldPrice: "Dh 900",
      price: "Dh 599",
      length: "40 FT",
      cabin: "1",
      capacity: "6",
      build: "VanDutch",
      image: "/images/yachtphoto5.jpg",
    },
    {
      id: 6,
      name: "44 FT Yacht - Rashid Majesty",
      oldPrice: "Dh 4,500",
      price: "Dh 3,500",
      length: "44 FT",
      cabin: "3",
      capacity: "10",
      build: "Majesty",
      image: "/images/yachtphoto1.jpg",
    },
    {
      id: 7,
      name: "54 FT Yacht - Rashid Pershing (White)",
      oldPrice: "Dh 2,499",
      price: "Dh 1,999",
      length: "54 FT",
      cabin: "2",
      capacity: "8",
      build: "Pershing",
      image: "/images/yachtphoto2.jpg",
    },
    {
      id: 8,
      name: "40 FT Yacht - Rashid VanDutch",
      oldPrice: "Dh 900",
      price: "Dh 599",
      length: "40 FT",
      cabin: "1",
      capacity: "6",
      build: "VanDutch",
      image: "/images/yachtphoto3.jpg",
    },
    {
      id: 9,
      name: "44 FT Yacht - Rashid Majesty",
      oldPrice: "Dh 4,500",
      price: "Dh 3,500",
      length: "44 FT",
      cabin: "3",
      capacity: "10",
      build: "Majesty",
      image: "/images/yachtphoto4.jpg",
    },
  ];

  const leftFeatures = [
    {
      icon: <FaAnchor className="text-xl" />,
      title: "Premium Yachts",
      description:
        "Luxurious and well-maintained yachts for the ultimate sea experience",
    },
    {
      icon: <FaWater className="text-xl" />,
      title: "Expert Crew",
      description:
        "Professional and experienced crew members ensuring your safety and comfort",
    },
    {
      icon: <FaStar className="text-xl" />,
      title: "5-Star Service",
      description:
        "Exceptional hospitality and personalized service throughout your journey",
    },
  ];

  const rightFeatures = [
    {
      icon: <FaUmbrellaBeach className="text-xl" />,
      title: "Exclusive Destinations",
      description:
        "Access to the most beautiful and secluded beaches and coves",
    },
    {
      icon: <FaCocktail className="text-xl" />,
      title: "Luxury Amenities",
      description:
        "Premium facilities including gourmet catering and entertainment systems",
    },
    {
      icon: <FaFish className="text-xl" />,
      title: "Water Activities",
      description:
        "Snorkeling, fishing, and various water sports equipment available",
    },
  ];

  const features = [
    { icon: FaSnowflake, text: "Air conditioned" },
    { icon: FaWind, text: "Fridge" },
    { icon: FaBed, text: "Bed Room: 5" },
    { icon: FaChair, text: "Seating Area On The Fly" },
    { icon: FaToilet, text: "Toilet: 4" },
    { icon: MdTableBar, text: "Bridge with Tables" },
    { icon: FaCouch, text: "Big Saloon" },
    { icon: FaSun, text: "Two Sun Bed On The Front" },
    { icon: FaUtensils, text: "Dining Area With Table" },
    { icon: FaSun, text: "Deck" },
    { icon: TbToolsKitchen2, text: "Bar Kitchen" },
    { icon: FaCouch, text: "Lounging Areas" },
    { icon: FaBlender, text: "Microwave" },
  ];

  return (
    <main className="bg-[#151922]">
      <SliderHome />

      {/* Yachts Section */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-center text-3xl font-bold text-white mb-16">
          Yacht Booking
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          {yachts.map((yacht, index) => (
            <div
              key={yacht.id}
              className={`relative bg-transparent transition-all duration-300 ${
                index % 3 === 1 ? "-mt-8" : "mt-0"
              }`}
            >
              {/* Main Card Container */}
              <div className="bg-[#0f1218] text-white rounded-2xl shadow-2xl overflow-hidden border border-gray-800">
                {/* Image with Large Bottom Space */}
                <div className="h-48 w-full overflow-hidden relative mb-16">
                  <Image
                    src={yacht.image}
                    alt={yacht.name}
                    width={400}
                    height={192}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content Card */}
                <div className="relative -top-12 mx-4">
                  <div className="bg-[#0f1218] rounded-xl border border-gray-700 shadow-lg p-5">
                    {/* Title */}
                    <h2 className="text-lg font-bold text-center mb-4 text-white">
                      {yacht.name}
                    </h2>

                    {/* Price Section */}
                    <div className="flex justify-center items-baseline gap-3 mb-6">
                      <span className="text-gray-400 line-through text-sm">
                        {yacht.oldPrice}
                      </span>
                      <span className="text-yellow-400 font-bold text-xl">
                        {yacht.price}
                      </span>
                      <span className="text-gray-400 text-xs">Per Hour</span>
                    </div>

                    {/* Info Grid */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="text-center p-3 bg-[#151922] rounded-lg border border-gray-800">
                        <p className="text-gray-400 text-sm mb-1">Length</p>
                        <p className="text-white font-semibold">
                          {yacht.length}
                        </p>
                      </div>
                      <div className="text-center p-3 bg-[#151922] rounded-lg border border-gray-800">
                        <p className="text-gray-400 text-sm mb-1">Cabin</p>
                        <p className="text-white font-semibold">
                          {yacht.cabin}
                        </p>
                      </div>
                      <div className="text-center p-3 bg-[#151922] rounded-lg border border-gray-800">
                        <p className="text-gray-400 text-sm mb-1">Capacity</p>
                        <p className="text-white font-semibold">
                          {yacht.capacity}
                        </p>
                      </div>
                      <div className="text-center p-3 bg-[#151922] rounded-lg border border-gray-800">
                        <p className="text-gray-400 text-sm mb-1">Build</p>
                        <p className="text-white font-semibold">
                          {yacht.build}
                        </p>
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex border-t border-gray-700 pt-4">
                      <button className="flex-1 py-3 bg-white text-black font-semibold hover:bg-gray-200 transition text-sm rounded-l-lg border border-gray-300">
                        EASY BOOKING
                      </button>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1"
                      >
                        <button className="w-full py-3 cursor-pointer text-black bg-gradient-to-r from-yellow-400 to-orange-500  font-semibold  transition text-sm rounded-r-lg border border-red-700">
                          BOOK NOW
                        </button>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <Stats />

      {/* Why Choose Our Yachts Section */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* العنوان الرئيسي */}
        <div className="text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Why Choose Our Yachts
          </h2>
          <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
            Experience the ultimate luxury and comfort with our premium yacht
            services
          </p>
        </div>

        {/* محتوى الميزات مع الصورة في المنتصف */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* الميزات اليسرى */}
          <div className="lg:w-2/5">
            {leftFeatures.map((feature, index) => (
              <div
                key={index}
                className="bg-[#0f1218] border border-[#f68b1e]/30 md:border-gray-800 p-6 rounded-xl shadow-lg mb-6 flex items-start transition-all duration-300 hover:shadow-xl hover:border-[#f68b1e]/30"
              >
                <div className="text-[#f68b1e] mr-4 p-3 bg-[#1a1f2e] rounded-full">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 text-sm">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* الصورة في المنتصف */}
          <div className="lg:w-1/3 flex justify-center">
            <div className="relative w-full max-w-md h-80 overflow-hidden rounded-2xl border-2 border-[#f68b1e]">
              {/* <Image
                src="/images/yachtphoto2.jpg"
                alt="Luxury Yacht Experience"
                fill
                className="object-cover"
              /> */}
              <Image
                src="/images/yachtphoto2.jpg"
                alt="Luxury Yacht Experience"
                width={400}
                height={320}
                className="object-cover rounded-2xl border-2 border-[#f68b1e]"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                <div className="p-6 text-white">
                  <h3 className="text-xl font-bold mb-2">Premium Experience</h3>
                  <p className="text-gray-200">Unforgettable moments at sea</p>
                </div>
              </div>
            </div>
          </div>

          {/* الميزات اليمنى */}
          <div className="lg:w-2/5">
            {rightFeatures.map((feature, index) => (
              <div
                key={index}
                className="bg-[#0f1218] border border-[#f68b1e]/30 md:border-gray-800 p-6 rounded-xl shadow-lg mb-6 flex items-start transition-all duration-300 hover:shadow-xl hover:border-[#f68b1e]/30"
              >
                <div className="text-[#f68b1e] mr-4 p-3 bg-[#1a1f2e] rounded-full">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 text-sm">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            Rashid SUPER YACHT CHARTER DUBAI
          </h1>
          <h2 className="text-2xl md:text-4xl font-semibold text-gray-200">
            13|ft Yacht - Rashid Sunseeker
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Left Column - Image */}
          <div className="lg:w-1/2">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/yachtphoto1.jpg"
                alt="Elite Sunseeker Yacht"
                width={800}
                height={600}
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>

              {/* Quick Info Overlay */}
              <div className="absolute bottom-4 left-4 right-4 bg-black/70 backdrop-blur-sm rounded-lg p-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                  <div>
                    <p className="text-gray-400 text-sm">Length</p>
                    <p className="font-bold text-lg text-white">131 FT</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Cabin</p>
                    <p className="font-bold text-lg text-white">5</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Capacity</p>
                    <p className="font-bold text-lg text-white">30</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Build</p>
                    <p className="font-bold text-lg text-white">Sunseeker</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Details */}
          <div className="lg:w-1/2 w-full space-y-6">
            {/* Features Grid */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 w-full">
              <h3 className="text-2xl font-bold mb-4 text-yellow-400">
                Features & Amenities
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                {features.map((feature, index) => {
                  const IconComponent = feature.icon;
                  return (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors w-full"
                    >
                      <IconComponent className="text-yellow-400 text-lg flex-shrink-0" />
                      <span className="text-gray-200 text-sm sm:text-base">
                        {feature.text}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Booking Section - في المنتصف تحت الصورة والمميزات */}
        <div className="mt-8 max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-6 sm:p-8 text-center shadow-2xl">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 sm:mb-6 text-white">
              READY FOR AN UNFORGETTABLE EXPERIENCE?
            </h3>

            {/* Price (if available) */}
            <div className="mb-6 sm:mb-8">
              <p className="text-white/80 text-xs sm:text-sm">STARTING FROM</p>
              <p className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
                AED 5,000
              </p>
              <p className="text-white/80 text-xs sm:text-sm">PER DAY</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <button className="bg-black text-white cursor-pointer px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold hover:bg-gray-800 transition-colors w-full sm:w-auto min-w-[160px] sm:min-w-[200px]">
                  FAST BOOKING
                </button>
              </a>
              <Link href="/contact">
                <button className="bg-white text-black cursor-pointer px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold hover:bg-gray-200 transition-colors w-full sm:w-auto min-w-[160px] sm:min-w-[200px]">
                  CONTACT US
                </button>
              </Link>
            </div>

            <p className="text-white/80 text-xs sm:text-sm mt-4 sm:mt-6">
              24/7 Customer Support • Best Price Guarantee
            </p>
          </div>
        </div>
      </div>

      <PeopleAlsoAsk />

      <Reviews />
    </main>
  );
}
