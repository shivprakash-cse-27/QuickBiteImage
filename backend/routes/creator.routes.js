import express from "express"
import isAuth from "../middlewares/isAuth.js"
import { upload } from "../middlewares/multer.js"
import { createEditCreator, getMyCreator } from "../controllers/creator.controllers.js"

const creatorRouter = express.Router()

creatorRouter.post('/create-edit',isAuth,upload.single("profilePic"), createEditCreator)
creatorRouter.get('/get-creator',isAuth,getMyCreator)


export default creatorRouter