import React, { useState } from "react";
import profileImage from "../../assets/profileImage.png";
import { IoIosArrowRoundBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { serverUrl } from "../../App";
import axios from "axios";

const CreatorCreate = () => {
  const [username, setUsername] = useState("");
  const [url, setUrl] = useState("");
  const [backendImage, setBackendImage] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  const navigate = useNavigate();

  const handleImage = (e) => {
    const file = e.target.files[0];
    setBackendImage(file);
    setPreviewImage(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("username", username);
      formData.append("website", url);

      if (backendImage) {
        formData.append("profilePic", backendImage);
      }

      await axios.post(`${serverUrl}/api/creator/create-edit`,
        formData,
        { withCredentials: true }
      );

      alert("Creator profile saved ✅");
      navigate("/");
    } catch (error) {
      console.log(error);
      alert("Upload failed ❌");
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6">
      <div
        className="absolute top-[20px] left-[20px]"
        onClick={() => navigate("/")}
      >
        <IoIosArrowRoundBack size={35} />
      </div>

      <div className="w-full  max-w-4xl bg-gray-90 shadow-xl/30 inset-shadow-sm rounded-[40px] p-12">
        <h2 className="text-center mb-5 text-3xl font-bold">
          Create Account
        </h2>

        {/* Inputs */}
        <div className="space-y-8 mt-16 text-lg font-semibold text-gray-800 ">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full  h-14 px-6 rounded-full bg-[#e5e5e5]"
          />

          <input
            type="text"
            placeholder="Website Link"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="w-full h-14 px-6 rounded-full bg-[#e5e5e5]"
          />
        </div>

        {/* Image Upload */}
<div className="flex justify-center  mt-10">
  <div className=" shadow-xl/30 inset-shadow-sm bg-white w-60 h-52 rounded-3xl shadow-md flex flex-col items-center justify-center">
    
    <label className="cursor-pointer flex flex-col items-center">
      <input
        type="file"
        accept="image/*"
        hidden
        onChange={handleImage}
      />

      <img
        src={previewImage || profileImage}
        alt="profile"
        className="w-24 h-24 rounded-full object-cover border-2 border-gray-300"
      />

      <p className="text-center bg-gray-900 text-white px-4 py-2 rounded-full font-medium hover:bg-gray-700 transition mt-4 text-sm">
        {backendImage
          ? backendImage.name
          : "Upload Profile Image"}
      </p>
    </label>

  </div>
</div>

        {/* Submit */}
        <div className="mt-10 flex justify-center">
          <button
            onClick={handleSubmit}
            className="px-10 py-3 bg-gray-200 rounded-full"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreatorCreate;