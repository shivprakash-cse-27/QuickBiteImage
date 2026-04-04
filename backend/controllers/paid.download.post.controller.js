    //==============RAZORPAY KEY ISSUE========================

import Post from "../models/posts.model.js";
import instance from "../utils/razorpay.js";

console.log("KEY:", process.env.RAZORPAY_KEY_ID);
console.log("SECRET:", process.env.RAZORPAY_KEY_SECRET);

export const paidDownloadImage = async (req, res) => {
  try {

    const { postId } = req.body;

    console.log("POST ID:", postId);

    const post = await Post.findById(postId);

    if (!post) {
      return res.status(404).json({
        message: "Post not found"
      });
    }

    const razorOrder = await instance.orders.create({
      amount: post.amount * 100,
      currency: "INR",
      receipt: `receipt_${Date.now()}`
    });

    res.status(200).json({
      razorOrder
    });

    console.log("KEY:", process.env.RAZORPAY_KEY_ID);
console.log("SECRET:", process.env.RAZORPAY_KEY_SECRET);

  } catch (error) {

    console.log("BACKEND ERROR:", error);

    res.status(500).json({
      message: error.message
    });

  }
};






// export const paidDownloadImage = async (req, res) => {
//   try {
//     const { title, description, type, amount } = req.body;
//     console.log("type:   ",type)

//     const post = await Post.findById(req.params.id)
//       .populate("creator");


//     if (!post) {
//       return res.status(404).json({ message: "Post not found" });
//     }


//     if (post.creator.user.toString() !== req.user._id.toString()) {
//       return res.status(403).json({ message: "Unauthorized" });
//     }


//      //Razorpay online Place
//     if (paymentMethod == "online") {
//       const razorOrder = await instance.orders.create({
//         amount: Math.round(totalAmount * 100),
//         currency: "INR",
//         receipt: `receipt_${Date.now()}`,
//       });

//       const newOrder = await Order.create({
//         user: req.userId,
//         paymentMethod,
//         deliveryAddress,
//         totalAmount,
//         shopOrders,
//         razorpayOrderId: razorOrder.id,
//         payment: false,
//       });

//       return res.status(200).json({
//         razorOrder,
//         orderId: newOrder._id,
//       });
//     }



// ///=============================================================
//     let imageUrl = post.image;

//     if (req.file) {
//       const uploaded = await uploadOnCloudinary(req.file.path);
//       imageUrl = uploaded;
//     }

//     post.title = title;
//     post.description = description;
//     post.type = type;
//     post.amount = type === "paid" ? amount : 0;
//     post.image = imageUrl;

//     await post.save();

//     res.json(post);
//     //======================================================================


//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };