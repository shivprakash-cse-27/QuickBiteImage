import React, { useEffect, useState, useRef } from "react";
import Navbar from "./Navbar.jsx";
import axios from "axios";
import { serverUrl } from "../App";
import { useNavigate } from "react-router-dom";
import { Vibrant } from "node-vibrant/browser";
import toast from "react-hot-toast";
import PostCard from "./PostCard";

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
  const [tilt, setTilt] = React.useState({ x: 0, y: 0 });


  const threshold = 12;

  const handleMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    setTilt({ x: y * -threshold, y: x * threshold });
  };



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
      showPaymentToast();

      //==============RAZORPAY KEY ISSUE========================
      // try {
      //   const result = await axios.post(
      //     `${serverUrl}/api/paid-post-download/paid-post-image-download`,
      //     {postId: post._id },
      //     { withCredentials: true }
      //   );

      //   const orderId = result.data.orderId;
      //   const razorOrder = result.data.razorOrder;

      //   openRazorpayWindow(orderId, razorOrder, post);

      // } catch (error) {
      //   console.error("Download paid image failed:", error);
      // }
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

  //==============RAZORPAY KEY ISSUE========================
  //  const openRazorpayWindow = (orderId, razorOrder, post) => {

  //   const options = {

  //     key: "rzp_test_RAcgtscfNdp1cg",   // 👈 यहाँ change करना है

  //     amount: razorOrder.amount,
  //     currency: "INR",
  //     name: "QuickBite",
  //     description: "Image Purchase",
  //     order_id: razorOrder.id,

  //     handler: function (response) {
  //       console.log("Payment Success:", response);

  //       const link = document.createElement("a");
  //       link.href = post.image;
  //       link.download = `${post.title}.jpg`;
  //       link.click();
  //     },

  //     theme: {
  //       color: "#000"
  //     }

  //   };

  //   const rzp = new window.Razorpay(options);
  //   rzp.open();
  // };

  if (loading) {
    return (
      <div className="w-screen h-screen flex items-center justify-center text-xl font-semibold">
        Loading Posts...
      </div>
    );
  }

  return (
    <div className="w-screen min-h-screen flex flex-col gap-8 bg-gray-50 text-gray-800">
      <div className="mt-2">
        <Navbar scrollToPosts={scrollToPosts} />
      </div>

      <div
        className="
    m-4 md:m-6 lg:m-10
    gap-6 lg:gap-10
    mt-10 lg:mt-14 mb-6
    text-xl md:text-2xl font-semibold
    relative flex flex-col lg:flex-row
    items-start lg:items-start
    justify-between
    bg-cover bg-center
    p-4 md:p-6 lg:p-8
    rounded-xl
  "
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb')",
        }}
      >
        {/* TEXT */}
        <h1
          className="
      text-xl md:text-2xl lg:text-3xl
      p-4 md:p-5 lg:p-6
      w-full lg:w-fit
      max-w-full lg:max-w-[650px]
      bg-white/80 backdrop-blur-md
      text-gray-900 rounded-xl shadow-lg
      transition-all duration-500 ease-out
      hover:text-blue-600 hover:scale-105 hover:shadow-xl
      cursor-pointer
    "
        >
          Discover high-quality, royalty-free photos and videos shared by talented
          creators around the world. Download stunning visuals for your
          projects—free for personal and commercial use, with no attribution
          required. Create, design, and inspire without limits.
        </h1>

        {/* IMAGE */}
        <div
          className="
      flex-shrink-0
      w-full lg:w-auto
      rounded-xl shadow-xl overflow-hidden
      transition-transform duration-200 ease-out
      cursor-pointer
    "
          onMouseMove={handleMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          style={{
            transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          }}
        >
          <img
            src="https://wallpapers.com/images/hd/cute-corgi-pictures-y44cdrp4xqb8epv5.jpg"
            alt=""
            className="
        w-full
        max-w-full lg:w-[600px]
        border border-none
        rounded-lg
      "
          />
        </div>
      </div>

      <div className="m-6 mt-14 mb-6">
        <h1 className="text-2xl font-semibold w-50  text-gray-900 hover:text-blue-500 ">
          Free & Paid Posts
        </h1>
      </div>

      {/* Masonry Grid */}
      <div
        ref={postRef}
        className="m-6 columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
      >
        {posts.length > 0 ? (
          posts.map((post) => {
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
          <p className="text-center text-xl font-semibold">
            No Posts Found
          </p>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;