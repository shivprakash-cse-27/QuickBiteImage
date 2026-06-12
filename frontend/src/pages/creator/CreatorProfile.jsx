import React from "react";
import { ArrowLeft, Pencil, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import axios from "axios";
import { serverUrl } from "../../App";

export default function ProfilePage() {
  const navigate = useNavigate();

  const myCreatorData = useSelector(
    (state) => state.creator.myCreatorData
  );

  if (!myCreatorData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-lg font-medium text-gray-500 animate-pulse">Loading...</p>
      </div>
    );
  }

  const { user, username, profilePic, posts } = myCreatorData;
  console.log("ppppp  ",myCreatorData)

  const handleDelete = async (postId) => {
    if (!window.confirm("Are you sure you want to delete this post?")) {
      return;
    }
    try {
      await axios.delete(
        `${serverUrl}/api/posts/delete-post/${postId}`,
        { withCredentials: true }
      );

      alert("Post deleted successfully");

      window.location.reload(); // simple refresh
    } catch (error) {
      console.log(error.response?.data || error.message);
      alert("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6 md:p-12">
      {/* Top Navigation */}
      <div className="w-full max-w-5xl flex justify-between items-center mb-8">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium transition cursor-pointer"
        >
          <ArrowLeft size={20} />
          <span>Back to Home</span>
        </button>

        <button
          onClick={() => navigate("/profile-edit")}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-semibold bg-white text-gray-700 hover:bg-gray-50 shadow-sm transition"
        >
          <Pencil size={16} />
          <span>Edit Profile</span>
        </button>
      </div>

      {/* Main Profile Panel */}
      <div className="w-full max-w-5xl bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden p-6 md:p-8">
        
        {/* Banner with absolute Avatar */}
        <div className="h-40 w-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 rounded-xl relative shadow-inner mb-16">
          <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-28 h-28 rounded-full border-4 border-white bg-gray-100 overflow-hidden shadow-md">
            <img
              src={profilePic || "https://ui-avatars.com/api/?name=User&background=random"}
              className="w-full h-full object-cover rounded-full"
              alt="Profile"
            />
          </div>
        </div>

        {/* Profile Info Details */}
        <div className="flex flex-col items-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">
            {user?.fullName}
          </h2>
          <p className="text-gray-500 text-sm mt-1">@{username}</p>
          <p className="text-gray-500 text-sm">{user?.email}</p>

          {/* Stats Bar */}
          <div className="flex justify-center gap-12 mt-6 border-y border-gray-100 w-full max-w-lg py-4">
            <div className="text-center">
              <span className="block text-xl font-bold text-gray-950">
                {posts?.length || 0}
              </span>
              <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">
                Posts Published
              </span>
            </div>
            <div className="text-center">
              <span className="block text-xl font-bold text-gray-950">Active</span>
              <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">
                Account Status
              </span>
            </div>
          </div>
        </div>

        {/* Gallery Header */}
        <div className="mt-12 mb-6 border-b border-gray-100 pb-4">
          <h3 className="text-xl font-bold text-gray-900">My Gallery</h3>
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts && posts.length > 0 ? (
            posts.map((post) => (
              <div
                key={post._id}
                className="relative group bg-gray-50 rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow transition"
              >
                {/* Image */}
                <div className="h-64 overflow-hidden bg-gray-105 flex items-center justify-center">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Info and Actions Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-4 z-20">
                  {/* Edit */}
                  <button
                    onClick={() => navigate(`/post-edit/${post._id}`)}
                    className="bg-white text-gray-800 p-3 rounded-full shadow-lg hover:bg-gray-100 active:scale-95 transition cursor-pointer"
                    title="Edit post"
                  >
                    <Pencil size={18} />
                  </button>

                  {/* Delete */}
                  <button
                    onClick={() => handleDelete(post._id)}
                    className="bg-red-600 text-white p-3 rounded-full shadow-lg hover:bg-red-700 active:scale-95 transition cursor-pointer"
                    title="Delete post"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-16 text-center">
              <p className="text-gray-500 font-medium">No posts created yet.</p>
              <button
                onClick={() => navigate("/post-creat")}
                className="mt-4 px-5 py-2.5 bg-gray-900 text-white font-semibold rounded-lg text-sm hover:bg-gray-850 transition"
              >
                Create Your First Post
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}