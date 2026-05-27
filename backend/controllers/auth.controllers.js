// User Model import (MongoDB Schema)
import User from "../models/user.models.js";

// Password hashing library
import bcrypt from "bcryptjs";

// JWT Token generator function
import genToken from "../utils/token.js";

// Email OTP sending function
import { sendOtpMail, sendOtpMailVerification } from "../utils/mail.js";


// ========================== SIGN UP ==========================

export const signUp = async (req, res) => {
  try {
    const { fullName, email, password, mobile } = req.body;

    let user = await User.findOne({ email });

    // ================= EXIST USER =================
    if (user) {

      // अगर user verified है
      if (user.isEmailVerified) {
        return res.status(400).json({
          message: "User already exists. Please login."
        });
      }

      // अगर user verified नहीं है -> OTP resend + update
      const otp = Math.floor(100000 + Math.random() * 900000).toString();

      user.fullName = fullName;
      user.mobile = mobile;
      user.password = await bcrypt.hash(password, 10);
      user.emailOtp = otp;
      user.emailOtpExpires = new Date(Date.now() + 5 * 60 * 1000);

      await user.save();

      await sendOtpMailVerification(email, otp);

      return res.status(200).json({
        message: "OTP resent. Please verify your email."
      });
    }

    // ================= NEW USER =================

    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must be at least 8 characters."
      });
    }

    if (mobile.length < 10) {
      return res.status(400).json({
        message: "Wrong mobile number!"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    user = await User.create({
      fullName,
      email,
      mobile,
      password: hashedPassword,
      emailOtp: otp,
      emailOtpExpires: new Date(Date.now() + 5 * 60 * 1000),
      isEmailVerified: false
    });

    await sendOtpMailVerification(email, otp);

    return res.status(201).json({
      message: "Account created. Please verify OTP sent to your email."
    });

  } catch (error) {
    return res.status(500).json({
      message: "Signup error",
      error: error.message
    });
  }
};

// ========================== VERIFY EMAIL OTP ==========================
export const verifyEmailOtp = async (req, res) => {
  try {

    const { email, otp } = req.body;

    const user = await User.findOne({ email });

    if (
      !user ||
      user.emailOtp !== otp ||
      user.emailOtpExpires < Date.now()
    ) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    // Mark email verified
    user.isEmailVerified = true;
    user.emailOtp = undefined;
    user.emailOtpExpires = undefined;

    await user.save();

    // Generate token AFTER verification
    const token = await genToken(user._id);

    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    return res.status(200).json({
      message: "Email verified successfully",
      user
    });

  } catch (error) {
    return res.status(500).json({
      message: "OTP verification error",
      error: error.message
    });
  }
};



// ========================== SIGN IN ==========================
export const signIn = async (req, res) => {
  try {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User does not exist" });
    }

    // Email verification check
    if (!user.isEmailVerified) {
      return res.status(400).json({
        message: "Please verify your email first"
      });
    }

    // Password check
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid email or password"
      });
    }

    const token = await genToken(user._id);

    res.cookie("token", token, {
      httpOnly: true,
      secure: true, // production me true
      sameSite: "none",
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    const safeUser = user.toObject();
    delete safeUser.password;

    return res.status(200).json(safeUser);

  } catch (error) {
    return res.status(500).json(`SignIn error ${error}`);
  }
};


// ========================== SIGN OUT ==========================

export const signOut = async (req, res) => {
  try {

    // Token cookie remove
    res.clearCookie("token");

    return res.status(200).json({ message: "Logout successfully" });

  } catch (error) {
    return res.status(500).json(`sign out error ${error}`);
  }
};


// ========================== SEND OTP ==========================

export const sendOtp = async (req, res) => {
  try {

    const { email } = req.body;

    // User exist check
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User does not exist." });
    }

    // 6 digit random OTP generate
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // OTP details database में save
    user.resetOtp = otp;
    user.otpExpires = new Date(Date.now() + 5 * 60 * 1000); // 5 min expiry
    user.isOtpVerified = false;

    await user.save();

    // Email send OTP
    await sendOtpMail(email, otp);

    return res.status(200).json({ message: "OTP send successfully" });

  } catch (error) {
    return res.status(500).json({ message: "Send OTP error", error: error.message });
  }
};


// ========================== VERIFY OTP ==========================

export const verifyOtp = async (req, res) => {
  try {

    const { email, otp } = req.body;

    // User fetch
    const user = await User.findOne({ email });

    // OTP validation
    if (
      !user ||
      user.resetOtp !== otp ||
      user.otpExpires < Date.now()
    ) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    // OTP verified successfully
    user.isOtpVerified = true;
    user.resetOtp = undefined;
    user.otpExpires = undefined;

    await user.save();

    return res.status(200).json({ message: "OTP verified successfully" });

  } catch (error) {
    return res.status(500).json({ message: "Verify OTP error", error: error.message });
  }
};


// ========================== RESET PASSWORD ==========================

export const resetPassword = async (req, res) => {
  try {

    const { email, newPassword } = req.body;

    const user = await User.findOne({ email });

    // OTP verified check
    if (!user || !user.isOtpVerified) {
      return res.status(400).json({ message: "OTP verification required" });
    }

    // New password hash
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Password update
    user.password = hashedPassword;
    user.isOtpVerified = false;

    await user.save();

    return res.status(200).json({ message: "password reset successfully" });

  } catch (error) {
    return res.status(500).json(`Reset Password error ${error}`);
  }
};




// ========================== RESEND EMAIL OTP ==========================

export const resendEmailOtp = async (req, res) => {
  try {

    const { email } = req.body;

    // Check if user exists
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "User not found"
      });
    }

    // If already verified
    if (user.isEmailVerified) {
      return res.status(400).json({
        message: "Email already verified"
      });
    }

    // Generate new OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Update OTP in DB
    user.emailOtp = otp;
    user.emailOtpExpires = new Date(Date.now() + 5 * 60 * 1000);

    await user.save();

    // Send OTP email again
    await sendOtpMailVerification(email, otp);

    return res.status(200).json({
      message: "OTP resent successfully"
    });

  } catch (error) {

    return res.status(500).json({
      message: "Resend OTP error",
      error: error.message
    });

  }
};

// ========================== GOOGLE AUTH ==========================

export const googleAuth = async (req, res) => {
  try {

    const { fullName, email, mobile } = req.body;

    let user = await User.findOne({ email });

    if (!user) {

      user = await User.create({
        fullName,
        email,
        mobile,

        // Google already verified email
        isEmailVerified: true
      });
    }

    // JWT Token generate
    const token = await genToken(user._id);

    // Cookie set
    res.cookie("token", token, {
      httpOnly: true,
      secure: true, // production me true
      sameSite: "none",
      maxAge: 7 * 24 * 60 * 60 * 1000
    });


    return res.status(200).json(user);

  } catch (error) {
    return res.status(500).json({
      message: "Google authentication error",
      error: error.message
    });
  }
};


// ========================== GITHUB AUTH ==========================

export const githubAuth = async (req, res) => {
  try {

    const { fullName, email, mobile } = req.body;

    if (!email) {
      return res.status(400).json({
        message: "GitHub email not available"
      });
    }

    let user = await User.findOne({ email });

    
    if (!user) {
      user = await User.create({
        fullName: fullName || "GitHub User",
        email,
        mobile,

        // GitHub email already verified
        isEmailVerified: true
      });
    }

    // JWT token generate
    const token = await genToken(user._id);

    // Cookie set
    res.cookie("token", token, {
      httpOnly: true,
      secure: true, // production me true
      sameSite: "none",
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    return res.status(200).json(user);

  } catch (error) {
    return res.status(500).json({
      message: "GitHub authentication error",
      error: error.message
    });
  }
};
