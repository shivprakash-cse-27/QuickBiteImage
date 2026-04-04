import nodemailer from "nodemailer"
import dotenv from "dotenv"
dotenv.config()
// Create a test account or replace with real credentials.
const transporter = nodemailer.createTransport({
  service: "Gmail",
  port: 465,
  secure: true, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL,
    pass: process.env.PASS,
  },
});

export const sendOtpMailVerification = async (to, otp) => {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL,
      to,
      subject: "Verify Email",
   html: `
<div style="background: linear-gradient(90deg,rgba(177, 80, 242, 1) 0%, rgba(253, 29, 29, 1) 50%, rgba(252, 176, 69, 1) 100%);
max-width:600px;margin:auto;padding:20px;border:1px solid;font-family:Arial;">
  
  <table align="center" width="600" cellpadding="0" cellspacing="0"
    style="
      background: rgba(255,255,255,0.05);
      border-radius:16px;
      border:1px solid rgba(255,255,255,0.15);
      box-shadow:0 8px 32px rgba(0,0,0,0.3);
      color:#f9fafb;
    ">
    
    <tr>
      <td style="padding:30px;">
      
        <h2 style="color:#0f172a;margin:0;text-align:center;">
          Email Verification
        </h2>

        <p style="color:#d1d5db;font-size:14px;text-align:center;">
          Verify your email using OTP below
        </p>

        <div style="text-align:center;padding:30px 0;">
          <div style="display:inline-block;padding:16px 32px;
               font-size:26px;font-weight:bold;
               border:2px dashed #ffffff;
               color:#0f172a;border-radius:10px;">
            ${otp}
          </div>
        </div>

        <p style="text-align:center;color:#d1d5db;font-size:14px;">
          Code expires in <b>5 minutes</b>
        </p>

        <hr style="border:none;border-top:1px solid #1e293b;margin:30px 0;">

        <p style="text-align:center;margin:0;color:#64748b;font-size:12px;">
          If you didn't request this email, you can safely ignore it.
        </p>

        <p style="text-align:center;margin-top:25px;color:#94a3b8;">
          — QuickBite Team 🚀
        </p>

      </td>
    </tr>

  </table>

</div>
`

      ,
    });
  } catch (error) {
    console.error("Error sending OTP email verify:", error);
    throw new Error("Failed to send OTP email verify.");
  }
};



export const sendOtpMail = async (to, otp) => {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL,
      to,
      subject: "Reset Password",
      html: `
      <div style="max-width:600px;margin:auto;padding:20px;border:1px solid #ddd;border-radius:10px;font-family:Arial,Helvetica,sans-serif;background:#ffffff;">
        
        <h2 style="text-align:center;color:#4CAF50;">Verification Code</h2>

        <p>Dear User,</p>

        <p>Your verification code is:</p>

        <div style="text-align:center;margin:20px 0;">
          <span style="display:inline-block;padding:15px 30px;border:2px solid #4CAF50;
          color:#4CAF50;font-size:22px;font-weight:bold;border-radius:8px;">
            ${otp}
          </span>
        </div>

        <p>
          Please use this code to verify your email address. 
          The code will expire in <b>5 minutes</b>.
        </p>

        <p>If you did not request this, please ignore this email.</p>

        <br/>

        <p style="text-align:center;color:#888;">
          Thank you,<br/>
          Your Company Team
        </p>

        <hr style="border:none;border-top:1px solid #eee;margin:20px 0"/>

        <p style="text-align:center;font-size:12px;color:#aaa;">
          This is an automated message. Please do not reply to this email.
        </p>

      </div>
      `,
    });
  } catch (error) {
    console.error("Error sending OTP email verify:", error);
    throw new Error("Failed to send OTP email verify.");
  }
};



export const sendAdminOtpVerification = async (to, otp) => {
  try {
    await transporter.sendMail({
      from: `"QuickBite Admin Security" <${process.env.EMAIL}>`,
      to,
      subject: "Admin Login OTP Verification",

      html: `
<div style="
background: linear-gradient(90deg,#7c3aed,#ec4899,#f59e0b);
padding:30px;
font-family:Arial, sans-serif;
">

  <table align="center" width="600" cellpadding="0" cellspacing="0"
  style="
  background:#ffffff;
  border-radius:14px;
  box-shadow:0 10px 30px rgba(0,0,0,0.2);
  overflow:hidden;
  ">

    <tr>
      <td style="padding:40px;text-align:center">

        <h2 style="margin:0;color:#111827;">
          Admin Email Verification
        </h2>

        <p style="color:#6b7280;font-size:14px;margin-top:10px">
          Use the OTP below to securely login to the
          <b>QuickBite Admin Panel</b>
        </p>

        <div style="margin:35px 0">

          <div style="
          display:inline-block;
          padding:18px 40px;
          font-size:28px;
          font-weight:bold;
          letter-spacing:4px;
          border:2px dashed #7c3aed;
          border-radius:10px;
          color:#7c3aed;
          ">
          ${otp}
          </div>

        </div>

        <p style="color:#374151;font-size:14px">
          This OTP will expire in <b>5 minutes</b>.
        </p>

        <p style="color:#ef4444;font-size:13px;margin-top:15px">
          ⚠️ Do not share this OTP with anyone.
        </p>

        <hr style="border:none;border-top:1px solid #e5e7eb;margin:30px 0">

        <p style="font-size:12px;color:#9ca3af;margin:0">
          If you did not attempt to login to the admin panel,
          please ignore this email.
        </p>

        <p style="margin-top:20px;font-size:13px;color:#6b7280">
          — QuickBite Security Team 🚀
        </p>

      </td>
    </tr>

  </table>

</div>
`
    });

  } catch (error) {
    console.error("Admin OTP Email Error:", error);
    throw new Error("Failed to send admin OTP email.");
  }
};


