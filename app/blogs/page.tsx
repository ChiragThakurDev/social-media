"use client";
import React from "react";
import { useState } from "react";
import Link from "next/link";

interface Blog {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    avatar: string;
    bio: string;
  };
  coverImage: string;
  category: string;
  tags: string[];
  readTime: string;
  likes: number;
  comments: number;
  views: number;
  isFeatured?: boolean;
  isBookmarked?: boolean;
  createdAt: string;
}

const mockBlogs: Blog[] = [
  {
    id: 1,
    title: "Getting Started with Next.js 14",
    excerpt:
      "Learn how to build modern web applications with Next.js 14 and the App Router.",
    content:
      "Next.js 14 introduces the App Router, Server Components, and many more features...",
    author: {
      name: "TechWriter",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      bio: "Full-stack developer passionate about web technologies",
    },
    coverImage:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop",
    category: "Development",
    tags: ["Next.js", "React", "Web Dev"],
    readTime: "8 min read",
    likes: 234,
    comments: 45,
    views: 1250,
    isFeatured: true,
    isBookmarked: false,
    createdAt: "2 days ago",
  },
  {
    id: 2,
    title: "The Future of AI in Web Development",
    excerpt:
      "Exploring how artificial intelligence is transforming the way we build websites.",
    content:
      "AI is revolutionizing web development in numerous ways, from code generation to design...",
    author: {
      name: "AIExpert",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      bio: "AI researcher and tech enthusiast",
    },
    coverImage:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop",
    category: "Artificial Intelligence",
    tags: ["AI", "Machine Learning", "Future Tech"],
    readTime: "12 min read",
    likes: 456,
    comments: 89,
    views: 2340,
    isFeatured: true,
    isBookmarked: true,
    createdAt: "5 days ago",
  },
  {
    id: 3,
    title: "Mastering Tailwind CSS",
    excerpt:
      "A comprehensive guide to building beautiful UIs with Tailwind CSS.",
    content:
      "Tailwind CSS is a utility-first CSS framework that allows you to build custom designs...",
    author: {
      name: "CSSMaster",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      bio: "UI/UX designer and CSS enthusiast",
    },
    coverImage:
      "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800&h=400&fit=crop",
    category: "CSS",
    tags: ["Tailwind", "CSS", "UI Design"],
    readTime: "10 min read",
    likes: 189,
    comments: 34,
    views: 890,
    isBookmarked: false,
    createdAt: "1 week ago",
  },
  {
    id: 4,
    title: "Building Scalable APIs with Node.js",
    excerpt:
      "Best practices for designing and building scalable backend services.",
    content:
      "When building APIs with Node.js, it is important to consider scalability from the start...",
    author: {
      name: "BackendDev",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
      bio: "Backend engineer specializing in distributed systems",
    },
    coverImage:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop",
    category: "Backend",
    tags: ["Node.js", "API", "Backend"],
    readTime: "15 min read",
    likes: 312,
    comments: 67,
    views: 1560,
    isBookmarked: false,
    createdAt: "2 weeks ago",
  },
  {
    id: 5,
    title: "Introduction to TypeScript",
    excerpt: "Why TypeScript is essential for modern JavaScript development.",
    content:
      "TypeScript adds static typing to JavaScript, helping developers catch errors early...",
    author: {
      name: "TypeScriptGuru",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
      bio: "TypeScript advocate and JavaScript expert",
    },
    coverImage:
      "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=400&fit=crop",
    category: "TypeScript",
    tags: ["TypeScript", "JavaScript", "Programming"],
    readTime: "7 min read",
    likes: 278,
    comments: 56,
    views: 1120,
    isBookmarked: true,
    createdAt: "3 weeks ago",
  },
  {
    id: 6,
    title: "Web Security Best Practices",
    excerpt: "Essential security measures every developer should implement.",
    content:
      "Web security is critical in today's digital landscape. Here are the top practices...",
    author: {
      name: "SecurityExpert",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
      bio: "Cybersecurity professional and ethical hacker",
    },
    coverImage:
      "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&h=400&fit=crop",
    category: "Security",
    tags: ["Security", "Web Dev", "Best Practices"],
    readTime: "11 min read",
    likes: 445,
    comments: 78,
    views: 2100,
    isBookmarked: false,
    createdAt: "1 month ago",
  },
];

const categories = [
  "All",
  "Development",
  "Artificial Intelligence",
  "CSS",
  "Backend",
  "TypeScript",
  "Security",
];

const popularTags = [
  "JavaScript",
  "React",
  "Next.js",
  "AI",
  "CSS",
  "Node.js",
  "TypeScript",
  "Security",
];

