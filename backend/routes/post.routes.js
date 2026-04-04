import express from "express"
import isAuth from "../middlewares/isAuth.js"
import { upload } from "../middlewares/multer.js"
import { createPost, deletePost, getAllPosts, getSavedPosts, getSinglePost, toggleLikePost, toggleSavePost, updatePost } from "../controllers/post.controller.js"


const postRouter=express.Router()

postRouter.post('/create-post',isAuth,upload.single("image"), createPost);
postRouter.get('/get-all-post',getAllPosts);
postRouter.get("/saved-posts", isAuth, getSavedPosts);

postRouter.delete("/delete-post/:id", isAuth, deletePost);
postRouter.put("/:id",isAuth,upload.single("image"),updatePost);
postRouter.put("/like-post/:id",isAuth,toggleLikePost);
postRouter.put("/save-post/:postId", isAuth, toggleSavePost);
postRouter.get("/:id", getSinglePost);

export default postRouter