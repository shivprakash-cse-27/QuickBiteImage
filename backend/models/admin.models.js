import mongoose from "mongoose";

const adminSchema = new mongoose.Schema(
  {

    // ================= ADMIN EMAIL =================
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },


    // ================= OTP VERIFICATION =================
    emailOtp: {
      type: String,
    },

    emailOtpExpires: {
      type: Date,
    },

    isEmailVerified: {
      type: Boolean,
      default: false,
    },

  },
  { timestamps: true }
);


// Create Model
const Admin = mongoose.model("Admin", adminSchema);

export default Admin;