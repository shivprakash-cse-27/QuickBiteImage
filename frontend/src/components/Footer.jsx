import React, { useState, useRef } from "react";
import { Facebook, Instagram, Twitter, Github } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();

  // Glow effect state
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);
  const divRef = useRef(null);

  const handleMouseMove = (e) => {
    const rect = divRef.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <footer
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      className="relative bg-gray-900 text-gray-300 mt-20 overflow-hidden"
    >
      {/* Glow Effect */}
      <div
        className={`pointer-events-none blur-3xl rounded-full bg-gradient-to-r 
        from-blue-500 via-indigo-500 to-purple-400 w-72 h-72 absolute z-0 
        transition-opacity duration-500 
        ${visible ? "opacity-100" : "opacity-0"}`}
        style={{
          top: position.y - 150,
          left: position.x - 150,
        }}
      />

      {/* Content */}
      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-10">
          
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">
              QuickBiteImage
            </h2>

            <p className="text-sm text-gray-400">
              Discover high-quality free and premium images shared by creators
              worldwide. Download, design and inspire.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Navigation
            </h3>

            <ul className="space-y-2">
              <li
                className="hover:text-white cursor-pointer transition"
                onClick={() => navigate("/")}
              >
                Home
              </li>

              <li
                className="hover:text-white cursor-pointer transition"
                onClick={() => navigate("/products")}
              >
                Products
              </li>

              <li
                className="hover:text-white cursor-pointer transition"
                onClick={() => navigate("/stories")}
              >
                Stories
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Support
            </h3>

            <ul className="space-y-2">
              <li className="hover:text-white cursor-pointer transition">
                Help Center
              </li>

              <li className="hover:text-white cursor-pointer transition">
                Privacy Policy
              </li>

              <li className="hover:text-white cursor-pointer transition">
                Terms & Conditions
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Follow Us
            </h3>

            <div className="flex gap-4">
              <div className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 cursor-pointer transition">
                <Facebook size={18} />
              </div>

              <div className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 cursor-pointer transition">
                <Instagram size={18} />
              </div>

              <div className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 cursor-pointer transition">
                <Twitter size={18} />
              </div>

              <div className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 cursor-pointer transition">
                <Github size={18} />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-700 py-4 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} QuickBiteImage. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;