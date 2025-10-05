"use client";

import {
  FaFacebook,
  FaGoogle,
  FaStar,
  FaRegStar,
  FaStarHalfAlt,
} from "react-icons/fa";
import { SiTrustpilot } from "react-icons/si";

export default function Reviews() {
  const reviews = [
    {
      platform: "Facebook",
      icon: FaFacebook,
      rating: 4.6,
      reviewsCount: null,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      description: "4.6 Star Customer Reviews",
    },
    {
      platform: "Google",
      icon: FaGoogle,
      rating: 4.9,
      reviewsCount: "1100+",
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      description: "1100+ Customer Reviews averaging 4.9 Stars",
    },
    {
      platform: "Trustpilot",
      icon: SiTrustpilot,
      rating: 4.9,
      reviewsCount: null,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
      borderColor: "border-emerald-200",
      description: "4.9 Star Customer Reviews",
    },
  ];

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={i} className="text-yellow-400" />);
    }

    if (hasHalfStar) {
      stars.push(<FaStarHalfAlt key="half" className="text-yellow-400" />);
    }

    const remainingStars = 5 - stars.length;
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<FaRegStar key={`empty-${i}`} className="text-yellow-400" />);
    }

    return stars;
  };

  return (
    <div className="py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Reviews
          </h1>
          <p className="text-xl md:text-2xl text-white">
            Our clients' feedback
          </p>
        </div>

        {/* Reviews Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {reviews.map((review, index) => {
            const IconComponent = review.icon;
            return (
              <div
                key={index}
                className={`${review.bgColor} ${review.borderColor} border-2 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2`}
              >
                {/* Platform Icon and Name */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <IconComponent className={`text-3xl ${review.color}`} />
                    <span className="text-xl font-semibold text-gray-800">
                      {review.platform}
                    </span>
                  </div>
                </div>

                {/* Stars Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex gap-1">{renderStars(review.rating)}</div>
                  <span className="text-2xl font-bold text-gray-900">
                    {review.rating}
                  </span>
                </div>

                {/* Description */}
                <p className="text-gray-700 mb-6 text-lg">
                  {review.description}
                </p>

                {/* Reviews Count if exists */}
                {review.reviewsCount && (
                  <p className="text-gray-600 mb-6 font-medium">
                    {review.reviewsCount} Customer Reviews
                  </p>
                )}

                {/* View Button */}
                <button className="w-full py-3 px-6 bg-white border-2 border-gray-300 rounded-xl font-semibold text-gray-800 hover:bg-gray-50 hover:border-gray-400 transition-all duration-300 flex items-center justify-center gap-2 group">
                  View
                  <span className="text-lg group-hover:translate-x-1 transition-transform duration-300">
                    ⭕
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
