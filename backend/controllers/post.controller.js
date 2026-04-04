import Post from "../models/posts.model.js";
import Creator from "../models/creator.models.js";
import uploadOnCloudinary from "../utils/cloudinary.js";

/* =============================
   CREATE POST
============================= */
export const createPost = async (req, res) => {
  try {
    const { title, description, type, amount } = req.body;

    // 1️⃣ Check creator
    const creator = await Creator.findOne({ user: req.user._id });
    if (!creator) {
      return res.status(403).json({ message: "Only creators can post" });
    }

    // 2️⃣ Image required
    if (!req.file) {
      return res.status(400).json({ message: "Image is required" });
    }

    // 3️⃣ Upload to Cloudinary
    const uploadedImage = await uploadOnCloudinary(req.file.path);

    // 4️⃣ Validate Paid Amount
    if (type === "paid" && (!amount || amount <= 0)) {
      return res.status(400).json({
        message: "Paid post must have amount greater than 0",
      });
    }

    // 5️⃣ Create Post
    const post = await Post.create({
      creator: creator._id,
      title,
      description,
      type,
      amount: type === "paid" ? amount : 0,
      image: uploadedImage,
    });

    // 🔥 ADD THIS
creator.posts.push(post._id);
await creator.save();

    return res.status(201).json(post);

  } catch (error) {
    return res.status(500).json({
      message: `Create post error: ${error.message}`,
    });
  }
};

/* =============================
   GET ALL POSTS
============================= */
export const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("creator")
      .sort({ createdAt: -1 });

    return res.status(200).json(posts);

  } catch (error) {
    return res.status(500).json({
      message: `Get posts error: ${error.message}`,
    });
  }
};

/* =============================
   GET SINGLE POST
============================= */
export const getSinglePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate("creator");

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    return res.status(200).json(post);

  } catch (error) {
    return res.status(500).json({
      message: `Get single post error: ${error.message}`,
    });
  }
};

/* =============================
   DELETE POST (Only Owner)
============================= */
export const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate("creator");

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    // Check ownership
    if (post.creator.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    await Post.findByIdAndDelete(req.params.id);

    return res.status(200).json({ message: "Post deleted successfully" });

  } catch (error) {
    return res.status(500).json({
      message: `Delete post error: ${error.message}`,
    });
  }
};


export const updatePost = async (req, res) => {
  try {
    const { title, description, type, amount } = req.body;

    const post = await Post.findById(req.params.id)
      .populate("creator");

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (post.creator.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    let imageUrl = post.image;

    if (req.file) {
      const uploaded = await uploadOnCloudinary(req.file.path);
      imageUrl = uploaded;
    }

    post.title = title;
    post.description = description;
    post.type = type;
    post.amount = type === "paid" ? amount : 0;
    post.image = imageUrl;

    await post.save();

    res.json(post);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// LIKE / UNLIKE POST
export const toggleLikePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const userId = req.user._id.toString(); // ✅ STRING

    // ✅ FIXED COMPARISON
    const isLiked = post.likedBy.some(
      (id) => id.toString() === userId
    );

    if (isLiked) {
      // 🔴 UNLIKE
      post.likedBy = post.likedBy.filter(
        (id) => id.toString() !== userId
      );

      post.likes = Math.max(0, post.likes - 1);
    } else {
      // 🟢 LIKE
      post.likedBy.push(req.user._id); // ObjectId push ok
      post.likes += 1;
    }

    await post.save();

    // ✅ SEND CLEAN STRING ARRAY
    return res.status(200).json({
      message: isLiked ? "Post unliked" : "Post liked",
      likes: post.likes,
      likedBy: post.likedBy.map((id) => id.toString()),
    });

  } catch (error) {
    return res.status(500).json({
      message: `Like error: ${error.message}`,
    });
  }
};


export const toggleSavePost = async (req, res) => {
  try {
    const userId = req.user._id;
    const { postId } = req.params;

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const alreadySaved = post.savedBy.some(
      (id) => id.toString() === userId.toString()
    );

    if (alreadySaved) {
      post.savedBy = post.savedBy.filter(
        (id) => id.toString() !== userId.toString()
      );
    } else {
      post.savedBy.push(userId);
    }

    await post.save();

    res.status(200).json({
      message: alreadySaved ? "Post unsaved" : "Post saved",
      savedBy: post.savedBy,
    });

  } catch (error) {
    console.log("Save post error:", error);
    res.status(500).json({ message: error.message });
  }
};




export const getSavedPosts = async (req, res) => {
  try {
    console.log("USER:", req.user);

    const userId = req.user._id;

    const posts = await Post.find({
      savedBy: userId
    });

    // console.log("POSTS FOUND:", posts); // 👈 ADD THIS

    res.status(200).json(posts);

  } catch (error) {
    console.log("❌ FULL ERROR OBJECT:", error); // 👈 IMPORTANT
    console.log("❌ STACK:", error.stack);       // 👈 VERY IMPORTANT

    res.status(500).json({
      message: "Server crash",
      error: error.message,
    });
  }
};