import React from "react";
import { Download, Heart, Bookmark } from "lucide-react";

const PostCard = ({
  post,
  baseColor,
  userId,
  navigate,
  handleLike,
  handleSave,
  handleDownload,
}) => {
  return (
    <div
      className="bg-white rounded-xl overflow-hidden border border-gray-200/60 shadow-sm hover:shadow-md transition duration-300 break-inside-avoid flex flex-col mb-6"
    >
      {/* IMAGE CONTAINER */}
      <div
        onClick={() => navigate(`/post/${post._id}`)}
        className="group relative cursor-pointer overflow-hidden bg-gray-100 flex-grow"
      >
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-auto object-cover block transition-transform duration-300 group-hover:scale-[1.01]"
        />

        {/* PAID WATERMARK & BADGE */}
        {post.type === "paid" && (
          <>
            <div className="absolute inset-0 flex items-center justify-center bg-black/10 pointer-events-none">
              <p className="text-white text-3xl font-extrabold opacity-30 rotate-[-25deg] tracking-widest select-none">
                PAID ₹{post.amount}
              </p>
            </div>
            <div className="absolute top-3 left-3 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md z-10">
              ₹{post.amount}
            </div>
          </>
        )}
      </div>

      {/* CARD FOOTER */}
      <div className="p-4 flex items-center justify-between border-t border-gray-100 bg-white z-10">
        {/* Creator Info */}
        <div className="flex items-center gap-2 min-w-0">
          <img
            src={
              post?.creator?.profilePic ||
              "https://ui-avatars.com/api/?name=User&background=random"
            }
            className="w-8 h-8 rounded-full border border-gray-200 object-cover flex-shrink-0"
            alt="Creator profile"
          />
          <div className="flex flex-col min-w-0">
            <span 
              onClick={() => navigate(`/post/${post._id}`)}
              className="text-sm font-semibold text-gray-800 line-clamp-1 hover:text-blue-600 transition cursor-pointer"
            >
              {post?.creator?.username || "Creator"}
            </span>
            <span className="text-[10px] text-gray-400 capitalize">{post.type}</span>
          </div>
        </div>

        {/* Action Row */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {/* LIKE */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleLike(post._id);
            }}
            className="flex items-center gap-1 p-2 rounded-full hover:bg-gray-100 text-gray-600 active:scale-95 transition cursor-pointer"
            title="Like photo"
          >
            <Heart
              size={18}
              className={`transition ${
                post.likedBy?.includes(userId)
                  ? "fill-red-500 text-red-500"
                  : "text-gray-500"
              }`}
            />
            <span className="text-xs font-medium text-gray-500">{post.likes}</span>
          </button>

          {/* SAVE */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleSave(post._id);
            }}
            className="p-2 rounded-full hover:bg-gray-100 text-gray-600 active:scale-95 transition cursor-pointer"
            title="Save photo"
          >
            <Bookmark
              size={18}
              className={`transition ${
                post.savedBy?.includes(userId)
                  ? "fill-yellow-500 text-yellow-500"
                  : "text-gray-500"
              }`}
            />
          </button>

          {/* DOWNLOAD */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleDownload(post);
            }}
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 active:scale-95 transition cursor-pointer"
            title="Download image"
          >
            <Download size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostCard;