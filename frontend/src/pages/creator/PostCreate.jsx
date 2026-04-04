import React, { useState } from "react";
import { ImagePlus } from "lucide-react";
import axios from "axios";
import { serverUrl } from "../../App";
import { useNavigate } from "react-router-dom";
import { IoIosArrowRoundBack } from "react-icons/io";

export default function PostCreate() {
  const navigate = useNavigate();

  const [type, setType] = useState("free");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !description) {
      alert("Title and Description required");
      return;
    }

    if (!image) {
      alert("Image is required");
      return;
    }

    if (type === "paid" && amount <= 0) {
      alert("Amount must be greater than 0");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("type", type);
      formData.append("amount", type === "paid" ? amount : 0);
      formData.append("image", image);

      const res = await axios.post(
        `${serverUrl}/api/posts/create-post`,
        formData,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Post Created Successfully ✅");

      // Reset form
      setTitle("");
      setDescription("");
      setAmount("");
      setImage(null);
      setType("free");

      navigate("/"); // optional redirect

    } catch (error) {
      console.log(error.response?.data || error.message);
      alert(error.response?.data?.message || "Post creation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
     <div className="min-h-screen bg-gray-200 flex items-center justify-center p-6">
          <div
            className="absolute top-[20px] left-[20px]"
            onClick={() => navigate("/")}
          >
            <IoIosArrowRoundBack size={35} />
          </div>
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

        {/* Free / Paid Buttons */}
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

        {/* Amount */}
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
              placeholder="Amount"
              className="w-full pl-10 pr-4 py-4 rounded-2xl bg-gray-200 shadow-inner outline-none"
              required
            />
          </div>
        )}

        {/* Upload Box */}
        <label className="w-full h-40 bg-gray-300 rounded-2xl flex flex-col items-center justify-center mb-6 cursor-pointer">
          <ImagePlus size={40} />
          <p className="mt-2 font-semibold">
            {image ? image.name : "Upload Image"}
          </p>
          <input
            type="file"
            className="hidden"
            onChange={(e) => setImage(e.target.files[0])}
          />
        </label>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full py-4 rounded-2xl bg-gray-300 shadow-lg font-semibold"
        >
          {loading ? "Creating..." : "Submit"}
        </button>

      </div>
    </div>
  );
}