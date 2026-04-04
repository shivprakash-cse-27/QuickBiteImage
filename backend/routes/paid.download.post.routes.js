    //==============RAZORPAY KEY ISSUE========================
import express from "express"
import isAuth from "../middlewares/isAuth.js"
import { paidDownloadImage } from "../controllers/paid.download.post.controller.js"

const paidDownloadPost=express.Router()

paidDownloadPost.post("/paid-post-image-download",isAuth,paidDownloadImage)

export default paidDownloadPost