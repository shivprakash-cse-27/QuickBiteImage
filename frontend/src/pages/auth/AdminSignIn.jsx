import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { serverUrl } from "../../App";

const AdminSignIn = () => {

  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [otp, setOtp] = useState("");

  const navigate = useNavigate();

  // Check admin auth
  const fetchAdmin = async () => {
    try {
      const { data } = await axios.get("/api/admin-login/is-auth");

      if (data.success) {
        setIsAdmin(true);
        navigate("/admin");
      } else {
        setIsAdmin(false);
      }

    } catch (error) {
      setIsAdmin(false);
    }
  };

  useEffect(() => {
    fetchAdmin();
  }, []);




  // Login
  const onSubmitHandler = async (event) => {
    try {
      event.preventDefault();

      const { data } = await axios.post(`${serverUrl}/api/admin-login/login`, {
        email,
        password,
      });

      if (data.success) {
        toast.success("Login Successful");
        setIsAdmin(true);
        setStep(2)
       // navigate("/admin");
     
      } else {
        toast.error(data.message);
      }

    } catch (error) {
      toast.error(error.message);
    }
  };

  const verifyOtpHandler = async () => {
  try {

    const { data } = await axios.post(`${serverUrl}/api/admin-login/verify-otp`, {
      email,
      otp
    });

    if (data.success) {
      toast.success("Admin login successful");
      navigate("/admin");
    } else {
      toast.error(data.message);
    }

  } catch (error) {
    toast.error(error.response?.data?.message || "OTP verification failed");
  }
};

  return (
    <form onSubmit={onSubmitHandler}>
      <div
        className="min-h-screen flex items-center justify-center"
        style={{
          background:
            "linear-gradient(-45deg, #6366f1, #8b5cf6, #ec4899, #3b82f6)",
          backgroundSize: "400% 400%",
          animation: "gradientMove 10s ease infinite",
        }}
      >

        <style>
          {`
          @keyframes gradientMove {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          `}
        </style>

        { step ==1 && (
          <div className="w-[420px] backdrop-blur-lg bg-white/20 border border-white/30 shadow-2xl rounded-3xl p-10">

          <h1 className="text-3xl font-bold text-white text-center mb-6">
            Admin Login
          </h1>

          <hr className="border-white/40 mb-8" />

          <div className="space-y-6">

            <input
              type="email"
              placeholder="Admin Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-5 py-3 rounded-full bg-white/30 text-white placeholder-white outline-none focus:ring-2 focus:ring-white"
              required
            />

            <input
              type="password"
              placeholder="Admin Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-5 py-3 rounded-full bg-white/30 text-white placeholder-white outline-none focus:ring-2 focus:ring-white"
              required
            />

          </div>

          <button
            type="submit"
            className="w-full mt-10 py-3 rounded-full bg-white text-purple-600 font-semibold hover:bg-purple-600 hover:text-white transition"
          >
            Login
          </button>

        </div>
        ) }

         {/* Step 2 : OTP */}
{step === 2 && (
  <div className="w-[420px] backdrop-blur-lg bg-white/20 border border-white/30 shadow-2xl rounded-3xl p-10">

    <h1 className="text-3xl font-bold text-white text-center mb-6">
      Admin OTP Verification
    </h1>

    <hr className="border-white/40 mb-8" />

    <div className="space-y-6">

      <input
  type="number"
  placeholder="Enter OTP"
  value={otp}
  onChange={(e) => setOtp(e.target.value)}
  className="w-full px-5 py-3 rounded-full bg-white/30 text-white placeholder-white outline-none focus:ring-2 focus:ring-white"
/>

    </div>

  <button
  type="button"
  onClick={verifyOtpHandler}
  className="w-full mt-10 py-3 rounded-full bg-white text-purple-600 font-semibold hover:bg-purple-600 hover:text-white transition"
>
  Verify OTP
</button>

  </div>
)}
        
      </div>
    </form>
  );
};

export default AdminSignIn;







// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// const AdminSignIn = () => {
  
//   const [step, setStep] = useState(1);
//     const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//     const navigate = useNavigate();
//   const [isSeller, setIsSeller] = useState(false);


//     const fetchSeller = async ()=>{
//     try {
//       const { data } = await axios.get("/api/seller/is-auth");
//       if (data.success) {
//         setIsSeller(true);
//       } else {
//         setIsSeller(false);
//       }
//     } catch (erorr) {
//         setIsSeller(false);
//       }
//   };

//    useEffect(() => {
//       fetchSeller()
//     }, []);


//     const onSubmitHandler = async (event) => {
//     try {
//       event.preventDefault();
//       const { data } = await axios.post("/api/seller/login", {
//         email,
//         password,
//       });
//       if (data.success) {
//         setIsSeller(true);
//         navigate("/");
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };
//   return (
//     <form action="" onSubmit={onSubmitHandler}>
//       <div
//       className="min-h-screen flex items-center justify-center"
//       style={{
//         background:
//           "linear-gradient(-45deg, #6366f1, #8b5cf6, #ec4899, #3b82f6)",
//         backgroundSize: "400% 400%",
//         animation: "gradientMove 10s ease infinite",
//       }}
//     >
//       <style>
//         {`
//         @keyframes gradientMove {
//           0% { background-position: 0% 50%; }
//           50% { background-position: 100% 50%; }
//           100% { background-position: 0% 50%; }
//         }
//         `}
//       </style>

//       {/* Step 1 : Login */}
//       {step === 1 && (
//         <div className="w-[420px] backdrop-blur-lg bg-white/20 border border-white/30 shadow-2xl rounded-3xl p-10">

//           <h1 className="text-3xl font-bold text-white text-center mb-6">
//             Admin Login
//           </h1>

//           <hr className="border-white/40 mb-8" />

//           <div className="space-y-6">

//             <input
            
//               type="email"
//               placeholder="Admin Email"
//               className="w-full px-5 py-3 rounded-full bg-white/30 text-white placeholder-white outline-none focus:ring-2 focus:ring-white"
//             />

//             <input
//               type="password"
//               placeholder="Admin Password"
//               className="w-full px-5 py-3 rounded-full bg-white/30 text-white placeholder-white outline-none focus:ring-2 focus:ring-white"
//             />

//           </div>

//           <button
//             onClick={() => setStep(2)}
//             className="w-full mt-10 py-3 rounded-full bg-white text-purple-600 font-semibold hover:bg-purple-600 hover:text-white transition"
//           >
//             Email Verification
//           </button>

//         </div>
//       )}

      // {/* Step 2 : OTP */}
      // {step === 2 && (
      //   <div className="w-[420px] backdrop-blur-lg bg-white/20 border border-white/30 shadow-2xl rounded-3xl p-10">

      //     <h1 className="text-3xl font-bold text-white text-center mb-6">
      //       Admin OTP Verification
      //     </h1>

      //     <hr className="border-white/40 mb-8" />

      //     <div className="space-y-6">

      //       <input
      //         type="text"
      //         placeholder="Enter OTP"
      //         className="w-full px-5 py-3 rounded-full bg-white/30 text-white placeholder-white outline-none focus:ring-2 focus:ring-white"
      //       />

      //     </div>

      //     <button
      //       className="w-full mt-10 py-3 rounded-full bg-white text-purple-600 font-semibold hover:bg-purple-600 hover:text-white transition"
      //     >
      //       Verify OTP
      //     </button>

      //   </div>
      // )}

//     </div>
//     </form>
//   );
// };

// export default AdminSignIn;