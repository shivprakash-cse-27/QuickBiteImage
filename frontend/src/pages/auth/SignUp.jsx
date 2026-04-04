import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { serverUrl } from "../../App";
import { GithubAuthProvider, GoogleAuthProvider, signInWithPopup } from "firebase/auth";

import { auth } from "../../../firebase";
import { setUserData } from "../../redux/userSlice";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import toast from "react-hot-toast";

import facebook from "../../assets/facebook.png";
import google from "../../assets/Google__G__logo.svg.png";
import github from "../../assets/github.png";




const SignUp = () => {
  const borderColor = "#ffffff";

  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [err, setErr] = useState("");

  const [timer, setTimer] = useState(300); // 5 minutes
  const [canResend, setCanResend] = useState(false);



  useEffect(() => {
  let interval;

  if (step === 2 && timer > 0) {
    interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);
  }

  if (timer === 0) {
    setCanResend(true);
  }

  return () => clearInterval(interval);
}, [step, timer]);


const formatTime = (time) => {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
};

const handleResendOtp = async () => {
  try {
    await axios.post(
      `${serverUrl}/api/auth/resend-email-otp`,
      { email },
      { withCredentials: true }
    );

    setTimer(300);
    setCanResend(false);

    toast.success("OTP resent successfully");

  } catch (error) {
    toast.error("Failed to resend OTP");
  }
};

  // ================= SIGNUP =================

  //setStep(1)
  const handleSubmit = async (e) => {
    e.preventDefault(); // VERY IMPORTANT

  if (!mobile) return toast.error("Mobile number is required");
  if (mobile.length < 10) return toast.error("Enter valid mobile number");
  if (password.length < 8) return toast.error("Password must be at least 8 characters");

    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/signup`,
        { fullName, email, password, mobile },
        { withCredentials: true },
      );
      toast.success("OTP sent to your email");
      setStep(2);
    } catch (err) {
  toast.error(err.response?.data?.message || "Something went wrong");
}
  };

  //setStep(2)
  const handleVerifyOtp = async () => {
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/verify-email-otp`,
        { email, otp },
        { withCredentials: true },
      );
      
      
      dispatch(setUserData(result.data));
      toast.success("Account verified successfully");
      navigate("/");
    } catch (err) {
  toast.error(err.response?.data?.message || "Invalid OTP");
}
  };

  // Google Authentication
  const handleGoogleAuth = async () => {
    if (!mobile) return toast("mobile number is required!");
  if (mobile.length < 10) return toast.error("Enter valid mobile number");


    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);

    try {
      const { data } = await axios.post(
        `${serverUrl}/api/auth/google-auth`,
        {
          fullName: result.user.displayName,
          email: result.user.email,
          mobile,
        },
        { withCredentials: true },
      );
      dispatch(setUserData(data));
    } catch (err) {
  toast.error(err.response?.data?.message || "Something went wrong");
}
  };

  //GitHub Authentication
  const handleGitHubAuth = async () => {
    if (!mobile) return toast("mobile number is required!");
  if (mobile.length < 10) return toast.error("Enter valid mobile number");


    try {
      const provider = new GithubAuthProvider();
      const result = await signInWithPopup(auth, provider);

      const { data } = await axios.post(
        `${serverUrl}/api/auth/github-auth`,   // ✅ fixed
        {
          fullName: result.user.displayName,
          email: result.user.email,
          mobile,
        },
        { withCredentials: true }
      );

      dispatch(setUserData(data));
      navigate("/");

    } catch (err) {
  toast.error(err.response?.data?.message || "Something went wrong");
}
  };



return (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 px-4">

    <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">

      <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
        Create Account
      </h2>

      <p className="text-center text-gray-500 mb-6">
        Sign up to get started
      </p>

      {/* STEP 1 */}
      {step === 1 && (
        <form className="space-y-4" onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Full Name"
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gray-900 outline-none"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gray-900 outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="text"
            placeholder="Mobile Number"
            className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gray-900 outline-none"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
          />

          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gray-900 outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              className="absolute right-4 top-4 text-gray-500"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          <button
            type="submit"
            className="w-full bg-gray-900 text-white py-3 rounded-lg font-semibold hover:bg-gray-700 transition"
          >
            Sign Up
          </button>

          {/* Divider */}
          <div className="flex items-center my-6">
            <hr className="flex-grow border-gray-300" />
            <span className="mx-3 text-sm text-gray-500">
              OR CONTINUE WITH
            </span>
            <hr className="flex-grow border-gray-300" />
          </div>

          {/* Social Login */}
          <div className="flex justify-center gap-6">

            <button
              onClick={handleGoogleAuth}
              type="button"
              className="p-3 bg-gray-100 rounded-full hover:scale-110 transition"
            >
              <img src={google} alt="google" className="w-6" />
            </button>

            <button
              onClick={() => navigate("/note-fond")}
              type="button"
              className="p-3 bg-gray-100 rounded-full hover:scale-110 transition"
            >
              <img src={facebook} alt="facebook" className="w-6" />
            </button>

            <button
              onClick={handleGitHubAuth}
              type="button"
              className="p-3 bg-gray-100 rounded-full hover:scale-110 transition"
            >
              <img src={github} alt="github" className="w-6" />
            </button>

          </div>

          <p className="text-center text-sm text-gray-600 mt-6">
            Already have an account?{" "}
            <span
              className="text-gray-900 font-semibold cursor-pointer hover:underline"
              onClick={() => navigate("/signin")}
            >
              Sign In
            </span>
          </p>

        </form>
      )}

      {/* STEP 2 OTP */}
      {step === 2 && (
        <div className="space-y-4 text-center">

          <p className="text-gray-600">
            Enter the OTP sent to your email
          </p>

          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="w-full px-4 py-3 border rounded-lg text-center tracking-widest text-lg focus:ring-2 focus:ring-gray-900 outline-none"
          />

          {/* Timer */}
          <p className="text-sm text-gray-500">
            {timer > 0 ? (
              <>
                OTP expires in{" "}
                <span className="font-semibold">{formatTime(timer)}</span>
              </>
            ) : (
              <span className="text-red-500">OTP expired</span>
            )}
          </p>

          <button
            disabled={!otp}
            onClick={handleVerifyOtp}
            className={`w-full py-3 rounded-lg font-semibold transition
            ${
              otp
                ? "bg-gray-900 text-white hover:bg-gray-700"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            Verify OTP
          </button>

          <button
            disabled={!canResend}
            onClick={handleResendOtp}
            className={`text-sm font-medium
            ${
              canResend
                ? "text-blue-600 hover:underline"
                : "text-gray-400 cursor-not-allowed"
            }`}
          >
            Resend OTP
          </button>

        </div>
      )}

    </div>
  </div>
);
};

export default SignUp;
