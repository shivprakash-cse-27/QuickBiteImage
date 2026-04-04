import mongoose from "mongoose";

const creatorSchema = new mongoose.Schema({
   user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required: true
    },
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  profilePic: {
    type: String, // image URL
    default: true
  },
  website: {
    type: String
  },
  posts: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Post"
  }],
}, { timestamps: true });

const Creator  = mongoose.model("Creator", creatorSchema);
export default Creator