import mongoose from "mongoose";

// User Schema
const userSchema = new mongoose.Schema(
    {
        // User Full Name
        fullName: {
            type: String,
            required: true,
        },

        // Email
        email: {
            type: String,
            required: true,
            unique: true,
        },

        // Password
        password: {
            type: String,
        },

        // Mobile Number
        mobile: {
            type: String,
            required: true,
        },
        // ================= EMAIL VERIFICATION (SIGNUP OTP) =================

        emailOtp: {
            type: String,
        },

        isEmailVerified: {
            type: Boolean,
            default: false,
        },

        emailOtpExpires: {
            type: Date,
        },
        // ================= PASSWORD RESET OTP =================
        resetOtp: {
            type: String,
        },
        isOtpVerified: {
            type: Boolean,
            default: false,
        },
        otpExpires: {
            type: Date,
        },


        // ==============  Creator Feature  ==================
        isCreator: {
            type: Boolean,
            default: false,
        },


        // creatorProfile: [{
        //     type: mongoose.Schema.Types.ObjectId,
        //     ref: "CreatorProfile",
        // }],

    },
    { timestamps: true },
);

// Create userModel
const User = mongoose.model("User", userSchema);

export default User;
