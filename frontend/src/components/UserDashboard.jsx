import React, { useEffect, useState, useRef } from "react";
import Navbar from "./Navbar.jsx";
import axios from "axios";
import { serverUrl } from "../App";
import { useNavigate } from "react-router-dom";
import { Vibrant } from "node-vibrant/browser";
import toast from "react-hot-toast";
import PostCard from "./PostCard";
import SkeletonDashboard from "../pages/SkeletonDashboard.jsx";
import { Search } from "lucide-react";

const showPaymentToast = () => {
  toast.custom((t) => (
    <div className="relative w-[320px] overflow-hidden rounded-xl bg-black text-white shadow-lg p-4">

      {/* Message */}
      <p className="text-sm font-medium">
        Paid image download ke liye Razorpay payment required hai
      </p>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gray-700">
        <div
          className="h-full bg-gradient-to-r from-purple-500 to-pink-400 animate-progress"
        ></div>
      </div>

    </div>
  ), { duration: 4000 });
};


const UserDashboard = () => {
  const [posts, setPosts] = useState([]);
  const [colors, setColors] = useState({});
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");



  const navigate = useNavigate();

  const userId = JSON.parse(localStorage.getItem("user"))?._id;


  const postRef = useRef(null);

  const scrollToPosts = () => {
    postRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Fetch posts
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get(`${serverUrl}/api/posts/get-all-post`);
        setPosts(res.data || []);
        // console.log("ssss", res.data)
      } catch (error) {
        console.log("Fetch posts error:", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  // Extract dominant colors
  useEffect(() => {
    const extractColors = async () => {
      const colorMap = {};

      const promises = posts.map(async (post) => {
        try {
          const palette = await Vibrant.from(post.image).getPalette();

          const color =
            palette.Vibrant?.hex ||
            palette.Muted?.hex ||
            palette.DarkVibrant?.hex ||
            "#000000";

          colorMap[post._id] = color;
        } catch (err) {
          colorMap[post._id] = "#000000";
        }
      });

      await Promise.all(promises);
      setColors(colorMap);
    };

    if (posts.length > 0) {
      extractColors();
    }
  }, [posts]);



  //   useEffect(() => {
  //   const handleRightClick = (e) => {
  //     e.preventDefault();
  //   };

  //   document.addEventListener("contextmenu", handleRightClick);

  //   return () => {
  //     document.removeEventListener("contextmenu", handleRightClick);
  //   };
  // }, []);



  const handleDownload = async (post) => {
    if (post.type === "free") {
      try {
        const response = await fetch(post.image);
        const blob = await response.blob();

        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = `${post.title || "image"}.jpg`;

        document.body.appendChild(link);
        link.click();

        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      } catch (error) {
        console.error("Download failed:", error);
      }
    } else {
      // showPaymentToast();

      //==============RAZORPAY KEY ISSUE========================
      try {
        const result = await axios.post(
          `${serverUrl}/api/paid-post-download/paid-post-image-download`,
          {postId: post._id },
          { withCredentials: true }
        );

        const orderId = result.data.orderId;
        const razorOrder = result.data.razorOrder;

        openRazorpayWindow(orderId, razorOrder, post);

      } catch (error) {
        console.error("Download paid image failed:", error);
      }
    }
  };


  const handleLike = async (postId) => {
    try {
      const res = await axios.put(
        `${serverUrl}/api/posts/like-post/${postId}`,
        {},
        { withCredentials: true }
      );

      setPosts((prevPosts) =>
        prevPosts.map((p) =>
          p._id === postId
            ? {
              ...p,
              likes: res.data.likes,
              likedBy: res.data.likedBy,
            }
            : p
        )
      );

    } catch (error) {
      console.log("Like error:", error);
    }
  };

  const handleSave = async (postId) => {
  try {
    const res = await axios.put(
      `${serverUrl}/api/posts/save-post/${postId}`,
      {},
      { withCredentials: true }
    );

    setPosts((prevPosts) =>
      prevPosts.map((p) =>
        p._id === postId
          ? {
              ...p,
              savedBy: res.data.savedBy,
            }
          : p
      )
    );

    toast.success("Post saved successfully ✅");

  } catch (error) {
    console.log("Save error:", error);
    toast.error("Failed to save post ❌");
  }
};

  const categories = [
    { name: "All", label: "All Photos" },
    { name: "Free", label: "Free" },
    { name: "Paid", label: "Premium" },
    { name: "Nature", label: "Nature" },
    { name: "Animals", label: "Animals" },
    { name: "Technology", label: "Technology" },
    { name: "Food", label: "Food" },
    { name: "People", label: "People" },
  ];

  const filteredPosts = posts.filter((post) => {
    let matchesCategory = true;
    if (selectedCategory === "Free") {
      matchesCategory = post.type === "free";
    } else if (selectedCategory === "Paid") {
      matchesCategory = post.type === "paid";
    } else if (selectedCategory !== "All") {
      const cat = selectedCategory.toLowerCase();
      matchesCategory =
        post.title?.toLowerCase().includes(cat) ||
        post.description?.toLowerCase().includes(cat);
    }

    const matchesSearch =
      post.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.description?.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  if (loading) return <SkeletonDashboard />;

  return (
    <div className="w-full min-h-screen flex flex-col bg-gray-50 text-gray-800 pt-[72px]">
      <Navbar scrollToPosts={scrollToPosts} />

      {/* Unsplash-style Hero Section */}
      <div
        className="w-full h-[450px] relative flex flex-col items-center justify-center text-center px-6 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.55)), url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="relative z-10 max-w-3xl w-full flex flex-col items-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-4 drop-shadow">
            QuickBiteImage
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl font-light">
            The internet’s source for beautiful, royalty-free images. Shared by creators around the world.
          </p>

          {/* Search Box */}
          <div className="relative w-full max-w-2xl shadow-2xl rounded-xl overflow-hidden">
            <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400">
              <Search size={22} />
            </span>
            <input
              type="text"
              placeholder="Search high-resolution photos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-14 pr-5 py-4 bg-white text-gray-900 border-none outline-none text-base md:text-lg focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>
        </div>
      </div>

      {/* Sticky Category Tabs */}
      <div className="sticky top-[72px] z-40 bg-white border-b border-gray-200 shadow-sm flex items-center justify-start md:justify-center gap-3 py-3 px-6 overflow-x-auto no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat.name}
            onClick={() => setSelectedCategory(cat.name)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition whitespace-nowrap cursor-pointer ${
              selectedCategory === cat.name
                ? "bg-gray-900 text-white shadow-sm"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="m-6 mt-10 mb-4 px-2 md:px-6">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          {selectedCategory === "All" ? "Featured Photos" : `${selectedCategory} Photos`}
          <span className="text-sm font-normal text-gray-500">({filteredPosts.length} items)</span>
        </h2>
      </div>

      {/* Masonry Grid */}
      <div
        ref={postRef}
        className="m-6 mt-2 px-2 md:px-6 columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
      >
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => {
            const baseColor = colors[post._id] || "#000";

            return (
              <PostCard
                key={post._id}
                post={post}
                baseColor={baseColor}
                userId={userId}
                navigate={navigate}
                handleLike={handleLike}
                handleSave={handleSave}
                handleDownload={handleDownload}
              />
            );
          })
        ) : (
          <div className="col-span-full py-20 text-center flex flex-col items-center justify-center">
            <p className="text-xl font-semibold text-gray-500">No Posts Found</p>
            <button
              onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }}
              className="mt-4 px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-semibold hover:bg-gray-800 transition"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;