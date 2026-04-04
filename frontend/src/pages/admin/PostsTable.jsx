import React, { useEffect, useState } from "react";
import axios from "axios";
import { serverUrl } from "../../App";

const PostsTable = () => {

  const [posts, setPosts] = useState([]);

  const fetchPosts = async () => {

    const { data } = await axios.get(`${serverUrl}/api/admin/posts`);

    if(data.success){
      setPosts(data.posts);
    }

  };

  const deletePost = async (id) => {

    await axios.delete(`${serverUrl}/api/admin/post/${id}`);

    fetchPosts();
  };

  useEffect(()=>{
    fetchPosts();
  },[]);

  return (

    <div className="bg-white p-6 rounded-xl shadow">

      <table className="w-full">

        <thead>
          <tr className="border-b">
            <th className="p-3 text-left">Image</th>
            <th className="p-3 text-left">Title</th>
            <th className="p-3 text-left">Creator</th>
            <th className="p-3 text-left">Type</th>
            <th className="p-3 text-left">Action</th>
          </tr>
        </thead>

        <tbody>

          {posts.map(post => (

            <tr key={post._id} className="border-b">

              <td className="p-3">
                <img
                  src={post.image}
                  alt=""
                  className="w-16 h-16 object-cover rounded"
                />
              </td>

              <td className="p-3">{post.title}</td>

              <td className="p-3">
                {post.creator?.user?.fullName}
              </td>

              <td className="p-3">
                {post.type === "paid" ? "💰 Paid" : "Free"}
              </td>

              <td className="p-3">

                <button
                  onClick={()=>deletePost(post._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );
};

export default PostsTable;