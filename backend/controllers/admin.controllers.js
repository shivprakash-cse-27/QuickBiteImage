import User from "../models/user.models.js";
import Creator from "../models/creator.models.js";
import Post from "../models/posts.model.js";
import Contact from "../models/contact.models.js";

export const getAdminStats = async (req, res) => {
  try {

    const totalUsers = await User.countDocuments();
    const totalCreators = await Creator.countDocuments();
    const totalPosts = await Post.countDocuments();
    const totalPaidPosts = await Post.countDocuments({ type: "paid" });

    res.json({
      success: true,
      stats: {
        totalUsers,
        totalCreators,
        totalPosts,
        totalPaidPosts
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


export const getAllUsers = async (req, res) => {
  try {

    const users = await User.find().select("-password");

    res.json({
      success: true,
      users
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


export const deleteUser = async (req, res) => {
  try {

    const { id } = req.params;

    await User.findByIdAndDelete(id);

    res.json({
      success: true,
      message: "User deleted"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};



export const getAllCreators = async (req, res) => {
  try {

    const creators = await Creator.find()
      .populate("user", "fullName email");

    res.json({
      success: true,
      creators
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


export const deleteCreator = async (req, res) => {
  try {

    const { id } = req.params;

    // creator find
    const creator = await Creator.findById(id);

    if (!creator) {
      return res.status(404).json({
        success: false,
        message: "Creator not found"
      });
    }

    // user ko update karo
    await User.findByIdAndUpdate(
      creator.user,
      { isCreator: false },
      { new: true }
    );

    // creator delete karo
    await Creator.findByIdAndDelete(id);

    res.json({
      success: true,
      message: "Creator deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};



export const getAllPosts = async (req, res) => {
  try {

    const posts = await Post.find()
      .populate({
        path: "creator",
        populate: {
          path: "user",
          select: "fullName email"
        }
      });

    res.json({
      success: true,
      posts
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const deletePost = async (req, res) => {
  try {

    const { id } = req.params;

    await Post.findByIdAndDelete(id);

    res.json({
      success: true,
      message: "Post deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const getAllContacts = async (req, res) => {
  try {

    const contacts = await Contact.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      contacts
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const deleteContact = async (req, res) => {
  try {

    const { id } = req.params;

    await Contact.findByIdAndDelete(id);

    res.json({
      success: true,
      message: "Contact deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};