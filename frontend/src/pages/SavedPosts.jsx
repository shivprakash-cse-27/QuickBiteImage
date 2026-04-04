
import React, { useEffect, useState } from "react";
import axios from "axios";
import { serverUrl } from "../App";
import { useNavigate } from "react-router-dom";
import { Download, Heart } from "lucide-react";
import PostCard from "../components/PostCard";

const SavedPosts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const userId = JSON.parse(localStorage.getItem("user"))?._id;

const handleLike = async (postId) => {
  try {
    const res = await axios.put(
      `${serverUrl}/api/posts/like-post/${postId}`,
      {},
      { withCredentials: true }
    );

    setPosts((prev) =>
      prev.map((p) =>
        p._id === postId
          ? { ...p, likes: res.data.likes, likedBy: res.data.likedBy }
          : p
      )
    );
  } catch (err) {
    console.log(err);
  }
};

const handleSave = async (postId) => {
  try {
    const res = await axios.put(
      `${serverUrl}/api/posts/save-post/${postId}`,
      {},
      { withCredentials: true }
    );

    setPosts((prev) =>
      prev.map((p) =>
        p._id === postId
          ? { ...p, savedBy: res.data.savedBy }
          : p
      )
    );
  } catch (err) {
    console.log(err);
  }
};

  // Fetch saved posts
  useEffect(() => {
    const fetchSavedPosts = async () => {
      try {
        const res = await axios.get(
          `${serverUrl}/api/posts/saved-posts`,
          { withCredentials: true }
        );
        setPosts(res.data);
      } catch (error) {
        console.log("Error fetching saved posts:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSavedPosts();
  }, []);

  // Download
  const handleDownload = async (image, title) => {
    try {
      const response = await fetch(image);
      const blob = await response.blob();

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = `${title || "image"}.jpg`;

      document.body.appendChild(link);
      link.click();

      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  if (loading) {
    return (
      <div className="w-screen h-screen flex items-center justify-center text-xl font-semibold">
        Loading Saved Posts...
      </div>
    );
  }

  return (
    <div className="w-screen min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold mb-8 text-gray-900">
        🔖 Saved Posts
      </h1>

      {posts.length === 0 ? (
        <p className="text-center text-lg text-gray-500">
          No saved posts yet 😔
        </p>
      ) : (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
  {posts.map((post) => (
    <PostCard
      key={post._id}
      post={post}
      baseColor="#000" // simple color (ya dynamic bhi bana sakte ho)
      userId={userId}
      navigate={navigate}
      handleLike={handleLike}
      handleSave={handleSave}
      handleDownload={() =>
        handleDownload(post.image, post.title)
      }
    />
  ))}
</div>
      )}
    </div>
  );
};

export default SavedPosts;

