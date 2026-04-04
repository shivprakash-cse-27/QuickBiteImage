import React, { useState, useEffect } from "react";
import { ImagePlus } from "lucide-react";
import axios from "axios";
import { serverUrl } from "../../App";
import { useNavigate, useParams } from "react-router-dom";

export default function PostEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [originalPost, setOriginalPost] = useState(null);

  const [type, setType] = useState("free");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  /* =========================
     FETCH EXISTING POST
  ========================= */
  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await axios.get(
          `${serverUrl}/api/posts/${id}`
        );

        const post = res.data;

        setOriginalPost(post);
        setTitle(post.title);
        setDescription(post.description);
        setType(post.type);
        setAmount(post.amount);
        setPreview(post.image);

      } catch (error) {
        console.log(error.response?.data || error.message);
      }
    };

    fetchPost();
  }, [id]);

  /* =========================
     UPDATE POST
  ========================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!originalPost) return;

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("title", title || originalPost.title);
      formData.append(
        "description",
        description || originalPost.description
      );
      formData.append("type", type || originalPost.type);

      const finalAmount =
        type === "paid"
          ? amount || originalPost.amount
          : 0;

      formData.append("amount", finalAmount);

      // Only update image if user selected new image
      if (image) {
        formData.append("image", image);
      }

      await axios.put(
        `${serverUrl}/api/posts/${id}`,
        formData,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Post Updated Successfully ✅");
      navigate("/creator-profile");

    } catch (error) {
      console.log(error.response?.data || error.message);
      alert(error.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  if (!originalPost) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl font-semibold">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200 p-6">
      <div className="w-full max-w-xl bg-gray-100 rounded-3xl shadow-xl p-8">

        {/* Title */}
        <input
          type="text"
          placeholder="Title:"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full mb-6 px-5 py-4 rounded-2xl bg-gray-200 shadow-inner outline-none"
        />

        {/* Description */}
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full mb-6 px-5 py-4 rounded-2xl bg-gray-200 shadow-inner outline-none"
        />

        {/* Free / Paid Toggle */}
        <div className="flex justify-between mb-6">
          <button
            type="button"
            onClick={() => setType("free")}
            className={`w-[48%] py-3 rounded-2xl shadow ${
              type === "free"
                ? "bg-black text-white"
                : "bg-gray-200"
            }`}
          >
            Free
          </button>

          <button
            type="button"
            onClick={() => setType("paid")}
            className={`w-[48%] py-3 rounded-2xl shadow ${
              type === "paid"
                ? "bg-black text-white"
                : "bg-gray-200"
            }`}
          >
            Paid
          </button>
        </div>

        {/* Amount Field */}
        {type === "paid" && (
          <div className="relative mb-6">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 font-bold">
              ₹
            </span>

            <input
              type="number"
              min="0"
              step="1"
              value={amount}
              onChange={(e) =>
                setAmount(Math.max(0, e.target.value))
              }
              className="w-full pl-10 pr-4 py-4 rounded-2xl bg-gray-200 shadow-inner outline-none"
            />
          </div>
        )}

        {/* Image Upload */}
        <label className="w-full h-40 bg-gray-300 rounded-2xl flex flex-col items-center justify-center mb-6 cursor-pointer overflow-hidden">
          {preview ? (
            <img
              src={preview}
              alt="preview"
              className="w-full h-full object-cover"
            />
          ) : (
            <>
              <ImagePlus size={40} />
              <p className="mt-2 font-semibold">Upload Image</p>
            </>
          )}

          <input
            type="file"
            className="hidden"
            onChange={(e) => {
              setImage(e.target.files[0]);
              setPreview(URL.createObjectURL(e.target.files[0]));
            }}
          />
        </label>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full py-4 rounded-2xl bg-gray-300 shadow-lg font-semibold"
        >
          {loading ? "Updating..." : "Update"}
        </button>

      </div>
    </div>
  );
}