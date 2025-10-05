"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";

const slides = [
  {
    image: "/images/yachtvideo.mp4",
    title: "Gold's Yacht: Charter experts",
    description: "Yacht rental in Dubai",
    button: "Book Now",
  },
  {
    image: "/images/yachtphoto1.jpg",
    title: "Rent for 6 hrs and get Fruits & seabob free",
    description: "Yacht charter in Dubai",
    button: "Book Now",
  },
  {
    image: "/images/yachtphoto2.jpg",
    title: "Just rent 24 hrs and pay for 10 hrs only",
    description: "(jet ski & exotic fruits incl.)",
    button: "Book Now",
  },
  {
    image: "/images/yachtphoto3.jpg",
    title: "Exclusive Yacht Party",
    description: "Celebrate your special moments in style",
    button: "Book Now",
  },
  {
    image: "/images/yachtphoto4.jpg",
    title: "Luxury Interior",
    description: "Experience comfort with modern design inside our yachts",
    button: "Book Now",
  },
  {
    image: "/images/yachtphoto5.jpg",
    title: "Perfect Planning",
    description: "Enjoy seamless trips with professional crew & services",
    button: "Book Now",
  },
];

export default function SliderHome() {
  const [isMobile, setIsMobile] = useState(false);
  const swiperRef = useRef(null);

  const phoneNumber = "201095435168";
  const whatsappMessage = "Hello, I would like to book a yacht!";

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  return (
    <section className="relative w-full h-[70vh] md:h-screen">
      <Swiper
        ref={swiperRef}
        modules={[Navigation, Autoplay]}
        navigation={{
          prevEl: ".custom-prev",
          nextEl: ".custom-next",
        }}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        loop={true}
        className="w-full h-full"
        simulateTouch={true}
        allowTouchMove={true}
        shortSwipes={true}
        longSwipes={true}
        followFinger={true}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-[70vh] md:h-full">
              {/* خلفية: صورة أو فيديو */}
              {slide.image.endsWith(".mp4") ? (
                <video
                  src={slide.image}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="object-cover w-full h-full pointer-events-none"
                />
              ) : (
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  className="object-cover pointer-events-none"
                />
              )}

              {/* overlay */}
              <div className="absolute inset-0 bg-black/50"></div>

              {/* المحتوى - إضافة pointer-events-auto */}
              <div className="absolute inset-0 flex items-center justify-center text-center text-white px-6 pointer-events-none">
                <div className="max-w-2xl pointer-events-auto">
                  <h2 className="text-4xl md:text-6xl font-bold mb-4">
                    {slide.title}
                  </h2>
                  <p className="text-lg md:text-xl mb-6">{slide.description}</p>
                  {/* استبدال Link بـ a لفتح واتساب */}
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <button className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 cursor-pointer transition-all duration-300 px-8 py-4 rounded-full text-black font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105">
                      {slide.button}
                    </button>
                  </a>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* أزرار التنقل فقط */}
      <div className="absolute inset-0 flex items-center justify-between px-4 md:px-8 z-10 pointer-events-none">
        <button className="custom-prev bg-white/90 hover:bg-white cursor-pointer p-3 md:p-4 rounded-full text-black shadow-lg hover:shadow-xl transition-all duration-300 pointer-events-auto">
          <FaArrowLeft className="text-lg md:text-xl" />
        </button>
        <button className="custom-next bg-white/90 hover:bg-white cursor-pointer p-3 md:p-4 rounded-full text-black shadow-lg hover:shadow-xl transition-all duration-300 pointer-events-auto">
          <FaArrowRight className="text-lg md:text-xl" />
        </button>
      </div>
    </section>
  );
}
