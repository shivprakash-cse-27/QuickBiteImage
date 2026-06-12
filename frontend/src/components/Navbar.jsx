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
    <nav
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300
      flex items-center justify-between px-6 md:px-12 py-4 border-b
      ${scrolled
          ? "bg-white shadow-md border-gray-200"
          : "bg-white/95 backdrop-blur-md border-gray-100"
        }`}
    >


      {/* Logo */}
      <div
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
      </div>


      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-8 text-base font-medium text-gray-700">
        {menuItems.map((item) => (
          <button
            key={item.name}
            onClick={() => navigate(item.path)}
            className={`relative group transition py-1 ${path === item.path ? "text-blue-600" : "hover:text-blue-600"
              }`}
          >
            {item.name}
            {/* underline animation */}
            <span className={`absolute left-0 bottom-0 h-[2px] bg-blue-600 transition-all duration-300 ${path === item.path ? "w-full" : "w-0 group-hover:w-full"}`}></span>
          </button>
        ))}
      </div>


      {/* Right Side */}
      <div className="flex gap-4 items-center relative">
        {!userData && (
          <button
            onClick={() => navigate("/contact")}
            className="px-5 py-2 rounded-full border border-gray-300 text-sm font-medium hover:bg-gray-100 transition duration-200"
          >
            Contact
          </button>
        )}

        {userData ? (
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => navigate("/contact")}
              className="px-5 py-2 rounded-full border border-gray-300 text-sm font-medium hover:bg-gray-100 transition duration-200"
            >
              Contact
            </button>

            {/* Create/Post Button */}
            <button
              onClick={() =>
                navigate(isCreator ? "/post-creat" : "/creator-creat")
              }
              className="flex items-center gap-1 px-5 py-2 rounded-full text-sm font-medium
              bg-gray-900 text-white shadow hover:bg-gray-800 transition duration-200 cursor-pointer"
            >
              <IoMdAdd size={18} />
              {isCreator ? "Post" : "Create"}
            </button>

            {/* Dropdown */}
            <AnimatePresence>
              {open1 && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-[50px] right-0 w-[220px]
                  bg-white border border-gray-200 
                  rounded-xl shadow-lg p-3 flex flex-col gap-2 z-50"
                >
                  {isCreator && (
                    <button
                      onClick={() => { setOpen1(false); navigate("/creator-profile"); }}
                      className="flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition"
                    >
                      <CgProfile size={18} />
                      Profile
                    </button>
                  )}

                  <button
                    onClick={() => { setOpen1(false); navigate("/saved-posts"); }}
                    className="flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition"
                  >
                    📌 Saved Posts
                  </button>

                  <button
                    onClick={() => { setOpen1(false); handleLogOut(); }}
                    className="w-full text-center bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
                  >
                    Logout
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Avatar */}
            <div
              onClick={() => setOpen1(!open1)}
              className="w-10 h-10 rounded-full flex items-center justify-center 
              bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold cursor-pointer shadow hover:opacity-90 transition duration-200"
            >
              {userData?.fullName?.slice(0, 1)}
            </div>
          </div>
        ) : (
          <button
            onClick={() => navigate("/signin")}
            className="px-5 py-2 rounded-full bg-gray-900 text-white text-sm font-medium hover:bg-gray-800 transition duration-200"
          >
            SignIn
          </button>
        )}

        {/* Mobile Menu Button */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-2xl text-gray-700 focus:outline-none">
          ☰
        </button>
      </div>

       {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-16 left-0 right-0 w-full
            bg-white border-b border-gray-200 
            shadow-lg flex flex-col items-stretch gap-2 py-4 px-6 z-50"
          >
            {menuItems.map((item) => (
              <button
                key={item.name}
                onClick={() => { setOpen(false); navigate(item.path); }}
                className="w-full text-left py-2 px-3 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition"
              >
                {item.name}
              </button>
            ))}

            <button
              onClick={() => { setOpen(false); navigate("/saved-posts"); }}
              className="w-full text-left py-2 px-3 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition"
            >
              📌 Saved Posts
            </button>

            <button
              onClick={() => { setOpen(false); navigate("/contact"); }}
              className="w-full text-left py-2 px-3 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition"
            >
              Contact
            </button>

            <button
              onClick={() => {
                setOpen(false);
                navigate(isCreator ? "/post-creat" : "/creator-creat");
              }}
              className="w-full py-2 px-3 rounded-lg text-sm font-medium bg-gray-900 text-white text-center hover:bg-gray-800 transition"
            >
              {isCreator ? "Post" : "Create"}
            </button>

            {isCreator && (
              <button
                onClick={() => { setOpen(false); navigate("/creator-profile"); }}
                className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
              >
                <CgProfile />
                Profile
              </button>
            )}

            {userData && (
              <button
                onClick={() => { setOpen(false); handleLogOut(); }}
                className="w-full py-2 px-3 rounded-lg text-sm font-medium bg-red-600 text-white text-center hover:bg-red-700 transition"
              >
                Logout
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

    </nav>
  );
};

export default Navbar;