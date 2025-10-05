"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaCalendar,
  FaUser,
  FaArrowRight,
  FaClock,
  FaSearch,
  FaTags,
} from "react-icons/fa";

export default function BlogsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const blogPosts = [
    {
      id: 1,
      title: "Top 10 Luxury Yacht Destinations in Dubai",
      excerpt:
        "Discover the most breathtaking locations to explore with your private yacht charter in Dubai.",
      image: "/images/yachtphoto1.jpg",
      date: "2024-12-15",
      author: "Captain Ahmed",
      readTime: "5 min read",
      category: "destinations",
      tags: ["dubai", "luxury", "travel"],
    },
    {
      id: 2,
      title: "How to Plan the Perfect Yacht Party",
      excerpt:
        "Everything you need to know to organize an unforgettable yacht party with friends and family.",
      image: "/images/yachtphoto2.jpg",
      date: "2024-12-10",
      author: "Event Manager Sarah",
      readTime: "7 min read",
      category: "events",
      tags: ["party", "events", "celebration"],
    },
    {
      id: 3,
      title: "Yacht Maintenance Tips for Longevity",
      excerpt:
        "Essential maintenance practices to keep your yacht in perfect condition throughout the year.",
      image: "/images/yachtphoto3.jpg",
      date: "2024-12-05",
      author: "Marine Expert John",
      readTime: "6 min read",
      category: "maintenance",
      tags: ["maintenance", "care", "tips"],
    },
    {
      id: 4,
      title: "Best Time of Year for Yacht Charter in UAE",
      excerpt:
        "Learn about the ideal seasons and weather conditions for the perfect yachting experience.",
      image: "/images/yachtphoto4.jpg",
      date: "2024-11-28",
      author: "Weather Specialist Maria",
      readTime: "4 min read",
      category: "seasons",
      tags: ["weather", "seasons", "uae"],
    },
    {
      id: 5,
      title: "Luxury Yacht Amenities You Didn't Know About",
      excerpt:
        "Explore the hidden luxury features and amenities available on modern super yachts.",
      image: "/images/yachtphoto5.jpg",
      date: "2024-11-20",
      author: "Luxury Consultant David",
      readTime: "8 min read",
      category: "luxury",
      tags: ["amenities", "luxury", "features"],
    },
    {
      id: 6,
      title: "Corporate Yacht Events: A Complete Guide",
      excerpt:
        "How to impress your clients and team with an exceptional corporate yacht event.",
      image: "/images/yachtphoto1.jpg",
      date: "2024-11-15",
      author: "Business Consultant Lisa",
      readTime: "6 min read",
      category: "corporate",
      tags: ["corporate", "business", "events"],
    },
  ];

  const categories = [
    { id: "all", name: "All Posts", count: blogPosts.length },
    {
      id: "destinations",
      name: "Destinations",
      count: blogPosts.filter((post) => post.category === "destinations")
        .length,
    },
    {
      id: "events",
      name: "Events",
      count: blogPosts.filter((post) => post.category === "events").length,
    },
    {
      id: "maintenance",
      name: "Maintenance",
      count: blogPosts.filter((post) => post.category === "maintenance").length,
    },
    {
      id: "seasons",
      name: "Seasons",
      count: blogPosts.filter((post) => post.category === "seasons").length,
    },
    {
      id: "luxury",
      name: "Luxury",
      count: blogPosts.filter((post) => post.category === "luxury").length,
    },
    {
      id: "corporate",
      name: "Corporate",
      count: blogPosts.filter((post) => post.category === "corporate").length,
    },
  ];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase())
      );
    const matchesCategory =
      selectedCategory === "all" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const popularPosts = blogPosts.slice(0, 3);

  return (
    <div className=" bg-[#151922] min-h-screen">
      {/* Hero Section */}
      <div className="relative h-80 bg-cover bg-center bg-no-repeat">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/images/yachtphoto2.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Our Blog
            </h1>
            <p className="text-xl md:text-2xl text-gray-300">
              Discover the latest insights, tips, and stories from the world of
              luxury yachting
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            {/* Search */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <FaSearch className="text-yellow-400" />
                Search Blog
              </h3>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400 transition-colors"
                />
                <FaSearch className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>
            </div>

            {/* Categories */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <h3 className="text-xl font-bold text-white mb-4">Categories</h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-300 ${
                      selectedCategory === category.id
                        ? "bg-yellow-400 text-black font-semibold"
                        : "text-gray-300 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span>{category.name}</span>
                      <span
                        className={`text-sm px-2 py-1 rounded-full ${
                          selectedCategory === category.id
                            ? "bg-black/20"
                            : "bg-white/10"
                        }`}
                      >
                        {category.count}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Popular Posts */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <h3 className="text-xl font-bold text-white mb-4">
                Popular Posts
              </h3>
              <div className="space-y-4">
                {popularPosts.map((post) => (
                  <Link key={post.id} href={`/blog/${post.id}`}>
                    <div className="flex gap-3 group cursor-pointer">
                      <div className="w-16 h-16 relative rounded-lg overflow-hidden flex-shrink-0">
                        <Image
                          src={post.image}
                          alt={post.title}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-white text-sm font-semibold group-hover:text-yellow-400 transition-colors line-clamp-2">
                          {post.title}
                        </h4>
                        <div className="flex items-center gap-2 text-gray-400 text-xs mt-1">
                          <FaCalendar className="text-yellow-400" />
                          {new Date(post.date).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <FaTags className="text-yellow-400" />
                Popular Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {Array.from(new Set(blogPosts.flatMap((post) => post.tags)))
                  .slice(0, 10)
                  .map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setSearchTerm(tag)}
                      className="px-3 py-1 bg-white/10 text-gray-300 rounded-full text-sm hover:bg-yellow-400 hover:text-black transition-all duration-300"
                    >
                      #{tag}
                    </button>
                  ))}
              </div>
            </div>
          </div>

          {/* Blog Posts */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 overflow-hidden hover:shadow-2xl transition-all duration-300 group"
                >
                  <Link href={`/blog/${post.id}`}>
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-yellow-400 text-black text-sm font-semibold rounded-full capitalize">
                          {post.category}
                        </span>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center gap-4 text-sm text-gray-400 mb-3">
                        <div className="flex items-center gap-1">
                          <FaCalendar className="text-yellow-400" />
                          {new Date(post.date).toLocaleDateString()}
                        </div>
                        <div className="flex items-center gap-1">
                          <FaUser className="text-yellow-400" />
                          {post.author}
                        </div>
                        <div className="flex items-center gap-1">
                          <FaClock className="text-yellow-400" />
                          {post.readTime}
                        </div>
                      </div>

                      <h2 className="text-xl font-bold text-white mb-3 group-hover:text-yellow-400 transition-colors line-clamp-2">
                        {post.title}
                      </h2>

                      <p className="text-gray-300 mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>

                      <div className="flex justify-between items-center">
                        <div className="flex flex-wrap gap-1">
                          {post.tags.slice(0, 2).map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-1 bg-white/5 text-gray-400 text-xs rounded"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center gap-2 text-yellow-400 group-hover:gap-3 transition-all duration-300 font-semibold">
                          Read More
                          <FaArrowRight className="text-sm" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>

            {/* No Results */}
            {filteredPosts.length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  No articles found
                </h3>
                <p className="text-gray-400">
                  Try adjusting your search or filter criteria
                </p>
                <button
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedCategory("all");
                  }}
                  className="mt-4 px-6 py-3 bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-500 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
