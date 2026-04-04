import { Phone, Mail, Globe, Linkedin, Github } from "lucide-react";
import { serverUrl } from "../App";
import { useState } from "react";
import toast from "react-hot-toast";


export default function Contact() {

  const contactInfo = {
    phone: "+91 8434 911 131",
    email: "sprakash6828@gmail.com",
    website: "https://portfolio-web-application-pws9.onrender.com/",
    linkedin: "https://www.linkedin.com/in/shiv-prakash-984914324",
    github: "https://github.com/shivprakash-cse-27"
  };

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await fetch(`${serverUrl}/api/contacts/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();
     if (data.success) {
      toast.success(data.message || "Message sent successfully");

      // ✅ reset form
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

    } else {
      toast.error(data.message || "Something went wrong");
    }
  } catch (err) {
     toast.error("Server error");
  }
};



  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">

      <div className="max-w-5xl w-full grid md:grid-cols-2 shadow-2xl rounded-lg overflow-hidden">

        {/* LEFT CONTACT FORM */}
        <div className="bg-gradient-to-b from-purple-700 to-indigo-800 text-white p-10">

          <h2 className="text-2xl font-semibold mb-8">
            Send us a message
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Name"
              className="w-full bg-transparent border-b border-white/40 focus:outline-none py-2 placeholder-white/70"
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className="w-full bg-transparent border-b border-white/40 focus:outline-none py-2 placeholder-white/70"
            />

            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Subject"
              className="w-full bg-transparent border-b border-white/40 focus:outline-none py-2 placeholder-white/70"
            />

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Message"
              rows="4"
              className="w-full bg-transparent border-b border-white/40 focus:outline-none py-2 placeholder-white/70"
            />

            <button className="bg-pink-500 hover:bg-pink-600 px-6 py-3 rounded-md font-medium shadow-md transition">
              Send Message
            </button>

          </form>

        </div>


        {/* RIGHT CONTACT INFO */}
        <div className="bg-white p-10">

          <h2 className="text-2xl font-semibold text-gray-800">
            Contact us
          </h2>

          <p className="text-gray-500 mt-2 mb-8">
            We're open for any suggestion or just to have a chat
          </p>

          <div className="space-y-6">

            {/* Phone */}
            <div className="flex items-center gap-4">
              <Phone className="text-purple-600" />
              <a
                href={`tel:${contactInfo.phone}`}
                className="text-gray-700 hover:text-purple-600"
              >
                {contactInfo.phone}
              </a>
            </div>

            {/* Email */}
            <div className="flex items-center gap-4">
              <Mail className="text-purple-600" />
              <a
                href={`mailto:${contactInfo.email}`}
                className="text-gray-700 hover:text-purple-600"
              >
                {contactInfo.email}
              </a>
            </div>

            {/* Website */}
            <div className="flex items-center gap-4">
              <Globe className="text-purple-600" />
              <a
                href={contactInfo.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 hover:text-purple-600 break-all"
              >
                Portfolio Website
              </a>
            </div>

            {/* LinkedIn */}
            <div className="flex items-center gap-4">
              <Linkedin className="text-purple-600" />
              <a
                href={contactInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 hover:text-purple-600"
              >
                LinkedIn Profile
              </a>
            </div>

            {/* GitHub */}
            <div className="flex items-center gap-4">
              <Github className="text-purple-600" />
              <a
                href={contactInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 hover:text-purple-600"
              >
                GitHub Profile
              </a>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}