import express from "express";
import { deleteContact, deleteCreator, deletePost, deleteUser, getAdminStats, getAllContacts, getAllCreators, getAllPosts, getAllUsers } from "../controllers/admin.controllers.js";
//mport authAdmin from "../middlewares/authAdmin.js";

const router = express.Router();

router.get("/stats", getAdminStats);
router.get("/users", getAllUsers);
router.delete("/user/:id", deleteUser);

router.get("/creators", getAllCreators);
router.delete("/creator/:id", deleteCreator);

router.get("/posts", getAllPosts);
router.delete("/post/:id", deletePost);

router.get("/contacts", getAllContacts);
router.delete("/contact/:id", deleteContact);

export default router;