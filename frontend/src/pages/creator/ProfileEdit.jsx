import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { serverUrl } from "../../App";

export default function ProfileEdit() {
  const navigate = useNavigate();
  const myCreatorData = useSelector(
    (state) => state.creator.myCreatorData
  );

  const [username, setUsername] = useState("");
  const [website, setWebsite] = useState("");
  const [profilePic, setProfilePic] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  // Prefill existing data
  useEffect(() => {
    if (myCreatorData) {
      setUsername(myCreatorData.username || "");
      setWebsite(myCreatorData.website || "");
      setPreview(myCreatorData.profilePic || null);
    }
  }, [myCreatorData]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setProfilePic(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("username", username);
      formData.append("website", website);
      if (profilePic) {
        formData.append("profilePic", profilePic);
      }

      await axios.post(`${serverUrl}/api/creator/create-edit`,
        formData,
        { withCredentials: true }
      );

      alert("Profile Updated Successfully");
      navigate("/creator-profile");

    } catch (error) {
      console.log(error.response?.data || error.message);
      alert("Update Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 p-6">
    <div className="bg-white w-full max-w-2xl rounded-3xl shadow-xl/30 inset-shadow-sm  p-10">

      <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">
        Edit Creator Profile
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Profile Image */}
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-gray-200 shadow-md">
              <img
                src={preview || "https://via.placeholder.com/150"}
                alt="preview"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <label className="cursor-pointer bg-black text-white px-5 py-2 rounded-full text-sm hover:bg-gray-800 transition">
            Change Profile Photo
            <input
              type="file"
              hidden
              onChange={handleImageChange}
            />
          </label>
        </div>

        {/* Username */}
        <div>
          <label className="block font-semibold mb-2 text-gray-700">
            Username
          </label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="w-full border border-gray-300 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-black transition"
          />
        </div>

        {/* Website */}
        <div>
          <label className="block font-semibold mb-2 text-gray-700">
            Website
          </label>
          <input
            type="text"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            className="w-full border border-gray-300 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-black transition"
          />
        </div>

        {/* Buttons */}
        <div className="flex justify-between items-center pt-4">
          <button
            type="button"
            onClick={() => navigate("/creator-profile")}
            className="px-6 py-2 rounded-xl border border-gray-300 hover:bg-gray-100 transition"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="px-8 py-3 rounded-xl bg-black text-white font-medium hover:bg-gray-900 transition disabled:opacity-50"
          >
            {loading ? "Updating..." : "Update Profile"}
          </button>
        </div>

      </form>
    </div>
  </div>
);
}