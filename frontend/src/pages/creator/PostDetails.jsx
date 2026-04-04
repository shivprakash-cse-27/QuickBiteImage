import React, { useEffect, useState } from "react";
import { Bookmark, Heart } from "lucide-react";
import { IoIosArrowRoundBack } from "react-icons/io";
import axios from "axios";
import { serverUrl } from "../../App";
import { useParams, useNavigate } from "react-router-dom";

export default function PostDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await axios.get(`${serverUrl}/api/posts/${id}`);
        setPost(res.data);
        console.log(res.data)
      } catch (error) {
        console.log(error.message);
      }
    };
    fetchPost();
  }, [id]);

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
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
  <div className="min-h-screen bg-gray-200 flex items-center justify-center p-6">
       <div
         className="absolute top-[20px] left-[20px]"
         onClick={() => navigate("/")}
       >
         <IoIosArrowRoundBack size={35} />
       </div>
     <div className=" flex items-center justify-center">
      <div className="w-full max-w-6xl bg-[#e6e6e6] rounded-3xl  shadow-[20px_20px_40px_#c5c5c5,-20px_-20px_40px_#ffffff] p-8">

        {/* TOP GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* LEFT IMAGE */}
          <div className="md:col-span-2 bg-[#e6e6e6] rounded-3xl 
          shadow-[inset_8px_8px_16px_#c5c5c5,inset_-8px_-8px_16px_#ffffff] 
          p-6 flex items-center justify-center">

            <img
              src={post.image}
              alt={post.title}
              className="rounded-2xl  object-contain"
            />

            {post.type === "paid" && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <p className="text-white text-5xl font-extrabold opacity-30 rotate-[-25deg] tracking-widest">
                      PAID ₹{post.amount}
                    </p>
                  </div>
                )}
          </div>

          {/* RIGHT SIDE PANEL */}
          <div className="space-y-6">

            {/* USERNAME */}
            <div className="bg-[#e6e6e6] rounded-2xl p-4 inset-shadow-sm  shadow-md p-5 mb-2
                           transform transition duration-300
                           hover:scale-[1.02] hover:shadow-xl/30 
            flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-300">
                <img src={post.creator?.profilePic} className="rounded-full" alt="" />
              </div>
              <p className="font-semibold">
                {post.creator?.username}
              </p>
            </div>

            {/* LIKE + SAVE */}
            <div className="bg-[#e6e6e6] rounded-2xl p-6 inset-shadow-sm  shadow-md p-5 mb-2
                           transform transition duration-300
                           hover:scale-[1.02] hover:shadow-xl/30 
            flex justify-between items-center">

              <Bookmark className="cursor-pointer" />

              <div className="flex items-center gap-2">
                <Heart />
                <span className="font-semibold">
                  {post.likes || "0"}
                </span>
              </div>
            </div>

            {/* DATE */}
            <div className="bg-[#d8dfd9] rounded-2xl p-6 shadow text-center inset-shadow-sm  shadow-md p-5 mb-2
                           transform transition duration-300
                           hover:scale-[1.02] hover:shadow-xl/30 ">
              {new Date(post.createdAt).toLocaleDateString()}
            </div>

          </div>
        </div>

        {/* TITLE */}
        <div className="mt-8 bg-[#e6e6e6] rounded-2xl p-4 inset-shadow-sm  shadow-md p-5 mb-2
                           transform transition duration-300
                           hover:scale-[1.02] hover:shadow-xl/30">
          <h2 className="font-semibold text-lg">
            {post.title}
          </h2>
        </div>

        {/* DESCRIPTION + BUTTON ROW */}
        <div className="mt-6 grid md:grid-cols-3 gap-6">

          <div className="md:col-span-2 bg-[#e6e6e6] rounded-2xl p-6 inset-shadow-sm  shadow-md p-5 mb-2
                           transform transition duration-300
                           hover:scale-[1.02] hover:shadow-xl/30">
            {post.description}
          </div>

          <div className="flex items-end">
            {post.type === "free" ? (
              <button
                onClick={() => handleDownload(post)}
                className="w-full bg-[#d8dfd9] rounded-full py-4 inset-shadow-sm  shadow-md p-5 mb-2
                           transform transition duration-300
                           hover:scale-[1.02] hover:shadow-xl/30 
                font-semibold"
              >
                Free Download
              </button>
            ) : (
              <button
                onClick={() => navigate(`/payment/${post._id}`)}
                className="w-full bg-[#d8dfd9] rounded-full py-4 inset-shadow-sm  shadow-md p-5 mb-2
                           transform transition duration-300
                           hover:scale-[1.02] hover:shadow-xl/30 
                font-semibold"
              >
                Pay : ₹{post.amount}
              </button>
            )}
          </div>

        </div>

      </div>
    </div>
   </div>
  );
}