import { useState } from "react";
import axios from "axios";
import { serverUrl } from "../../App";
import { useNavigate } from "react-router-dom";
import { setUserData } from "../../redux/userSlice";
import { useDispatch } from "react-redux";
import { GithubAuthProvider, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../../../firebase";
import toast from "react-hot-toast";

import facebook from "../../assets/facebook.png";
import google from "../../assets/Google__G__logo.svg.png";
import github from "../../assets/github.png";

const SignIn = () => {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ================= EMAIL LOGIN =================

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/signin`,
        { email, password },
        { withCredentials: true }
      );

      dispatch(setUserData(result.data));

      toast.success("Login successful 🎉");

      navigate("/");

    } catch (error) {

      toast.error(
        error.response?.data?.message || "Invalid email or password"
      );

    }
  };

  // ================= GOOGLE LOGIN =================

  const handleGoogleAuth = async () => {

    try {

      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);

      const { data } = await axios.post(
        `${serverUrl}/api/auth/google-auth`,
        {
          email: result.user.email,
        },
        { withCredentials: true }
      );

      dispatch(setUserData(data));

      toast.success("Google login successful 🚀");

      navigate("/");

    } catch (error) {

      toast.error("Google login failed");

    }
  };

  // ================= GITHUB LOGIN =================

  const handleGitHubAuth = async () => {

    try {

      const provider = new GithubAuthProvider();
      const result = await signInWithPopup(auth, provider);

      const { data } = await axios.post(
        `${serverUrl}/api/auth/github-auth`,
        {
          email: result.user.email,
        },
        { withCredentials: true }
      );

      dispatch(setUserData(data));

      toast.success("GitHub login successful 🚀");

      navigate("/");

    } catch (error) {

      console.log(error);

      if (error.code === "auth/account-exists-with-different-credential") {

        toast.error("Account exists with another provider");

      } else {

        toast.error("GitHub login failed");

      }
    }
  };

  return (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 px-4">

    <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">

      {/* Title */}
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
        Welcome Back
      </h2>

      <p className="text-center text-gray-500 mb-6">
        Sign in to continue
      </p>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          type="email"
          placeholder="Email address"
          required
          className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gray-900 outline-none"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          required
          className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gray-900 outline-none"
          onChange={(e) => setPassword(e.target.value)}
        />

        <div
          className="text-right text-sm text-blue-600 cursor-pointer hover:underline"
          onClick={() => navigate("/forgot-password")}
        >
          Forgot password?
        </div>

        <button
          type="submit"
          className="w-full bg-gray-900 text-white py-3 rounded-lg font-semibold hover:bg-gray-700 transition"
        >
          Sign In
        </button>

      </form>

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

        {/* Google */}
        <button
          onClick={handleGoogleAuth}
          className="p-3 bg-gray-100 rounded-full hover:scale-110 transition"
        >
          <img src={google} alt="Google" className="w-6" />
        </button>

        {/* Facebook */}
        <button
          onClick={() => navigate("/note-fond")}
          className="p-3 bg-gray-100 rounded-full hover:scale-110 transition"
        >
          <img src={facebook} alt="Facebook" className="w-6" />
        </button>

        {/* GitHub */}
        <button
          onClick={handleGitHubAuth}
          className="p-3 bg-gray-100 rounded-full hover:scale-110 transition"
        >
          <img src={github} alt="GitHub" className="w-6" />
        </button>

      </div>

      {/* Sign Up */}
      <p className="text-center text-sm text-gray-600 mt-6">
        Don’t have an account?{" "}
        <span
          className="text-gray-900 font-semibold cursor-pointer hover:underline"
          onClick={() => navigate("/signup")}
        >
          Sign Up
        </span>
      </p>

    </div>
  </div>
);
};

export default SignIn;