import React, { useState } from "react";
import { Users, Image, Download, DollarSign } from "lucide-react";
import axios from "axios";
import { useEffect } from "react";
import { serverUrl } from "../App";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";
import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

import UserTable from "./admin/UserTable";
import CreatorTable from "./admin/CreatorTable";
import PostsTable from "./admin/PostsTable";
import ContactTable from "./admin/ContactTable";
import { useNavigate } from "react-router-dom";



const AdminDashboard = () => {

  const [section, setSection] = useState("dashboard");
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);



const navigate = useNavigate();

const logoutHandler = async () => {

  try {

    const { data } = await axios.get(`${serverUrl}/api/admin-login/logout`,{
      withCredentials:true
    });

    if(data.success){
      navigate("/");
    }

  } catch (error) {
    console.error(error);
  }

};

useEffect(() => {

  const fetchStats = async () => {
    try {
      const res = await axios.get(`${serverUrl}/api/admin/stats`);

      if (res.data.success) {
        setStats(res.data.stats);
      }
      console.log(res.data.stats)

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  fetchStats();

}, []);

const chartData = [
  {
    name: "Users",
    value: stats.totalUsers || 0
  },
  {
    name: "Posts",
    value: stats.totalPosts || 0
  },
  {
    name: "Creators",
    value: stats.totalCreators || 0
  },
  {
    name: "Paid Posts",
    value: stats.totalPaidPosts || 0
  }
];

  const renderContent = () => {

    switch (section) {

      case "users":
        return (
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-bold mb-4">Users</h2>
            <UserTable />
          </div>
        );

      case "creators":
        return (
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-bold mb-4">Creators</h2>
           <CreatorTable />
          </div>
        );

      case "posts":
        return (
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-bold mb-4">Posts</h2>
            <PostsTable />
          </div>
        );

        case "contacts":
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4">Contacts</h2>
      <ContactTable />
    </div>
  );

      default:
        return (
          <>
           {/* Stats */}
<div className="grid grid-cols-4 gap-6">

  {/* Users */}
  <div className="bg-indigo-900 text-white p-6 rounded-xl shadow text-center">

    <div className="w-32 h-32 mx-auto">
      <CircularProgressbar
        value={stats.totalUsers || 0}
        maxValue={100}
        text={`${stats.totalUsers || 0}`}
      />
    </div>

    <p className="mt-4 text-lg font-semibold">
      Total Users
    </p>

  </div>


  {/* Posts */}
  <div className="bg-indigo-900 text-white p-6 rounded-xl shadow text-center">

    <div className="w-32 h-32 mx-auto">
      <CircularProgressbar
        value={stats.totalPosts || 0}
        maxValue={100}
        text={`${stats.totalPosts || 0}`}
      />
    </div>

    <p className="mt-4 text-lg font-semibold">
      Total Posts
    </p>

  </div>


  {/* Creators */}
  <div className="bg-indigo-900 text-white p-6 rounded-xl shadow text-center">

    <div className="w-32 h-32 mx-auto">
      <CircularProgressbar
        value={stats.totalCreators || 0}
        maxValue={100}
        text={`${stats.totalCreators || 0}`}
      />
    </div>

    <p className="mt-4 text-lg font-semibold">
      Total Creators
    </p>

  </div>


  {/* Paid Posts */}
  <div className="bg-indigo-900 text-white p-6 rounded-xl shadow text-center">

    <div className="w-32 h-32 mx-auto">
      <CircularProgressbar
        value={stats.totalPaidPosts || 0}
        maxValue={100}
        text={`${stats.totalPaidPosts || 0}`}
      />
    </div>

    <p className="mt-4 text-lg font-semibold">
      Paid Posts
    </p>

  </div>

</div>

<div className="bg-white p-6 rounded-xl shadow mt-10">

  <h2 className="text-xl font-bold mb-6">
    Platform Analytics
  </h2>

  <ResponsiveContainer width="100%" height={300}>

    <BarChart data={chartData}>

      <CartesianGrid strokeDasharray="3 3" />

      <XAxis dataKey="name" />

      <YAxis />

      <Tooltip />

      <Bar dataKey="value" fill="#7c3aed" radius={[6,6,0,0]} />

    </BarChart>

  </ResponsiveContainer>

</div>
          </>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <div className="w-64 bg-purple-700 text-white flex flex-col">

        <div className="text-2xl font-bold p-6 border-b border-purple-500">
          Admin Panel
        </div>

        <nav className="flex flex-col gap-3 p-6">

          <button
            onClick={() => setSection("dashboard")}
            className={`p-2 rounded text-left ${
              section === "dashboard" ? "bg-purple-900" : "hover:bg-purple-600"
            }`}
          >
            Dashboard
          </button>

          <button
            onClick={() => setSection("users")}
            className={`p-2 rounded text-left ${
              section === "users" ? "bg-purple-900" : "hover:bg-purple-600"
            }`}
          >
            Users
          </button>

          <button
            onClick={() => setSection("creators")}
            className={`p-2 rounded text-left ${
              section === "creators" ? "bg-purple-900" : "hover:bg-purple-600"
            }`}
          >
            Creators
          </button>

          <button
            onClick={() => setSection("posts")}
            className={`p-2 rounded text-left ${
              section === "posts" ? "bg-purple-900" : "hover:bg-purple-600"
            }`}
          >
            Posts
          </button>

          <button
            onClick={() => setSection("contacts")}
            className={`p-2 rounded text-left ${
              section === "contacts" ? "bg-purple-900" : "hover:bg-purple-600"
            }`}
          >
            Contact
          </button>

        </nav>

      </div>


      {/* Main */}
      <div className="flex-1">

        {/* Navbar */}
        <div className="bg-white shadow p-4 flex justify-between items-center">

          <h1 className="text-2xl font-bold text-gray-700 capitalize">
            {section}
          </h1>

          <button className="bg-purple-600 text-white px-4 py-2 rounded" onClick={logoutHandler}>
            Logout
          </button>

        </div>


        {/* Content */}
        <div className="p-8">
          {renderContent()}
          
        </div>

      </div>

    </div>
  );
};

export default AdminDashboard;