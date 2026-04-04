import express from "express";
import { sendMessage } from "../controllers/contact.controllers.js";


const contactRouter = express.Router();

// POST request
contactRouter.post("/contact", sendMessage);

export default contactRouter;