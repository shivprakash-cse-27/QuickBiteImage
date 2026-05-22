import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import {useSelector } from 'react-redux';
import { Toaster } from "react-hot-toast";

import SignUp from "./pages/auth/SignUp";
import SignIn from "./pages/auth/SignIn";
import ForgotPassword from "./pages/auth/ForgotPassword";
import Home from './pages/Home.jsx'
import ErrorPage from "./pages/ErrorPage";
import useGetCurrentUser from "./hooks/useGetCurrentUser.jsx";
import CreatorCreat from "./pages/creator/CreatorCreat.jsx";
import CreatorProfile from "./pages/creator/CreatorProfile.jsx";
import PostCreate from "./pages/creator/PostCreate.jsx";
import useGetMyCreator from "./hooks/useGetMyCreator.jsx";
import ProfileEdit from "./pages/creator/ProfileEdit.jsx";
import PostEdit from "./pages/creator/PostEdit.jsx";
import PostDetails from "./pages/creator/PostDetails.jsx";
import AdminSignIn from "./pages/auth/AdminSignIn.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import Contact from "./pages/Contact.jsx";
import SavedPosts from "./pages/SavedPosts.jsx";


export const serverUrl ="https://quickbiteimage-backend.onrender.com" |"http://localhost:8000"

const App = () => {
  
const {userData}=useSelector(state=>state.user)
console.log("App=... ",userData)


 useGetCurrentUser()
 useGetMyCreator()


  return (
    <>
     <Toaster position="top-right" toastOptions={{ duration: 4000}} />
     <Routes>
     <Route path='/' element={<Home />} />
      <Route path='/admin-signin' element={!userData?<AdminSignIn/>:<Navigate to={"/"}/>} />
      <Route path='/admin' element={!userData?<AdminDashboard/>:<Navigate to={"/"}/>} />
      <Route path='/signup' element={!userData?<SignUp/>:<Navigate to={"/"}/>} />
      <Route path='/signin' element={!userData?<SignIn/>:<Navigate to={"/"}/>} />
      <Route path="/forgot-password" element={!userData? <ForgotPassword />:<Navigate to={"/"}/>} />
      <Route path='/creator-creat' element={userData?<CreatorCreat/>:<Navigate to={"/signin"}/>} />
      <Route path='/creator-profile' element={userData?<CreatorProfile/>:<Navigate to={"/signin"}/>} />
      <Route path='/post-creat' element={userData?<PostCreate/>:<Navigate to={"/signin"}/>} />
      <Route path="/profile-edit" element={userData ? <ProfileEdit /> : <Navigate to="/signin" />}/>
      <Route path="/post-edit/:id" element={userData ? <PostEdit /> : <Navigate to="/signin" />}/>
      <Route path="/post/:id" element={userData ? <PostDetails /> : <Navigate to="/signin" />}/>
      <Route path="/saved-posts" element={userData ?  <SavedPosts />: <Navigate to="/signin" />} />

      <Route path='/note-fond' element={!userData?<ErrorPage/>:<Navigate to={"/"}/>} />

      <Route path='/contact' element={<Contact/>} />



    </Routes>
   </>

  )
}

export default App
