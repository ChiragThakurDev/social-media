"use client";

import React, { useState, useRef, useEffect } from "react";

interface Post {
  id: number;
  type: "post" | "video" | "blog";
  title: string;
  content: string;
  author: string;
  authorAvatar: string;
  likes: number;
  comments: number;
  shares: number;
  saves: number;
  imageUrl?: string;
  videoUrl?: string;
  isPinned?: boolean;
  location?: string;
  mood?: string;
  createdAt: string;
}

interface Mood {
  emoji: string;
  label: string;
}

const moods: Mood[] = [
  { emoji: "❤️", label: "Love" },
  { emoji: "😂", label: "Funny" },
  { emoji: "😮", label: "Wow" },
  { emoji: "😢", label: "Sad" },
  { emoji: "😡", label: "Angry" },
  { emoji: "🔥", label: "Fire" },
];

const mockPosts: Post[] = [
  {
    id: 1,
    type: "post",
    title: "Welcome to Orbito!",
    content:
      "This is your first post on the platform. Share your thoughts with the community!",
    author: "Admin",
    authorAvatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    likes: 42,
    comments: 15,
    shares: 8,
    saves: 12,
    imageUrl:
      "https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=1200&h=600&fit=crop",
    isPinned: true,
    location: "San Francisco, CA",
    mood: "❤️",
    createdAt: "2 hours ago",
  },
  {
    id: 2,
    type: "video",
    title: "Amazing Nature Documentary",
    content: "Check out this incredible video about wildlife in the forest.",
    author: "NatureLover",
    authorAvatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    likes: 128,
    comments: 45,
    shares: 23,
    saves: 34,
    videoUrl:
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200&h=600&fit=crop",
    location: "Amazon Rainforest",
    mood: "😮",
    createdAt: "5 hours ago",
  },
  {
    id: 3,
    type: "blog",
    title: "Getting Started with Next.js",
    content:
      "Learn how to build modern web applications with Next.js and React.",
    author: "TechWriter",
    authorAvatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
    likes: 89,
    comments: 23,
    shares: 15,
    saves: 45,
    imageUrl:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&h=600&fit=crop",
    location: "Remote",
    mood: "🔥",
    createdAt: "1 day ago",
  },
  {
    id: 4,
    type: "post",
    title: "Beautiful Sunset",
    content:
      "Captured this amazing sunset at the beach today. Nature is beautiful!",
    author: "PhotoEnthusiast",
    authorAvatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
    likes: 256,
    comments: 67,
    shares: 34,
    saves: 89,
    imageUrl:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&h=600&fit=crop",
    location: "Malibu Beach",
    createdAt: "2 days ago",
  },
  {
    id: 5,
    type: "video",
    title: "Cooking Masterclass",
    content:
      "Learn to cook delicious Italian pasta from scratch in this easy tutorial.",
    author: "ChefMaria",
    authorAvatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
    likes: 178,
    comments: 56,
    shares: 28,
    saves: 67,
    videoUrl:
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1200&h=600&fit=crop",
    location: "Italy",
    mood: "❤️",
    createdAt: "3 days ago",
  },
  {
    id: 6,
    type: "blog",
    title: "Travel Tips for 2024",
    content:
      "The best destinations to visit this year and tips for budget travel.",
    author: "TravelExpert",
    authorAvatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    likes: 145,
    comments: 38,
    shares: 56,
    saves: 123,
    imageUrl:
      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&h=600&fit=crop",
    location: "Tokyo, Japan",
    mood: "🔥",
    createdAt: "1 week ago",
  },
];

const trendingTopics = [
  { id: 1, name: "#WebDevelopment", posts: "12.5K" },
  { id: 2, name: "#JavaScript", posts: "10.2K" },
  { id: 3, name: "#AI", posts: "8.9K" },
  { id: 4, name: "#TechNews", posts: "7.3K" },
  { id: 5, name: "#Coding", posts: "6.1K" },
];

