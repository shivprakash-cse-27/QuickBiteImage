import React, { useEffect, useState } from "react";
import { Bookmark, Heart, Download, ArrowLeft } from "lucide-react";
import axios from "axios";
import { serverUrl } from "../../App";
import { useParams, useNavigate } from "react-router-dom";

export default function PostDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);

  const userId = JSON.parse(localStorage.getItem("user"))?._id;

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await axios.get(`${serverUrl}/api/posts/${id}`);
        setPost(res.data);
      } catch (error) {
        console.log(error.message);
      }
    };
    fetchPost();
  }, [id]);

  const handleLike = async () => {
    try {
      const res = await axios.put(
        `${serverUrl}/api/posts/like-post/${post._id}`,
        {},
        { withCredentials: true }
      );
      setPost((prev) => ({
        ...prev,
        likes: res.data.likes,
        likedBy: res.data.likedBy,
      }));
    } catch (error) {
      console.log("Like error:", error);
    }
  };

  const handleSave = async () => {
    try {
      const res = await axios.put(
        `${serverUrl}/api/posts/save-post/${post._id}`,
        {},
        { withCredentials: true }
      );
      setPost((prev) => ({
        ...prev,
        savedBy: res.data.savedBy,
      }));
    } catch (error) {
      console.log("Save error:", error);
    }
  };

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
      navigate(`/payment/${post._id}`);
    }
  };

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-lg font-medium text-gray-500 animate-pulse">Loading...</div>
      </div>
    );
  }

  const isLiked = post.likedBy?.includes(userId);
  const isSaved = post.savedBy?.includes(userId);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 p-6 md:p-12 flex flex-col items-center">
      {/* Back Button */}
      <div className="w-full max-w-5xl mb-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium transition cursor-pointer"
        >
          <ArrowLeft size={20} />
          <span>Back to Photos</span>
        </button>
      </div>

      {/* Main Details Card */}
      <div className="w-full max-w-5xl bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
        
        {/* HEADER SECTION */}
        <div className="p-6 border-b border-gray-150 flex items-center justify-between flex-wrap gap-4">
          
          {/* Creator Info */}
          <div className="flex items-center gap-3">
            <img
              src={
                post.creator?.profilePic ||
                "https://ui-avatars.com/api/?name=User&background=random"
              }
              className="w-12 h-12 rounded-full border border-gray-200 object-cover"
              alt={post.creator?.username}
            />
            <div>
              <h3 className="font-bold text-gray-900 leading-snug">
                {post.creator?.username || "Creator"}
              </h3>
              <p className="text-xs text-gray-500">
                Published on {new Date(post.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>

          {/* Header Action Buttons */}
          <div className="flex items-center gap-3">
            
            {/* LIKE */}
            <button
              onClick={handleLike}
              className={`flex items-center gap-2 border px-4 py-2 rounded-lg text-sm font-medium transition cursor-pointer ${
                isLiked
                  ? "bg-red-50 border-red-200 text-red-600 hover:bg-red-100"
                  : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
              }`}
            >
              <Heart size={18} className={isLiked ? "fill-red-500 text-red-500" : ""} />
              <span>{post.likes || 0}</span>
            </button>

            {/* SAVE */}
            <button
              onClick={handleSave}
              className={`flex items-center gap-2 border px-4 py-2 rounded-lg text-sm font-medium transition cursor-pointer ${
                isSaved
                  ? "bg-yellow-50 border-yellow-200 text-yellow-700 hover:bg-yellow-100"
                  : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
              }`}
            >
              <Bookmark size={18} className={isSaved ? "fill-yellow-500 text-yellow-500" : ""} />
              <span>{isSaved ? "Saved" : "Save"}</span>
            </button>
            
          </div>
        </div>

        {/* IMAGE DISPLAY CONTAINER */}
        <div className="bg-gray-100 p-4 md:p-8 flex justify-center items-center relative min-h-[350px] max-h-[650px] overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            className="max-w-full max-h-[580px] object-contain rounded-lg shadow-sm"
          />

          {post.type === "paid" && (
            <>
              <div className="absolute inset-0 flex items-center justify-center bg-black/10 pointer-events-none">
                <p className="text-white text-5xl md:text-6xl font-black opacity-25 rotate-[-25deg] tracking-widest select-none">
                  PAID ₹{post.amount}
                </p>
              </div>
              <div className="absolute top-6 left-6 bg-amber-500 text-white font-bold px-4 py-2 rounded-full shadow-lg text-sm">
                Premium: ₹{post.amount}
              </div>
            </>
          )}
        </div>

        {/* DETAILS & ACTION ROW */}
        <div className="p-6 md:p-8 flex flex-col md:flex-row md:items-start justify-between gap-8 border-t border-gray-150">
          
          {/* Metadata Block */}
          <div className="flex-1 space-y-4">
            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight leading-tight">
              {post.title}
            </h1>
            <p className="text-gray-600 text-base leading-relaxed max-w-2xl">
              {post.description || "No description provided."}
            </p>
          </div>

          {/* Action Call Button */}
          <div className="flex-shrink-0 w-full md:w-auto">
            {post.type === "free" ? (
              <button
                onClick={() => handleDownload(post)}
                className="w-full md:w-64 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 px-6 rounded-xl shadow-md transition duration-200 flex items-center justify-center gap-2 cursor-pointer active:scale-95"
              >
                <Download size={20} />
                <span>Free Download</span>
              </button>
            ) : (
              <button
                onClick={() => handleDownload(post)}
                className="w-full md:w-64 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-xl shadow-md transition duration-200 flex items-center justify-center gap-2 cursor-pointer active:scale-95"
              >
                <Download size={20} />
                <span>Pay ₹{post.amount} & Download</span>
              </button>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}