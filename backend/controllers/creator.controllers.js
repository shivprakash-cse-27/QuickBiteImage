import Creator from "../models/creator.models.js"
import uploadOnCloudinary from "../utils/cloudinary.js";
import Post from "../models/posts.model.js"; 
import mongoose from "mongoose";
import User from '../models/user.models.js';


export const createEditCreator = async (req,res) => {
  try {
    const { username, website } = req.body;
    let profilePic;

    if(req.file){
            profilePic=await uploadOnCloudinary(req.file.path)
        }

    let creator = await Creator.findOne({ user: req.user._id });

    if(!creator){
      creator = await Creator.create({
        username,
        website,
        profilePic,
        user: req.user._id
      });
      await User.findByIdAndUpdate(
        req.user._id,
        { isCreator: true },
        { new: true }
      );
    } else {
      creator = await Creator.findByIdAndUpdate(
        creator._id,
        {
          username,
          website,
          profilePic: profilePic || creator.profilePic,
        },
        { new:true }
      );
    }

    await creator.populate("user posts");

    return res.status(201).json(creator);

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message:error.message });
  }
};


// export const getMyCreator = async (req, res) => {
//   try {
//     const creator = await Creator.findOne({ owner: req.userId })
//       .populate("owner")
//       .populate({
//             path:"items",
//             options:{sort:{updatedAt: -1}}
//         })

//     if (!creator) {
//       return res.status(404).json({ message: "Creator not found" });
//     }

//     return res.status(200).json(creator);
//   } catch (error) {
//     return res.status(500).json({ message: `get my creator error ${error.message}` });
//   }
// };

export const getMyCreator = async (req, res) => {
  try {
    const creator = await Creator.findOne({ user: req.user._id })
      .populate("user")
      .populate({
        path: "posts",
        options: { sort: { updatedAt: -1 } }
      });

    if (!creator) {
      return res.status(404).json({ message: "Creator not found" });
    }

    return res.status(200).json(creator);

  } catch (error) {
    return res.status(500).json({
      message: `get my creator error ${error.message}`
    });
  }
};


