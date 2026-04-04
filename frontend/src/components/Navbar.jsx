import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { IoMdAdd } from "react-icons/io";
import { serverUrl } from "../App";
import axios from "axios";
import { setUserData } from "../redux/userSlice";
import { useDispatch, useSelector } from "react-redux";
import { CgProfile } from "react-icons/cg";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [open1, setOpen1] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [showNav, setShowNav] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const userData = useSelector((state) => state.user.userData);
  const isCreator = userData?.isCreator;

  // Hide / show navbar on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        setShowNav(false);
      } else {
        setShowNav(true);
      }
      setLastScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Add shadow on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogOut = async () => {
    try {
      await axios.get(`${serverUrl}/api/auth/signout`, {
        withCredentials: true,
      });
      dispatch(setUserData(null));
    } catch (error) {
      console.log(error);
    }
  };

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "Posts", path: "/note-fond" },
    { name: "Stories", path: "/note-fond" },
  ];

  const path = window.location.pathname;

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: showNav ? 0 : -120, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className={`fixed left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-50 
      flex items-center justify-between px-6 py-4 rounded-full 
      ${scrolled
          ? "bg-white/60 backdrop-blur-xl shadow-lg border border-white/30"
          : "bg-white/50 backdrop-blur-xl border border-white/20"
        }`}
    >


      {/* Logo */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        onClick={() => navigate("/")}

        className="flex items-center gap-3 cursor-pointer"
      >
        <svg viewBox="0 0 32 32" className="w-8 h-8 text-blue-600" fill="currentColor">
          <circle cx="4.706" cy="16" r="4.706" />
          <circle cx="16.001" cy="4.706" r="4.706" />
          <circle cx="16.001" cy="27.294" r="4.706" />
          <circle cx="27.294" cy="16" r="4.706" />
        </svg>

        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          QuickBiteImage
        </h1>
      </motion.div>


      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-12 text-lg text-gray-700">
        {menuItems.map((item) => (
          <button
            key={item.name}
            onClick={() => navigate(item.path)}
            className={`relative group transition ${path === item.path ? "text-blue-600" : ""
              }`}
          >
            {item.name}

            {/* underline animation */}
            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
          </button>
        ))}
      </div>


      {/* Right Side */}
      <div className="flex gap-4 items-center">
        {!userData && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate("/contact")}
            className="px-5 py-2 rounded-full border border-gray-300 hover:bg-gray-100"
          >
            Contact
          </motion.button>
        )}

        {userData ? (
          <div className="hidden md:flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => navigate("/contact")}
              className="px-5 py-2 rounded-full border border-gray-300 hover:bg-gray-100"
            >
              Contact
            </motion.button>

            {/* Create/Post Button */}
            {/* Create/Post */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.9 }}
              onClick={() =>
                navigate(isCreator ? "/post-creat" : "/creator-creat")
              }
              className="flex items-center gap-1 px-5 py-2 rounded-full 
              bg-gradient-to-r from-gray-900 to-gray-700 text-white shadow-md"
            >
              <IoMdAdd size={20} />
              {isCreator ? "Post" : "Create"}
            </motion.button>

            {/* Dropdown */}
             <AnimatePresence>
        {open1 && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            transition={{ duration: 0.25 }}
            className="absolute top-[80px] right-4 w-[240px]
            bg-white/70 backdrop-blur-2xl border border-white/20 
            rounded-2xl shadow-2xl p-4 flex flex-col gap-3"
          >
              {isCreator && (
                <button
                  onClick={() => navigate("/creator-profile")}
                  className="flex justify-center items-center gap-3 px-4 py-2 rounded-xl hover:bg-gray-100/70 transition"
                >
                  <CgProfile />
                  Profile
                </button>
              )}

              <button
                onClick={() => navigate("/saved-posts")}
                className="px-4 py-2 rounded-xl hover:bg-blue-50 transition"
              >
                📌 Saved Posts
              </button>

              <button
                onClick={handleLogOut}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-full"
              >
                Logout
              </button>
            </motion.div>)}
            </AnimatePresence>

            {/* Avatar */}
            <motion.div
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setOpen1(!open1)}
              className="w-10 h-10 rounded-full flex items-center justify-center 
              bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold cursor-pointer"
            >
              {userData?.fullName?.slice(0, 1)}
            </motion.div>
          </div>
        ) : (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate("/signin")}
            className="px-5 py-2 rounded-full bg-gray-900 text-white hover:bg-gray-700"
          >
            SignIn
          </motion.button>
        )}

        {/* Mobile Menu Button */}
        <button onClick={() => setOpen(!open)} className="md:hidden">
          ☰
        </button>
      </div>

       {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
           <motion.div
  initial={{ opacity: 0, x: 100 }}
  animate={{ opacity: 1, x: 0 }}
  exit={{ opacity: 0, x: 100 }}
  transition={{ duration: 0.3 }}
  className="absolute top-24 right-0 mr-4 w-[250px]
  bg-white/70 backdrop-blur-2xl border border-white/20 
  shadow-2xl rounded-2xl flex flex-col items-center gap-4 py-6 px-4"
>
  {menuItems.map((item) => (
    <button
      key={item.name}
      onClick={() => navigate(item.path)}
      className="w-full text-center py-2 rounded-lg hover:bg-gray-100 transition"
    >
      {item.name}
    </button>
  ))}

  <button
                onClick={() => navigate("/saved-posts")}
                className="w-full py-2 border rounded-full text-center"
              >
                📌 Saved Posts
              </button>

  <button
    onClick={() => navigate("/contact")}
    className="w-full py-2 border rounded-full text-center"
  >
    Contact
  </button>

  <button
    onClick={() =>
      navigate(isCreator ? "/post-creat" : "/creator-creat")
    }
    className="w-full py-2 rounded-full bg-gray-900 text-white text-center"
  >
    {isCreator ? "Post" : "Create"}
  </button>

  {isCreator && (
    <button
      onClick={() => navigate("/creator-profile")}
      className="w-full flex justify-center items-center gap-2 py-2 rounded-full bg-gray-900 text-white"
    >
      <CgProfile />
      Profile
    </button>
  )}

  <button
    onClick={handleLogOut}
    className="w-full py-2 rounded-full bg-red-600 text-white text-center"
  >
    Logout
  </button>

          </motion.div>
        )}
      </AnimatePresence>

    </motion.nav>
  );
};

export default Navbar;