const suggestedUsers = [
  {
    id: 1,
    name: "Sarah Chen",
    username: "@sarahchen",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
    followers: "2.5K",
    isOnline: true,
  },
  {
    id: 2,
    name: "Mike Johnson",
    username: "@mikej",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    followers: "1.8K",
    isOnline: false,
  },
  {
    id: 3,
    name: "Emily Davis",
    username: "@emilyd",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
    followers: "3.2K",
    isOnline: true,
  },
];

const categories = [
  { id: 1, name: "Technology", icon: "💻", color: "bg-blue-100" },
  { id: 2, name: "Sports", icon: "⚽", color: "bg-green-100" },
  { id: 3, name: "Entertainment", icon: "🎬", color: "bg-purple-100" },
  { id: 4, name: "Music", icon: "🎵", color: "bg-pink-100" },
  { id: 5, name: "Food", icon: "🍕", color: "bg-orange-100" },
  { id: 6, name: "Travel", icon: "✈️", color: "bg-cyan-100" },
];

const currentUser = {
  name: "John Doe",
  username: "@johndoe",
  avatar:
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
  posts: 156,
  followers: 1289,
  following: 245,
  isOnline: true,
};

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [posts, setPosts] = useState(mockPosts);
  const [showMoodPicker, setShowMoodPicker] = useState<number | null>(null);
  const [savedPosts, setSavedPosts] = useState<number[]>([]);
  const [likedPosts, setLikedPosts] = useState<number[]>([]);
  const [showPostOptions, setShowPostOptions] = useState<number | null>(null);
  const [isTyping] = useState(false);
  const slideRef = useRef<HTMLDivElement>(null);

  const postsWithMedia = posts.filter((post) => post.imageUrl || post.videoUrl);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % postsWithMedia.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + postsWithMedia.length) % postsWithMedia.length,
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  const handleLike = (postId: number) => {
    if (likedPosts.includes(postId)) {
      setLikedPosts(likedPosts.filter((id) => id !== postId));
      setPosts(
        posts.map((p) => (p.id === postId ? { ...p, likes: p.likes - 1 } : p)),
      );
    } else {
      setLikedPosts([...likedPosts, postId]);
      setPosts(
        posts.map((p) => (p.id === postId ? { ...p, likes: p.likes + 1 } : p)),
      );
    }
  };

  const handleSave = (postId: number) => {
    if (savedPosts.includes(postId)) {
      setSavedPosts(savedPosts.filter((id) => id !== postId));
      setPosts(
        posts.map((p) => (p.id === postId ? { ...p, saves: p.saves - 1 } : p)),
      );
    } else {
      setSavedPosts([...savedPosts, postId]);
      setPosts(
        posts.map((p) => (p.id === postId ? { ...p, saves: p.saves + 1 } : p)),
      );
    }
  };

  const handleAddMood = (postId: number, mood: string) => {
    setPosts(posts.map((p) => (p.id === postId ? { ...p, mood } : p)));
    setShowMoodPicker(null);
  };

  const handlePinPost = (postId: number) => {
    setPosts(
      posts.map((p) => (p.id === postId ? { ...p, isPinned: !p.isPinned } : p)),
    );
    setShowPostOptions(null);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Featured Posts Slider */}
      {postsWithMedia.length > 0 && (
        <div className="w-full">
          <div className="relative bg-white shadow-md overflow-hidden">
            <div
              ref={slideRef}
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {postsWithMedia.map((post) => (
                <div key={post.id} className="w-full flex-shrink-0">
                  <div className="relative h-[50vh] md:h-[60vh]">
                    <img
                      src={post.imageUrl || post.videoUrl}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                      <div className="p-6 text-white">
                        <div className="flex items-center space-x-2 mb-2">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                              post.type === "video"
                                ? "bg-red-500"
                                : "bg-blue-500"
                            }`}
                          >
                            {post.type === "video" ? "🎬 Video" : "📷 Photo"}
                          </span>
                          {post.mood && (
                            <span className="text-xl">{post.mood}</span>
                          )}
                        </div>
                        <h3 className="text-2xl font-bold mb-2">
                          {post.title}
                        </h3>
                        <p className="text-sm opacity-90 line-clamp-2">
                          {post.content}
                        </p>
                        <div className="flex items-center mt-3 space-x-4 text-sm">
                          <span>❤️ {post.likes}</span>
                          <span>💬 {post.comments}</span>
                          <span>👤 @{post.author}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 19.5 8.25 12l7.5-7.5"
                />
              </svg>
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m8.25 4.5 7.5 7.5-7.5 7.5"
                />
              </svg>
            </button>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
              {postsWithMedia.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`w-2 h-2 rounded-full transition-colors ${idx === currentSlide ? "bg-white" : "bg-white/50"}`}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="max-w-[1920px] mx-auto px-4 py-6">
        <div className="flex gap-6">
          {/* Left Sidebar */}
          <div className="w-80 flex-shrink-0 hidden lg:block">
            <div className="space-y-6 overflow-y-auto max-h-[calc(100vh-180px)] scrollbar-hide pr-2">
              <div className="bg-white rounded-lg shadow-md p-4">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="relative">
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.name}
                      className="w-14 h-14 rounded-full object-cover"
                    />
                    <span className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {currentUser.name}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {currentUser.username}
                    </p>
                  </div>
                </div>
                <div className="flex justify-between text-center border-t pt-3">
                  <div>
                    <p className="font-bold text-gray-900">
                      {currentUser.posts}
                    </p>
                    <p className="text-xs text-gray-500">Posts</p>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">
                      {currentUser.followers}
                    </p>
                    <p className="text-xs text-gray-500">Followers</p>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">
                      {currentUser.following}
                    </p>
                    <p className="text-xs text-gray-500">Following</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-4">
                <h3 className="font-bold text-gray-900 mb-4">
                  Trending Topics
                </h3>
                <div className="space-y-3">
                  {trendingTopics.map((topic) => (
                    <div
                      key={topic.id}
                      className="flex justify-between items-center cursor-pointer hover:bg-gray-50 p-2 rounded"
                    >
                      <span className="font-medium text-blue-600">
                        {topic.name}
                      </span>
                      <span className="text-xs text-gray-500">
                        {topic.posts} posts
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-4">
                <h3 className="font-bold text-gray-900 mb-4">Who to Follow</h3>
                <div className="space-y-3">
                  {suggestedUsers.map((user) => (
                    <div
                      key={user.id}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="relative">
                          <img
                            src={user.avatar}
                            alt={user.name}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                          {user.isOnline && (
                            <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-sm text-gray-900">
                            {user.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {user.followers} followers
                          </p>
                        </div>
                      </div>
                      <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                        Follow
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-4">
                <h3 className="font-bold text-gray-900 mb-4">
                  Explore Categories
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {categories.map((category) => (
                    <div
                      key={category.id}
                      className={`${category.color} p-3 rounded-lg text-center cursor-pointer hover:opacity-80 transition-opacity`}
                    >
                      <span className="text-xl">{category.icon}</span>
                      <p className="text-xs font-medium text-gray-700 mt-1">
                        {category.name}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Main Feed */}
          <div className="flex-1 max-w-4xl mx-auto w-full">
            <div className="overflow-y-auto max-h-[calc(100vh-180px)] scrollbar-hide pr-2">
              <h1 className="text-2xl font-bold text-gray-900 mb-6">Feed</h1>

              {/* Create Post */}
              <div className="bg-white rounded-lg shadow-md p-4 mb-6">
                <div className="flex items-center space-x-4">
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <input
                    type="text"
                    placeholder="What's on your mind?"
                    className="flex-1 bg-gray-100 rounded-full px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex justify-between mt-4 pt-3 border-t">
                  <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-600">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <span className="text-sm font-medium">Photo</span>
                  </button>
                  <button className="flex items-center space-x-2 text-gray-600 hover:text-red-600">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                      />
                    </svg>
                    <span className="text-sm font-medium">Video</span>
                  </button>
                  <button className="flex items-center space-x-2 text-gray-600 hover:text-green-600">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    <span className="text-sm font-medium">Location</span>
                  </button>
                  <button className="flex items-center space-x-2 text-gray-600 hover:text-purple-600">
                    <span className="text-lg">🎭</span>
                    <span className="text-sm font-medium">Mood</span>
                  </button>
                  <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                    Post
                  </button>
                </div>
              </div>

              {/* Posts */}
              <div className="space-y-6">
                {posts.map((post) => (
                  <div
                    key={post.id}
                    className={`bg-white rounded-lg shadow-md overflow-hidden ${post.isPinned ? "ring-2 ring-blue-500" : ""}`}
                  >
                    {post.isPinned && (
                      <div className="bg-blue-50 px-4 py-2 flex items-center space-x-2 text-blue-600 text-sm">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4"
                          fill="none"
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
                        <span>Pinned Post</span>
                      </div>
                    )}
                    <div className="px-4 py-3 bg-gray-100 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="relative">
                          <img
                            src={post.authorAvatar}
                            alt={post.author}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                          <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-gray-100 rounded-full"></span>
                        </div>
                        <div>
                          <span className="font-medium text-gray-900">
                            @{post.author}
                          </span>
                          {post.location && (
                            <p className="text-xs text-gray-500 flex items-center">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-3 w-3 mr-1"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                />
                              </svg>
                              {post.location}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-gray-500">
                          {post.createdAt}
                        </span>
                        <div className="relative">
                          <button
                            onClick={() =>
                              setShowPostOptions(
                                showPostOptions === post.id ? null : post.id,
                              )
                            }
                            className="p-1 hover:bg-gray-200 rounded-full"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-5 w-5 text-gray-500"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"
                              />
                            </svg>
                          </button>
                          {showPostOptions === post.id && (
                            <div className="absolute right-0 top-8 bg-white shadow-lg rounded-lg py-2 z-10 min-w-[150px]">
                              <button
                                onClick={() => handlePinPost(post.id)}
                                className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 flex items-center space-x-2"
                              >
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="h-4 w-4"
                                  fill="none"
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
                                <span>
                                  {post.isPinned ? "Unpin" : "Pin"} Post
                                </span>
                              </button>
                              <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 flex items-center space-x-2">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="h-4 w-4"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
                                  />
                                </svg>
                                <span>Hide Post</span>
                              </button>
                              <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 flex items-center space-x-2">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  className="h-4 w-4"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M3.586 4.586A2 2 0 012 4v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1.586a2 2 0 01-1.414-.586l-.828-.828A2 2 0 009.586 2H6a2 2 0 00-2 2v1.586a2 2 0 01-.586 1.414l-.828.828A2 2 0 003.586 6.414V20a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1.586a2 2 0 01-1.414-.586l-.828-.828A2 2 0 019.586 2H6a2 2 0 00-2 2v1.586a2 2 0 01-.586 1.414l-.828.828A2 2 0 003.586 6.414z"
                                  />
                                </svg>
                                <span>Report</span>
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    <span
                      className={`ml-4 mt-2 inline-block px-3 py-1 rounded-full text-xs font-medium ${
                        post.type === "post"
                          ? "bg-blue-100 text-blue-800"
                          : post.type === "video"
                            ? "bg-red-100 text-red-800"
                            : "bg-green-100 text-green-800"
                      }`}
                    >
                      {post.type === "post" && "📝 Post"}
                      {post.type === "video" && "🎬 Video"}
                      {post.type === "blog" && "📝 Blog"}
                    </span>

                    {(post.imageUrl || post.videoUrl) && (
                      <div className="w-full h-80 bg-gray-200">
                        <img
                          src={post.imageUrl || post.videoUrl}
                          alt={post.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}

                    <div className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h2 className="text-xl font-semibold text-gray-900">
                          {post.title}
                        </h2>
                        {post.mood && (
                          <span className="text-2xl">{post.mood}</span>
                        )}
                      </div>
                      <p className="text-gray-600 mb-4">{post.content}</p>

                      <div className="flex items-center justify-between text-gray-500 border-b pb-3 mb-3">
                        <div className="flex items-center space-x-6">
                          <button
                            onClick={() => handleLike(post.id)}
                            className={`flex items-center space-x-2 transition-colors ${likedPosts.includes(post.id) ? "text-red-500" : "hover:text-red-500"}`}
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              fill={
                                likedPosts.includes(post.id)
                                  ? "currentColor"
                                  : "none"
                              }
                              viewBox="0 0 24 24"
                              strokeWidth={1.5}
                              stroke="currentColor"
                              className="w-5 h-5"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
                              />
                            </svg>
                            <span>{post.likes}</span>
                          </button>
                          <button className="flex items-center space-x-2 hover:text-blue-500 transition-colors">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                              strokeWidth={1.5}
                              stroke="currentColor"
                              className="w-5 h-5"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 0 1-.923 1.785A5.969 5.969 0 0 0 6 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337Z"
                              />
                            </svg>
                            <span>{post.comments}</span>
                          </button>
                          <button className="flex items-center space-x-2 hover:text-green-500 transition-colors">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                              strokeWidth={1.5}
                              stroke="currentColor"
                              className="w-5 h-5"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M7.217 10.907a2.25 2.25 0 1 0 0 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 1 0 3.935 2.186 2.25 2.25 0 0 0-3.935-2.186Zm0-12.814a2.25 2.25 0 1 0 3.933-2.185 2.25 2.25 0 0 0-3.933 2.185Z"
                              />
                            </svg>
                            <span>{post.shares}</span>
                          </button>
                        </div>
                        <div className="flex items-center space-x-4">
                          <button
                            onClick={() => handleSave(post.id)}
                            className={`transition-colors ${savedPosts.includes(post.id) ? "text-blue-500" : "hover:text-blue-500"}`}
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              fill={
                                savedPosts.includes(post.id)
                                  ? "currentColor"
                                  : "none"
                              }
                              viewBox="0 0 24 24"
                              strokeWidth={1.5}
                              stroke="currentColor"
                              className="w-5 h-5"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z"
                              />
                            </svg>
                          </button>
                          <button
                            onClick={() =>
                              setShowMoodPicker(
                                showMoodPicker === post.id ? null : post.id,
                              )
                            }
                            className="hover:text-purple-500 transition-colors"
                          >
                            <span className="text-xl">😊</span>
                          </button>
                        </div>
                      </div>

                      {/* Mood Picker */}
                      {showMoodPicker === post.id && (
                        <div className="bg-gray-50 rounded-lg p-3 mb-3 flex items-center justify-center space-x-4">
                          {moods.map((mood) => (
                            <button
                              key={mood.label}
                              onClick={() => handleAddMood(post.id, mood.emoji)}
                              className="flex flex-col items-center space-y-1 hover:bg-white p-2 rounded-lg transition-colors"
                            >
                              <span className="text-2xl">{mood.emoji}</span>
                              <span className="text-xs text-gray-500">
                                {mood.label}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Comments Preview */}
                      <div className="space-y-2">
                        <div className="flex items-start space-x-2">
                          <img
                            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop&crop=face"
                            alt=""
                            className="w-8 h-8 rounded-full"
                          />
                          <div className="bg-gray-100 rounded-lg px-3 py-2 flex-1">
                            <p className="text-sm">
                              <span className="font-medium">Sarah Chen</span>{" "}
                              Great post! 🔥
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start space-x-2">
                          <img
                            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face"
                            alt=""
                            className="w-8 h-8 rounded-full"
                          />
                          <div className="bg-gray-100 rounded-lg px-3 py-2 flex-1">
                            <p className="text-sm">
                              <span className="font-medium">Mike Johnson</span>{" "}
                              Awesome! 👏
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Typing Indicator */}
                      <div className="mt-3 flex items-center space-x-2 text-sm text-gray-500">
                        {isTyping && (
                          <>
                            <div className="flex space-x-1">
                              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                              <div
                                className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                                style={{ animationDelay: "0.1s" }}
                              ></div>
                              <div
                                className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                                style={{ animationDelay: "0.2s" }}
                              ></div>
                            </div>
                            <span>Emily Davis is typing...</span>
                          </>
                        )}
                      </div>

                      {/* Add Comment */}
                      <div className="mt-3 flex items-center space-x-2">
                        <img
                          src={currentUser.avatar}
                          alt=""
                          className="w-8 h-8 rounded-full"
                        />
                        <input
                          type="text"
                          placeholder="Write a comment..."
                          className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <button className="text-gray-400 hover:text-blue-500">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="w-80 flex-shrink-0 hidden xl:block">
            <div className="space-y-6 overflow-y-auto max-h-[calc(100vh-180px)] scrollbar-hide pr-2">
              <div className="bg-white rounded-lg shadow-md p-4">
                <h3 className="font-bold text-gray-900 mb-4">
                  Recent Activity
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="relative">
                      <img
                        src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop&crop=face"
                        alt=""
                        className="w-10 h-10 rounded-full"
                      />
                      <span className="absolute -bottom-1 -right-1 text-lg">
                        ❤️
                      </span>
                    </div>
                    <div className="text-sm">
                      <p className="text-gray-900">
                        <span className="font-medium">Sarah Chen</span> liked
                        your post
                      </p>
                      <p className="text-gray-500">2 min ago</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="relative">
                      <img
                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face"
                        alt=""
                        className="w-10 h-10 rounded-full"
                      />
                      <span className="absolute -bottom-1 -right-1 text-lg">
                        👤
                      </span>
                    </div>
                    <div className="text-sm">
                      <p className="text-gray-900">
                        <span className="font-medium">Mike Johnson</span>{" "}
                        started following you
                      </p>
                      <p className="text-gray-500">15 min ago</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="relative">
                      <img
                        src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face"
                        alt=""
                        className="w-10 h-10 rounded-full"
                      />
                      <span className="absolute -bottom-1 -right-1 text-lg">
                        💬
                      </span>
                    </div>
                    <div className="text-sm">
                      <p className="text-gray-900">
                        <span className="font-medium">Emily Davis</span>{" "}
                        commented on your post
                      </p>
                      <p className="text-gray-500">1 hour ago</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="relative">
                      <img
                        src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50&h=50&fit=crop&crop=face"
                        alt=""
                        className="w-10 h-10 rounded-full"
                      />
                      <span className="absolute -bottom-1 -right-1 text-lg">
                        🔖
                      </span>
                    </div>
                    <div className="text-sm">
                      <p className="text-gray-900">
                        <span className="font-medium">David Brown</span> saved
                        your post
                      </p>
                      <p className="text-gray-500">2 hours ago</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-4">
                <h3 className="font-bold text-gray-900 mb-4">Online Friends</h3>
                <div className="space-y-3">
                  {suggestedUsers
                    .filter((u) => u.isOnline)
                    .map((user) => (
                      <div
                        key={user.id}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center space-x-3">
                          <div className="relative">
                            <img
                              src={user.avatar}
                              alt={user.name}
                              className="w-10 h-10 rounded-full object-cover"
                            />
                            <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
                          </div>
                          <div>
                            <p className="font-medium text-sm text-gray-900">
                              {user.name}
                            </p>
                            <p className="text-xs text-green-500">● Online</p>
                          </div>
                        </div>
                        <button className="p-2 hover:bg-gray-100 rounded-full">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5 text-blue-600"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                            />
                          </svg>
                        </button>
                      </div>
                    ))}
                </div>
              </div>

              <div className="text-sm text-gray-500 px-4">
                <div className="flex flex-wrap gap-3">
                  <a href="#" className="hover:underline">
                    About
                  </a>
                  <a href="#" className="hover:underline">
                    Privacy
                  </a>
                  <a href="#" className="hover:underline">
                    Terms
                  </a>
                  <a href="#" className="hover:underline">
                    Help
                  </a>
                </div>
                <p className="mt-2">© 2024 Orbito</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