export default function Blogs() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [blogs] = useState(mockBlogs);
  const [bookmarkedBlogs, setBookmarkedBlogs] = useState<number[]>([]);
  const [showBookmarks, setShowBookmarks] = useState(false);
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const featuredBlogs = blogs.filter((blog) => blog.isFeatured);
  const popularBlogs = [...blogs].sort((a, b) => b.views - a.views).slice(0, 5);

  const filteredBlogs = blogs.filter((blog) => {
    const matchesCategory =
      selectedCategory === "All" || blog.category === selectedCategory;
    const matchesSearch =
      blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesBookmark = showBookmarks
      ? bookmarkedBlogs.includes(blog.id)
      : true;
    return matchesCategory && matchesSearch && matchesBookmark;
  });

  const handleBookmark = (blogId: number) => {
    if (bookmarkedBlogs.includes(blogId)) {
      setBookmarkedBlogs(bookmarkedBlogs.filter((id) => id !== blogId));
    } else {
      setBookmarkedBlogs([...bookmarkedBlogs, blogId]);
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail("");
    }
  };

  return (
    <div className="w-full max-w-full bg-gradient-to-br from-gray-50 via-white to-blue-50 min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Discover Amazing Stories
              </h1>
              <p className="text-lg opacity-90 mb-6">
                Explore the latest articles from our community of writers
              </p>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-pink-500 hover:bg-pink-600 rounded-lg font-medium transition-colors"
                >
                  {isSubscribed ? "Subscribed!" : "Subscribe"}
                </button>
              </form>
            </div>
            <div className="hidden md:block relative">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-yellow-400 rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute -bottom-5 -left-5 w-32 h-32 bg-green-400 rounded-full opacity-20 animate-pulse"></div>
              <div className="relative grid grid-cols-2 gap-4">
                {featuredBlogs.slice(0, 4).map((blog, idx) => (
                  <div
                    key={blog.id}
                    className={`rounded-xl overflow-hidden shadow-lg transform hover:scale-105 transition-transform ${
                      idx === 0 ? "col-span-2" : ""
                    }`}
                  >
                    <img
                      src={blog.coverImage}
                      alt={blog.title}
                      className="w-full h-32 object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="flex-1">
            {/* Search and Filter */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
              <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center mb-4">
                <h1 className="text-3xl font-bold text-gray-900">Blogs</h1>
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowBookmarks(false)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      !showBookmarks
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    All Blogs
                  </button>
                  <button
                    onClick={() => setShowBookmarks(true)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-1 ${
                      showBookmarks
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4"
                      fill={showBookmarks ? "currentColor" : "none"}
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                      />
                    </svg>
                    Saved ({bookmarkedBlogs.length})
                  </button>
                </div>
              </div>

              <div className="relative mb-4">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg
                    className="h-5 w-5 text-gray-400"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
                <input
                  type="text"
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl leading-5 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Search blogs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      selectedCategory === category
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Featured Blogs */}
            {!showBookmarks && featuredBlogs.length > 0 && (
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="text-yellow-500">⭐</span> Featured
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {featuredBlogs.map((blog) => (
                    <div
                      key={blog.id}
                      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group"
                    >
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={blog.coverImage}
                          alt={blog.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1 bg-blue-600 text-white text-xs font-medium rounded-full">
                            Featured
                          </span>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleBookmark(blog.id);
                          }}
                          className="absolute top-4 right-4 p-2 bg-white/90 hover:bg-white rounded-full transition-colors"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill={
                              bookmarkedBlogs.includes(blog.id)
                                ? "currentColor"
                                : "none"
                            }
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                            />
                          </svg>
                        </button>
                      </div>
                      <div className="p-5">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs font-medium rounded">
                            {blog.category}
                          </span>
                          <span className="text-xs text-gray-500 flex items-center gap-1">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-3 w-3"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                              />
                            </svg>
                            {blog.readTime}
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                          {blog.title}
                        </h3>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                          {blog.excerpt}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <img
                              src={blog.author.avatar}
                              alt={blog.author.name}
                              className="w-8 h-8 rounded-full object-cover"
                            />
                            <span className="text-sm text-gray-700">
                              {blog.author.name}
                            </span>
                          </div>
                          <span className="text-xs text-gray-500">
                            {blog.createdAt}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Blog Grid */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {showBookmarks ? "Saved Blogs" : "Latest Articles"}
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {filteredBlogs.map((blog) => (
                  <div
                    key={blog.id}
                    className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all cursor-pointer group hover:-translate-y-1"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={blog.coverImage}
                        alt={blog.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleBookmark(blog.id);
                        }}
                        className="absolute top-3 right-3 p-2 bg-white/90 hover:bg-white rounded-full transition-colors"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4"
                          fill={
                            bookmarkedBlogs.includes(blog.id)
                              ? "currentColor"
                              : "none"
                          }
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                          />
                        </svg>
                      </button>
                      <div className="absolute bottom-3 left-3 flex items-center gap-2">
                        <span className="px-2 py-1 bg-white/90 text-gray-800 text-xs font-medium rounded">
                          {blog.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                        {blog.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        {blog.excerpt}
                      </p>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {blog.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t">
                        <div className="flex items-center space-x-2">
                          <img
                            src={blog.author.avatar}
                            alt={blog.author.name}
                            className="w-6 h-6 rounded-full object-cover"
                          />
                          <span className="text-sm text-gray-700">
                            {blog.author.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-3 w-3"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                              />
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                              />
                            </svg>
                            {blog.views}
                          </span>
                          <span className="flex items-center gap-1">
                            ❤️ {blog.likes}
                          </span>
                          <span className="flex items-center gap-1">
                            💬 {blog.comments}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {filteredBlogs.length === 0 && (
                <div className="text-center py-16 bg-white rounded-2xl shadow-lg">
                  <div className="text-6xl mb-4">📚</div>
                  <p className="text-gray-500 text-lg">
                    {showBookmarks
                      ? "No saved blogs yet. Bookmark some blogs to see them here!"
                      : "No blogs found matching your criteria."}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="w-full lg:w-80 space-y-6">
            {/* Create Blog Button */}
            <Link
              href="/blogs/create"
              className="block w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all text-center font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              ✍️ Create New Blog
            </Link>

            {/* Popular Blogs */}
            <div className="bg-white rounded-2xl shadow-lg p-5">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="text-red-500">🔥</span> Trending
              </h3>
              <div className="space-y-4">
                {popularBlogs.slice(0, 5).map((blog, idx) => (
                  <div
                    key={blog.id}
                    className="flex gap-3 cursor-pointer group"
                  >
                    <div className="text-2xl font-bold text-gray-300 group-hover:text-blue-600">
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
                        {blog.title}
                      </h4>
                      <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                        <span>{blog.views} views</span>
                        <span>•</span>
                        <span>{blog.likes} likes</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Popular Tags */}
            <div className="bg-white rounded-2xl shadow-lg p-5">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="text-green-500">🏷️</span> Popular Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {popularTags.map((tag) => (
                  <button
                    key={tag}
                    className="px-3 py-1.5 bg-gradient-to-r from-gray-50 to-gray-100 text-gray-700 text-sm rounded-full hover:from-blue-50 hover:to-purple-50 hover:text-blue-600 transition-colors"
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Authors */}
            <div className="bg-white rounded-2xl shadow-lg p-5">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <span className="text-purple-500">✍️</span> Top Authors
              </h3>
              <div className="space-y-4">
                {[...new Set(blogs.map((b) => b.author))]
                  .slice(0, 4)
                  .map((author) => (
                    <div key={author.name} className="flex items-center gap-3">
                      <img
                        src={author.avatar}
                        alt={author.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-gray-900">
                          {author.name}
                        </h4>
                        <p className="text-xs text-gray-500 line-clamp-1">
                          {author.bio}
                        </p>
                      </div>
                      <button className="text-blue-600 text-sm hover:text-blue-700">
                        Follow
                      </button>
                    </div>
                  ))}
              </div>
            </div>

            {/* Newsletter */}
            <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl shadow-lg p-5 text-white">
              <h3 className="text-lg font-bold mb-2">Stay Updated!</h3>
              <p className="text-sm opacity-90 mb-4">
                Get the latest blogs delivered to your inbox
              </p>
              <form onSubmit={handleSubscribe} className="space-y-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="w-full px-4 py-2 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
                <button
                  type="submit"
                  className="w-full py-2 bg-white text-purple-600 rounded-lg font-medium hover:bg-gray-100 transition-colors"
                >
                  {isSubscribed ? "✓ Subscribed!" : "Subscribe"}
                </button>
              </form>
            </div>

            {/* Stats */}
            <div className="bg-white rounded-2xl shadow-lg p-5">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Community Stats
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-blue-50 rounded-xl">
                  <div className="text-2xl font-bold text-blue-600">2.5K</div>
                  <div className="text-xs text-gray-600">Articles</div>
                </div>
                <div className="text-center p-3 bg-purple-50 rounded-xl">
                  <div className="text-2xl font-bold text-purple-600">150K</div>
                  <div className="text-xs text-gray-600">Readers</div>
                </div>
                <div className="text-center p-3 bg-pink-50 rounded-xl">
                  <div className="text-2xl font-bold text-pink-600">500+</div>
                  <div className="text-xs text-gray-600">Authors</div>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-xl">
                  <div className="text-2xl font-bold text-green-600">1M+</div>
                  <div className="text-xs text-gray-600">Reads</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
