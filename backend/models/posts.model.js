import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    // Creator Reference
    creator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Creator",
      required: true,
    },

    // Post Title
    title: {
      type: String,
      required: true,
      trim: true,
    },

    // Description
    description: {
      type: String,
      trim: true,
    },

    // Free or Paid
    type: {
      type: String,
      enum: ["free", "paid"],
      default: "free",
    },

    // Amount (Only if Paid)
    amount: {
      type: Number,
      default: 0,
      min: 0,
      validate: {
        validator: function (value) {
          if (this.type === "paid") {
            return value > 0;
          }
          return true;
        },
        message: "Paid post must have amount greater than 0",
      },
    },

    // Image URL (Cloudinary)
    image: {
      type: String,
      required: true,
    },

    // Likes Count (future use)
    likes: {
      type: Number,
      default: 0,
    },

    // Users who liked
    likedBy: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

     // ✅ NEW: Users who saved
    savedBy: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    payment:{
      type:Boolean,
      default:false
    },
    razorpayOrderId:{
      type:String,
      default:""
    },
    razorpayPaymentId:{
      type:String,
      default:""
    },
  },
  { timestamps: true }
);

const Post = mongoose.model("Post", postSchema);

export default Post;