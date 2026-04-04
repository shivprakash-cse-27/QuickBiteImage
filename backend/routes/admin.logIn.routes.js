import express from "express";
import { adminLogin, verifyAdminOtp, adminLogout, isAdminAuth } from "../controllers/admin.logIn.controllers.js";
import authAdmin from "../middlewares/authAdmin.js";

const router = express.Router();

router.post("/login", adminLogin);
router.post("/verify-otp", verifyAdminOtp);
router.get("/is-auth", authAdmin, isAdminAuth);
router.get("/logout", adminLogout);

export default router;