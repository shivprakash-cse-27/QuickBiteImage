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
      className="p-[2px] rounded-2xl transition-all duration-300 hover:scale-[1.02]"
      style={{ background: "transparent" }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = `linear-gradient(135deg, ${baseColor}, ${baseColor}88)`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "transparent";
      }}
    >
      <div
        onClick={() => navigate(`/post/${post._id}`)}
        className="group relative cursor-pointer break-inside-avoid overflow-hidden rounded-2xl shadow-xl/70"
      >
        {/* IMAGE */}
        <div className="relative">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover block"
          />

          {/* PAID */}
          {post.type === "paid" && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <p className="text-white text-5xl font-extrabold opacity-30 rotate-[-25deg] tracking-widest">
                PAID ₹{post.amount}
              </p>
            </div>
          )}
        </div>

        {/* OVERLAY */}
        <div
          className="absolute inset-0 opacity-0 transition-all duration-300 group-hover:opacity-100"
          style={{
            background: `linear-gradient(to top, ${baseColor}dd, ${baseColor}88, transparent)`,
          }}
        >
          {/* TOP RIGHT */}
          <div className="absolute right-4 top-4 flex gap-3">
            {/* SAVE */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleSave(post._id);
              }}
              className="rounded-full border border-white/30 bg-white/20 backdrop-blur-md p-2 text-white hover:bg-white/30"
            >
              <Bookmark
                size={18}
                className={`transition ${
                  post.savedBy?.includes(userId)
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-white"
                }`}
              />
            </button>

            {/* LIKE */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleLike(post._id);
              }}
              className="flex items-center gap-2 rounded-full border border-white/30 bg-white/20 backdrop-blur-md px-3 py-2 text-white hover:bg-white/30"
            >
              <Heart
                size={18}
                className={`transition ${
                  post.likedBy?.includes(userId)
                    ? "fill-red-500 text-red-500"
                    : "text-white"
                }`}
              />
              <span className="h-4 w-[1px] bg-white/50"></span>
              <span className="text-sm font-medium">{post.likes}</span>
            </button>
          </div>

          {/* CREATOR */}
          <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white">
            <img
              src={
                post?.creator?.profilePic ||
                "https://ui-avatars.com/api/?name=User&background=random"
              }
              className="w-10 h-10 rounded-full"
            />
            <span>{post?.creator?.username}</span>
          </div>

          {/* DOWNLOAD */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleDownload(post);
            }}
            className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full border border-white/30 bg-white/20 backdrop-blur-md px-4 py-2 text-sm font-semibold text-white shadow hover:bg-white/30"
          >
            <Download size={18} />
            {post.type === "paid" ? `₹${post.amount}` : "Download"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostCard;