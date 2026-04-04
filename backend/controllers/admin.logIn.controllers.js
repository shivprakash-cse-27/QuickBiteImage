import jwt from "jsonwebtoken";
import Admin from "../models/admin.models.js";
import { sendOtpMailVerification } from "../utils/mail.js";


// ================= ADMIN LOGIN =================
// POST : /api/admin/login
export const adminLogin = async (req, res) => {
  try {

    const { email, password } = req.body;

    if (
      email !== process.env.ADMIN_EMAIL ||
      password !== process.env.ADMIN_PASSWORD
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid Credentials"
      });
    }

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Check if admin exists
    let admin = await Admin.findOne({ email });

    if (!admin) {
      admin = new Admin({ email });
    }

    admin.emailOtp = otp;
    admin.emailOtpExpires = new Date(Date.now() + 5 * 60 * 1000);
    admin.isEmailVerified = false;

    await admin.save();

    // Send OTP Email
    await sendOtpMailVerification(email, otp);

    return res.json({
      success: true,
      message: "OTP sent to admin email"
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};



// ================= VERIFY OTP =================
// POST : /api/admin/verify-otp
export const verifyAdminOtp = async (req, res) => {

  try {

    const { email, otp } = req.body;

    const admin = await Admin.findOne({ email });

    if (
      !admin ||
      admin.emailOtp !== otp ||
      admin.emailOtpExpires < Date.now()
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired OTP"
      });
    }

    admin.isEmailVerified = true;
    admin.emailOtp = null;
    admin.emailOtpExpires = null;

    await admin.save();

    // Generate JWT token
    const token = jwt.sign(
      { id: admin._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.cookie("adminToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    return res.json({
      success: true,
      message: "Admin login successful"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};



// ================= CHECK ADMIN AUTH =================
// GET : /api/admin/is-auth
export const isAdminAuth = async (req, res) => {
  try {
    return res.json({ success: true });
  } catch (error) {
    res.json({
      success: false,
      message: error.message
    });
  }
};



// ================= LOGOUT =================
// GET : /api/admin/logout
export const adminLogout = async (req, res) => {
  try {

    res.clearCookie("adminToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
    });

    return res.json({
      success: true,
      message: "Admin logged out"
    });

  } catch (error) {
    res.json({
      success: false,
      message: error.message
    });
  }
};











// import jwt from "jsonwebtoken";
// import Admin from "../models/admin.models.js";
// import { sendOtpMail, sendOtpMailVerification } from "../utils/mail.js";

// // Login Admin : /api/seller/login
// export const adminLogin = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     if (
//       password === process.env.ADMIN_PASSWORD &&
//       email === process.env.ADMIN_EMAIL
//     ) {

//       // Generate OTP 6 digit OTP
//        const otp = Math.floor(100000 + Math.random() * 900000).toString();

//       const token = jwt.sign({ email }, process.env.JWT_SECRET, {
//         expiresIn: "7d",
//       });


//        // Create new user in database
//             await Admin.create({
//             // Email verification fields
//             emailOtp: otp,
//             emailOtpExpires: new Date(Date.now() + 5 * 60 * 1000), // 5 minutes
//             isEmailVerified: false
//           });

//            // Send OTP email
//            await sendOtpMailVerification(email, otp);








//       // res.cookie("adminToken", token, {
//       //   httpOnly: true, //Prevent JavaScript to access cookie
//       //   secure: process.env.NODE_ENV === "production", //User secure cookies in production
//       //   sameSite: process.env.NODE_ENV === "production" ? "none" : "strict", //CSRF protection
//       //   maxAge: 7 * 24 * 60 *60 * 1000, //Cookie expiration time
//       // });

//       //return res.json({ success: true, message: "Logged In" });
//     } else {
//       return res.json({ success: false, message: "Invalid Credentials" });
//     }
//   } catch (error) {
//     console.log(error.message);
//     res.json({ success: false, message: error.message });
//   }
// }


// // ========================== VERIFY EMAIL OTP ==========================
// export const verifyEmailOtp = async (req, res) => {
//   try {

//     const { email, otp } = req.body;

//     const user = await User.findOne({ email });

//     if (
//       !user ||
//       user.emailOtp !== otp ||
//       user.emailOtpExpires < Date.now()
//     ) {
//       return res.status(400).json({ message: "Invalid or expired OTP" });
//     }

//     // Mark email verified
//     user.isEmailVerified = true;
//     user.emailOtp = undefined;
//     user.emailOtpExpires = undefined;

//     await user.save();

//     // Generate token AFTER verification
//     const token = await genToken(user._id);

//     res.cookie("token", token, {
//       httpOnly: true,
//       secure: false,
//       sameSite: "strict",
//       maxAge: 7 * 24 * 60 * 60 * 1000
//     });

//     return res.status(200).json({
//       message: "Email verified successfully",
//       user
//     });

//   } catch (error) {
//     return res.status(500).json({
//       message: "OTP verification error",
//       error: error.message
//     });
//   }
// };



// // Seller isAuth : /api/seller/is-auth
// export const isAdminAuth = async (req, res) =>{
//   try {
//     return res.json({success: true})

//   } catch(error) {
//     console.log(error.message);
//     res.json({ success: false, message: error.message });
//   }
// }



// // Logout Seller : /api/seller/logout
// export const adminLogout = async (req, res) =>{
//   try {
//     res.clearCookie('adminToken', {
//       httpOnly:true,
//       secure: process.env.NODE_ENV === 'production',
//       sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
//     });
//     return res.json({success: true, message: "Logged out"})
//   }catch (error){
//     console.log(error.message);
//     res.json({ success: false, message: error.message });
//   }
// }