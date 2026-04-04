import React from "react";
import { ArrowLeft, Pencil } from "lucide-react";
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
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl font-semibold">Loading...</p>
      </div>
    );
  }

  const { user, username, profilePic, posts } = myCreatorData;
  console.log("ppppp  ",myCreatorData)

  const handleDelete = async (postId) => {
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
    <div className="min-h-screen bg-[#e6e6e6] flex items-center justify-center p-6">
      <div className="w-full max-w-6xl bg-[#e6e6e6] rounded-3xl shadow-[20px_20px_40px_#c5c5c5,-20px_-20px_40px_#c5c5c5] p-10">

        {/* Top Section */}
        <div className="flex justify-between items-center mb-6">
          <ArrowLeft
            className="w-6 h-6 cursor-pointer"
            onClick={() => navigate("/")}
          />

          {/* ✅ Edit Button */}
          <button
            onClick={() => navigate("/profile-edit")}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-900 text-white hover:bg-gray-700 transition"
          >
            <Pencil size={18} />
            Edit Profile
          </button>
        </div>

        {/* Profile Card */}
        <div className="bg-[#e6e6e6] rounded-3xl shadow-[inset_8px_8px_16px_#c5c5c5,inset_-8px_-8px_16px_#ffffff] p-10 relative">

          {/* Avatar */}
          <div className="absolute -top-12 left-1/2 -translate-x-1/2">
            <div className="w-28 h-28 rounded-full bg-[#e6e6e6] shadow-[8px_8px_16px_#c5c5c5,-8px_-8px_16px_#ffffff] flex items-center justify-center overflow-hidden">
              <img
                src={profilePic || "https://via.placeholder.com/150"}
                className="w-full h-full object-cover rounded-full"
                alt="Profile"
              />
            </div>
          </div>

          {/* Profile Info */}
          <div className="grid md:grid-cols-2 gap-y-6 mt-16 text-lg font-semibold text-gray-800">

            <div>
              <p>
                Name: <span className="font-bold">{user?.fullName}</span>
              </p>
            </div>

            <div>
              <p>
                Email: <span className="font-bold">{user?.email}</span>
              </p>
            </div>

            <div>
              <p>
                Username: <span className="font-bold">{username}</span>
              </p>
            </div>

            <div>
              <p>
                Post No.:{" "}
                <span className="font-bold">
                  {posts?.length || 0}
                </span>
              </p>
            </div>

          </div>
        </div>

        {/* Posts Section */}
       <div className="m-6 columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
  {posts && posts.length > 0 ? (
    posts.map((post) => (
      <div
        key={post._id}
        className="relative group bg-[#e6e6e6] rounded-3xl shadow-[15px_15px_30px_#c5c5c5,-15px_-15px_30px_#ffffff] p-2 overflow-hidden"
      >
        {/* Image */}
        <img
          src={post.image}
          alt={post.title}
          className="rounded-3xl w-full h-auto"
        />

        {/* Overlay Buttons */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-4">

          {/* Edit */}
          <button
            onClick={() => navigate(`/post-edit/${post._id}`)}
            className="bg-white p-3 rounded-full shadow hover:bg-gray-200"
          >
            <Pencil size={18} />
          </button>

          {/* Delete */}
          <button
            onClick={() => handleDelete(post._id)}
            className="bg-red-500 text-white p-3 rounded-full shadow hover:bg-red-600"
          >
            🗑️
          </button>

        </div>
      </div>
    ))
  ) : (
    <p className="col-span-3 text-center text-xl font-semibold">
      No Posts Yet
    </p>
  )}
</div>

      </div>
    </div>
  );
}